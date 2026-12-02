import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';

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
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedItems {
    data: DIPItem[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    total: number;
    per_page: number;
}

export default function PublicDIPIndex({
    items,
    filters,
    opdList = [],
    yearList = [],
    title,
}: {
    items: PaginatedItems;
    filters: { search?: string; info_type?: string; opd?: string; year?: string };
    opdList?: string[];
    yearList?: number[];
    title: string;
}) {
    const [search, setSearch] = useState(filters.search || '');
    const [infoType, setInfoType] = useState(filters.info_type || '');
    const [opd, setOpd] = useState(filters.opd || '');
    const [year, setYear] = useState(filters.year || '');

    const handleFilterChange = (newFilters: any) => {
        const queryParams = {
            search,
            info_type: infoType,
            opd,
            year,
            ...newFilters,
        };

        // Remove empty values
        Object.keys(queryParams).forEach(key => {
            if (!queryParams[key]) delete queryParams[key];
        });

        router.get('/dip', queryParams, { preserveState: true });
    };

    const handleReset = () => {
        setSearch('');
        setInfoType('');
        setOpd('');
        setYear('');
        router.get('/dip', {});
    };

    return (
        <PublicLayout>
            <Head title={title} />

            {/* ── Hero Banner ── */}
            <section className="bg-primary py-12 px-4 md:px-8">
                <div className="max-w-container-max mx-auto text-center">
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="material-symbols-outlined text-3xl text-white font-bold">folder_open</span>
                    </div>
                    <h1 className="font-display-lg text-display-lg text-white mb-2">
                        {title}
                    </h1>
                    <p className="text-white/80 font-body-md max-w-2xl mx-auto">
                        Daftar dokumen Informasi Publik yang disediakan oleh Pejabat Pengelola Informasi dan Dokumentasi (PPID) Kabupaten Bulungan.
                    </p>
                </div>
            </section>

            {/* ── Main Content ── */}
            <section className="py-section-gap px-margin-mobile md:px-margin-desktop">
                <div className="max-w-container-max mx-auto">

                    {/* Filter Bar */}
                    <div className="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl p-6 mb-8 shadow-sm">
                        <h3 className="font-headline-md text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2 text-sm font-semibold">
                            <span className="material-symbols-outlined text-primary text-xl">filter_list</span>
                            Filter Pencarian
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            {/* Search */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-semibold text-on-surface-variant dark:text-slate-400">Kata Kunci</label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-base pointer-events-none">
                                        search
                                    </span>
                                    <input
                                        type="text"
                                        value={search}
                                        onChange={e => {
                                            setSearch(e.target.value);
                                            handleFilterChange({ search: e.target.value });
                                        }}
                                        placeholder="Cari ringkasan informasi..."
                                        className="w-full pl-9 pr-4 py-2 bg-transparent border border-outline-variant dark:border-slate-700 rounded-xl text-xs text-on-surface dark:text-slate-100 placeholder:text-on-surface-variant focus:ring-1 focus:ring-primary focus:outline-none"
                                    />
                                </div>
                            </div>

                            {/* Jenis Informasi */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-semibold text-on-surface-variant dark:text-slate-400">Jenis Informasi</label>
                                <select
                                    value={infoType}
                                    onChange={e => {
                                        setInfoType(e.target.value);
                                        handleFilterChange({ info_type: e.target.value });
                                    }}
                                    className="w-full px-3 py-2 bg-transparent border border-outline-variant dark:border-slate-700 rounded-xl text-xs text-on-surface dark:text-slate-100 focus:ring-1 focus:ring-primary focus:outline-none dark:bg-slate-900"
                                >
                                    <option value="">Semua Jenis...</option>
                                    <option value="Informasi Berkala">Informasi Berkala</option>
                                    <option value="Informasi Setiap Saat">Informasi Setiap Saat</option>
                                    <option value="Informasi Serta Merta">Informasi Serta Merta</option>
                                </select>
                            </div>

                            {/* OPD */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-semibold text-on-surface-variant dark:text-slate-400">OPD / Badan Publik</label>
                                <select
                                    value={opd}
                                    onChange={e => {
                                        setOpd(e.target.value);
                                        handleFilterChange({ opd: e.target.value });
                                    }}
                                    className="w-full px-3 py-2 bg-transparent border border-outline-variant dark:border-slate-700 rounded-xl text-xs text-on-surface dark:text-slate-100 focus:ring-1 focus:ring-primary focus:outline-none dark:bg-slate-900"
                                >
                                    <option value="">Semua OPD...</option>
                                    {opdList.map((o, idx) => (
                                        <option key={idx} value={o}>{o}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Tahun */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-semibold text-on-surface-variant dark:text-slate-400">Tahun Pembuatan</label>
                                <select
                                    value={year}
                                    onChange={e => {
                                        setYear(e.target.value);
                                        handleFilterChange({ year: e.target.value });
                                    }}
                                    className="w-full px-3 py-2 bg-transparent border border-outline-variant dark:border-slate-700 rounded-xl text-xs text-on-surface dark:text-slate-100 focus:ring-1 focus:ring-primary focus:outline-none dark:bg-slate-900"
                                >
                                    <option value="">Semua Tahun...</option>
                                    {yearList.map((y, idx) => (
                                        <option key={idx} value={y}>{y}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Reset Filter Button */}
                        <div className="mt-4 flex justify-end">
                            <button
                                onClick={handleReset}
                                className="px-4 py-2 border border-outline-variant hover:border-slate-400 dark:border-slate-700 text-xs font-semibold rounded-xl transition-all text-on-surface-variant dark:text-slate-300"
                            >
                                Reset Filter
                            </button>
                        </div>
                    </div>

                    {/* DIP Items Cards Grid */}
                    {items.data.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                {items.data.map((item) => (
                                    <div
                                        key={item.id}
                                        className="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:border-primary dark:hover:border-emerald-500 transition-all duration-300 group"
                                    >
                                        <div className="space-y-4">
                                            {/* Header row */}
                                            <div className="flex justify-between items-start gap-2">
                                                <span className="inline-flex items-center justify-center border text-xs px-2.5 py-0.5 font-medium rounded-full bg-primary-fixed text-primary dark:bg-slate-850 dark:text-emerald-400 dark:border-slate-850">
                                                    {item.info_type}
                                                </span>
                                                <span className="text-xs font-mono text-on-surface-variant dark:text-slate-400 bg-surface-container dark:bg-slate-800 px-2 py-0.5 rounded">
                                                    Tahun {item.year}
                                                </span>
                                            </div>

                                            {/* Summary/Title */}
                                            <h4 className="text-base font-bold text-on-surface dark:text-white leading-snug group-hover:text-primary dark:group-hover:text-emerald-400 transition-colors">
                                                {item.info_summary}
                                            </h4>

                                            {/* Technical Details Grid */}
                                            <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2 text-[11px] text-on-surface-variant dark:text-slate-450 border-t border-outline-variant/35 dark:border-slate-800/80">
                                                <div>
                                                    <span className="block text-neutral-400 font-medium">Penguasa Informasi</span>
                                                    <span className="font-semibold text-slate-700 dark:text-slate-300">{item.managing_officer}</span>
                                                </div>
                                                <div>
                                                    <span className="block text-neutral-400 font-medium">Penanggung Jawab</span>
                                                    <span className="font-semibold text-slate-700 dark:text-slate-300">{item.responsible_person}</span>
                                                </div>
                                                <div>
                                                    <span className="block text-neutral-400 font-medium">Tempat/Waktu Pembuatan</span>
                                                    <span className="font-semibold text-slate-700 dark:text-slate-300">{item.creation_place_time}</span>
                                                </div>
                                                <div>
                                                    <span className="block text-neutral-400 font-medium">Format &amp; Retensi</span>
                                                    <span className="font-semibold text-slate-700 dark:text-slate-300">{item.available_format} / {item.retention_period}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Footer Row */}
                                        <div className="flex items-center justify-between border-t border-outline-variant/35 dark:border-slate-800/80 pt-4 mt-6">
                                            <span className="text-xs font-bold text-neutral-500 dark:text-slate-400 truncate max-w-[200px]" title={item.opd}>
                                                🏢 {item.opd}
                                            </span>

                                            <div>
                                                {item.document_path ? (
                                                    <a
                                                        href={item.document_path.startsWith('/storage/') ? item.document_path : `/storage/${item.document_path}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary dark:text-emerald-400 hover:underline"
                                                    >
                                                        <span className="material-symbols-outlined text-sm">download</span>
                                                        Unduh Dokumen
                                                    </a>
                                                ) : (
                                                    <span className="text-xs text-neutral-400 italic">File tidak tersedia</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            {items.links.length > 3 && (
                                <div className="flex items-center justify-center gap-1.5 mt-8 flex-wrap">
                                    {items.links.map((link, idx) => {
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
                        </>
                    ) : (
                        /* Empty State */
                        <div className="flex flex-col items-center justify-center py-20 text-center bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl shadow-sm">
                            <div className="w-16 h-16 bg-surface-container-low dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                                <span className="material-symbols-outlined text-4xl text-on-surface-variant dark:text-slate-500">
                                    folder
                                </span>
                            </div>
                            <p className="text-on-surface-variant dark:text-slate-400 italic text-sm">
                                Belum ada dokumen Daftar Informasi Publik yang terdaftar.
                            </p>
                            {filters.search && (
                                <p className="mt-1 text-xs text-on-surface-variant dark:text-slate-500">
                                    Tidak ada hasil untuk kata kunci &ldquo;<span className="font-semibold text-primary">{filters.search}</span>&rdquo;.
                                </p>
                            )}
                        </div>
                    )}

                </div>
            </section>
        </PublicLayout>
    );
}
