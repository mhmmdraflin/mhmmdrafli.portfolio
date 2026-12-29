import { Agent } from '@mastra/core/agent';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { PORTFOLIO_SYSTEM_PROMPT, getLocalFallbackReply } from './portfolioContext.js';

// Simple in-memory rate limiter per IP (resets on cold start / server restart)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 15;
const ipHits = new Map();

// Lightweight response cache for single-turn questions to save Gemini tokens
const CACHE_TTL_MS = 3_600_000; // 1 hour
const CACHE_MAX_ENTRIES = 100;
const responseCache = new Map();

function getCachedReply(key) {
    const entry = responseCache.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
        responseCache.delete(key);
        return null;
    }
    return entry.reply;
}

function setCachedReply(key, reply) {
    if (responseCache.size >= CACHE_MAX_ENTRIES) {
        const oldestKey = responseCache.keys().next().value;
        responseCache.delete(oldestKey);
    }
    responseCache.set(key, { reply, expiresAt: Date.now() + CACHE_TTL_MS });
}

function isRateLimited(ip) {
    const now = Date.now();
    const record = ipHits.get(ip);
    if (!record || now > record.resetAt) {
        ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
        return false;
    }
    if (record.count >= RATE_LIMIT_MAX) {
        return true;
    }
    record.count += 1;
    return false;
}

// Cache the Mastra Agent instance keyed by API key
let cachedAgent = null;
let cachedApiKey = null;

function getPortfolioAgent(apiKey) {
    if (cachedAgent && cachedApiKey === apiKey) {
        return cachedAgent;
    }

    const google = createGoogleGenerativeAI({ apiKey });
    cachedAgent = new Agent({
        id: 'rafli-portfolio-ai',
        name: 'Rafli AI',
        instructions: PORTFOLIO_SYSTEM_PROMPT,
        model: google('gemini-3.5-flash-lite'),
    });
    cachedApiKey = apiKey;
    return cachedAgent;
}

function sendJson(res, statusCode, payload) {
    if (typeof res.status === 'function' && typeof res.json === 'function') {
        return res.status(statusCode).json(payload);
    }
    res.statusCode = statusCode;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(payload));
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return sendJson(res, 405, { error: 'Method not allowed' });
    }

    const forwarded = req.headers?.['x-forwarded-for'];
    const clientIp = (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0]?.trim())
        || req.socket?.remoteAddress
        || 'local';

    if (isRateLimited(clientIp)) {
        const isEn = req.body?.lang === 'en';
        return sendJson(res, 429, {
            reply: isEn
                ? 'Too many messages right now. Please wait a moment or reach Rafli via muhammadraflinurfathan@gmail.com.'
                : 'Terlalu banyak pesan dalam waktu singkat. Mohon tunggu sebentar atau hubungi Rafli di muhammadraflinurfathan@gmail.com.',
            mode: 'rate-limited',
        });
    }

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const lang = body.lang === 'en' ? 'en' : 'id';
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];

    // Keep only the last 4 messages and cap message length to conserve tokens
    const trimmedMessages = rawMessages
        .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
        .map((m) => ({
            role: m.role,
            content: m.content.trim().slice(0, 350),
        }))
        .filter((m) => m.content.length > 0)
        .slice(-4);

    const lastUserMessage = [...trimmedMessages].reverse().find((m) => m.role === 'user')?.content || '';
    if (!lastUserMessage) {
        return sendJson(res, 400, {
            reply: lang === 'en' ? 'Please type a message first.' : 'Silakan tulis pesan terlebih dahulu.',
            mode: 'error',
        });
    }

    // Serve repeated single-turn questions from cache (0 Gemini tokens)
    const isSingleTurn = trimmedMessages.length === 1;
    const cacheKey = `${lang}:${lastUserMessage.toLowerCase()}`;
    if (isSingleTurn) {
        const cached = getCachedReply(cacheKey);
        if (cached) {
            return sendJson(res, 200, { reply: cached, mode: 'cache' });
        }
    }

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim();
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
        return sendJson(res, 200, {
            reply: getLocalFallbackReply(lastUserMessage, lang),
            mode: 'local',
        });
    }

    try {
        const agent = getPortfolioAgent(apiKey);
        const result = await agent.generate(trimmedMessages, {
            modelSettings: {
                maxOutputTokens: 220,
                temperature: 0.4,
            },
        });

        const reply = result?.text?.trim() || getLocalFallbackReply(lastUserMessage, lang);
        if (isSingleTurn && result?.text?.trim()) {
            setCachedReply(cacheKey, reply);
        }
        return sendJson(res, 200, {
            reply,
            mode: 'mastra',
        });
    } catch (error) {
        console.error('[api/chat] Mastra/Gemini error:', error?.message || error);
        return sendJson(res, 200, {
            reply: getLocalFallbackReply(lastUserMessage, lang),
            mode: 'fallback',
        });
    }
}
