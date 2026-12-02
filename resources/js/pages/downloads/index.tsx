import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
    Search,
    Edit2,
    Trash2,
    PlusCircle,
    ChevronLeft,
    ChevronRight,
    DownloadCloud,
    FileText,
    Download
} from 'lucide-react';
import { toast } from 'sonner';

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

export default function DownloadsIndex({
    downloads,
    filters,
}: {
    downloads: PaginatedDownloads;
    filters: { search?: string };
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
            '/admin/downloads',
            { search },
            { preserveState: true }
        );
    };

    const handleDelete = (id: number, title: string) => {
        if (confirm(`Apakah Anda yakin ingin menghapus file "${title}"?`)) {
            router.delete(`/admin/downloads/${id}`, {
                onSuccess: () => toast.success('File berhasil dihapus'),
            });
        }
    };

    return (
        <>
            <Head title="Kelola Download" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <DownloadCloud className="w-6 h-6 text-blue-500" />
                            Kelola Download
                        </h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Unggah dan kelola file unduhan untuk diakses oleh publik.
                        </p>
                    </div>
                    
                    <div>
                        <Link href="/admin/downloads/create" prefetch>
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium inline-flex items-center gap-2">
                                <PlusCircle className="w-4 h-4" />
                                Tambah File Baru
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Filter and Search */}
                <Card className="border border-neutral-200 dark:border-neutral-800">
                    <CardContent className="p-4">
                        <form onSubmit={handleSearchSubmit} className="flex gap-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-3.5 w-4 h-4 text-neutral-450 dark:text-slate-500" />
                                <Input
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Cari file berdasarkan judul atau deskripsi..."
                                    className="pl-9 h-11 border-outline-variant bg-transparent dark:text-white"
                                />
                            </div>
                            <Button type="submit" className="h-11 px-6">
                                Cari
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Table */}
                <Card className="border border-neutral-200 dark:border-neutral-800 flex-1 flex flex-col justify-between overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-neutral-50 dark:bg-neutral-950 text-neutral-500 uppercase tracking-wider text-xs border-b border-neutral-200 dark:border-neutral-800 font-bold">
                                <tr>
                                    <th className="px-6 py-4" style={{ width: '45%' }}>Judul / File</th>
                                    <th className="px-6 py-4 text-center" style={{ width: '15%' }}>Ukuran</th>
                                    <th className="px-6 py-4 text-center" style={{ width: '15%' }}>Total Clicks</th>
                                    <th className="px-6 py-4 text-center" style={{ width: '15%' }}>Tanggal Upload</th>
                                    <th className="px-6 py-4 text-right" style={{ width: '10%' }}>Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                {downloads.data.length > 0 ? (
                                    downloads.data.map(item => (
                                        <tr key={item.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-start gap-3">
                                                    <div className="p-2 bg-neutral-100 dark:bg-neutral-800 rounded text-neutral-600 dark:text-neutral-400 shrink-0">
                                                        <FileText className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <span className="font-semibold text-neutral-800 dark:text-neutral-200 block">
                                                            {item.title}
                                                        </span>
                                                        {item.description && (
                                                            <span className="text-xs text-neutral-500 dark:text-neutral-400 block mt-0.5 line-clamp-1 font-normal">
                                                                {item.description}
                                                            </span>
                                                        )}
                                                        <a
                                                            href={`/download/file/${item.id}`}
                                                            className="text-xs text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 mt-1 font-semibold"
                                                        >
                                                            <Download className="w-3 h-3" /> Unduh
                                                        </a>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center font-mono text-neutral-600 dark:text-neutral-400">
                                                {item.file_size || '-'}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <Badge variant="secondary" className="font-semibold">
                                                    {item.download_count} kali
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-center text-xs text-neutral-500">
                                                {new Date(item.created_at).toLocaleDateString('id-ID', {
                                                    day: 'numeric',
                                                    month: 'short',
                                                    year: 'numeric'
                                                })}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link href={`/admin/downloads/${item.id}/edit`} title="Edit File">
                                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-neutral-500 hover:text-amber-600">
                                                            <Edit2 className="w-4 h-4" />
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="h-8 w-8 text-neutral-500 hover:text-red-600"
                                                        onClick={() => handleDelete(item.id, item.title)}
                                                        title="Hapus File"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-neutral-450 dark:text-neutral-500 italic">
                                            Tidak ditemukan data file download.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {downloads.links.length > 3 && (
                        <div className="bg-neutral-50 dark:bg-neutral-950 px-6 py-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                            <span className="text-xs text-neutral-550">
                                Menampilkan {downloads.data.length} dari {downloads.total} file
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

DownloadsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Kelola Download',
            href: '/admin/downloads',
        },
    ],
};
