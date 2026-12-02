import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';

interface PageItem {
    id: number;
    title: string;
    slug: string;
    content: string;
    status: string;
    created_at: string;
}

export default function ShowPage({ page }: { page: PageItem }) {
    return (
        <PublicLayout>
            <Head title={page.title} />

            <div className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto">

                {/* Breadcrumb */}
                <div className="mb-6">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1 text-sm text-on-surface-variant hover:text-primary transition-colors"
                    >
                        <span className="material-symbols-outlined text-base leading-none">home</span>
                        Beranda
                    </Link>
                </div>

                {/* Page Card */}
                <div className="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">

                    {/* Card Header */}
                    <div className="border-b border-outline-variant dark:border-slate-800 px-8 py-6">
                        <h1 className="font-headline-lg text-headline-lg text-primary leading-tight">
                            {page.title}
                        </h1>
                        <p className="text-on-surface-variant text-sm mt-1">
                            Dipublikasikan pada:{' '}
                            {new Date(page.created_at).toLocaleDateString('id-ID', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                            })}
                        </p>
                    </div>

                    {/* Card Body */}
                    <div className="px-8 py-6 prose dark:prose-invert max-w-none">
                        <div
                            className="space-y-4 text-on-surface leading-relaxed break-words"
                            dangerouslySetInnerHTML={{ __html: page.content }}
                        />
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
