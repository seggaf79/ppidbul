import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';

interface ArticleItem {
    id: number;
    title: string;
    slug: string;
    content: string;
    thumbnail: string | null;
    published_at: string;
    category?: string;
    author?: {
        name: string;
    };
}

export default function PublicNewsShow({ article }: { article: ArticleItem }) {
    return (
        <PublicLayout>
            <Head title={article.title} />

            {/* Cover Image */}
            {article.thumbnail && (
                <div className="w-full aspect-[21/9] overflow-hidden">
                    <img
                        src={article.thumbnail}
                        alt={article.title}
                        className="w-full h-full object-cover"
                    />
                </div>
            )}

            {/* Article Container */}
            <div className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto">

                {/* Breadcrumb Back Link */}
                <div className="mb-6">
                    <Link
                        href="/berita"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-on-surface-variant hover:text-primary transition-colors"
                    >
                        <span className="material-symbols-outlined text-base leading-none">arrow_back</span>
                        Kembali ke Berita
                    </Link>
                </div>

                {/* Article Card */}
                <div className="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
                    <div className="p-6 md:p-10 space-y-6">

                        {/* Category Badge + Meta */}
                        <div className="flex flex-wrap items-center gap-3">
                            {article.category && (
                                <span className="bg-primary-fixed text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                                    {article.category}
                                </span>
                            )}
                            <span className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant">
                                <span className="material-symbols-outlined text-base leading-none">calendar_today</span>
                                {new Date(article.published_at).toLocaleDateString('id-ID', {
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric',
                                })}
                            </span>
                            <span className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant truncate">
                                <span className="material-symbols-outlined text-base leading-none">person</span>
                                {article.author?.name || 'Staf PPID'}
                            </span>
                        </div>

                        {/* Article Title */}
                        <h1 className="font-display-lg text-display-lg text-on-surface leading-tight">
                            {article.title}
                        </h1>

                        <hr className="border-outline-variant" />

                        {/* Article Body */}
                        <div className="prose dark:prose-invert max-w-none text-on-surface-variant leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: article.content }}
                        />

                    </div>
                </div>

            </div>
        </PublicLayout>
    );
}
