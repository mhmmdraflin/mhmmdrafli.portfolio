import { useState } from 'react';
import projectsData from '../data/projects.json';
import webProjectsData from '../data/webProjects.json';
import { getAssetPath } from '../utils/assets';
import { useLang } from '../context/LanguageContext';
import translations from '../i18n/translations';

const resolveImagePath = (img) => {
    if (!img) return null;
    if (img.startsWith('http')) return img;
    const cleanImg = img.replace(/^(\/?assets\/images\/)/, '');
    return getAssetPath(`assets/images/${cleanImg}`);
};

function GitHubIcon() {
    return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
    );
}

function ProjectCard({ project, type, lang, onViewCaseStudy }) {
    const title = lang === 'id' ? (project.title_id || project.title) : (project.title_en || project.title);
    const description = lang === 'id' ? project.description_id : project.description_en;

    // Collect preview images
    const mobileImages = Array.isArray(project.images)
        ? project.images.map(resolveImagePath).filter(Boolean).slice(0, 3)
        : project.images
            ? [resolveImagePath(project.images)]
            : [];
    const webImage = resolveImagePath(project.image);

    const hasDistinctWebsite = project.liveDemo && project.liveDemo !== project.github;
    const hasGithub = Boolean(project.github);

    return (
        <article
            onClick={() => onViewCaseStudy && onViewCaseStudy(project)}
            onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && onViewCaseStudy) {
                    e.preventDefault();
                    onViewCaseStudy(project);
                }
            }}
            role="button"
            tabIndex={0}
            className="group liquid-glass-panel rounded-2xl hover:shadow-2xl hover:-translate-y-1 flex flex-col cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF]"
        >
            {/* Preview Media Area */}
            <div className="relative z-10 h-56 sm:h-64 w-full overflow-hidden bg-gradient-to-br from-slate-100/70 via-white/40 to-blue-50/40 dark:from-[#161923]/65 dark:via-[#0E1424]/50 dark:to-[#181D2B]/65 border-b border-white/50 dark:border-white/10">
                {type === 'web' && webImage ? (
                    <img
                        src={webImage}
                        alt={title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                ) : mobileImages.length > 0 ? (
                    <div className="w-full h-full flex items-end justify-center gap-3 px-6 pt-6 overflow-hidden">
                        {mobileImages.map((img, idx) => {
                            const isCenter = mobileImages.length === 3 ? idx === 1 : idx === 0;
                            return (
                                <div
                                    key={idx}
                                    className={`relative rounded-t-2xl overflow-hidden border-[3px] border-b-0 border-gray-900/90 dark:border-white/15 bg-black shadow-lg transition-transform duration-500 ease-out ${
                                        isCenter
                                            ? 'w-[36%] h-[92%] z-10 group-hover:-translate-y-1.5'
                                            : 'w-[31%] h-[82%] opacity-90 group-hover:-translate-y-0.5'
                                    }`}
                                >
                                    <img
                                        src={img}
                                        alt={`${title} preview ${idx + 1}`}
                                        className="w-full h-full object-cover object-top"
                                    />
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300 dark:text-white/20">
                        <span className="material-symbols-outlined text-5xl">
                            {type === 'web' ? 'laptop_mac' : 'smartphone'}
                        </span>
                    </div>
                )}

                {/* Floating Action Pills (Top-Right) */}
                {(hasDistinctWebsite || hasGithub) && (
                    <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
                        {hasDistinctWebsite && (
                            <a
                                href={project.liveDemo}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 hover:bg-black text-white text-[11px] font-medium backdrop-blur-md border border-white/15 transition-colors"
                            >
                                <span className="material-symbols-outlined text-[13px]">language</span>
                                Website
                            </a>
                        )}
                        {hasGithub && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 hover:bg-black text-white text-[11px] font-medium backdrop-blur-md border border-white/15 transition-colors"
                            >
                                <GitHubIcon />
                                Source
                            </a>
                        )}
                    </div>
                )}
            </div>

            {/* Card Info Body */}
            <div className="relative z-10 p-5 sm:p-6 flex flex-col flex-1">
                {/* Title Row + Corner Arrow */}
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-lg sm:text-xl font-bold text-[#1D1D1F] dark:text-white group-hover:text-[#007AFF] dark:group-hover:text-[#47A1FF] transition-colors truncate">
                                {title}
                            </h3>
                            {project.status && (
                                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 dark:bg-[#007AFF]/15 text-[#007AFF] dark:text-[#66B2FF] border border-blue-200/80 dark:border-[#007AFF]/30">
                                    {project.status}
                                </span>
                            )}
                        </div>
                        <p className="text-xs font-medium text-[#86868B] dark:text-gray-400 mt-0.5">
                            {project.year}
                        </p>
                    </div>

                    <span
                        className="w-8 h-8 rounded-full border border-gray-200 dark:border-white/15 flex items-center justify-center text-[#6E6E73] dark:text-gray-300 group-hover:bg-[#1D1D1F] group-hover:text-white group-hover:border-[#1D1D1F] dark:group-hover:bg-white dark:group-hover:text-[#1D1D1F] transition-all duration-200 flex-shrink-0"
                        aria-hidden="true"
                    >
                        <span className="material-symbols-outlined text-[16px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            arrow_outward
                        </span>
                    </span>
                </div>

                {/* Description */}
                <p className="text-sm text-[#6E6E73] dark:text-gray-400 leading-relaxed line-clamp-3 mt-3">
                    {description}
                </p>

                {/* Tech Stack Badges */}
                {project.techStack && project.techStack.length > 0 && (
                    <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                            <span
                                key={tech.name}
                                className="liquid-glass-chip px-2.5 py-1 text-[11px] font-medium rounded-md text-[#1D1D1F] dark:text-gray-200"
                            >
                                {tech.name}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </article>
    );
}

export default function ProjectsSection({ onViewCaseStudy }) {
    const projects = projectsData;
    const { lang } = useLang();
    const t = translations[lang];

    const [showAllMobile, setShowAllMobile] = useState(false);

    const [activeTab, setActiveTab] = useState(() => {
        if (typeof sessionStorage !== 'undefined') {
            return sessionStorage.getItem('projectsActiveTab') || 'phone';
        }
        return 'phone';
    });

    const changeTab = (tab) => {
        setActiveTab(tab);
        if (typeof sessionStorage !== 'undefined') {
            sessionStorage.setItem('projectsActiveTab', tab);
        }
    };

    if (projects.length === 0) {
        return (
            <div className="py-20 text-center text-red-400">
                <p>No projects found.</p>
            </div>
        );
    }

    const visibleMobileProjects = showAllMobile ? projects : projects.slice(0, 4);

    return (
        <section id="projects" className="py-12 md:py-20 px-6 relative z-10">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    <span className="text-[#007AFF] text-xs font-bold tracking-[0.2em] uppercase">
                        {t.projects.tagline}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-white mt-2 transition-colors duration-300">
                        {t.projects.heading}
                    </h2>
                    <p className="text-[#86868B] text-sm max-w-lg mx-auto mt-3 font-medium">
                        {t.projects.subtitle}
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex justify-center items-center gap-3 mb-10 md:mb-12">
                    <button
                        onClick={() => changeTab('phone')}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-300 cursor-pointer ${
                            activeTab === 'phone'
                                ? 'bg-[#007AFF] text-white shadow-md shadow-blue-500/25'
                                : 'liquid-glass-chip text-[#6E6E73] dark:text-gray-200'
                        }`}
                    >
                        <span className="material-symbols-outlined text-lg">smartphone</span>
                        Mobile
                    </button>
                    <button
                        onClick={() => changeTab('laptop')}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-300 cursor-pointer ${
                            activeTab === 'laptop'
                                ? 'bg-[#007AFF] text-white shadow-md shadow-blue-500/25'
                                : 'liquid-glass-chip text-[#6E6E73] dark:text-gray-200'
                        }`}
                    >
                        <span className="material-symbols-outlined text-lg">laptop_mac</span>
                        Web
                    </button>
                </div>

                {/* Projects Grid (2 Columns) */}
                {activeTab === 'phone' ? (
                    <div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {visibleMobileProjects.map((project) => (
                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                    type="mobile"
                                    lang={lang}
                                    onViewCaseStudy={onViewCaseStudy}
                                />
                            ))}
                        </div>

                        {projects.length > 4 && (
                            <div className="flex justify-center pt-10 md:pt-12">
                                <button
                                    onClick={() => {
                                        if (showAllMobile) {
                                            setShowAllMobile(false);
                                            const el = document.getElementById('projects');
                                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                                        } else {
                                            setShowAllMobile(true);
                                        }
                                    }}
                                    className="group liquid-glass-chip px-7 py-3 text-[#1D1D1F] dark:text-white rounded-full font-bold text-sm tracking-wide flex items-center gap-2 active:scale-[0.98] cursor-pointer"
                                >
                                    <span>{showAllMobile ? t.projects.showLess : t.projects.viewMore}</span>
                                    <span
                                        className={`material-symbols-outlined text-[20px] text-[#007AFF] transition-transform duration-300 ${
                                            showAllMobile ? 'rotate-180' : 'group-hover:translate-y-0.5'
                                        }`}
                                    >
                                        expand_more
                                    </span>
                                </button>
                            </div>
                        )}
                    </div>
                ) : webProjectsData.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {webProjectsData.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                type="web"
                                lang={lang}
                                onViewCaseStudy={onViewCaseStudy}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="py-20 text-center">
                        <div className="w-20 h-20 mx-auto mb-5 bg-[#007AFF]/10 rounded-full flex items-center justify-center">
                            <span className="material-symbols-outlined text-4xl text-[#007AFF]">construction</span>
                        </div>
                        <h3 className="text-2xl font-bold text-[#1D1D1F] dark:text-white mb-2">
                            {lang === 'id' ? 'Pengembangan Web Sedang Disiapkan' : 'Web Development Projects Coming Soon'}
                        </h3>
                        <p className="text-[#86868B] max-w-lg mx-auto text-sm">
                            {lang === 'id'
                                ? 'Saat ini, portofolio pengembangan web sedang dalam tahap penyempurnaan.'
                                : 'My web development portfolio is currently being refined.'}
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
