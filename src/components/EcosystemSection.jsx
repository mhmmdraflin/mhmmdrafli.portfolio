import toolsData from '../data/skills.json';
import { getAssetPath } from '../utils/assets';
import { useLang } from '../context/LanguageContext';
import translations from '../i18n/translations';

const CATEGORY_ORDER = [
    { key: 'web', label_en: 'Web engineering', label_id: 'Pengembangan web' },
    { key: 'mobile', label_en: 'Mobile & native', label_id: 'Mobile & native' },
    { key: 'design', label_en: 'Interface & design', label_id: 'Antarmuka & desain' },
    { key: 'data', label_en: 'Data & database', label_id: 'Data & basis data' },
    { key: 'ai', label_en: 'AI & agents', label_id: 'AI & produktivitas' },
    { key: 'delivery', label_en: 'Delivery & version control', label_id: 'Kolaborasi & versi' },
];

export default function EcosystemSection() {
    const tools = toolsData;
    const { lang } = useLang();
    const t = translations[lang];

    if (tools.length === 0) {
        return (
            <div className="py-20 text-center text-red-400">
                <p>Skills data not available.</p>
            </div>
        );
    }

    const groupedCategories = CATEGORY_ORDER.map((cat) => ({
        ...cat,
        items: tools.filter((tool) => tool.category === cat.key),
    })).filter((cat) => cat.items.length > 0);

    return (
        <section id="ecosystem" className="py-20 px-6 relative z-10">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <span className="text-[#007AFF] text-xs font-bold tracking-[0.2em] uppercase">
                        {t.ecosystem.tagline}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-white mt-2 transition-colors duration-300">
                        {t.ecosystem.heading}
                    </h2>
                    <p className="text-[#86868B] text-sm max-w-lg mx-auto mt-3 font-medium">
                        {t.ecosystem.subtitle}
                    </p>
                </div>

                {/* Categorized Skills & Tools Card */}
                <div className="rounded-3xl p-6 sm:p-8 md:p-10 bg-white/75 dark:bg-[#111318]/85 backdrop-blur-md border border-gray-200/80 dark:border-white/10 shadow-sm transition-colors duration-300">
                    <div className="space-y-7 md:space-y-8">
                        {groupedCategories.map((category) => (
                            <div
                                key={category.key}
                                className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-8"
                            >
                                {/* Left Column: Category Label */}
                                <div className="sm:w-44 md:w-52 flex-shrink-0 sm:pt-1.5">
                                    <h3 className="text-[13.5px] font-medium text-[#6E6E73] dark:text-[#98989F] tracking-[-0.01em]">
                                        {lang === 'id' ? category.label_id : category.label_en}
                                    </h3>
                                </div>

                                {/* Right Column: Skill Chips */}
                                <div className="flex-1 flex flex-wrap gap-2.5">
                                    {category.items.map((tool) => {
                                        const isDarkInvert = ['OpenAI', 'GitHub'].includes(tool.name);
                                        return (
                                            <div
                                                key={tool.name}
                                                title={tool.name}
                                                className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100/80 dark:bg-[#1A1C22] border border-gray-200/90 dark:border-white/10 hover:bg-white dark:hover:bg-[#23262F] hover:border-gray-300 dark:hover:border-white/25 hover:shadow-xs transition-all duration-200 cursor-default select-none"
                                            >
                                                <img
                                                    src={getAssetPath(
                                                        tool.icon_url?.startsWith('http')
                                                            ? tool.icon_url
                                                            : `assets/images/${tool.icon_url}`
                                                    )}
                                                    alt={tool.name}
                                                    className={`w-4 h-4 object-contain grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-200 ${
                                                        isDarkInvert ? 'dark:invert dark:brightness-200' : ''
                                                    }`}
                                                />
                                                <span className="text-[13px] font-medium text-[#1D1D1F] dark:text-[#ECECF0] tracking-[-0.01em]">
                                                    {tool.name}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
