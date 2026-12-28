import { useState, useEffect, useMemo, useRef } from 'react';
import { useLang } from '../context/LanguageContext';
import translations from '../i18n/translations';
import { LiquidNavbar, NimbusIcons } from './ui/LiquidGlassNavbar';

const navKeys = [
    { id: 'home', key: 'home', icon: NimbusIcons.home, fx: 'glow' },
    { id: 'journey', key: 'journey', icon: NimbusIcons.journey, fx: 'wave' },
    { id: 'ecosystem', key: 'ecosystem', icon: NimbusIcons.ecosystem, fx: 'spin' },
    { id: 'certificates', key: 'certificates', icon: NimbusIcons.certificates, fx: 'pop' },
    { id: 'projects', key: 'projects', icon: NimbusIcons.projects, fx: 'plane' },
    { id: 'contact', key: 'contact', icon: NimbusIcons.contact, fx: 'drop' },
];

export function LanguageSwitcher() {
    const { lang, setLang } = useLang();
    return (
        <div className="flex items-center p-1 bg-white/15 dark:bg-[#0A1228]/30 backdrop-blur-md border border-white/40 dark:border-white/15 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),0_8px_24px_-10px_rgba(0,40,90,0.35)]">
            <button
                onClick={() => setLang('en')}
                aria-label="Switch to English language"
                title="English"
                className={`flex items-center justify-center min-w-[34px] h-7 px-2 rounded-full text-[10px] font-bold transition-all duration-200 cursor-pointer uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF] ${
                    lang === 'en'
                        ? 'text-[#1D1D1F] dark:text-white bg-white dark:bg-white/20 shadow-sm'
                        : 'text-[#6E6E73] dark:text-white/60 hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
            >
                en
            </button>
            <button
                onClick={() => setLang('id')}
                aria-label="Switch to Indonesian language"
                title="Indonesian"
                className={`flex items-center justify-center min-w-[34px] h-7 px-2 rounded-full text-[10px] font-bold transition-all duration-200 cursor-pointer uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF] ${
                    lang === 'id'
                        ? 'text-[#1D1D1F] dark:text-white bg-white dark:bg-white/20 shadow-sm'
                        : 'text-[#6E6E73] dark:text-white/60 hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
            >
                id
            </button>
        </div>
    );
}

export function ThemeToggle() {
    const [theme, setTheme] = useState(() => {
        if (typeof document !== 'undefined') {
            return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
        }
        return 'light';
    });

    const toggleTheme = (newTheme) => {
        setTheme(newTheme);
        if (newTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    return (
        <div className="flex items-center p-1 bg-white/15 dark:bg-[#0A1228]/30 backdrop-blur-md border border-white/40 dark:border-white/15 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),0_8px_24px_-10px_rgba(0,40,90,0.35)]">
            <button
                onClick={() => toggleTheme('light')}
                aria-label="Switch to light mode"
                title="Light Mode"
                className={`flex items-center justify-center w-7 h-7 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF] ${
                    theme === 'light'
                        ? 'text-[#1D1D1F] dark:text-white bg-white dark:bg-white/20 shadow-sm'
                        : 'text-[#6E6E73] dark:text-white/60 hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
            >
                <span className="material-symbols-outlined text-[15px]">light_mode</span>
            </button>
            <button
                onClick={() => toggleTheme('dark')}
                aria-label="Switch to dark mode"
                title="Dark Mode"
                className={`flex items-center justify-center w-7 h-7 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF] ${
                    theme === 'dark'
                        ? 'text-[#1D1D1F] dark:text-white bg-white dark:bg-white/20 shadow-sm'
                        : 'text-[#6E6E73] dark:text-white/60 hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
            >
                <span className="material-symbols-outlined text-[15px]">dark_mode</span>
            </button>
        </div>
    );
}

export default function Header() {
    const [activeNav, setActiveNav] = useState('home');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDark, setIsDark] = useState(() =>
        typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false
    );
    const clickScrollTimerRef = useRef(null);
    const { lang } = useLang();
    const t = translations[lang];

    // Sync LiquidNavbar tone with <html class="dark">
    useEffect(() => {
        const syncTheme = () => {
            setIsDark(document.documentElement.classList.contains('dark'));
        };
        syncTheme();
        const observer = new MutationObserver(syncTheme);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class'],
        });
        return () => observer.disconnect();
    }, []);

    // Scroll-spy for active section (handles short last section like Contact)
    useEffect(() => {
        const handleScroll = () => {
            if (clickScrollTimerRef.current) return;

            const scrollTop = window.scrollY;
            const viewportHeight = window.innerHeight;
            const docHeight = document.documentElement.scrollHeight;

            // If scrolled near the bottom of the page, always highlight the last section (Contact)
            if (scrollTop + viewportHeight >= docHeight - 60) {
                setActiveNav(navKeys[navKeys.length - 1].id);
                return;
            }

            // Use getBoundingClientRect for accurate positions regardless of relative ancestors
            const triggerLine = viewportHeight * 0.38;
            let matched = navKeys[0].id;
            for (let i = navKeys.length - 1; i >= 0; i--) {
                const section = document.getElementById(navKeys[i].id);
                if (section) {
                    const rect = section.getBoundingClientRect();
                    if (rect.top <= triggerLine) {
                        matched = navKeys[i].id;
                        break;
                    }
                }
            }
            setActiveNav(matched);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (clickScrollTimerRef.current) {
                clearTimeout(clickScrollTimerRef.current);
            }
        };
    }, []);

    const scrollToSection = (id) => {
        setActiveNav(id);
        if (clickScrollTimerRef.current) {
            clearTimeout(clickScrollTimerRef.current);
        }
        clickScrollTimerRef.current = setTimeout(() => {
            clickScrollTimerRef.current = null;
        }, 750);

        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const liquidItems = useMemo(
        () =>
            navKeys.map((item) => ({
                id: item.id,
                label: t.nav[item.key],
                icon: item.icon,
                fx: item.fx,
            })),
        [t]
    );

    const activeIndex = Math.max(
        0,
        navKeys.findIndex((item) => item.id === activeNav)
    );

    return (
        <header className="fixed top-0 left-0 w-full z-50 pointer-events-none">
            <div className="max-w-7xl mx-auto px-4 md:px-6 pt-3 pb-2 flex items-center justify-end md:grid md:grid-cols-[1fr_auto_1fr] gap-3">
                {/* Left spacer on desktop to keep LiquidNavbar perfectly centered */}
                <div className="hidden md:block" aria-hidden="true" />

                {/* Center: Liquid Glass Navbar (Desktop / Tablet) */}
                <div className="hidden md:flex justify-center pointer-events-auto">
                    <LiquidNavbar
                        items={liquidItems}
                        active={activeIndex}
                        tone={isDark ? 'dark' : 'light'}
                        sound={false}
                        onChange={(idx) => {
                            const target = navKeys[idx];
                            if (target) scrollToSection(target.id);
                        }}
                    />
                </div>

                {/* Right: Theme Toggle + Language Switcher + Mobile Menu */}
                <div className="pointer-events-auto flex items-center justify-end gap-2">
                    <ThemeToggle />
                    <LanguageSwitcher />
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-white/55 dark:bg-[#0A1228]/55 backdrop-blur-md border border-white/60 dark:border-white/15 shadow-sm text-gray-700 dark:text-gray-200 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF]"
                        aria-label="Toggle menu"
                    >
                        <span className="material-symbols-outlined text-xl">
                            {isMenuOpen ? 'close' : 'menu'}
                        </span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="pointer-events-auto mx-4 mt-1 rounded-3xl bg-white/85 dark:bg-[#0A1228]/90 backdrop-blur-xl border border-white/60 dark:border-white/15 shadow-[0_14px_40px_rgba(0,30,70,0.18)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.6)] md:hidden z-50 overflow-hidden">
                    <nav className="flex flex-col p-3 space-y-1">
                        {navKeys.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    scrollToSection(item.id);
                                    setIsMenuOpen(false);
                                }}
                                className={`flex items-center gap-3 px-4 py-3 text-left text-[15px] font-bold rounded-2xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF] ${
                                    activeNav === item.id
                                        ? 'bg-[#007AFF]/12 text-[#007AFF] dark:bg-[#007AFF]/25 dark:text-[#66B2FF]'
                                        : 'text-[#1D1D1F] dark:text-gray-200 hover:bg-gray-100/80 dark:hover:bg-white/10'
                                }`}
                            >
                                <span className="opacity-80">{item.icon}</span>
                                <span>{t.nav[item.key]}</span>
                            </button>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
}
