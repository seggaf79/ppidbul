import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, FileText, Download, ChevronLeft, ChevronRight, Inbox } from 'lucide-react';

interface DownloadItem {
    id: number;
    title: string;
    description: string | null;
    file_path: string;
    file_size: string | null;
    download_count: number;
    created_at: string;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedDownloads {
    data: DownloadItem[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    total: number;
    per_page: number;
}

export default function DownloadPublicIndex({
    downloads,
    filters,
}: {
    downloads: PaginatedDownloads;
    filters: { search?: string };
}) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/download',
            { search },
            { preserveState: true }
        );
    };

    return (
        <PublicLayout>
            <Head title="Pusat Unduhan Dokumen - PPID Kabupaten Bulungan" />

            {/* Hero Banner */}
            <section className="bg-primary py-12 px-4 md:px-8">
                <div className="max-w-container-max mx-auto text-center">
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="material-symbols-outlined text-3xl text-white">download_for_offline</span>
                    </div>
                    <h1 className="font-display-lg text-display-lg text-white mb-2 font-bold">Pusat Unduhan Dokumen</h1>
                    <p className="text-white/80 font-body-md max-w-2xl mx-auto font-medium">
                        Unduh formulir permohonan, dokumen regulasi, panduan layanan, dan file publik resmi lainnya.
                    </p>
                </div>
            </section>

            {/* Main Content Area */}
            <section className="py-12 px-margin-mobile md:px-margin-desktop max-w-5xl mx-auto">
                {/* Search Bar */}
                <Card className="border border-outline-variant dark:border-slate-800 mb-8 bg-surface-container-lowest dark:bg-slate-900 shadow-sm">
                    <CardContent className="p-4">
                        <form onSubmit={handleSearchSubmit} className="flex gap-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-3.5 w-4 h-4 text-neutral-450 dark:text-slate-500" />
                                <Input
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Cari dokumen berdasarkan judul atau keterangan..."
                                    className="pl-9 h-11 border-outline-variant bg-transparent dark:text-white"
                                />
                            </div>
                            <Button type="submit" className="h-11 px-6 bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container font-semibold transition-all">
                                Cari
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Downloads List */}
                <div className="space-y-4">
                    {downloads.data.length > 0 ? (
                        downloads.data.map((item) => (
                            <Card 
                                key={item.id} 
                                className="border border-outline-variant dark:border-slate-800 hover:border-primary dark:hover:border-emerald-500 hover:shadow-md transition-all bg-surface-container-lowest dark:bg-slate-900 overflow-hidden"
                            >
                                <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                                    <div className="flex gap-4 items-start">
                                        <div className="p-3 bg-primary-fixed dark:bg-slate-950 rounded-xl text-primary shrink-0">
                                            <FileText className="w-6 h-6" />
                                        </div>
                                        <div className="space-y-1">
                                            <h3 className="font-bold text-base text-on-surface dark:text-slate-100 leading-snug">
                                                {item.title}
                                            </h3>
                                            {item.description && (
                                                <p className="text-sm text-on-surface-variant dark:text-slate-400">
                                                    {item.description}
                                                </p>
                                            )}
                                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-400 font-medium pt-1">
                                                <span className="flex items-center gap-1">
                                                    <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                                                    {new Date(item.created_at).toLocaleDateString('id-ID', {
                                                        day: 'numeric',
                                                        month: 'short',
                                                        year: 'numeric'
                                                    })}
                                                </span>
                                                {item.file_size && (
                                                    <span className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[14px]">save</span>
                                                        {item.file_size}
                                                    </span>
                                                )}
                                                <span className="flex items-center gap-1">
                                                    <span className="material-symbols-outlined text-[14px]">visibility</span>
                                                    Diunduh {item.download_count} kali
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action button */}
                                    <div className="w-full sm:w-auto shrink-0 flex justify-end">
                                        <a 
                                            href={`/download/file/${item.id}`}
                                            className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container text-sm font-bold px-5 py-2.5 rounded-lg transition-all active:scale-95 shadow-sm w-full sm:w-auto"
                                        >
                                            <Download className="w-4 h-4" />
                                            Unduh File
                                        </a>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        <div className="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-xl p-12 text-center text-on-surface-variant dark:text-slate-500 italic">
                            <Inbox className="w-12 h-12 text-neutral-300 dark:text-slate-700 mx-auto mb-4" />
                            {search ? `Tidak ditemukan dokumen yang cocok dengan pencarian "${search}".` : 'Belum ada dokumen yang tersedia untuk diunduh saat ini.'}
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {downloads.links.length > 3 && (
                    <div className="mt-8 flex items-center justify-between border-t border-outline-variant/30 pt-6">
                        <span className="text-xs text-on-surface-variant dark:text-slate-400 font-medium">
                            Menampilkan {downloads.data.length} dari {downloads.total} dokumen
                        </span>
                        <div className="flex items-center gap-1">
                            {downloads.links.map((link, idx) => {
                                const isPrev = link.label.includes('Previous');
                                const isNext = link.label.includes('Next');
                                
                                if (!link.url) return null;

                                return (
                                    <Link
                                        key={idx}
                                        href={link.url}
                                        className={`h-9 min-w-[36px] px-3 rounded-lg flex items-center justify-center text-xs font-semibold border transition-all ${
                                            link.active
                                                ? 'bg-primary border-primary text-on-primary shadow-xs'
                                                : 'bg-surface-container-lowest dark:bg-slate-900 border-outline-variant dark:border-slate-800 text-on-surface-variant dark:text-slate-400 hover:bg-surface-variant dark:hover:bg-slate-800'
                                        }`}
                                    >
                                        {isPrev ? <ChevronLeft className="w-4 h-4" /> : isNext ? <ChevronRight className="w-4 h-4" /> : link.label}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
