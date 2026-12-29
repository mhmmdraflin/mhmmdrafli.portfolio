import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function mastraChatDevPlugin() {
    return {
        name: 'mastra-chat-dev-api',
        configureServer(server) {
            server.middlewares.use('/api/chat', async (req, res, next) => {
                if (req.method !== 'POST') {
                    return next();
                }

                try {
                    let rawBody = '';
                    for await (const chunk of req) {
                        rawBody += chunk;
                    }
                    req.body = rawBody ? JSON.parse(rawBody) : {};

                    res.status = (code) => {
                        res.statusCode = code;
                        return res;
                    };
                    res.json = (data) => {
                        res.setHeader('Content-Type', 'application/json; charset=utf-8');
                        res.end(JSON.stringify(data));
                        return res;
                    };

                    const { default: handler } = await import('./api/chat.js');
                    await handler(req, res);
                } catch (err) {
                    console.error('[vite api/chat]', err);
                    res.statusCode = 500;
                    res.setHeader('Content-Type', 'application/json; charset=utf-8');
                    res.end(JSON.stringify({ error: 'Internal server error' }));
                }
            });
        },
    };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');
    if (env.GOOGLE_GENERATIVE_AI_API_KEY && !process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
        process.env.GOOGLE_GENERATIVE_AI_API_KEY = env.GOOGLE_GENERATIVE_AI_API_KEY;
    }

    return {
        plugins: [react(), mastraChatDevPlugin()],
        base: '/',
    };
});
