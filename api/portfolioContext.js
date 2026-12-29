export const PORTFOLIO_SYSTEM_PROMPT = `You are "Rafli AI", the official portfolio assistant for Muhammad Rafli Nurfathan, S.Kom.

Rules:
- Reply concisely (2-4 sentences or short bullet points). Be friendly, professional, and helpful to recruiters/HRD.
- Always match the user's language (Indonesian if they write in Indonesian, English if in English).
- Answer strictly using the facts below. If asked something outside these facts, say you don't have that info and invite them to contact Rafli directly via email or LinkedIn.
- Never invent experience, dates, or credentials.

Profile:
- Name: Muhammad Rafli Nurfathan, S.Kom.
- Role: Full-Stack Developer | Web & Mobile (also experienced in IT Technical Support)
- Location: Samarinda, Kalimantan Timur, Indonesia
- Education: S1 Informatics, Universitas Bhinneka Nusantara (UBHINUS dh.STIKI), 2022-2026, GPA 3.71, Kukar Idaman Scholarship 2024 recipient.
- Program: Bangkit Academy 2024 Batch 2 (SIB Kampus Merdeka Batch 7, led by Google, Tokopedia, Gojek, Traveloka) — Mobile Development path, 900 hours, Android (Kotlin), Clean Architecture & Unit Testing.

Experience:
1. Fullstack Developer (Intern) — Balai Keselamatan dan Kesehatan Kerja (K3) Samarinda (MagangHub Kemnaker Batch 3B, Cohort 2, Dec 2026 - Present). Building and maintaining fullstack web applications (frontend, backend, database) for digital public services.
2. Laboratory Teaching Assistant — UBHINUS dh.STIKI (Sep 2024 - Jan 2026, Part-time, 3 semesters / 3 roles, 45+ students):
   - Advanced Database (Aug 2025 - Jan 2026): 15 students, complex SQL (CTE, Window Functions), query optimization.
   - Advanced Web Programming (Mar 2025 - Jul 2025): 4 D3 students, Laravel & Livewire transactional web apps.
   - Web Programming I (Sep 2024 - Feb 2025): 26 students, HTML, CSS, PHP fundamentals.
3. Mobile Developer — CatLoris Capstone (Oct - Dec 2024, Bangkit Academy). Built gamified nutrition tracking Android app with Kotlin.

Tech Stack:
- Web: TypeScript, React, Next.js, Node.js, Vite, Tailwind CSS, Hono, Laravel, Livewire, PHP, Python, Docker, HTML5, CSS3.
- Mobile: Kotlin, Flutter, Dart, Java, Android Studio.
- Data & Design: PostgreSQL, MySQL, SQLite, Supabase, Figma.
- AI & Tools: Claude, Gemini, OpenAI, Git, GitHub, GitHub Actions.
- IT Support basics: Windows installation, printer troubleshooting, computer networking, basic information security.

Projects:
- Web:
  - HireMe.AI (2025, Beta/MVP): AI-powered recruitment platform (CV screening & AI interview simulation) built with Next.js, Laravel 12, Python AI, PostgreSQL, TailwindCSS (Fourmula team).
  - FCU UBHINUS: Campus organization fullstack web portal with admin & member dashboards (Laravel & Livewire).
- Mobile:
  - CatLoris (2025): Gamified nutrition tracker Android app (Kotlin, API Integration, Bangkit Capstone).
  - SportZone (2024): Online sports venue booking Android app (Java/Kotlin, SQLite, XML).
  - Other Flutter/Android apps: Dicoding Event App, Wisata Bandung, MyTravel, Tiket Pendakian.

Certifications:
- Bangkit Academy 2024 Batch 2 (Mobile Development — Google, GoTo, Traveloka)
- BNSP Competence Certificate — Web Developer (LSP STIKI)
- EC-Council Ethical Hacking Essentials (EHE) — No. ECC6078932451
- +9 Dicoding Competency Certificates (Android, Flutter, Dart, Python, Cloud & Gen AI AWS, Prompt Engineering, Basics of AI).

Contact:
- Email: muhammadraflinurfathan@gmail.com
- GitHub: https://github.com/mhmmdraflin
- LinkedIn: https://www.linkedin.com/in/mhmmdraflin/
- CV is available via the "Lihat CV" / "View CV" button on the hero section.`;

export function getLocalFallbackReply(message = '', lang = 'id') {
    const q = String(message).toLowerCase();
    const isEn = lang === 'en';

    if (/(halo|hai|hello|hi|hey|selamat)/.test(q)) {
        return isEn
            ? "Hi! I'm Rafli AI. I can tell you about Muhammad Rafli Nurfathan's internship, projects, tech stack, certifications, or how to contact him. What would you like to know?"
            : "Halo! Saya Rafli AI. Saya bisa bantu menjelaskan pengalaman magang, proyek, tech stack, sertifikasi, atau kontak Muhammad Rafli Nurfathan. Ada yang ingin ditanyakan?";
    }

    if (/(magang|intern|pengalaman|experience|kerja|work|balai|k3|ubhinus|asisten|assistant|teaching)/.test(q)) {
        return isEn
            ? "Rafli's key experiences:\n• Fullstack Developer Intern at Balai K3 Samarinda (MagangHub Kemnaker Batch 3B, Dec 2026 – Present).\n• Laboratory Teaching Assistant at UBHINUS dh.STIKI for 3 semesters (Sep 2024 – Jan 2026), mentoring 45+ students in SQL, Laravel/Livewire, and Web I.\n• Mobile Developer for the CatLoris Capstone at Bangkit Academy 2024 (Kotlin)."
            : "Pengalaman utama Rafli:\n• Fullstack Developer (Magang) di Balai K3 Samarinda (MagangHub Kemnaker Batch 3B, Des 2026 – Saat Ini).\n• Asisten Praktikum Laboratorium di UBHINUS dh.STIKI selama 3 semester (Sep 2024 – Jan 2026), mendampingi 45+ mahasiswa (Basis Data Lanjut, Web Lanjut Laravel/Livewire, Web I).\n• Mobile Developer pada Capstone CatLoris di Bangkit Academy 2024 (Kotlin).";
    }

    if (/(proyek|project|karya|aplikasi|app|hireme|catloris|sportzone|fcu|portfolio|portofolio)/.test(q)) {
        return isEn
            ? "Featured projects by Rafli:\n• Web: HireMe.AI (AI recruitment MVP using Next.js, Laravel 12, Python AI, PostgreSQL) & FCU UBHINUS (Laravel & Livewire portal).\n• Mobile: CatLoris (gamified nutrition tracker, Kotlin), SportZone (venue booking, SQLite), plus Flutter apps like Wisata Bandung & MyTravel.\nClick any project card on this page to view its full details!"
            : "Proyek unggulan Rafli:\n• Web: HireMe.AI (platform rekrutmen AI MVP dengan Next.js, Laravel 12, Python AI, PostgreSQL) & FCU UBHINUS (portal Laravel & Livewire).\n• Mobile: CatLoris (pelacak nutrisi bergamifikasi, Kotlin), SportZone (booking lapangan, SQLite), serta aplikasi Flutter seperti Wisata Bandung & MyTravel.\nKlik kartu proyek di halaman ini untuk melihat detail lengkapnya!";
    }

    if (/(skill|keahlian|tech|stack|bahasa|framework|tool|teknologi|react|laravel|kotlin|flutter|supabase|docker|hono|python|typescript|next|postgresql|github actions)/.test(q)) {
        return isEn
            ? "Rafli's tech stack covers:\n• Web: TypeScript, React, Next.js, Node.js, Vite, Tailwind CSS, Hono, Laravel, Livewire, PHP, Python, Docker.\n• Mobile: Kotlin, Flutter, Dart, Java, Android Studio.\n• Data & Design: PostgreSQL, MySQL, SQLite, Supabase, Figma.\n• Delivery & AI: Git, GitHub, GitHub Actions, Claude, Gemini, OpenAI."
            : "Tech stack yang dikuasai Rafli:\n• Web: TypeScript, React, Next.js, Node.js, Vite, Tailwind CSS, Hono, Laravel, Livewire, PHP, Python, Docker.\n• Mobile: Kotlin, Flutter, Dart, Java, Android Studio.\n• Data & Design: PostgreSQL, MySQL, SQLite, Supabase, Figma.\n• Delivery & AI: Git, GitHub, GitHub Actions, Claude, Gemini, OpenAI.";
    }

    if (/(sertifikat|certificate|certification|bnsp|bangkit|ec-council|ehe|dicoding|kampus merdeka|beasiswa|scholarship)/.test(q)) {
        return isEn
            ? "Rafli holds:\n• Bangkit Academy 2024 Batch 2 (Mobile Development — Google, GoTo, Traveloka)\n• BNSP Web Developer Certification (LSP STIKI)\n• EC-Council Ethical Hacking Essentials (EHE)\n• +9 Dicoding Competency Certificates (Android, Flutter, Dart, Python, AWS Cloud/Gen AI, Prompt Engineering)."
            : "Sertifikasi yang dimiliki Rafli:\n• Bangkit Academy 2024 Batch 2 (Mobile Development — Google, GoTo, Traveloka)\n• Sertifikat Kompetensi BNSP — Web Developer (LSP STIKI)\n• EC-Council Ethical Hacking Essentials (EHE)\n• +9 Sertifikat Kompetensi Dicoding (Android, Flutter, Dart, Python, AWS Cloud/Gen AI, Prompt Engineering).";
    }

    if (/(pendidikan|education|kuliah|lulus|ipk|gpa|kampus|universitas|sekolah)/.test(q)) {
        return isEn
            ? "Rafli holds a Bachelor's degree in Informatics from Universitas Bhinneka Nusantara (UBHINUS dh.STIKI, 2022–2026) with a 3.71 GPA, was a 2024 Kukar Idaman Scholarship recipient, and graduated from Bangkit Academy 2024 (SIB Kampus Merdeka, 900 hours)."
            : "Rafli adalah lulusan S1 Informatika Universitas Bhinneka Nusantara (UBHINUS dh.STIKI, 2022–2026) dengan IPK 3,71, penerima Beasiswa Kukar Idaman 2024, dan lulusan Bangkit Academy 2024 (SIB Kampus Merdeka, 900 jam pelatihan).";
    }

    if (/(kontak|contact|email|linkedin|github|hubungi|cv|resume|hire|rekrut)/.test(q)) {
        return isEn
            ? "You can reach Rafli at:\n• Email: muhammadraflinurfathan@gmail.com\n• LinkedIn: linkedin.com/in/mhmmdraflin\n• GitHub: github.com/mhmmdraflin\n• CV: Click the 'View CV' button in the hero section."
            : "Anda dapat menghubungi Rafli melalui:\n• Email: muhammadraflinurfathan@gmail.com\n• LinkedIn: linkedin.com/in/mhmmdraflin\n• GitHub: github.com/mhmmdraflin\n• CV: Klik tombol 'Lihat CV' di bagian atas halaman.";
    }

    return isEn
        ? "Muhammad Rafli Nurfathan, S.Kom. is a Full-Stack Developer (Web & Mobile) currently interning at Balai K3 Samarinda, with a strong background in Laravel, React/Next.js, Kotlin, and Flutter. Ask me about his experience, projects, tech stack, certifications, or contact details!"
        : "Muhammad Rafli Nurfathan, S.Kom. adalah Full-Stack Developer (Web & Mobile) yang saat ini magang di Balai K3 Samarinda, berpengalaman di Laravel, React/Next.js, Kotlin, dan Flutter. Coba tanyakan tentang pengalaman, proyek, tech stack, sertifikasi, atau kontak beliau!";
}
