import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '../context/LanguageContext';
import { getAssetPath } from '../utils/assets';

const COPY = {
    id: {
        title: 'Rafli AI',
        subtitle: 'Asisten Portofolio',
        thinking: 'Memproses pertanyaan...',
        welcome:
            'Halo! Saya **Rafli AI**, asisten portofolio Muhammad Rafli Nurfathan. Ada yang ingin Anda ketahui tentang pengalaman magang, proyek, tech stack, atau kontak beliau?',
        placeholder: 'Tanya tentang Rafli...',
        sendAria: 'Kirim pesan',
        openAria: 'Buka chatbot Rafli AI',
        closeAria: 'Tutup chatbot',
        resetAria: 'Mulai ulang percakapan',
        errorReply: 'Maaf, terjadi kendala sementara. Silakan coba lagi atau hubungi melalui email/LinkedIn.',
        prompts: [
            'Ceritakan pengalaman magangnya',
            'Apa proyek unggulan Rafli?',
            'Tech stack yang dikuasai?',
            'Cara menghubungi / lihat CV?',
        ],
    },
    en: {
        title: 'Rafli AI',
        subtitle: 'Portfolio Assistant',
        thinking: 'Thinking...',
        welcome:
            "Hi! I'm **Rafli AI**, Muhammad Rafli Nurfathan's portfolio assistant. Ask me anything about his internship, projects, tech stack, or how to get in touch!",
        placeholder: 'Ask about Rafli...',
        sendAria: 'Send message',
        openAria: 'Open Rafli AI chatbot',
        closeAria: 'Close chatbot',
        resetAria: 'Reset conversation',
        errorReply: 'Sorry, something went wrong. Please try again or reach out via email/LinkedIn.',
        prompts: [
            'Tell me about his internship',
            'What are his featured projects?',
            'What tech stack does he use?',
            'How to contact / view CV?',
        ],
    },
};

// 0-token instant answers for quick prompt chips
const INSTANT_ANSWERS = {
    id: {
        'Ceritakan pengalaman magangnya':
            'Saat ini Rafli sedang menjalani magang sebagai **Fullstack Developer** di **Balai Keselamatan dan Kesehatan Kerja (K3) Samarinda** melalui program **MagangHub Kemnaker Batch 3B, Angkatan 2 (Des 2026 – Saat Ini)**, fokus membangun dan memelihara aplikasi web fullstack untuk layanan digitalisasi instansi.\n\nSebelumnya, ia juga menjadi **Asisten Praktikum Laboratorium** di UBHINUS dh.STIKI selama 3 semester (45+ mahasiswa) dan alumni **Bangkit Academy 2024** jalur Mobile Development.',
        'Apa proyek unggulan Rafli?':
            'Proyek unggulan Rafli:\n• **HireMe.AI (2025, MVP):** Platform rekrutmen AI (screening CV & simulasi interview) dengan Next.js, Laravel 12, Python AI, dan PostgreSQL.\n• **FCU UBHINUS:** Portal web fullstack organisasi kampus (Laravel & Livewire).\n• **CatLoris (2025):** Aplikasi Android pelacak nutrisi bergamifikasi (Kotlin, Capstone Bangkit Academy).\n• **SportZone (2024):** Aplikasi Android pemesanan lapangan olahraga (Java/Kotlin, SQLite).\n\nKlik kartu proyek di halaman ini untuk melihat detail lengkapnya!',
        'Tech stack yang dikuasai?':
            'Tech stack utama Rafli:\n• **Web:** TypeScript, React, Next.js, Node.js, Vite, Tailwind CSS, Hono, Laravel, Livewire, PHP, Python, Docker.\n• **Mobile:** Kotlin, Flutter, Dart, Java, Android Studio.\n• **Data & Design:** PostgreSQL, MySQL, SQLite, Supabase, Figma.\n• **Delivery & AI:** Git, GitHub, GitHub Actions, serta AI (Claude, Gemini, OpenAI).',
        'Cara menghubungi / lihat CV?':
            'Anda dapat menghubungi Rafli melalui:\n• **Email:** muhammadraflinurfathan@gmail.com\n• **LinkedIn:** linkedin.com/in/mhmmdraflin\n• **GitHub:** github.com/mhmmdraflin\n• **CV:** Klik tombol **Lihat CV** di bagian atas halaman ini.',
    },
    en: {
        'Tell me about his internship':
            'Rafli is currently interning as a **Fullstack Developer** at **Balai Keselamatan dan Kesehatan Kerja (K3) Samarinda** via **MagangHub Kemnaker Batch 3B, Cohort 2 (Dec 2026 – Present)**, focusing on building and maintaining fullstack web apps for digital public services.\n\nPreviously, he served as a **Laboratory Teaching Assistant** at UBHINUS dh.STIKI for 3 semesters (45+ students) and graduated from **Bangkit Academy 2024** (Mobile Development).',
        'What are his featured projects?':
            "Rafli's featured projects:\n• **HireMe.AI (2025, MVP):** AI recruitment platform (CV screening & interview simulation) built with Next.js, Laravel 12, Python AI, and PostgreSQL.\n• **FCU UBHINUS:** Campus organization fullstack web portal (Laravel & Livewire).\n• **CatLoris (2025):** Gamified nutrition tracker Android app (Kotlin, Bangkit Capstone).\n• **SportZone (2024):** Sports venue booking Android app (Java/Kotlin, SQLite).\n\nClick any project card on this page to view its full details!",
        'What tech stack does he use?':
            "Rafli's core tech stack:\n• **Web:** TypeScript, React, Next.js, Node.js, Vite, Tailwind CSS, Hono, Laravel, Livewire, PHP, Python, Docker.\n• **Mobile:** Kotlin, Flutter, Dart, Java, Android Studio.\n• **Data & Design:** PostgreSQL, MySQL, SQLite, Supabase, Figma.\n• **Delivery & AI:** Git, GitHub, GitHub Actions, plus AI tools (Claude, Gemini, OpenAI).",
        'How to contact / view CV?':
            "You can reach Rafli at:\n• **Email:** muhammadraflinurfathan@gmail.com\n• **LinkedIn:** linkedin.com/in/mhmmdraflin\n• **GitHub:** github.com/mhmmdraflin\n• **CV:** Click the **View CV** button in the hero section.",
    },
};

function renderFormattedText(text) {
    // Render minimal markdown (**bold**, *italic*, and bullets) safely without dangerouslySetInnerHTML
    const lines = String(text).split('\n');
    return lines.map((rawLine, li) => {
        const line = rawLine.replace(/^(\s*)[*-]\s+/, '$1• ');
        const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
        return (
            <span key={li}>
                {parts.map((part, pi) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                        return (
                            <strong key={pi} className="font-semibold">
                                {part.slice(2, -2)}
                            </strong>
                        );
                    }
                    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
                        return (
                            <em key={pi} className="italic">
                                {part.slice(1, -1)}
                            </em>
                        );
                    }
                    return <span key={pi}>{part}</span>;
                })}
                {li < lines.length - 1 && <br />}
            </span>
        );
    });
}

export default function PortfolioChatbot() {
    const { lang } = useLang();
    const copy = COPY[lang] || COPY.id;

    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [messages, setMessages] = useState([
        { id: 'welcome', role: 'assistant', content: copy.welcome },
    ]);

    const scrollRef = useRef(null);
    const inputRef = useRef(null);

    // Keep the initial welcome message synced if user toggles language before chatting
    useEffect(() => {
        setMessages((prev) => {
            if (prev.length === 1 && prev[0].id === 'welcome') {
                return [{ id: 'welcome', role: 'assistant', content: copy.welcome }];
            }
            return prev;
        });
    }, [lang, copy.welcome]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isLoading, isOpen]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            const timer = setTimeout(() => inputRef.current?.focus(), 180);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    const sendMessage = async (rawText) => {
        const text = (rawText ?? input).trim();
        if (!text || isLoading) return;

        const userMsg = { id: `u-${Date.now()}`, role: 'user', content: text };
        const nextHistory = [...messages, userMsg];
        setMessages(nextHistory);
        setInput('');
        setIsLoading(true);

        // Reply immediately with 0 tokens if message matches a quick prompt chip
        const instantReply = INSTANT_ANSWERS[lang]?.[text];
        if (instantReply) {
            setTimeout(() => {
                setMessages((prev) => [
                    ...prev,
                    { id: `i-${Date.now()}`, role: 'assistant', content: instantReply },
                ]);
                setIsLoading(false);
            }, 280);
            return;
        }

        try {
            const apiMessages = nextHistory
                .filter((m) => m.id !== 'welcome')
                .slice(-4)
                .map(({ role, content }) => ({ role, content }));

            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: apiMessages, lang }),
            });

            const data = await res.json().catch(() => ({}));

            const replyText = data.reply || copy.errorReply;
            setMessages((prev) => [
                ...prev,
                { id: `a-${Date.now()}`, role: 'assistant', content: replyText },
            ]);
        } catch {
            setMessages((prev) => [
                ...prev,
                { id: `e-${Date.now()}`, role: 'assistant', content: copy.errorReply },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setMessages([{ id: 'welcome', role: 'assistant', content: copy.welcome }]);
        setInput('');
        setIsLoading(false);
    };

    const showQuickPrompts = messages.length === 1 && !isLoading;

    return (
        <div className="relative pointer-events-auto">
            {/* Compact Circular Glass Chatbot Icon Button */}
            <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? copy.closeAria : copy.openAria}
                aria-expanded={isOpen}
                title={copy.title}
                className="relative w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/15 dark:bg-[#0A1228]/30 backdrop-blur-md border border-white/40 dark:border-white/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),0_8px_24px_-10px_rgba(0,40,90,0.35)] flex items-center justify-center text-[#007AFF] dark:text-sky-300 hover:bg-white/30 dark:hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF]"
            >
                <span className="material-symbols-outlined text-[19px] md:text-[20px]">
                    {isOpen ? 'close' : 'smart_toy'}
                </span>
                {!isOpen && (
                    <span className="absolute top-0 right-0 flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 border border-white dark:border-[#0A1228]" />
                    </span>
                )}
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        key="chat-panel"
                        initial={{ opacity: 0, y: -12, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="liquid-glass-panel !bg-white/85 dark:!bg-[#0D1528]/88 !fixed sm:!absolute top-16 left-4 right-4 sm:top-full sm:left-auto sm:right-0 sm:mt-3 sm:w-[390px] h-[500px] max-h-[calc(100vh-5.5rem)] origin-top-right z-[70] rounded-3xl flex flex-col shadow-2xl"
                        role="dialog"
                        aria-label={copy.title}
                    >
                        {/* Header */}
                        <div className="relative z-10 flex items-center justify-between gap-3 px-4 py-3.5 border-b border-gray-200/60 dark:border-white/10">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="relative flex-shrink-0">
                                    {isLoading && (
                                        <span
                                            className="absolute -inset-1 rounded-full border-2 border-[#007AFF]/20 border-t-[#007AFF] dark:border-sky-400/20 dark:border-t-sky-400 animate-spin"
                                            aria-hidden="true"
                                        />
                                    )}
                                    <img
                                        src={getAssetPath('assets/images/profile.jpg')}
                                        alt="Rafli"
                                        className="w-9 h-9 rounded-full object-cover object-top border border-white/70 dark:border-white/20 shadow-sm"
                                    />
                                    <span
                                        className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white dark:border-[#0D1528] transition-colors ${
                                            isLoading ? 'bg-[#007AFF] dark:bg-sky-400 animate-pulse' : 'bg-emerald-500'
                                        }`}
                                    />
                                </div>
                                <div className="min-w-0">
                                    <div className="flex items-center gap-1.5">
                                        <h3 className="text-sm font-bold text-[#1D1D1F] dark:text-white truncate">
                                            {copy.title}
                                        </h3>
                                        <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-[#007AFF]/12 dark:bg-sky-500/20 text-[#007AFF] dark:text-sky-300 border border-[#007AFF]/20">
                                            AI
                                        </span>
                                    </div>
                                    <p
                                        className={`text-[11px] font-medium truncate flex items-center gap-1 ${
                                            isLoading
                                                ? 'text-[#007AFF] dark:text-sky-300'
                                                : 'text-[#6E6E73] dark:text-gray-400'
                                        }`}
                                        aria-live="polite"
                                    >
                                        {isLoading ? (
                                            <>
                                                <span className="material-symbols-outlined text-[13px] animate-spin">progress_activity</span>
                                                <span className="truncate">{copy.thinking}</span>
                                            </>
                                        ) : (
                                            copy.subtitle
                                        )}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-1 flex-shrink-0">
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    aria-label={copy.resetAria}
                                    title={copy.resetAria}
                                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#6E6E73] dark:text-gray-300 hover:bg-gray-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
                                >
                                    <span className="material-symbols-outlined text-[18px]">refresh</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    aria-label={copy.closeAria}
                                    title={copy.closeAria}
                                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#6E6E73] dark:text-gray-300 hover:bg-gray-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
                                >
                                    <span className="material-symbols-outlined text-[18px]">close</span>
                                </button>
                            </div>
                        </div>

                        {/* Messages */}
                        <div
                            ref={scrollRef}
                            className="relative z-10 flex-1 overflow-y-auto px-4 py-4 space-y-3 custom-scrollbar"
                        >
                            {messages.map((msg) => {
                                const isUser = msg.role === 'user';
                                return (
                                    <div
                                        key={msg.id}
                                        className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div
                                            className={`max-w-[85%] px-3.5 py-2.5 text-[13.5px] leading-relaxed rounded-2xl ${
                                                isUser
                                                    ? 'bg-[#007AFF] text-white rounded-br-md shadow-sm'
                                                    : 'bg-white/75 dark:bg-white/[0.08] text-[#1D1D1F] dark:text-gray-100 border border-gray-200/70 dark:border-white/10 rounded-bl-md'
                                            }`}
                                        >
                                            {renderFormattedText(msg.content)}
                                        </div>
                                    </div>
                                );
                            })}

                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-white/75 dark:bg-white/[0.08] border border-gray-200/70 dark:border-white/10 flex items-center gap-1.5">
                                        <span className="w-2 h-2 rounded-full bg-[#007AFF] animate-bounce [animation-delay:-0.3s]" />
                                        <span className="w-2 h-2 rounded-full bg-[#007AFF] animate-bounce [animation-delay:-0.15s]" />
                                        <span className="w-2 h-2 rounded-full bg-[#007AFF] animate-bounce" />
                                    </div>
                                </div>
                            )}

                            {showQuickPrompts && (
                                <div className="pt-2 flex flex-wrap gap-1.5">
                                    {copy.prompts.map((prompt) => (
                                        <button
                                            key={prompt}
                                            type="button"
                                            onClick={() => sendMessage(prompt)}
                                            className="text-[12px] font-medium px-3 py-1.5 rounded-full bg-white/70 dark:bg-white/[0.07] hover:bg-[#007AFF]/10 dark:hover:bg-sky-500/20 text-[#1D1D1F] dark:text-gray-200 hover:text-[#007AFF] dark:hover:text-sky-300 border border-gray-200/80 dark:border-white/15 transition-colors cursor-pointer text-left"
                                        >
                                            {prompt}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Input Form */}
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                sendMessage();
                            }}
                            className="relative z-10 p-3 border-t border-gray-200/60 dark:border-white/10 flex items-center gap-2"
                        >
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={copy.placeholder}
                                disabled={isLoading}
                                maxLength={400}
                                className="flex-1 h-10 px-4 rounded-full bg-white/80 dark:bg-white/[0.07] border border-gray-200/80 dark:border-white/15 text-sm text-[#1D1D1F] dark:text-white placeholder:text-[#86868B] dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#007AFF] disabled:opacity-60"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || isLoading}
                                aria-label={copy.sendAria}
                                className="w-10 h-10 rounded-full bg-[#007AFF] hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center shadow-md shadow-blue-500/25 transition-all cursor-pointer flex-shrink-0"
                            >
                                <span className="material-symbols-outlined text-[19px]">send</span>
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
