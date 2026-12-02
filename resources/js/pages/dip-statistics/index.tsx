import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    BarChart3,
    BookOpen,
    Calendar,
    Building2,
    ChevronLeft,
    ChevronRight,
    FileText,
    AlertTriangle,
    Clock
} from 'lucide-react';

interface OpdStatItem {
    opd: string;
    total_dip: number;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedOpdStats {
    data: OpdStatItem[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    total: number;
    per_page: number;
}

interface Filters {
    opd: string;
    year: string;
}

export default function DipStatisticsIndex({
    totalDip,
    berkalaCount,
    sertaMertaCount,
    setiapSaatCount,
    opdStats,
    opdList = [],
    yearList = [],
    filters,
    currentYear,
}: {
    totalDip: number;
    berkalaCount: number;
    sertaMertaCount: number;
    setiapSaatCount: number;
    opdStats: PaginatedOpdStats;
    opdList: string[];
    yearList: (number | string)[];
    filters: Filters;
    currentYear: number;
}) {
    const [opdFilter, setOpdFilter] = useState(filters.opd || '');
    const [yearFilter, setYearFilter] = useState(filters.year || '');

    const handleFilterChange = (opd: string, year: string) => {
        const queryParams: Record<string, string> = {};
        if (opd) queryParams.opd = opd;
        if (year) queryParams.year = year;

        router.get('/admin/dip-statistics', queryParams, { preserveState: true });
    };

    const handleOpdChange = (val: string) => {
        setOpdFilter(val);
        handleFilterChange(val, yearFilter);
    };

    const handleYearChange = (val: string) => {
        setYearFilter(val);
        handleFilterChange(opdFilter, val);
    };

    const handleResetFilters = () => {
        setOpdFilter('');
        setYearFilter('');
        router.get('/admin/dip-statistics', {}, { preserveState: true });
    };

    return (
        <>
            <Head title="Statistik DIP" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header */}
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                        <BarChart3 className="w-6 h-6 text-blue-500" />
                        Statistik Daftar Informasi Publik (DIP)
                    </h1>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        Pantau ringkasan statistik dokumen informasi publik Kabupaten Bulungan.
                    </p>
                </div>

                {/* Filters Panel */}
                <Card className="border border-neutral-200 dark:border-neutral-800 shadow-sm">
                    <CardContent className="p-4 flex flex-col md:flex-row items-end gap-4">
                        <div className="flex-1 space-y-1">
                            <label className="text-xs font-semibold text-neutral-500 flex items-center gap-1.5">
                                <Building2 className="w-3.5 h-3.5" />
                                Filter Perangkat Daerah (OPD)
                            </label>
                            <select
                                value={opdFilter}
                                onChange={(e) => handleOpdChange(e.target.value)}
                                className="dark:border-neutral-850 h-11 w-full rounded-md border border-neutral-200 bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200"
                            >
                                <option value="">Semua OPD</option>
                                {opdList.map((opd, idx) => (
                                    <option key={idx} value={opd}>
                                        {opd}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex-1 space-y-1">
                            <label className="text-xs font-semibold text-neutral-500 flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5" />
                                Filter Tahun DIP
                            </label>
                            <select
                                value={yearFilter}
                                onChange={(e) => handleYearChange(e.target.value)}
                                className="dark:border-neutral-850 h-11 w-full rounded-md border border-neutral-200 bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200"
                            >
                                <option value="">Semua Tahun</option>
                                {yearList.map((year, idx) => (
                                    <option key={idx} value={year}>
                                        Tahun {year}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {(opdFilter || yearFilter) && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleResetFilters}
                                className="h-11 px-5 font-semibold text-neutral-500 hover:text-neutral-800"
                            >
                                Reset Filter
                            </Button>
                        )}
                    </CardContent>
                </Card>

                {/* Stat Cards Grid (Top Section) */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Card 1: Jumlah DIP */}
                    <Card className="border border-neutral-200 dark:border-neutral-800 shadow-sm relative overflow-hidden">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-neutral-500">Jumlah DIP</CardTitle>
                            <BookOpen className="h-4.5 w-4.5 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">{totalDip}</div>
                            <p className="text-[10px] text-neutral-400 mt-1">Total dokumen DIP terunggah</p>
                        </CardContent>
                    </Card>

                    {/* Card 2: Informasi Berkala */}
                    <Card className="border border-neutral-200 dark:border-neutral-800 shadow-sm relative overflow-hidden">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-neutral-500">Informasi Berkala</CardTitle>
                            <FileText className="h-4.5 w-4.5 text-emerald-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">{berkalaCount}</div>
                            <p className="text-[10px] text-neutral-400 mt-1">Disediakan secara berkala</p>
                        </CardContent>
                    </Card>

                    {/* Card 3: Informasi Serta Merta */}
                    <Card className="border border-neutral-200 dark:border-neutral-800 shadow-sm relative overflow-hidden">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-neutral-500">Informasi Serta Merta</CardTitle>
                            <AlertTriangle className="h-4.5 w-4.5 text-amber-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-extrabold text-amber-600 dark:text-amber-400">{sertaMertaCount}</div>
                            <p className="text-[10px] text-neutral-400 mt-1">Darurat & mendesak</p>
                        </CardContent>
                    </Card>

                    {/* Card 4: Informasi Setiap Saat */}
                    <Card className="border border-neutral-200 dark:border-neutral-800 shadow-sm relative overflow-hidden">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-neutral-500">Informasi Setiap Saat</CardTitle>
                            <Clock className="h-4.5 w-4.5 text-purple-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-extrabold text-purple-600 dark:text-purple-400">{setiapSaatCount}</div>
                            <p className="text-[10px] text-neutral-400 mt-1">Wajib tersedia setiap saat</p>
                        </CardContent>
                    </Card>
                </div>

                {/* OPD Stats Table (Bottom Section) */}
                <div className="space-y-4">
                    <div>
                        <h2 className="text-lg font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                            Jumlah DIP Per OPD Tahun Berjalan ({currentYear})
                        </h2>
                        <p className="text-xs text-neutral-500">
                            Menampilkan data sebaran jumlah dokumen DIP yang diterbitkan oleh masing-masing Perangkat Daerah di tahun berjalan.
                        </p>
                    </div>

                    <Card className="border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col justify-between overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-neutral-50 dark:bg-neutral-950 text-neutral-500 uppercase tracking-wider text-xs border-b border-neutral-200 dark:border-neutral-800 font-bold">
                                    <tr>
                                        <th className="px-6 py-4 text-center" style={{ width: '10%' }}>Nomor</th>
                                        <th className="px-6 py-4" style={{ width: '60%' }}>Nama OPD</th>
                                        <th className="px-6 py-4 text-center" style={{ width: '30%' }}>Jumlah DIP</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                    {opdStats.data.length > 0 ? (
                                        opdStats.data.map((item, idx) => {
                                            const globalIndex = (opdStats.current_page - 1) * opdStats.per_page + idx + 1;
                                            return (
                                                <tr key={idx} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50 transition-colors">
                                                    <td className="px-6 py-4 text-center font-mono text-neutral-500">
                                                        {globalIndex}
                                                    </td>
                                                    <td className="px-6 py-4 font-semibold text-neutral-800 dark:text-neutral-200">
                                                        {item.opd}
                                                    </td>
                                                    <td className="px-6 py-4 text-center font-bold text-blue-600 dark:text-blue-400">
                                                        {item.total_dip} Dokumen
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan={3} className="px-6 py-12 text-center text-neutral-400 dark:text-neutral-500">
                                                Belum ada data DIP yang diterbitkan pada tahun berjalan ({currentYear}).
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Links */}
                        {opdStats.links.length > 3 && (
                            <div className="flex items-center justify-between border-t border-neutral-200 bg-neutral-50 px-6 py-4 dark:border-neutral-800 dark:bg-neutral-950">
                                <span className="text-xs text-neutral-500">
                                    Menampilkan {opdStats.data.length} dari {opdStats.total} OPD
                                </span>
                                <div className="flex items-center gap-1">
                                    {opdStats.links.map((link, idx) => {
                                        const isPrev = link.label.includes('Previous');
                                        const isNext = link.label.includes('Next');

                                        if (!link.url) return null;

                                        return (
                                            <Link
                                                key={idx}
                                                href={link.url}
                                                className={`flex h-8 min-w-[32px] items-center justify-center rounded border px-2.5 text-xs font-semibold transition-all ${
                                                    link.active
                                                        ? 'border-blue-600 bg-blue-600 text-white'
                                                        : 'dark:hover:bg-neutral-850 border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400'
                                                }`}
                                            >
                                                {isPrev ? (
                                                    <ChevronLeft className="h-4 w-4" />
                                                ) : isNext ? (
                                                    <ChevronRight className="h-4 w-4" />
                                                ) : (
                                                    link.label
                                                )}
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </Card>
                </div>
            </div>
        </>
    );
}

DipStatisticsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Statistik DIP',
            href: '/admin/dip-statistics',
        },
    ],
};
