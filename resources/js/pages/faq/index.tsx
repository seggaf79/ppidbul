import React from 'react';
import { Head } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';

interface FaqItem {
    id: number;
    question: string;
    answer: string;
    sort_order: number;
}

export default function PublicFaq({ faqs }: { faqs: FaqItem[] }) {
    return (
        <PublicLayout>
            <Head title="Pertanyaan yang Sering Diajukan (FAQ)" />

            {/* Hero Section */}
            <section className="bg-primary py-12 px-4 md:px-8">
                <div className="max-w-container-max mx-auto text-center">
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="material-symbols-outlined text-3xl text-white">help</span>
                    </div>
                    <h1 className="font-display-lg text-display-lg text-white mb-2">
                        Pertanyaan yang Sering Diajukan
                    </h1>
                    <p className="text-white/80 font-body-md max-w-2xl mx-auto">
                        Temukan jawaban atas pertanyaan umum seputar layanan informasi publik PPID Kabupaten Bulungan.
                    </p>
                </div>
            </section>

            {/* FAQ Content Section */}
            <section className="py-section-gap px-margin-mobile md:px-margin-desktop">
                <div className="max-w-4xl mx-auto">
                    {faqs.length > 0 ? (
                        <div className="space-y-4">
                            {faqs.map((faqItem) => (
                                <details
                                    key={faqItem.id}
                                    className="group bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-xl overflow-hidden transition-all open:border-primary shadow-sm"
                                >
                                    <summary className="flex justify-between items-center p-6 cursor-pointer list-none focus:outline-none">
                                        <h3 className="font-body-lg font-semibold text-on-surface dark:text-slate-200 select-none pr-4">
                                            {faqItem.question}
                                        </h3>
                                        <span className="material-symbols-outlined text-primary transition-transform duration-300 group-open:rotate-180 select-none shrink-0">
                                            expand_more
                                        </span>
                                    </summary>
                                    <div className="px-6 pb-6 text-on-surface-variant dark:text-slate-350 font-body-md border-t border-outline-variant/10 pt-4 leading-relaxed whitespace-pre-line">
                                        {faqItem.answer}
                                    </div>
                                </details>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <span className="material-symbols-outlined text-6xl text-on-surface-variant/40 dark:text-slate-600 mb-4">
                                help_outline
                            </span>
                            <p className="text-on-surface-variant dark:text-slate-500 font-body-md">
                                Belum ada FAQ yang dipublikasikan saat ini.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
