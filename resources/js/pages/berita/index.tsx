import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';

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

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedNews {
    data: NewsItem[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    total: number;
    per_page: number;
}

export default function PublicNewsIndex({
    news,
    filters,
}: {
    news: PaginatedNews;
    filters: { search?: string };
}) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.get('/berita', { search }, { preserveState: true });
    };

    const stripHtml = (html: string) => {
        const text = html.replace(/<[^>]*>?/gm, ' ');
        return text.length > 120 ? text.substring(0, 120) + '...' : text;
    };

    return (
        <PublicLayout>
            <Head title="Berita & Kabar PPID" />

            {/* ── Hero Banner ── */}
            <section className="bg-primary py-12 px-4 md:px-8">
                <div className="max-w-container-max mx-auto text-center">
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="material-symbols-outlined text-3xl text-white">newspaper</span>
                    </div>
                    <h1 className="font-display-lg text-display-lg text-white mb-2">
                        Kabar &amp; Berita PPID Bulungan
                    </h1>
                    <p className="text-white/80 font-body-md max-w-2xl mx-auto">
                        Dapatkan informasi dan pengumuman resmi terkini seputar pelayanan informasi publik
                        di Kabupaten Bulungan.
                    </p>
                </div>
            </section>

            {/* ── Main Content ── */}
            <section className="py-section-gap px-margin-mobile md:px-margin-desktop">
                <div className="max-w-container-max mx-auto">

                    {/* Search Bar */}
                    <div className="max-w-xl mx-auto mb-12">
                        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
                            <div className="relative flex-1">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl pointer-events-none">
                                    search
                                </span>
                                <input
                                    type="text"
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Cari artikel berita..."
                                    className="w-full pl-10 pr-4 py-3 bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-700 rounded-xl text-sm text-on-surface dark:text-slate-100 placeholder:text-on-surface-variant focus:ring-1 focus:ring-primary focus:outline-none shadow-sm"
                                />
                            </div>
                            <button
                                type="submit"
                                className="inline-flex items-center justify-center px-5 py-3 bg-primary text-on-primary text-sm font-semibold rounded-xl hover:bg-primary-container hover:text-on-primary-container transition-all active:scale-95"
                            >
                                <span className="material-symbols-outlined text-base mr-1">search</span>
                                Cari
                            </button>
                        </form>
                    </div>

                    {/* News Grid */}
                    {news.data.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                            {news.data.map((item) => (
                                <Link
                                    key={item.id}
                                    href={`/berita/${item.slug}`}
                                    className="group flex flex-col h-full bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-xl shadow-sm hover:shadow-md overflow-hidden transition-all duration-300"
                                >
                                    {/* Thumbnail */}
                                    <div className="relative aspect-[16/10] bg-surface dark:bg-slate-950 overflow-hidden shrink-0">
                                        {item.thumbnail ? (
                                            <img
                                                src={item.thumbnail}
                                                alt={item.title}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-on-surface-variant dark:text-slate-700">
                                                <span className="material-symbols-outlined text-5xl opacity-40">newspaper</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Card Body */}
                                    <div className="p-5 flex-1 flex flex-col justify-between">
                                        <div className="space-y-3">
                                            {/* Meta */}
                                            <div className="flex items-center gap-4 text-xs text-on-surface-variant dark:text-slate-400">
                                                <span className="flex items-center gap-1">
                                                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                                                    {new Date(item.published_at).toLocaleDateString('id-ID', {
                                                        day: 'numeric',
                                                        month: 'short',
                                                        year: 'numeric',
                                                    })}
                                                </span>
                                                <span className="flex items-center gap-1 truncate">
                                                    <span className="material-symbols-outlined text-sm">person</span>
                                                    {item.author?.name || 'Staf PPID'}
                                                </span>
                                            </div>

                                            {/* Title */}
                                            <h3 className="text-base font-bold text-on-surface dark:text-white group-hover:text-primary dark:group-hover:text-primary leading-snug line-clamp-2 transition-colors">
                                                {item.title}
                                            </h3>

                                            {/* Excerpt */}
                                            <p className="text-sm text-on-surface-variant dark:text-slate-400 line-clamp-3 leading-relaxed">
                                                {stripHtml(item.content)}
                                            </p>
                                        </div>

                                        {/* Read More */}
                                        <div className="mt-5 pt-4 border-t border-outline-variant dark:border-slate-800 flex items-center gap-1 text-xs font-semibold text-primary group-hover:underline transition-all">
                                            Baca Selengkapnya
                                            <span className="material-symbols-outlined text-sm transition-transform duration-200 group-hover:translate-x-0.5">
                                                arrow_forward
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        /* Empty State */
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="w-16 h-16 bg-surface-container-low dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                                <span className="material-symbols-outlined text-4xl text-on-surface-variant dark:text-slate-500">
                                    article
                                </span>
                            </div>
                            <p className="text-on-surface-variant dark:text-slate-400 italic text-sm">
                                Belum ada artikel berita yang dipublikasikan saat ini.
                            </p>
                            {filters.search && (
                                <p className="mt-1 text-xs text-on-surface-variant dark:text-slate-500">
                                    Tidak ada hasil untuk &ldquo;<span className="font-semibold text-primary">{filters.search}</span>&rdquo;.
                                </p>
                            )}
                        </div>
                    )}

                    {/* Pagination */}
                    {news.links.length > 3 && (
                        <div className="flex items-center justify-center gap-1.5 mt-8 flex-wrap">
                            {news.links.map((link, idx) => {
                                const isPrev = link.label.includes('Previous');
                                const isNext = link.label.includes('Next');

                                if (!link.url) {
                                    return (
                                        <span
                                            key={idx}
                                            className="h-9 min-w-[36px] px-3.5 rounded-full flex items-center justify-center text-xs font-semibold border border-outline-variant dark:border-slate-700 text-on-surface-variant dark:text-slate-500 opacity-40 cursor-default"
                                        >
                                            {isPrev ? (
                                                <span className="material-symbols-outlined text-base">chevron_left</span>
                                            ) : isNext ? (
                                                <span className="material-symbols-outlined text-base">chevron_right</span>
                                            ) : (
                                                <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                            )}
                                        </span>
                                    );
                                }

                                return (
                                    <Link
                                        key={idx}
                                        href={link.url}
                                        className={`h-9 min-w-[36px] px-3.5 rounded-full flex items-center justify-center text-xs font-semibold border transition-all ${
                                            link.active
                                                ? 'bg-primary border-primary text-on-primary shadow-sm'
                                                : 'bg-surface-container-lowest dark:bg-slate-900 border-outline-variant dark:border-slate-700 text-on-surface dark:text-slate-300 hover:bg-surface-container-low dark:hover:bg-slate-800'
                                        }`}
                                    >
                                        {isPrev ? (
                                            <span className="material-symbols-outlined text-base">chevron_left</span>
                                        ) : isNext ? (
                                            <span className="material-symbols-outlined text-base">chevron_right</span>
                                        ) : (
                                            <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    )}

                </div>
            </section>
        </PublicLayout>
    );
}
