const shell = "max-w-5xl mx-auto";

const sectionLine =
    "h-px flex-1 bg-gradient-to-r from-gray-200/80 to-transparent";

const card =
    "rounded-2xl border border-gray-200/70 bg-white/70 backdrop-blur shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md";

const miniCard =
    "rounded-2xl border border-gray-200/70 bg-white/60 backdrop-blur p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md";

const pill =
    "px-3 py-1 bg-gray-100/80 border border-gray-200/60 rounded-full transition-colors duration-200 hover:bg-gray-200/80";

const sectionTitle =
    "text-2xl font-semibold relative after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-[2px] after:bg-[#6BC4A6]";

export default function Home() {
    return (
        <main className="relative min-h-screen text-[#111827] px-6 md:px-16 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(107,196,166,0.14)_0%,rgba(255,255,255,0)_62%),linear-gradient(#ffffff,#f7f8fa)] overflow-hidden">
            {/* Hero arka planı (daha yumuşak & premium) */}
            <div className="pointer-events-none absolute -top-28 left-1/2 h-96 w-[46rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#6BC4A6]/18 via-[#6BC4A6]/8 to-transparent blur-3xl" />
            <div className="pointer-events-none absolute top-72 -right-24 h-72 w-72 rounded-full bg-black/10 blur-3xl" />

            {/* HERO */}
            <section className={`${shell} pt-24 pb-16`}>
                <h1 className="text-4xl md:text-5xl font-semibold mt-8 leading-tight tracking-tight">
                    Merhaba, ben <span className="text-[#6BC4A6]">Beyza İncehasan</span>. <br />
                    Yazılım Mühendisliği öğrencisiyim.
                </h1>

                <p className="text-lg text-gray-600 mt-6 leading-relaxed max-w-3xl">
                    Manisa Celal Bayar Üniversitesi Yazılım Mühendisliği 3. sınıf öğrencisiyim.
                    Veri odaklı projeler geliştiriyor; makine öğrenmesi, backend ve siber güvenlik alanlarında
                    kendimi geliştiriyorum.
                </p>

                <div className="flex flex-wrap gap-3 mt-10">
                    <a
                        href="#projects"
                        className="px-6 py-3 rounded-xl bg-[#6BC4A6] text-white font-medium hover:opacity-90 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                        Projelerim
                    </a>

                    <a
                        href="#contact"
                        className="px-6 py-3 rounded-xl border border-gray-300/80 bg-white/70 hover:bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                        İletişim
                    </a>

                    <a
                        href="https://github.com/beyzaincehasan"
                        target="_blank"
                        rel="noreferrer"
                        className="px-6 py-3 rounded-xl border border-gray-300/80 bg-white/70 hover:bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                        GitHub
                    </a>

                    <a
                        href="https://www.linkedin.com/in/beyza-incehasan-76335529a/"
                        target="_blank"
                        rel="noreferrer"
                        className="px-6 py-3 rounded-xl border border-gray-300/80 bg-white/70 hover:bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                        LinkedIn
                    </a>
                </div>
            </section>

            {/* ABOUT */}
            <section id="about" className={`${shell} py-16 border-t border-gray-200/70`}>
                <div className="flex items-center gap-4 mb-6">
                    <h2 className={sectionTitle}>Hakkımda</h2>
                    <div className={sectionLine} />
                </div>

                <p className="text-gray-600 leading-relaxed">
                    Manisa Celal Bayar Üniversitesi Yazılım Mühendisliği 3. sınıf öğrencisiyim.
                    Veri odaklı projelerde veri temizleme ve ön işleme, makine öğrenmesi modeli geliştirme
                    ve bu modelleri API üzerinden sunma süreçlerinde deneyim kazandım. Backend geliştirme
                    ve veritabanı tasarımının yanı sıra siber güvenlik alanına özel bir ilgim var.
                    Staj döneminde hem yazılım hem de siber güvenlik perspektifiyle gerçek projelerde katkı
                    sağlamayı hedefliyorum.
                </p>

                <div className="mt-8 grid sm:grid-cols-3 gap-4">
                    <div className={miniCard}>
                        <div className="text-sm text-gray-500">Odak Alanları</div>
                        <div className="font-medium mt-1">Siber Güvenlik • Veri • ML • Backend</div>
                    </div>

                    
                </div>
            </section>

            {/* PROJECTS */}
            <section id="projects" className={`${shell} py-16 border-t border-gray-200/70`}>
                <div className="flex items-center gap-4 mb-6">
                    <h2 className={sectionTitle}>Projeler</h2>
                    <div className={sectionLine} />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* TinyHouse */}
                    <div className={`${card} p-6`}>
                        <div className="flex items-start justify-between gap-4">
                            <h3 className="text-xl font-semibold">TinyHouse</h3>
                            <span className="text-xs px-3 py-1 rounded-full bg-[#EAF7F2]/80 text-[#1E6B55] border border-[#CFEFE3]">
                                Web App
                            </span>
                        </div>

                        <p className="text-gray-600 mt-3">
                            Tiny house arama, ilan yönetimi, rezervasyon ve yorum/puanlama özellikleri sunan modern kiralama platformu.
                        </p>

                        <div className="flex flex-wrap gap-2 text-sm mt-4">
                            {["Next.js", "React", "Tailwind", "ASP.NET Core Web API", "SQL Server", "ADO.NET"].map((t) => (
                                <span key={t} className={pill}>
                                    {t}
                                </span>
                            ))}
                        </div>

                        <div className="mt-5 flex gap-4">
                            <a
                                href="https://github.com/Sude2012/tinyhouse"
                                target="_blank"
                                rel="noreferrer"
                                className="text-[#6BC4A6] font-medium hover:underline"
                            >
                                GitHub →
                            </a>
                        </div>
                    </div>

                    {/* Kelime Ezberleme */}
                    <div className={`${card} p-6`}>
                        <div className="flex items-start justify-between gap-4">
                            <h3 className="text-xl font-semibold">Kelime Ezberleme</h3>
                            <span className="text-xs px-3 py-1 rounded-full bg-[#EEF2FF]/80 text-[#3730A3] border border-[#E0E7FF]">
                                Desktop
                            </span>
                        </div>

                        <p className="text-gray-600 mt-3">
                            Kelime ekleme/silme, quiz modülü ve istatistik ekranları içeren masaüstü kelime öğrenme uygulaması.
                        </p>

                        <div className="flex flex-wrap gap-2 text-sm mt-4">
                            {["C#", ".NET Framework", "Windows Forms", "SQL Server"].map((t) => (
                                <span key={t} className={pill}>
                                    {t}
                                </span>
                            ))}
                        </div>

                        <div className="mt-5 flex gap-4">
                            <a
                                href="https://github.com/beyzaincehasan/KelimeEzberleme"
                                target="_blank"
                                rel="noreferrer"
                                className="text-[#6BC4A6] font-medium hover:underline"
                            >
                                GitHub →
                            </a>
                        </div>
                    </div>

                    {/* Used Car Price Prediction */}
                    <div className={`${card} p-6`}>
                        <div className="flex items-start justify-between gap-4">
                            <h3 className="text-xl font-semibold">Used Car Price Prediction</h3>
                            <span className="text-xs px-3 py-1 rounded-full bg-[#FEF3C7]/80 text-[#92400E] border border-[#FDE68A]">
                                ML
                            </span>
                        </div>

                        <p className="text-gray-600 mt-3">
                            2.500 veriyle eğitilen regresyon modelleriyle ikinci el araç fiyat tahmini. Maksimum R²: 0.94.
                        </p>

                        <div className="flex flex-wrap gap-2 text-sm mt-4">
                            {["Python", "Scikit-learn", "Random Forest", "Gradient Boosting", "SOA", "ASP.NET / Node.js"].map((t) => (
                                <span key={t} className={pill}>
                                    {t}
                                </span>
                            ))}
                        </div>

                        <div className="mt-5 flex gap-4">
                            <a
                                href="https://github.com/Sude2012/used-car-price-prediction"
                                target="_blank"
                                rel="noreferrer"
                                className="text-[#6BC4A6] font-medium hover:underline"
                            >
                                GitHub →
                            </a>
                        </div>
                    </div>

                    {/* HUMAN_OR_AI */}
                    <div className={`${card} p-6`}>
                        <div className="flex items-start justify-between gap-4">
                            <h3 className="text-xl font-semibold">HUMAN_OR_AI</h3>
                            <span className="text-xs px-3 py-1 rounded-full bg-[#FCE7F3]/80 text-[#9D174D] border border-[#FBCFE8]">
                                NLP
                            </span>
                        </div>

                        <p className="text-gray-600 mt-3">
                            Metnin insan mı yoksa yapay zeka üretimi mi olduğunu sınıflandıran NLP tabanlı web uygulaması.
                        </p>

                        <div className="flex flex-wrap gap-2 text-sm mt-4">
                            {["Python", "TF-IDF", "Logistic Regression", "SVM", "Random Forest", "Flask"].map((t) => (
                                <span key={t} className={pill}>
                                    {t}
                                </span>
                            ))}
                        </div>

                        <div className="mt-5 flex gap-4">
                            <a
                                href="https://github.com/Sude2012/Human_or_AI"
                                target="_blank"
                                rel="noreferrer"
                                className="text-[#6BC4A6] font-medium hover:underline"
                            >
                                GitHub →
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* SKILLS */}
            <section id="skills" className={`${shell} py-16 border-t border-gray-200/70`}>
                <div className="flex items-center gap-4 mb-2">
                    <h2 className={sectionTitle}>Teknik Beceriler</h2>
                    <div className={sectionLine} />
                </div>
                <p className="text-gray-600 mb-8">
                    Yazılım geliştirme, makine öğrenmesi, veri ve frontend alanlarında kullandığım teknolojiler.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className={`${card} p-6`}>
                        <h3 className="text-lg font-semibold mb-3">Programlama & Backend</h3>
                        <div className="flex flex-wrap gap-2">
                            {["C#", "ASP.NET Core", "Python", "Node.js"].map((s) => (
                                <span key={s} className={`${pill} text-sm`}>
                                    {s}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className={`${card} p-6`}>
                        <h3 className="text-lg font-semibold mb-3">Makine Öğrenmesi & NLP</h3>
                        <div className="flex flex-wrap gap-2">
                            {[
                                "Makine Öğrenmesi",
                                "Doğal Dil İşleme (NLP)",
                                "Random Forest",
                                "Support Vector Machine (SVM)",
                                "Logistic Regression",
                                "TF-IDF",
                            ].map((s) => (
                                <span key={s} className={`${pill} text-sm`}>
                                    {s}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className={`${card} p-6`}>
                        <h3 className="text-lg font-semibold mb-3">Veritabanı & Veri</h3>
                        <div className="flex flex-wrap gap-2">
                            {[
                                "Microsoft SQL Server",
                                "OLTP Veritabanı Tasarımı",
                                "Veri Ambarı (Data Warehouse)",
                                "OLAP Küpü",
                            ].map((s) => (
                                <span key={s} className={`${pill} text-sm`}>
                                    {s}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className={`${card} p-6`}>
                        <h3 className="text-lg font-semibold mb-3">Frontend</h3>
                        <div className="flex flex-wrap gap-2">
                            {["React", "Next.js", "HTML", "CSS", "Tailwind CSS"].map((s) => (
                                <span key={s} className={`${pill} text-sm`}>
                                    {s}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className={`${card} p-6 md:col-span-2`}>
                        <h3 className="text-lg font-semibold mb-3">Araçlar & Teknolojiler</h3>
                        <div className="flex flex-wrap gap-2">
                            {["Git", "GitHub", "Visual Studio", "Visual Studio Code"].map((s) => (
                                <span key={s} className={`${pill} text-sm`}>
                                    {s}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* EDUCATION */}
            <section id="education" className={`${shell} py-16 border-t border-gray-200/70`}>
                <div className="flex items-center gap-4 mb-6">
                    <h2 className={sectionTitle}>Eğitim</h2>
                    <div className={sectionLine} />
                </div>

                <div className={`${card} p-6`}>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                            <h3 className="text-lg font-semibold">Manisa Celal Bayar Üniversitesi</h3>
                            <p className="text-gray-600">Yazılım Mühendisliği • Lisans</p>
                        </div>

                        <div className="text-sm text-gray-500">2023 – 2027</div>
                    </div>

                    <div className="mt-4 grid sm:grid-cols-4 gap-4">
                        <div className="bg-white/60 border border-gray-200/60 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                            <div className="text-sm text-gray-500">Sınıf</div>
                            <div className="font-medium mt-1">3. Sınıf</div>
                        </div>

                        <div className="bg-white/60 border border-gray-200/60 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                            <div className="text-sm text-gray-500">Bölüm</div>
                            <div className="font-medium mt-1">Yazılım Mühendisliği</div>
                        </div>

                        <div className="bg-white/60 border border-gray-200/60 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                            <div className="text-sm text-gray-500">GANO</div>
                            <div className="font-medium mt-1">3.69 / 4.00</div>
                        </div>

                       
                    </div>
                </div>
            </section>

            {/* CONTACT */}
            <section id="contact" className={`${shell} py-16 border-t border-gray-200/70`}>
                <div className="flex items-center gap-4 mb-6">
                    <h2 className={sectionTitle}>İletişim</h2>
                    <div className={sectionLine} />
                </div>

                <div className="grid sm:grid-cols-3 gap-6">
                    <div className={`${card} p-6`}>
                        <div className="text-sm text-gray-500">E-posta</div>
                        <a
                            href="mailto:beyzaincehasan@gmail.com"
                            className="font-medium mt-1 block text-[#6BC4A6] hover:underline"
                        >
                            beyzaincehasan@gmail.com
                        </a>
                    </div>

                    <div className={`${card} p-6`}>
                        <div className="text-sm text-gray-500">GitHub</div>
                        <a
                            href="https://github.com/beyzaincehasan"
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium mt-1 block text-[#6BC4A6] hover:underline"
                        >
                            github.com/beyzaincehasan
                        </a>
                    </div>

                    <div className={`${card} p-6`}>
                        <div className="text-sm text-gray-500">LinkedIn</div>
                        <a
                            href="https://www.linkedin.com/in/beyza-incehasan-76335529a/"
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium mt-1 block text-[#6BC4A6] hover:underline"
                        >
                            linkedin.com/in/beyza-incehasan
                        </a>
                    </div>
                </div>
            </section>

            <footer className={`${shell} pb-10 text-gray-500 text-sm`}>
                © {new Date().getFullYear()} Beyza — Portfolyo
            </footer>
        </main>
    );
}
