import React, { useEffect } from 'react';
import {
    Network,
    ShieldCheck,
    Link as LinkIcon,
    Globe2,
    Cpu,
    ArrowRightLeft,
    Database,
    Fingerprint,
    Lightbulb,
    ArrowRight,
    Server
} from 'lucide-react';

// --- Palet Warna ---
// Background: #1E2019 (Dark Charcoal/Green)
// Surface/Cards: #394032 (Dark Olive)
// Accent Muted: #587B7F (Muted Teal)
// Text Secondary: #8DAB7F (Sage Green)
// Accent Neon/Primary Text: #CFEE9E (Soft Neon Green)

export default function App() {
    // Inject Google Fonts for Space Grotesk (Titles) and Inter (Body)
    useEffect(() => {
        const link = document.createElement('link');
        link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=Space+Grotesk:wght@400;600;700&display=swap';
        link.rel = 'stylesheet';
        document.head.appendChild(link);

        // Smooth scrolling
        document.documentElement.style.scrollBehavior = 'smooth';

        return () => {
            document.head.removeChild(link);
            document.documentElement.style.scrollBehavior = 'auto';
        };
    }, []);

    return (
        <div className="bg-[#1E2019] text-gray-200 min-h-screen font-['Inter',sans-serif] selection:bg-[#CFEE9E] selection:text-[#1E2019]">
            <Navbar />
            <main>
                <HeroSection />
                <SovereigntySection />
                <LedgerSection />
                <ComparisonSection />
                <ParadigmSection />
                <FutureVisionSection />
                <ConclusionSection />
            </main>
            <Footer />
        </div>
    );
}

// --- Components ---

function Navbar() {
    return (
        <nav className="fixed w-full top-0 z-50 bg-[#1E2019]/80 backdrop-blur-md border-b border-[#394032]">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#CFEE9E]">
                    <Network className="w-6 h-6" />
                    <span className="font-['Space_Grotesk'] font-bold text-lg tracking-wide uppercase">Satoshi's Vision</span>
                </div>
                <div className="hidden md:flex gap-8 text-sm font-medium text-[#8DAB7F]">
                    <a href="#sovereignty" className="hover:text-[#CFEE9E] transition-colors">Kedaulatan</a>
                    <a href="#ledger" className="hover:text-[#CFEE9E] transition-colors">Buku Besar</a>
                    <a href="#utility" className="hover:text-[#CFEE9E] transition-colors">Utilitas</a>
                    <a href="#vision" className="hover:text-[#CFEE9E] transition-colors">Visi Masa Depan</a>
                </div>
            </div>
        </nav>
    );
}

function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Abstract Background Elements */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#587B7F]/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#394032]/30 rounded-full blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
                <div className="space-y-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#587B7F]/50 bg-[#394032]/30 text-[#8DAB7F] text-sm">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Manifesto Kepercayaan Digital</span>
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-['Space_Grotesk'] font-bold leading-tight text-white">
                        Konsep Ulang <br/>
                        <span className="text-[#CFEE9E]">Kepercayaan</span> di <br/>
                        Dunia Digital.
                    </h1>
                    <p className="text-lg text-[#8DAB7F] leading-relaxed max-w-lg font-light">
                        Bukan tentang harga atau spekulasi. Ini adalah tentang mengembalikan kedaulatan finansial, transparansi, dan desentralisasi kekuasaan melalui matematika dan jaringan terbuka.
                    </p>
                    <div className="pt-4">
                        <a href="#sovereignty" className="inline-flex items-center gap-3 px-6 py-3 bg-[#CFEE9E] text-[#1E2019] font-medium rounded-lg hover:bg-white transition-all duration-300">
                            Jelajahi Filosofinya
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                </div>

                {/* Hero Abstract Graphic */}
                <div className="relative h-[500px] flex items-center justify-center">
                    <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-4 opacity-20 animate-[pulse_4s_ease-in-out_infinite]">
                        {[...Array(9)].map((_, i) => (
                            <div key={i} className="border border-[#587B7F] rounded-lg"></div>
                        ))}
                    </div>
                    <div className="relative z-10 w-64 h-64 border border-[#8DAB7F] rounded-full flex items-center justify-center">
                        <div className="absolute w-full h-full animate-[spin_20s_linear_infinite] border-t-2 border-[#CFEE9E] rounded-full"></div>
                        <div className="w-48 h-48 bg-[#394032] rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(207,238,158,0.1)]">
                            <Network className="w-20 h-20 text-[#CFEE9E]" strokeWidth={1} />
                        </div>
                    </div>
                    {/* Decorative Nodes */}
                    <div className="absolute top-20 right-20 w-3 h-3 bg-[#CFEE9E] rounded-full shadow-[0_0_10px_#CFEE9E]"></div>
                    <div className="absolute bottom-32 left-10 w-2 h-2 bg-[#587B7F] rounded-full"></div>
                    <div className="absolute top-1/2 right-10 w-4 h-4 border border-[#8DAB7F] rounded-full"></div>
                </div>
            </div>
        </section>
    );
}

function SovereigntySection() {
    return (
        <section id="sovereignty" className="py-32 bg-[#1E2019]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    {/* Abstract P2P Graphic */}
                    <div className="order-2 lg:order-1 relative h-[400px] bg-[#394032]/20 rounded-2xl border border-[#394032] overflow-hidden group">
                        <div className="absolute inset-0 flex items-center justify-center gap-12 text-[#587B7F] group-hover:text-[#8DAB7F] transition-colors duration-500">
                            <div className="flex flex-col items-center gap-4 relative">
                                <div className="w-16 h-16 rounded-full bg-[#1E2019] border border-[#587B7F] flex items-center justify-center z-10 group-hover:border-[#CFEE9E] transition-colors">
                                    <Fingerprint className="w-6 h-6 text-[#CFEE9E]" />
                                </div>
                                <span className="text-xs tracking-widest uppercase">Alice</span>
                            </div>

                            <div className="flex-1 h-px bg-gradient-to-r from-[#587B7F] via-[#CFEE9E] to-[#587B7F] relative">
                                <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-[#1E2019] px-4 py-2 rounded-full border border-[#394032]">
                                    <ArrowRightLeft className="w-4 h-4 text-[#CFEE9E]" />
                                </div>
                            </div>

                            <div className="flex flex-col items-center gap-4 relative">
                                <div className="w-16 h-16 rounded-full bg-[#1E2019] border border-[#587B7F] flex items-center justify-center z-10 group-hover:border-[#CFEE9E] transition-colors">
                                    <Fingerprint className="w-6 h-6 text-[#CFEE9E]" />
                                </div>
                                <span className="text-xs tracking-widest uppercase">Bob</span>
                            </div>
                        </div>
                        <div className="absolute top-6 left-6 text-xs text-[#8DAB7F] font-mono opacity-50">
                            01 // PEER-TO-PEER NETWORK
                        </div>
                    </div>

                    <div className="order-1 lg:order-2 space-y-6">
                        <h2 className="text-3xl md:text-5xl font-['Space_Grotesk'] font-bold text-white leading-tight">
                            Kedaulatan <span className="text-[#587B7F]">Finansial.</span>
                        </h2>
                        <p className="text-[#8DAB7F] text-lg font-light leading-relaxed">
                            Visi awal dari inovasi ini adalah sistem uang elektronik yang murni <em>peer-to-peer</em>. Sebuah sistem yang memungkinkan transaksi daring dikirim langsung dari satu pihak ke pihak lain tanpa harus melalui lembaga keuangan.
                        </p>
                        <p className="text-[#8DAB7F] text-lg font-light leading-relaxed">
                            Ini bukan tentang penghindaran, melainkan tentang kepemilikan. Di dunia tradisional, uang Anda adalah entri di basis data bank. Dalam jaringan yang terdesentralisasi, Anda adalah bank Anda sendiri—memiliki kedaulatan penuh atas aset yang Anda miliki secara kriptografis.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

function LedgerSection() {
    const features = [
        {
            icon: <Database className="w-6 h-6 text-[#CFEE9E]" />,
            title: "Imutabilitas",
            desc: "Begitu data tercatat dalam sebuah blok, mustahil untuk diubah tanpa merusak seluruh jaringan secara matematis."
        },
        {
            icon: <Globe2 className="w-6 h-6 text-[#CFEE9E]" />,
            title: "Transparansi Terbuka",
            desc: "Setiap transaksi dapat diverifikasi oleh siapa saja, kapan saja. Ini adalah buku besar publik yang tidak bisa disembunyikan."
        },
        {
            icon: <ShieldCheck className="w-6 h-6 text-[#CFEE9E]" />,
            title: "Kepercayaan Kriptografis",
            desc: "Kita tidak lagi perlu mempercayai niat baik manusia atau institusi; kita menaruh kepercayaan pada matematika dan konsensus jaringan."
        }
    ];

    return (
        <section id="ledger" className="py-32 bg-[#1E2019] border-t border-[#394032]/30 relative">
            <div className="absolute left-0 top-0 w-1/3 h-full bg-gradient-to-r from-[#394032]/10 to-transparent pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
                    <h2 className="text-3xl md:text-5xl font-['Space_Grotesk'] font-bold text-white">
                        Buku Besar yang <span className="text-[#CFEE9E]">Jujur.</span>
                    </h2>
                    <p className="text-[#8DAB7F] text-lg font-light">
                        Blockchain pada intinya hanyalah sebuah struktur data. Namun sifat distribusinya menjadikannya penemuan paling penting sejak internet dalam hal pencatatan kebenaran.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((item, idx) => (
                        <div key={idx} className="bg-[#394032]/40 border border-[#587B7F]/30 p-8 rounded-2xl hover:border-[#CFEE9E]/50 transition-colors duration-300 group">
                            <div className="w-14 h-14 bg-[#1E2019] rounded-xl flex items-center justify-center border border-[#394032] mb-6 group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-['Space_Grotesk'] font-semibold text-white mb-4">{item.title}</h3>
                            <p className="text-[#8DAB7F] leading-relaxed font-light text-sm">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Abstract Blockchain visual */}
                <div className="mt-20 flex justify-center items-center gap-4 overflow-hidden py-10 opacity-60">
                    {[1, 2, 3, 4, 5].map((block) => (
                        <React.Fragment key={block}>
                            <div className="w-32 h-32 bg-[#1E2019] border-2 border-[#587B7F] rounded-lg flex flex-col justify-between p-3 flex-shrink-0 relative">
                                <div className="text-[10px] text-[#587B7F] font-mono">Block #{1024 + block}</div>
                                <div className="space-y-1">
                                    <div className="h-1 w-full bg-[#394032] rounded"></div>
                                    <div className="h-1 w-3/4 bg-[#394032] rounded"></div>
                                    <div className="h-1 w-5/6 bg-[#394032] rounded"></div>
                                </div>
                                <div className="text-[8px] text-[#8DAB7F] font-mono truncate">Hash: 0x{Math.random().toString(16).slice(2, 10)}...</div>
                            </div>
                            {block !== 5 && <LinkIcon className="w-6 h-6 text-[#CFEE9E] flex-shrink-0" />}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </section>
    );
}

function ComparisonSection() {
    return (
        <section id="utility" className="py-32 bg-[#394032]/10 border-y border-[#394032]/30">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-0 border border-[#587B7F]/30 rounded-3xl overflow-hidden">

                    {/* Spekulasi (The wrong focus) */}
                    <div className="p-12 lg:p-16 bg-[#1E2019] border-b lg:border-b-0 lg:border-r border-[#587B7F]/30 opacity-70 hover:opacity-100 transition-opacity">
                        <div className="mb-8 inline-flex px-4 py-1.5 rounded-full bg-red-900/20 text-red-400 text-xs tracking-widest font-mono uppercase border border-red-900/50">
                            Fokus Saat Ini
                        </div>
                        <h3 className="text-3xl font-['Space_Grotesk'] text-gray-400 mb-6 line-through decoration-red-900/50">
                            Spekulasi Harga
                        </h3>
                        <ul className="space-y-4 text-[#8DAB7F] font-light">
                            <li className="flex gap-3"><span className="text-red-900/80">✗</span> Diperlakukan layaknya tiket lotre.</li>
                            <li className="flex gap-3"><span className="text-red-900/80">✗</span> Obsesi pada grafik dan keuntungan fiat.</li>
                            <li className="flex gap-3"><span className="text-red-900/80">✗</span> Sentralisasi melalui bursa pertukaran (Exchange).</li>
                            <li className="flex gap-3"><span className="text-red-900/80">✗</span> Menghilangkan tujuan dasar desentralisasi.</li>
                        </ul>
                    </div>

                    {/* Utilitas (The true vision) */}
                    <div className="p-12 lg:p-16 bg-[#394032]/20 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#CFEE9E]/5 rounded-full blur-3xl group-hover:bg-[#CFEE9E]/10 transition-colors duration-700"></div>
                        <div className="mb-8 inline-flex px-4 py-1.5 rounded-full bg-[#CFEE9E]/10 text-[#CFEE9E] text-xs tracking-widest font-mono uppercase border border-[#CFEE9E]/30 shadow-[0_0_15px_rgba(207,238,158,0.2)]">
                            Visi Sebenarnya
                        </div>
                        <h3 className="text-3xl font-['Space_Grotesk'] text-white mb-6">
                            Utilitas Infrastruktur
                        </h3>
                        <ul className="space-y-4 text-[#8DAB7F] font-light relative z-10">
                            <li className="flex gap-3 items-start"><span className="text-[#CFEE9E]">✓</span> <span>Jaringan penyelesaian global tanpa gesekan.</span></li>
                            <li className="flex gap-3 items-start"><span className="text-[#CFEE9E]">✓</span> <span>Inklusi finansial untuk mereka yang tidak memiliki akses ke perbankan (Unbanked).</span></li>
                            <li className="flex gap-3 items-start"><span className="text-[#CFEE9E]">✓</span> <span>Protokol standar untuk transfer nilai, layaknya TCP/IP untuk transfer informasi.</span></li>
                            <li className="flex gap-3 items-start"><span className="text-[#CFEE9E]">✓</span> <span>Sistem tahan sensor yang melindungi hak asasi.</span></li>
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
}

function ParadigmSection() {
    return (
        <section className="py-32 bg-[#1E2019] relative">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <Lightbulb className="w-12 h-12 text-[#587B7F] mx-auto mb-8" />
                <h2 className="text-3xl md:text-5xl font-['Space_Grotesk'] font-bold text-white mb-8">
                    Pergeseran <span className="text-[#8DAB7F]">Paradigma.</span>
                </h2>
                <p className="text-xl text-[#8DAB7F] font-light leading-relaxed mb-12">
                    Masyarakat kita terlalu lama terjebak pada narasi <em>"Store of Value"</em> (Penyimpan Nilai) atau Emas Digital. Narasi ini membuat kita lupa bahwa inovasi sejati bukanlah pada kelangkaannya semata, melainkan pada kemampuannya untuk beroperasi sebagai jaringan fungsional tanpa administrator pusat.
                </p>
                <div className="h-px w-32 bg-[#394032] mx-auto"></div>
            </div>
        </section>
    );
}

function FutureVisionSection() {
    return (
        <section id="vision" className="py-32 bg-[#1E2019] border-t border-[#394032]/30">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-20 items-center">

                    <div className="space-y-8">
                        <h2 className="text-3xl md:text-5xl font-['Space_Grotesk'] font-bold text-white leading-tight">
                            Menuju Masa Depan yang <span className="text-[#CFEE9E]">Terdesentralisasi.</span>
                        </h2>
                        <p className="text-[#8DAB7F] text-lg font-light leading-relaxed">
                            Visi jangka panjang dari teknologi ini sangat sederhana: membuat transfer nilai menjadi sama mudahnya, murahnya, dan sebebasnya dengan mengirim sebuah pesan teks.
                        </p>

                        <div className="space-y-6 pt-6">
                            <div className="flex gap-4">
                                <div className="mt-1 bg-[#394032] p-2 rounded-lg text-[#CFEE9E] shrink-0">
                                    <Server className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold text-lg mb-1 font-['Space_Grotesk']">Operasi Node Ringan</h4>
                                    <p className="text-[#8DAB7F] text-sm font-light">Partisipasi dalam jaringan harus dapat dilakukan oleh siapa saja, hanya menggunakan ponsel pintar, tanpa memerlukan perangkat keras berat.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="mt-1 bg-[#394032] p-2 rounded-lg text-[#CFEE9E] shrink-0">
                                    <Globe2 className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold text-lg mb-1 font-['Space_Grotesk']">Ekonomi Tanpa Batas</h4>
                                    <p className="text-[#8DAB7F] text-sm font-light">Tidak ada lagi nilai tukar tidak masuk akal atau pembatasan remitansi geografis. Satu jaringan global untuk umat manusia.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Futuristic Abstract Visual */}
                    <div className="relative h-[450px] bg-gradient-to-br from-[#394032]/30 to-[#1E2019] rounded-3xl border border-[#587B7F]/40 flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(88,123,127,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(88,123,127,0.1)_1px,transparent_1px)] bg-[size:30px_30px] opacity-30"></div>

                        <div className="relative z-10 grid place-items-center">
                            {/* Center Node */}
                            <div className="w-24 h-24 bg-[#CFEE9E] rounded-full shadow-[0_0_80px_rgba(207,238,158,0.4)] flex items-center justify-center relative z-20">
                                <Cpu className="w-10 h-10 text-[#1E2019]" />
                            </div>

                            {/* Orbiting Elements using CSS */}
                            <div className="absolute w-64 h-64 border border-[#587B7F]/50 rounded-full animate-[spin_10s_linear_infinite]">
                                <div className="absolute top-0 left-1/2 w-4 h-4 bg-[#8DAB7F] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                            </div>
                            <div className="absolute w-96 h-96 border border-[#394032] rounded-full animate-[spin_15s_linear_infinite_reverse]">
                                <div className="absolute bottom-0 left-1/2 w-3 h-3 bg-[#CFEE9E] rounded-full -translate-x-1/2 translate-y-1/2 shadow-[0_0_15px_#CFEE9E]"></div>
                                <div className="absolute top-1/2 right-0 w-2 h-2 bg-[#587B7F] rounded-full translate-x-1/2 -translate-y-1/2"></div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

function ConclusionSection() {
    return (
        <section className="py-40 bg-[#CFEE9E] text-[#1E2019]">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-5xl font-['Space_Grotesk'] font-bold mb-10">
                    Sebuah Renungan.
                </h2>
                <blockquote className="text-xl md:text-3xl font-light leading-relaxed mb-12 italic">
                    "Menilai potensi blockchain murni dari pergerakan harga hariannya ibarat menilai masa depan internet di tahun 1995 hanya dari fluktuasi harga saham perusahaan kabel."
                </blockquote>
                <p className="text-lg md:text-xl font-medium text-[#394032]">
                    Ini bukan tentang memperdagangkan aset. Ini adalah penemuan teknologi untuk menciptakan infrastruktur sosial yang lebih transparan, jujur, dan adil.
                </p>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="bg-[#1E2019] py-12 border-t border-[#394032] text-center">
            <div className="max-w-7xl mx-auto px-6 flex flex-col items-center justify-center gap-6">
                <div className="flex items-center gap-2 text-[#587B7F]">
                    <Network className="w-5 h-5" />
                    <span className="font-['Space_Grotesk'] font-bold tracking-widest uppercase text-sm">Satoshi's Vision</span>
                </div>
                <p className="text-[#8DAB7F] text-sm font-light">
                    Membangun pemahaman. Mengutamakan utilitas. Merangkul desentralisasi.
                </p>
                <div className="text-[#394032] text-xs font-mono mt-8">
                    © {new Date().getFullYear()} Educational Purpose. No Financial Advice.
                </div>
            </div>
        </footer>
    );
}