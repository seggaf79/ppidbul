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
    Building2,
} from 'lucide-react';
import { toast } from 'sonner';

interface OpdItem {
    id: number;
    name: string;
    singkatan: string | null;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedOpds {
    data: OpdItem[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    total: number;
    per_page: number;
}

interface Filters {
    search?: string;
}

export default function OpdIndex({
    opds,
    filters,
}: {
    opds: PaginatedOpds;
    filters: Filters;
}) {
    const { flash } = usePage().props as any;
    const [search, setSearch] = useState(filters.search || '');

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
            '/admin/opds',
            { search },
            { preserveState: true }
        );
    };

    const handleDelete = (id: number, name: string) => {
        if (confirm(`Apakah Anda yakin ingin menghapus OPD "${name}"? Pengguna di bawah OPD ini akan diset menjadi tanpa OPD (null).`)) {
            router.delete(`/admin/opds/${id}`, {
                onSuccess: () => toast.success(`OPD "${name}" berhasil dihapus`),
            });
        }
    };

    return (
        <>
            <Head title="Manajemen OPD - Admin PPID" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <Building2 className="w-6 h-6 text-blue-600" />
                            Manajemen OPD
                        </h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Kelola daftar Organisasi Perangkat Daerah (OPD) yang terdaftar di Kabupaten Bulungan.
                        </p>
                    </div>
                    
                    <div>
                        <Link href="/admin/opds/create" prefetch>
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium inline-flex items-center gap-2">
                                <PlusCircle className="w-4 h-4" />
                                Tambah OPD Baru
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Filter and Search Panel */}
                <Card className="border border-neutral-200 dark:border-neutral-800">
                    <CardContent className="p-4">
                        <form onSubmit={handleSearchSubmit} className="flex gap-4 items-center">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-3.5 w-4 h-4 text-neutral-400" />
                                <Input
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Cari berdasarkan nama OPD atau singkatan..."
                                    className="pl-9 h-11"
                                />
                            </div>
                            <Button type="submit" className="h-11 px-6">
                                Cari
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* OPD Table */}
                <Card className="border border-neutral-200 dark:border-neutral-800 flex-1 flex flex-col justify-between overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-neutral-50 dark:bg-neutral-950 text-neutral-500 uppercase tracking-wider text-xs border-b border-neutral-200 dark:border-neutral-800 font-bold">
                                <tr>
                                    <th className="px-6 py-4">Nama OPD</th>
                                    <th className="px-6 py-4">Singkatan / Abbrev</th>
                                    <th className="px-6 py-4 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                {opds.data.length > 0 ? (
                                    opds.data.map(opdItem => (
                                        <tr key={opdItem.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50 transition-colors">
                                            <td className="px-6 py-4 font-semibold text-neutral-800 dark:text-neutral-200">
                                                {opdItem.name}
                                            </td>
                                            <td className="px-6 py-4 text-neutral-600 dark:text-neutral-400">
                                                {opdItem.singkatan || '-'}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link href={`/admin/opds/${opdItem.id}/edit`} title="Edit OPD">
                                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-neutral-500 hover:text-amber-600">
                                                            <Edit2 className="w-4 h-4" />
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="h-8 w-8 text-neutral-500 hover:text-red-600"
                                                        onClick={() => handleDelete(opdItem.id, opdItem.name)}
                                                        title="Hapus OPD"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={3} className="px-6 py-12 text-center text-neutral-400 dark:text-neutral-500">
                                            Tidak ditemukan data OPD.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {opds.links.length > 3 && (
                        <div className="bg-neutral-50 dark:bg-neutral-950 px-6 py-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                            <span className="text-xs text-neutral-500">
                                Menampilkan {opds.data.length} dari {opds.total} OPD
                            </span>
                            <div className="flex items-center gap-1">
                                {opds.links.map((link, idx) => {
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

OpdIndex.layout = {
    breadcrumbs: [
        {
            title: 'Kelola OPD',
            href: '/admin/opds',
        },
    ],
};
