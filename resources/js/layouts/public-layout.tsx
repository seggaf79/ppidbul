import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { useAppearance } from '@/hooks/use-appearance';

interface PublicLayoutProps {
    children: React.ReactNode;
    displayStats?: {
        total?: number;
        selesai?: number;
        totalDip?: number;
    };
}

export default function PublicLayout({ children, displayStats: propDisplayStats }: PublicLayoutProps) {
    const { menuItems = [], footerMenuItems = [], displayStats: sharedDisplayStats, auth } = usePage().props as any;
    const displayStats = propDisplayStats || sharedDisplayStats;
    const { appearance, updateAppearance } = useAppearance();
    const [mobileOpen, setMobileOpen] = useState(false);

    const toggleTheme = () => {
        updateAppearance(appearance === 'light' ? 'dark' : 'light');
    };

    const activeMenuItems = menuItems.length > 0
        ? menuItems.map((item: any) => ({
            id: item.id,
            title: item.title,
            url: item.url,
            children: item.children || []
          }))
        : [
            { id: 1, title: 'Informasi Berkala', url: '/#dip-section', children: [] },
            { id: 2, title: 'Informasi Serta Merta', url: '/#dip-section', children: [] },
            { id: 3, title: 'Informasi Setiap Saat', url: '/#dip-section', children: [] },
          ];

    const activeFooterMenuItems = footerMenuItems.length > 0
        ? footerMenuItems
        : [
            { id: 1, title: 'Tanya Jawab (FAQ)', url: '/faq' },
            { id: 2, title: 'Berita & Pengumuman', url: '/berita' },
            { id: 3, title: 'Form Permohonan Informasi', url: '/permohonan/baru' },
            { id: 4, title: 'Ajukan Keberatan', url: '/keberatan/baru' },
          ];

    return (
        <div className="bg-background text-on-background font-body-md overflow-x-hidden min-h-screen flex flex-col transition-colors duration-200">

            {/* ===== NAVBAR ===== */}
            <header className="bg-surface dark:bg-inverse-surface border-b border-outline-variant dark:border-outline fixed top-0 left-0 right-0 z-50 transition-colors duration-200 print:static">
                <div className="flex justify-between items-center w-full px-4 md:px-8 max-w-screen-xl mx-auto h-20">

                    {/* Brand */}
                    <Link href="/" className="flex items-center gap-3 shrink-0">
                        <img alt="Logo PPID" className="h-12 w-auto" src="/logo.png" />
                    </Link>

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

                    {/* Right Controls */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={toggleTheme}
                            className="p-2 hover:bg-surface-container rounded-full transition-all focus:outline-none"
                            title="Ubah Tema"
                        >
                            <span className="material-symbols-outlined text-primary">
                                {appearance === 'light' ? 'dark_mode' : 'light_mode'}
                            </span>
                        </button>


                        {/* Mobile Hamburger */}
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden p-2 text-primary focus:outline-none"
                        >
                            <span className="material-symbols-outlined">
                                {mobileOpen ? 'close' : 'menu'}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div className="md:hidden border-t border-outline-variant dark:border-outline bg-surface dark:bg-inverse-surface px-4 py-4 space-y-3 transition-colors">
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
                                        ) : (
                                            <Link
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
                        <hr className="border-outline-variant/50 dark:border-outline my-2" />
                    </div>
                )}
            </header>

            {/* ===== MAIN CONTENT ===== */}
            <main className="mt-20 flex-grow">
                {children}
            </main>

            {/* ===== FOOTER ===== */}
            <footer className="bg-surface-container-lowest dark:bg-inverse-surface border-t border-outline-variant dark:border-outline transition-colors duration-200 print:hidden">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-8 py-12 max-w-screen-xl mx-auto">
                    {/* Column 1 – Brand */}
                    <div className="space-y-5">
                        <div className="flex items-center gap-3">
                            <img src="/logo.png" alt="Logo PPID" className="h-10 w-auto" />
                            <span className="font-headline-md text-primary dark:text-inverse-primary font-bold text-sm">
                                PPID Kabupaten Bulungan
                            </span>
                        </div>
                        <p className="text-on-surface-variant dark:text-slate-400 font-caption text-caption max-w-xs leading-relaxed">
                            Pejabat Pengelola Informasi dan Dokumentasi<br />
                            Kabupaten Bulungan, Kalimantan Utara.<br />
                            Jalan Jelarai Raya, Tanjung Selor.
                        </p>
                        <div className="flex gap-4 items-center">
                            <a href="https://instagram.com/pemkab.bulungan" target="_blank" rel="noopener noreferrer" title="Instagram" className="text-primary dark:text-emerald-400 hover:scale-110 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                </svg>
                            </a>
                            <a href="https://pemkab.bulungan.go.id" target="_blank" rel="noopener noreferrer" title="Website" className="text-primary dark:text-emerald-400 hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-2xl">language</span>
                            </a>
                            <a href="https://facebook.com/bulungankab" target="_blank" rel="noopener noreferrer" title="Facebook" className="text-primary dark:text-emerald-400 hover:scale-110 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Column 2 – Nav Links */}
                    <div className="space-y-5">
                        <h4 className="font-label-md text-primary dark:text-emerald-400 uppercase tracking-wider text-sm">
                            Navigasi Cepat
                        </h4>
                        <ul className="space-y-3 text-xs font-caption">
                            {activeFooterMenuItems.map((item: any) => (
                                <li key={item.id}>
                                    <Link className="text-on-surface-variant dark:text-slate-400 hover:underline hover:text-primary transition-colors" href={item.url}>
                                        {item.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3 – Stats */}
                    <div className="space-y-5">
                        <h4 className="font-label-md text-primary dark:text-emerald-400 uppercase tracking-wider text-sm">
                            Statistik Layanan
                        </h4>
                        <div className="bg-surface-container-high dark:bg-slate-900/60 p-4 rounded-lg space-y-2">
                            {displayStats ? (
                                <>
                                    <div className="flex justify-between items-center">
                                        <span className="text-caption font-caption text-on-surface-variant dark:text-slate-400">Total Permohonan</span>
                                        <span className="font-bold text-primary dark:text-emerald-400">{displayStats.total ?? 0}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-caption font-caption text-on-surface-variant dark:text-slate-400">Permohonan Selesai</span>
                                        <span className="font-bold text-primary dark:text-emerald-400">{displayStats.selesai ?? 0}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-caption font-caption text-on-surface-variant dark:text-slate-400">Dokumen DIP Tersedia</span>
                                        <span className="font-bold text-primary dark:text-emerald-400">{displayStats.totalDip ?? 0}</span>
                                    </div>
                                </>
                            ) : (
                                <p className="text-caption text-on-surface-variant dark:text-slate-400 italic">Memuat statistik...</p>
                            )}
                        </div>
                        <p className="text-on-surface-variant dark:text-slate-400 font-caption text-caption">
                            &copy; {new Date().getFullYear()} PPID Kabupaten Bulungan.<br />
                            by <a href="https://seggaf.bulungan.go.id" target="_blank" rel="noopener noreferrer" className="hover:underline text-primary dark:text-emerald-400 font-semibold">Seggaf</a>.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
