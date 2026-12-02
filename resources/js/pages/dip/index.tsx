import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Search,
    Edit2,
    Trash2,
    PlusCircle,
    ChevronLeft,
    ChevronRight,
    Printer,
    FileText,
    Download
} from 'lucide-react';
import { toast } from 'sonner';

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
    document_url: string | null;
    year: number;
    created_at: string;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedDIP {
    data: DIPItem[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    total: number;
    per_page: number;
}

interface Filters {
    search?: string;
    year?: string;
    opd?: string;
}

export default function DIPIndex({
    items,
    filters,
    opdList = [],
}: {
    items: PaginatedDIP;
    filters: Filters;
    opdList?: string[];
}) {
    const { flash, auth } = usePage().props as any;
    const [search, setSearch] = useState(filters.search || '');
    const [yearFilter, setYearFilter] = useState(filters.year || '');
    const [opdFilter, setOpdFilter] = useState(filters.opd || '');

    const isSuperAdmin = auth?.user?.role === 'super_admin';

    // Years for filtering
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 10 }, (_, i) => currentYear - i);

    React.useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/admin/dip',
            { search, year: yearFilter, opd: opdFilter },
            { preserveState: true }
        );
    };

    const handleFilterChange = (updates: Partial<Filters>) => {
        const nextFilters = {
            search,
            year: yearFilter,
            opd: opdFilter,
            ...updates
        };
        if (updates.hasOwnProperty('year')) setYearFilter(updates.year || '');
        if (updates.hasOwnProperty('opd')) setOpdFilter(updates.opd || '');
        
        router.get('/admin/dip', nextFilters, { preserveState: true });
    };

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus data Daftar Informasi Publik ini?')) {
            router.delete(`/admin/dip/${id}`, {
                onSuccess: () => toast.success('Data DIP berhasil dihapus'),
            });
        }
    };

    const handlePrint = () => {
        const params = new URLSearchParams();
        if (yearFilter) params.append('year', yearFilter);
        if (opdFilter) params.append('opd', opdFilter);
        window.open(`/admin/dip/laporan/print?${params.toString()}`, '_blank');
    };

    return (
        <>
            <Head title="Daftar Informasi Publik (DIP)" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            Daftar Informasi Publik (DIP)
                        </h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Kelola arsip Daftar Informasi Publik (DIP) berdasarkan Jenis, OPD, dan Tahun Pembuatan.
                        </p>
                    </div>
                    
                    <div>
                        <Link href="/admin/dip/create" prefetch>
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium inline-flex items-center gap-2">
                                <PlusCircle className="w-4 h-4" />
                                Tambah Data DIP
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Filters */}
                <Card className="border border-neutral-200 dark:border-neutral-800">
                    <CardContent className="p-4">
                        <form onSubmit={handleSearchSubmit} className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                            <div className="flex-1 w-full relative">
                                <Search className="absolute left-3 top-3.5 w-4 h-4 text-neutral-400" />
                                <Input
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Cari ringkasan, pejabat menguasai, atau penanggung jawab..."
                                    className="pl-9 h-11"
                                />
                            </div>
                            
                            <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-4 items-center">
                                {/* Year Filter */}
                                <div className="w-full sm:w-40">
                                    <select
                                        value={yearFilter}
                                        onChange={e => handleFilterChange({ year: e.target.value })}
                                        className="h-11 w-full rounded-md border border-neutral-200 bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none dark:border-neutral-850 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200"
                                    >
                                        <option value="">Semua Tahun</option>
                                        {years.map(y => (
                                            <option key={y} value={y}>{y}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* OPD Filter (Super Admin Only) */}
                                {isSuperAdmin && (
                                    <div className="w-full sm:w-56">
                                        <select
                                            value={opdFilter}
                                            onChange={e => handleFilterChange({ opd: e.target.value })}
                                            className="h-11 w-full rounded-md border border-neutral-200 bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none dark:border-neutral-850 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200"
                                        >
                                            <option value="">Semua OPD</option>
                                            {opdList.map(opd => (
                                                <option key={opd} value={opd}>{opd}</option>
                                            ))}
                                        </select>
                                    </div>
                                )}

                                <div className="flex w-full sm:w-auto gap-2">
                                    <Button type="submit" className="h-11 px-5 flex-1 sm:flex-none">
                                        Cari
                                    </Button>

                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handlePrint}
                                        className="h-11 px-4 border-neutral-300 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800 inline-flex items-center gap-1.5"
                                    >
                                        <Printer className="w-4 h-4 text-neutral-500" />
                                        PDF Laporan
                                    </Button>
                                </div>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* Table */}
                <Card className="border border-neutral-200 dark:border-neutral-800 flex-1 flex flex-col justify-between overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-neutral-50 dark:bg-neutral-950 text-neutral-500 uppercase tracking-wider text-xs border-b border-neutral-200 dark:border-neutral-800 font-bold">
                                <tr>
                                    <th className="px-6 py-4 style={{ width: '5%' }}">Tahun</th>
                                    <th className="px-6 py-4" style={{ width: '25%' }}>Ringkasan Informasi</th>
                                    <th className="px-6 py-4 text-center">Jenis Informasi</th>
                                    {isSuperAdmin && <th className="px-6 py-4">OPD</th>}
                                    <th className="px-6 py-4">Penanggung Jawab</th>
                                    <th className="px-6 py-4 text-center">Bentuk</th>
                                    <th className="px-6 py-4 text-center">Dokumen</th>
                                    <th className="px-6 py-4 text-right" style={{ width: '10%' }}>Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                {items.data.length > 0 ? (
                                    items.data.map(item => (
                                        <tr key={item.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50 transition-colors">
                                            <td className="px-6 py-4 text-center font-bold text-neutral-800 dark:text-neutral-200">
                                                {item.year}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="font-semibold text-neutral-800 dark:text-neutral-200 line-clamp-2">
                                                    {item.info_summary}
                                                </div>
                                                <div className="text-[11px] text-neutral-400 mt-0.5">
                                                    Dibuat: {item.creation_place_time}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center text-xs">
                                                <span className="inline-block px-2.5 py-1 rounded-full font-medium border border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-900 dark:bg-blue-950/20 dark:text-blue-400">
                                                    {item.info_type}
                                                </span>
                                            </td>
                                            {isSuperAdmin && (
                                                <td className="px-6 py-4 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                                                    {item.opd}
                                                </td>
                                            )}
                                            <td className="px-6 py-4">
                                                <div className="text-neutral-700 dark:text-neutral-300">{item.responsible_person}</div>
                                                <div className="text-xs text-neutral-400">Retensi: {item.retention_period}</div>
                                            </td>
                                            <td className="px-6 py-4 text-center text-xs">
                                                <span className="inline-block px-2 py-0.5 rounded border border-neutral-200 dark:border-neutral-750 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium">
                                                    {item.available_format}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                {item.document_url ? (
                                                    <a
                                                        href={item.document_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        title="Download Dokumen DIP"
                                                        className="inline-flex items-center justify-center p-1.5 rounded-full hover:bg-blue-50 dark:hover:bg-blue-950/20 text-blue-600 dark:text-blue-400 transition-colors"
                                                    >
                                                        <Download className="w-4 h-4" />
                                                    </a>
                                                ) : (
                                                    <span className="text-xs text-neutral-400 italic">Tidak ada</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link href={`/admin/dip/${item.id}/edit`} title="Edit Data DIP">
                                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-neutral-500 hover:text-amber-600">
                                                            <Edit2 className="w-4 h-4" />
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="h-8 w-8 text-neutral-500 hover:text-red-600"
                                                        onClick={() => handleDelete(item.id)}
                                                        title="Hapus Data DIP"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={isSuperAdmin ? 8 : 7} className="px-6 py-12 text-center text-neutral-400 dark:text-neutral-500">
                                            Tidak ditemukan data Daftar Informasi Publik (DIP).
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {items.links.length > 3 && (
                        <div className="bg-neutral-50 dark:bg-neutral-950 px-6 py-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                            <span className="text-xs text-neutral-500">
                                Menampilkan {items.data.length} dari {items.total} data DIP
                            </span>
                            <div className="flex items-center gap-1">
                                {items.links.map((link, idx) => {
                                    const isPrev = link.label.includes('Previous');
                                    const isNext = link.label.includes('Next');
                                    
                                    if (!link.url) return null;

                                    return (
                                        <Link
                                            key={idx}
                                            href={link.url}
                                            className={`h-8 min-w-[32px] px-2.5 rounded flex items-center justify-center text-xs font-semibold border transition-all ${
                                                link.active
                                                    ? 'bg-blue-600 border-blue-600 text-white'
                                                    : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-850'
                                            }`}
                                        >
                                            {isPrev ? <ChevronLeft className="w-4 h-4" /> : isNext ? <ChevronRight className="w-4 h-4" /> : link.label}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </>
    );
}

DIPIndex.layout = {
    breadcrumbs: [
        {
            title: 'Daftar Informasi Publik',
            href: '/admin/dip',
        },
    ],
};
