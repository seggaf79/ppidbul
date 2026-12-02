import React, { useState, useEffect } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { useAppearance } from '@/hooks/use-appearance';

interface NewsItem {
    id: number;
    title: string;
    slug: string;
    content: string;
    thumbnail: string | null;
    published_at: string;
    author?: {
        name: string;
    };
}

interface SlideItem {
    id: number;
    image_path: string;
    title: string;
    description: string | null;
    button_text: string | null;
    button_link: string | null;
    sort_order: number;
    is_active: boolean;
}

interface DIPItem {
    id: number;
    opd: string;
    info_summary: string;
    info_type: string;
    managing_officer: string;
    responsible_person: string;
    creation_place_time: string;
    available_format: string;
    retention_period: string;
    document_path: string | null;
    year: number;
    created_at: string;
}

interface FaqItem {
    id: number;
    question: string;
    answer: string;
    sort_order: number;
    is_published: boolean;
}

interface ServiceStats {
    total: number;
    diterima: number;
    proses: number;
    selesai: number;
    ditolak: number;
    totalDip: number;
}

const LOGO_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsbuVsZEx4x8_In9O-Cs1RTugeXMqHxLiHCtzz1wJRvSBE7vKn7qbXJCW4xmh5rY0786eDjkoLYvm_sZSBFT7xKzlvjVCPijzT4W6qcWxkDiBTbpxMSYJaEvAg5vgDnv5Mqy40FX25GfoS0sBJEKqa7r7I_JfLxHxp9eqtE_kJpZlls8d67HafiQLnFLUR5sVnG1EWME0dJOYV0T3Lh4Sjd-0y_h98oU6hvJCYcVY8nHrhM8VswEawNPmmq0gygH89JN0a4VjPTnY';

export default function Welcome({
    latestNews = [],
    slides = [],
    latestDip = [],
    faqs = [],
    stats = { total: 0, diterima: 0, proses: 0, selesai: 0, ditolak: 0, totalDip: 0 }
}: {
    latestNews: NewsItem[];
    slides: SlideItem[];
    latestDip: DIPItem[];
    faqs: FaqItem[];
    stats: ServiceStats;
}) {
    const { menuItems = [], footerMenuItems = [], requestMenuItems = [], auth } = usePage().props as any;
    const { appearance, updateAppearance } = useAppearance();
    const [currentSlide, setCurrentSlide] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [mobileOpen, setMobileOpen] = useState(false);

    // Dynamic fallbacks for slides
    const defaultSlides = [
        {
            image: '/images/slider_transparency.png',
            title: 'Transparansi & Keterbukaan Informasi Publik',
            description: 'PPID Kabupaten Bulungan berkomitmen penuh memberikan kemudahan akses informasi publik bagi seluruh elemen masyarakat secara cepat, tepat, dan efisien.',
            buttonText: 'Pelajari Selengkapnya',
            buttonLink: '#faq-section',
        },
        {
            image: '/images/slider_digital_service.png',
            title: 'Layanan Permohonan Informasi Digital',
            description: 'Ajukan permohonan informasi publik secara mandiri atau lacak status pengajuan Anda secara online dengan mudah, transparan, dan terukur.',
            buttonText: 'Ajukan Permohonan',
            buttonLink: '/permohonan/baru',
        },
        {
            image: '/images/slider_public_transparency.png',
            title: 'Kolaborasi Aktif Mewujudkan Good Governance',
            description: 'Kami membuka ruang seluas-luasnya bagi masyarakat untuk berpartisipasi aktif dalam pengawasan informasi guna membangun Kabupaten Bulungan yang lebih transparan.',
            buttonText: 'Daftar Informasi Publik',
            buttonLink: '#dip-section',
        }
    ];

    const activeSlides = slides.length > 0
        ? slides.map(s => ({
            image: s.image_path,
            title: s.title,
            description: s.description || '',
            buttonText: s.button_text || '',
            buttonLink: s.button_link || '',
          }))
        : defaultSlides;

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % activeSlides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [activeSlides.length]);

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % activeSlides.length);
    };

    const toggleTheme = () => {
        updateAppearance(appearance === 'light' ? 'dark' : 'light');
    };

    // Bento grids action helper
    const handleBentoClick = (type: string) => {
        setSearchQuery(type);
        document.getElementById('dip-section')?.scrollIntoView({ behavior: 'smooth' });
    };

    // Client-side filtering of DIP based on query
    const filteredDip = searchQuery.trim() !== ''
        ? latestDip.filter(item => 
            item.info_summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.info_type.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.opd.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.year.toString().includes(searchQuery)
          )
        : latestDip;

    const displayStats = {
        total:    stats.total    ?? 0,
        diterima: stats.diterima ?? 0,
        proses:   stats.proses   ?? 0,
        selesai:  stats.selesai  ?? 0,
        ditolak:  stats.ditolak  ?? 0,
        totalDip: stats.totalDip ?? 0,
    };

    // Dynamic fallbacks for FAQs
    const defaultFaqs = [
        {
            question: 'Bagaimana cara mengajukan permohonan?',
            answer: 'Anda dapat mengajukan permohonan secara online melalui tombol "Ajukan Permohonan" di website ini atau datang langsung ke kantor PPID Bulungan dengan membawa identitas diri (KTP) dan mengisi formulir yang disediakan.'
        },
        {
            question: 'Berapa lama waktu proses?',
            answer: 'Proses permohonan informasi dilakukan paling lambat 10 (sepuluh) hari kerja sejak diterimanya permintaan. PPID dapat memperpanjang waktu paling lambat 7 (tujuh) hari kerja berikutnya dengan memberikan alasan secara tertulis.'
        },
        {
            question: 'Apakah ada biaya?',
            answer: 'Pelayanan informasi publik di PPID Kabupaten Bulungan tidak dipungut biaya (gratis). Namun, jika pemohon memerlukan penggandaan dokumen (fotokopi) atau pengiriman melalui kurir, biaya tersebut ditanggung oleh pemohon informasi.'
        },
        {
            question: 'Apa yang dilakukan jika permohonan ditolak?',
            answer: 'Jika permohonan Anda ditolak, PPID akan memberikan alasan penolakan secara tertulis. Anda berhak mengajukan keberatan kepada Atasan PPID dalam jangka waktu paling lambat 30 (tiga puluh) hari kerja sejak alasan penolakan diterima.'
        }
    ];

    const displayFaqs = faqs.length > 0
        ? faqs.map(f => ({ question: f.question, answer: f.answer }))
        : defaultFaqs;

    const activeMenuItems = menuItems.length > 0
        ? menuItems.map((item: any) => ({
            id: item.id,
            title: item.title,
            url: item.url,
            children: item.children || [],
            active: false
          }))
        : [
            { id: 1, title: 'Informasi Berkala', url: '/dip/berkala', children: [] },
            { id: 2, title: 'Informasi Serta Merta', url: '/dip/serta-merta', children: [] },
            { id: 3, title: 'Informasi Setiap Saat', url: '/dip/setiap-saat', children: [] }
          ];

    const activeFooterMenuItems = footerMenuItems.length > 0
        ? footerMenuItems
        : [
            { id: 1, title: 'Tanya Jawab (FAQ)', url: '/faq' },
            { id: 2, title: 'Berita & Pengumuman', url: '/berita' },
            { id: 3, title: 'Form Permohonan Informasi', url: '/permohonan/baru' },
          ];

    const defaultRequestMenuItems = [
        { id: 1, title: 'Ajukan Permohonan', url: '/permohonan/baru', is_button: true },
        { id: 2, title: 'Tata Cara Permohonan Informasi', url: '/halaman/tata-cara-permohonan-informasi', is_button: false },
        { id: 3, title: 'Cek Status Permohonan Informasi', url: '/permohonan/lacak', is_button: false },
        { id: 4, title: 'Tata Cara Pengajuan Keberatan', url: '/halaman/tata-cara-pengajuan-keberatan', is_button: false },
        { id: 5, title: 'Ajukan Keberatan', url: '/keberatan/baru', is_button: false },
        { id: 6, title: 'Cek Status Pengajuan Keberatan', url: '/keberatan/lacak', is_button: false },
    ];

    const activeRequestMenuItems = requestMenuItems.length > 0
        ? requestMenuItems
        : defaultRequestMenuItems;

    const buttonItem = activeRequestMenuItems.find((item: any) => item.is_button);
    const listItems = activeRequestMenuItems.filter((item: any) => !item.is_button);

    const stripHtml = (html: string) => {
        const text = html.replace(/<[^>]*>?/gm, ' ');
        return text.length > 100 ? text.substring(0, 100) + '...' : text;
    };

    return (
        <div className="bg-background text-on-background font-body-md overflow-x-hidden min-h-screen flex flex-col justify-between transition-colors duration-200">
            <Head title="PPID Kabupaten Bulungan - Transparansi Informasi untuk Rakyat" />

            {/* TopNavBar */}
            <header className="bg-surface dark:bg-inverse-surface border-b border-outline-variant dark:border-outline fixed top-0 left-0 right-0 z-50 transition-colors duration-200">
                <div className="flex justify-between items-center w-full px-margin-desktop max-w-container-max mx-auto h-20">
                    
                    {/* Brand Section */}
                    <Link href="/" className="flex items-center gap-3 shrink-0">
                        <img alt="Logo PPID" className="h-12 w-auto" src="/logo.png" />
                    </Link>

                    {/* Navigation Menu */}
                    <nav className="hidden md:flex items-center gap-8">
                        {activeMenuItems.map((item: any) => {
                            const hasChildren = item.children && item.children.length > 0;
                            if (hasChildren) {
                                return (
                                    <div key={item.id} className="relative group py-2">
                                        <button className="flex items-center gap-0.5 text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors font-body-md text-body-md font-semibold focus:outline-none">
                                            {item.title}
                                            <span className="material-symbols-outlined text-[16px] transition-transform duration-200 group-hover:rotate-180 select-none">expand_more</span>
                                        </button>
                                        
                                        {/* Dropdown Card Wrapper */}
                                        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-48 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-50">
                                            <div className="rounded-xl border border-outline-variant bg-surface dark:bg-slate-900 p-2 shadow-lg">
                                                {item.children.map((child: any) => (
                                                    <Link
                                                        key={child.id}
                                                        href={child.url}
                                                        className="block rounded-lg px-4 py-2 text-xs font-semibold text-on-surface-variant hover:text-primary hover:bg-surface-container-low dark:hover:bg-slate-800 transition-colors"
                                                    >
                                                        {child.title}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                );
                            }

                            if (item.actionType) {
                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => handleBentoClick(item.actionType)}
                                        className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors font-body-md text-body-md font-semibold focus:outline-none"
                                    >
                                        {item.title}
                                    </button>
                                );
                            }

                            return (
                                <Link
                                    key={item.id}
                                    href={item.url}
                                    className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors font-body-md text-body-md font-semibold"
                                >
                                    {item.title}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Right side controls */}
                    <div className="flex items-center gap-4">
                        {/* Theme Toggle Button */}
                        <button 
                            onClick={toggleTheme}
                            className="p-2 hover:bg-surface-container rounded-full transition-all focus:outline-none"
                            title="Ubah Tema"
                        >
                            <span className="material-symbols-outlined text-primary">
                                {appearance === 'light' ? 'dark_mode' : 'light_mode'}
                            </span>
                        </button>


                        {/* Mobile Menu trigger */}
                        <button 
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden p-2 text-primary"
                        >
                            <span className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                {mobileOpen && (
                    <div className="md:hidden border-t border-outline-variant dark:border-outline bg-surface dark:bg-inverse-surface px-margin-mobile py-4 space-y-3 transition-colors">
                        <div className="flex flex-col gap-2.5">
                            {activeMenuItems.map((item: any) => {
                                const hasChildren = item.children && item.children.length > 0;
                                return (
                                    <div key={item.id} className="space-y-1">
                                        {hasChildren ? (
                                            <>
                                                <div className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-emerald-400 py-1.5 mt-2 select-none">
                                                    {item.title}
                                                </div>
                                                <div className="pl-3 border-l border-outline-variant/80 dark:border-slate-800 space-y-2 flex flex-col">
                                                    {item.children.map((child: any) => (
                                                        <Link
                                                            key={child.id}
                                                            href={child.url}
                                                            onClick={() => setMobileOpen(false)}
                                                            className="text-sm font-semibold text-on-surface-variant hover:text-primary dark:text-surface-variant dark:hover:text-inverse-primary py-0.5"
                                                        >
                                                            {child.title}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </>
                                        ) : item.actionType ? (
                                            <button
                                                onClick={() => {
                                                    setMobileOpen(false);
                                                    handleBentoClick(item.actionType);
                                                }}
                                                className="text-sm font-semibold text-on-surface-variant hover:text-primary dark:text-surface-variant dark:hover:text-inverse-primary py-1 text-left focus:outline-none"
                                            >
                                                {item.title}
                                            </button>
                                        ) : (
                                            <Link
                                                key={item.id}
                                                href={item.url}
                                                onClick={() => setMobileOpen(false)}
                                                className="text-sm font-semibold text-on-surface-variant hover:text-primary dark:text-surface-variant dark:hover:text-inverse-primary py-1 block"
                                            >
                                                {item.title}
                                            </Link>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                    </div>
                )}
            </header>

            <main className="mt-20 flex-grow">
                {/* Hero Section: Search-Centric Slider */}
                <section className="hero-pattern pt-20 pb-24 px-margin-mobile md:px-margin-desktop relative overflow-hidden select-none">
                    
                    {/* Crossfading Background Slides */}
                    {activeSlides.map((slide, idx) => (
                        <div
                            key={idx}
                            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out z-0 ${
                                idx === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                            }`}
                            style={{
                                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.65)), url('${slide.image}')`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                            }}
                        />
                    ))}

                    <div className="max-w-4xl mx-auto text-center relative z-10 py-4">
                        <span className="font-label-md text-label-md uppercase tracking-widest mb-4 block text-secondary-fixed">
                            Pemerintah Kabupaten Bulungan
                        </span>
                        
                        <h1 className="font-display-lg text-display-lg md:text-display-lg mb-8 leading-tight text-white min-h-[112px] flex items-center justify-center">
                            {activeSlides[currentSlide].title}
                        </h1>

                        {/* Search Bar */}
                        <div className="relative max-w-2xl mx-auto group">
                            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                                <span className="material-symbols-outlined text-secondary text-2xl" data-weight="fill">search</span>
                            </div>
                            <input
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                className="w-full pl-16 pr-32 py-6 bg-surface-container-lowest dark:bg-slate-900 border-2 border-outline-variant dark:border-slate-800 focus:border-primary focus:ring-0 rounded-xl shadow-xl transition-all text-body-lg font-body-lg dark:text-white"
                                placeholder="Cari Informasi Publik Bulungan..."
                                type="text"
                            />
                            <button 
                                onClick={() => document.getElementById('dip-section')?.scrollIntoView({ behavior: 'smooth' })}
                                className="absolute right-3 inset-y-3 px-6 bg-primary text-on-primary rounded-lg font-label-md hover:bg-primary-container transition-all active:scale-95"
                            >
                                CARI
                            </button>
                        </div>


                    </div>

                    {/* Manual Navigation Controls */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all focus:outline-none hidden md:block"
                        title="Slide Sebelumnya"
                    >
                        <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all focus:outline-none hidden md:block"
                        title="Slide Berikutnya"
                    >
                        <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                </section>

                {/* Featured Bento & Sidebar Grid */}
                <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
                        
                        {/* Quick Links Bento Box Grid */}
                        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-gutter">
                            
                            {/* Bento Item 1 */}
                            <Link 
                                href="/dip/berkala"
                                className="md:col-span-2 bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 p-8 rounded-xl hover:border-primary dark:hover:border-emerald-500 transition-all group block cursor-pointer"
                            >
                                <div className="flex items-start justify-between mb-6">
                                    <div className="p-3 bg-primary-fixed rounded-lg text-primary">
                                        <span className="material-symbols-outlined text-3xl">calendar_month</span>
                                    </div>
                                    <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">arrow_outward</span>
                                </div>
                                <h3 className="font-headline-md text-headline-md text-primary mb-2">Informasi Berkala</h3>
                                <p className="text-on-surface-variant dark:text-slate-300 font-body-md">
                                    Akses dokumen yang wajib disediakan dan diumumkan secara berkala seperti laporan tahunan, rencana kerja anggaran, dan rencana strategis dinas.
                                </p>
                            </Link>

                            {/* Bento Item 2 */}
                            <Link 
                                href="/dip/serta-merta"
                                className="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 p-8 rounded-xl hover:border-primary dark:hover:border-emerald-500 transition-all group block cursor-pointer"
                            >
                                <div className="flex items-start justify-between mb-6">
                                    <div className="p-3 bg-secondary-fixed rounded-lg w-fit text-secondary">
                                        <span className="material-symbols-outlined text-3xl">priority_high</span>
                                    </div>
                                    <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">arrow_outward</span>
                                </div>
                                <h3 className="font-headline-md text-headline-md text-primary mb-2">Informasi Serta Merta</h3>
                                <p className="text-on-surface-variant dark:text-slate-350 font-body-md">
                                    Informasi darurat yang menyangkut keselamatan, ancaman bencana, dan ketertiban umum.
                                </p>
                            </Link>

                            {/* Bento Item 3 */}
                            <Link 
                                href="/dip/setiap-saat"
                                className="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 p-8 rounded-xl hover:border-primary dark:hover:border-emerald-500 transition-all group block cursor-pointer"
                            >
                                <div className="flex items-start justify-between mb-6">
                                    <div className="p-3 bg-tertiary-fixed rounded-lg w-fit text-tertiary">
                                        <span className="material-symbols-outlined text-3xl">folder_open</span>
                                    </div>
                                    <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">arrow_outward</span>
                                </div>
                                <h3 className="font-headline-md text-headline-md text-primary mb-2">Informasi Setiap Saat</h3>
                                <p className="text-on-surface-variant dark:text-slate-350 font-body-md">
                                    Dokumen resmi dan klasifikasi data publik yang harus selalu tersedia untuk pemohon informasi publik.
                                </p>
                            </Link>
                        </div>

                        {/* Objections & Requests Sidebar card */}
                        <div className="lg:col-span-4">
                            <div className="bg-primary p-8 rounded-xl text-on-primary h-full relative overflow-hidden border-t-8 border-secondary-container shadow-md flex flex-col justify-between min-h-[400px]">
                                <div className="relative z-10">
                                    <h3 className="font-headline-md text-headline-md mb-4 text-white">Ingin Mengajukan Permohonan?</h3>
                                    <p className="font-body-md opacity-90 mb-8 text-white">
                                        Gunakan formulir online kami untuk meminta informasi publik secara resmi. Kami akan memproses dalam waktu maksimal 10 hari kerja.
                                    </p>
                                    {buttonItem && (
                                        <Link href={buttonItem.url} className="block w-full">
                                            <button className="inline-flex items-center justify-center w-full py-4 bg-secondary-container text-on-secondary-container font-label-md rounded-lg hover:brightness-110 transition-all font-bold">
                                                {buttonItem.title.toUpperCase()}
                                                <span className="material-symbols-outlined ml-2">send</span>
                                            </button>
                                        </Link>
                                    )}
                                    <ul className="mt-8 space-y-4">
                                        {listItems.map((item: any) => (
                                            <li key={item.id}>
                                                <Link href={item.url} className="flex items-center gap-3 text-caption hover:underline text-white">
                                                    <span className="material-symbols-outlined text-secondary-container">check_circle</span>
                                                    {item.title}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                {/* Subtle Logo Background pattern */}
                                <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none select-none">
                                    <span className="material-symbols-outlined text-[200px]" style={{ fontVariationSettings: "'FILL' 1" }}>description</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Recent Documents (DIP) */}
                <section id="dip-section" className="bg-surface-container-low dark:bg-slate-900/40 py-section-gap transition-colors duration-200">
                    <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                            <div>
                                <h2 className="font-headline-lg text-headline-lg text-primary mb-2">Daftar Informasi Publik (DIP) Terbaru</h2>
                                <p className="text-on-surface-variant dark:text-slate-400 font-body-md">Dokumen terbaru yang telah diverifikasi dan siap diakses masyarakat.</p>
                            </div>
                            <Link 
                                href="/dip"
                                className="text-primary dark:text-emerald-400 font-label-md flex items-center gap-2 hover:underline"
                            >
                                Lihat Semua Dokumen
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </Link>
                        </div>

                        {filteredDip.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredDip.map((item) => (
                                    <div 
                                        key={item.id}
                                        className="bg-surface-container-lowest dark:bg-slate-900 p-6 rounded-lg border-l-4 border-primary dark:border-emerald-500 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                                    >
                                        <div>
                                            <div className="flex items-center justify-between mb-4">
                                                <span className="text-caption px-2 py-1 bg-surface-variant dark:bg-slate-800 text-on-surface-variant dark:text-slate-300 rounded">
                                                    {item.info_type}
                                                </span>
                                                <span className="text-caption text-on-surface-variant dark:text-slate-400 font-mono">Tahun {item.year}</span>
                                            </div>
                                            <h4 className="font-headline-md text-body-lg text-on-surface dark:text-slate-100 mb-4 line-clamp-2 leading-snug">
                                                {item.info_summary}
                                            </h4>
                                        </div>
                                        <div className="flex items-center justify-between border-t border-outline-variant/35 dark:border-slate-800/80 pt-4 mt-2">
                                            <span className="text-caption font-semibold text-on-surface-variant dark:text-slate-400 max-w-[120px] truncate" title={item.opd}>
                                                {item.opd}
                                            </span>
                                            <div className="flex items-center gap-4">
                                                {item.document_path ? (
                                                    <a 
                                                        href={item.document_path.startsWith('/storage/') ? item.document_path : `/storage/${item.document_path}`}
                                                        target="_blank" 
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-2 text-primary dark:text-emerald-400 font-label-md text-xs hover:underline"
                                                    >
                                                        <span className="material-symbols-outlined">download</span> Unduh PDF
                                                    </a>
                                                ) : (
                                                    <span className="text-xs text-neutral-400 italic">No File</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-surface-container-lowest dark:bg-slate-900 p-12 text-center text-on-surface-variant dark:text-slate-400 rounded-xl border border-outline-variant/35 dark:border-slate-800 italic">
                                {searchQuery ? `Tidak ditemukan data DIP yang cocok dengan pencarian "${searchQuery}".` : 'Daftar Informasi Publik (DIP) belum tersedia di database saat ini.'}
                            </div>
                        )}
                    </div>
                </section>

                {/* News Section */}
                <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="font-headline-lg text-headline-lg text-primary">Berita Terbaru</h2>
                            <p className="text-on-surface-variant dark:text-slate-400 text-sm mt-1">Ikuti liputan kegiatan pimpinan dan pengumuman dinas terbaru.</p>
                        </div>
                        <Link href="/berita" className="text-primary dark:text-emerald-400 font-label-md flex items-center gap-2 hover:underline">
                            Semua Berita <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                    </div>

                    {latestNews.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                            {latestNews.map((newsItem) => (
                                <Link 
                                    key={newsItem.id}
                                    href={`/berita/${newsItem.slug}`}
                                    className="bg-surface dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm border border-outline-variant dark:border-slate-800 hover:shadow-md transition-shadow flex flex-col justify-between h-full group"
                                >
                                    <div className="h-48 bg-surface-container-high dark:bg-slate-950 overflow-hidden relative">
                                        {newsItem.thumbnail ? (
                                            <img 
                                                src={newsItem.thumbnail} 
                                                alt={newsItem.title} 
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-slate-400 dark:text-slate-500 bg-surface-container-high dark:bg-slate-950">
                                                <span className="material-symbols-outlined text-4xl">newspaper</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-6 flex-grow flex flex-col justify-between">
                                        <div>
                                            <span className="text-caption text-secondary font-bold uppercase mb-2 block tracking-wider">Berita PPID</span>
                                            <h3 className="font-headline-md text-body-lg text-on-surface dark:text-slate-100 mb-4 line-clamp-2 leading-snug group-hover:text-primary dark:group-hover:text-emerald-400 transition-colors">
                                                {newsItem.title}
                                            </h3>
                                        </div>
                                        <div className="flex items-center justify-between text-caption text-on-surface-variant dark:text-slate-400 border-t border-outline-variant/10 dark:border-slate-800/80 pt-3">
                                            <span>Oleh: {newsItem.author?.name || 'Admin'}</span>
                                            <span>
                                                {new Date(newsItem.published_at).toLocaleDateString('id-ID', {
                                                    day: 'numeric',
                                                    month: 'short',
                                                    year: 'numeric'
                                                })}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-surface-container-lowest dark:bg-slate-900 p-12 text-center text-on-surface-variant dark:text-slate-500 rounded-xl border border-outline-variant/35 dark:border-slate-800 italic">
                            Belum ada berita yang diterbitkan saat ini.
                        </div>
                    )}
                </section>

                {/* Service Stats widgets - disesuaikan dengan statistik admin */}
                <section className="bg-surface dark:bg-slate-900/40 py-section-gap px-margin-mobile md:px-margin-desktop border-t border-outline-variant/30 transition-colors duration-200">
                    <div className="max-w-container-max mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="font-headline-lg text-headline-lg text-primary mb-2">Statistik Permohonan Informasi Publik</h2>
                            <p className="text-on-surface-variant dark:text-slate-400 font-body-md">Data statistik terkini penanganan dan status permohonan informasi publik pada tahun berjalan.</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                            {/* Total Permohonan */}
                            <div className="bg-surface-container-lowest dark:bg-slate-900 p-6 rounded-xl border border-outline-variant dark:border-slate-800 text-center hover:border-primary transition-all shadow-sm flex flex-col justify-between">
                                <div>
                                    <div className="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                                        <span className="material-symbols-outlined text-2xl">analytics</span>
                                    </div>
                                    <h4 className="font-label-md text-on-surface-variant uppercase mb-1 text-xs">Total</h4>
                                    <p className="text-3xl font-extrabold text-primary">{displayStats.total}</p>
                                </div>
                                <p className="text-[11px] text-on-surface-variant/80 dark:text-slate-400/80 mt-2 leading-tight">Total permohonan masuk</p>
                            </div>

                            {/* Diterima */}
                            <div className="bg-surface-container-lowest dark:bg-slate-900 p-6 rounded-xl border border-outline-variant dark:border-slate-800 text-center hover:border-primary transition-all shadow-sm flex flex-col justify-between">
                                <div>
                                    <div className="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                                        <span className="material-symbols-outlined text-2xl">inbox</span>
                                    </div>
                                    <h4 className="font-label-md text-on-surface-variant uppercase mb-1 text-xs">Diterima</h4>
                                    <p className="text-3xl font-extrabold text-primary">{displayStats.diterima}</p>
                                </div>
                                <p className="text-[11px] text-on-surface-variant/80 dark:text-slate-400/80 mt-2 leading-tight">Permohonan Menunggu Verifikasi/Baru Masuk</p>
                            </div>

                            {/* Diproses */}
                            <div className="bg-surface-container-lowest dark:bg-slate-900 p-6 rounded-xl border border-outline-variant dark:border-slate-800 text-center hover:border-primary transition-all shadow-sm flex flex-col justify-between">
                                <div>
                                    <div className="w-12 h-12 bg-secondary-fixed rounded-full flex items-center justify-center mx-auto mb-4 text-secondary">
                                        <span className="material-symbols-outlined text-2xl">sync</span>
                                    </div>
                                    <h4 className="font-label-md text-on-surface-variant uppercase mb-1 text-xs">Diproses</h4>
                                    <p className="text-3xl font-extrabold text-secondary">{displayStats.proses}</p>
                                </div>
                                <p className="text-[11px] text-on-surface-variant/80 dark:text-slate-400/80 mt-2 leading-tight">Permohonan sedang ditindaklanjuti</p>
                            </div>

                            {/* Selesai */}
                            <div className="bg-surface-container-lowest dark:bg-slate-900 p-6 rounded-xl border border-outline-variant dark:border-slate-800 text-center hover:border-primary transition-all shadow-sm flex flex-col justify-between">
                                <div>
                                    <div className="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                                        <span className="material-symbols-outlined text-2xl">task_alt</span>
                                    </div>
                                    <h4 className="font-label-md text-on-surface-variant uppercase mb-1 text-xs">Selesai</h4>
                                    <p className="text-3xl font-extrabold text-primary">{displayStats.selesai}</p>
                                </div>
                                <p className="text-[11px] text-on-surface-variant/80 dark:text-slate-400/80 mt-2 leading-tight">Permohonan selesai dipenuhi</p>
                            </div>

                            {/* Ditolak */}
                            <div className="bg-surface-container-lowest dark:bg-slate-900 p-6 rounded-xl border border-outline-variant dark:border-slate-800 text-center hover:border-primary transition-all shadow-sm flex flex-col justify-between">
                                <div>
                                    <div className="w-12 h-12 bg-error-container rounded-full flex items-center justify-center mx-auto mb-4 text-error">
                                        <span className="material-symbols-outlined text-2xl">cancel</span>
                                    </div>
                                    <h4 className="font-label-md text-on-surface-variant uppercase mb-1 text-xs">Ditolak</h4>
                                    <p className="text-3xl font-extrabold text-error">{displayStats.ditolak}</p>
                                </div>
                                <p className="text-[11px] text-on-surface-variant/80 dark:text-slate-400/80 mt-2 leading-tight">Permohonan ditolak karena alasan tertentu</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Accordions */}
                <section id="faq-section" className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="font-headline-lg text-headline-lg text-primary mb-2">Tanya Jawab (FAQ)</h2>
                        <p className="text-on-surface-variant dark:text-slate-400 font-body-md">Informasi umum seputar layanan PPID Kabupaten Bulungan.</p>
                    </div>
                    <div className="space-y-4">
                        {displayFaqs.map((faq, idx) => (
                            <details 
                                key={idx} 
                                className="group bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-xl overflow-hidden transition-all duration-300 open:border-primary dark:open:border-emerald-500 shadow-sm"
                            >
                                <summary className="flex justify-between items-center p-6 cursor-pointer list-none focus:outline-none">
                                    <h3 className="font-body-lg font-semibold text-on-surface dark:text-slate-200 select-none">
                                        {faq.question}
                                    </h3>
                                    <span className="material-symbols-outlined text-primary dark:text-emerald-400 transition-transform duration-300 group-open:rotate-180 select-none">
                                        expand_more
                                    </span>
                                </summary>
                                <div className="px-6 pb-6 text-on-surface-variant dark:text-slate-350 font-body-md border-t border-outline-variant/10 dark:border-slate-800/80 pt-4 leading-relaxed whitespace-pre-line">
                                    {faq.answer}
                                </div>
                            </details>
                        ))}
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-surface-container-lowest dark:bg-inverse-surface border-t border-outline-variant dark:border-outline bg-surface-container-low dark:bg-inverse-surface transition-colors duration-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter px-margin-desktop py-section-gap max-w-container-max mx-auto">
                    <div className="space-y-6">
                        <span className="text-body-lg font-headline-md text-primary dark:text-inverse-primary">PPID Kabupaten Bulungan</span>
                        <p className="text-on-surface-variant dark:text-slate-400 font-caption text-caption max-w-xs leading-relaxed">
                            Pejabat Pengelola Informasi dan Dokumentasi<br/>
                            Kabupaten Bulungan, Kalimantan Utara.<br/>
                            Jalan Jelarai Raya, Tanjung Selor.
                        </p>
                        <div className="flex gap-4 items-center">
                            {/* Instagram */}
                            <a href="https://instagram.com/pemkab.bulungan" target="_blank" rel="noopener noreferrer" title="Instagram Pemkab Bulungan" className="text-primary dark:text-emerald-400 hover:scale-110 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                </svg>
                            </a>
                            {/* Website */}
                            <a href="https://pemkab.bulungan.go.id" target="_blank" rel="noopener noreferrer" title="Website Resmi Pemkab Bulungan" className="text-primary dark:text-emerald-400 hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-2xl">language</span>
                            </a>
                            {/* Facebook */}
                            <a href="https://facebook.com/bulungankab" target="_blank" rel="noopener noreferrer" title="Facebook Bulungan" className="text-primary dark:text-emerald-400 hover:scale-110 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h4 className="font-label-md text-primary dark:text-emerald-400 uppercase tracking-wider">Navigasi Cepat</h4>
                        <ul className="space-y-4 text-xs font-caption">
                            {activeFooterMenuItems.map((item: any) => (
                                <li key={item.id}>
                                    <Link className="text-on-surface-variant dark:text-slate-400 hover:underline hover:text-primary transition-colors" href={item.url}>
                                        {item.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <h4 className="font-label-md text-primary dark:text-emerald-400 uppercase tracking-wider">Statistik Layanan</h4>
                        <div className="bg-surface-container-high dark:bg-slate-900/60 p-4 rounded-lg space-y-2">
                            <div className="flex justify-between items-center">
                                <span className="text-caption font-caption text-on-surface-variant dark:text-slate-400">Total Permohonan</span>
                                <span className="font-bold text-primary dark:text-emerald-400">{displayStats.total}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-caption font-caption text-on-surface-variant dark:text-slate-400">Permohonan Selesai</span>
                                <span className="font-bold text-primary dark:text-emerald-400">{displayStats.selesai}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-caption font-caption text-on-surface-variant dark:text-slate-400">Dokumen DIP Tersedia</span>
                                <span className="font-bold text-primary dark:text-emerald-400">{displayStats.totalDip}</span>
                            </div>
                        </div>
                        <p className="text-on-surface-variant dark:text-slate-400 font-caption text-caption">
                            &copy; {new Date().getFullYear()} PPID Kabupaten Bulungan. by <a href="https://seggaf.bulungan.go.id" target="_blank" rel="noopener noreferrer" className="hover:underline text-primary dark:text-emerald-400 font-semibold">Seggaf</a>.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
