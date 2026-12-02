import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Search,
    Edit2,
    Trash2,
    PlusCircle,
    ChevronLeft,
    ChevronRight,
    Eye,
    Newspaper
} from 'lucide-react';
import { toast } from 'sonner';

interface NewsItem {
    id: number;
    title: string;
    slug: string;
    thumbnail: string | null;
    status: string;
    created_at: string;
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

interface Filters {
    search?: string;
    status?: string;
}

export default function NewsIndex({
    news,
    filters,
}: {
    news: PaginatedNews;
    filters: Filters;
}) {
    const { flash } = usePage().props as any;
    const [search, setSearch] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || '');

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
            '/admin/news',
            { search, status: statusFilter },
            { preserveState: true }
        );
    };

    const handleStatusFilterChange = (status: string) => {
        setStatusFilter(status);
        router.get(
            '/admin/news',
            { search, status },
            { preserveState: true }
        );
    };

    const handleDelete = (id: number, title: string) => {
        if (confirm(`Apakah Anda yakin ingin menghapus berita "${title}"?`)) {
            router.delete(`/admin/news/${id}`, {
                onSuccess: () => toast.success(`Berita "${title}" berhasil dihapus`),
            });
        }
    };

    const getStatusBadgeClass = (status: string) => {
        return status === 'Published'
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800'
            : 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-neutral-850 dark:text-slate-400 dark:border-neutral-800';
    };

    return (
        <>
            <Head title="Kelola Berita" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <Newspaper className="w-6 h-6 text-blue-500" />
                            Kelola Berita & Kabar
                        </h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Tulis, sunting, publikasikan berita dan pengumuman resmi pemerintah untuk publik.
                        </p>
                    </div>
                    
                    <div>
                        <Link href="/admin/news/create" prefetch>
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium inline-flex items-center gap-2">
                                <PlusCircle className="w-4 h-4" />
                                Tulis Berita Baru
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Filter and Search */}
                <Card className="border border-neutral-200 dark:border-neutral-800">
                    <CardContent className="p-4">
                        <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-4 items-center justify-between">
                            <div className="flex-1 w-full relative">
                                <Search className="absolute left-3 top-3.5 w-4 h-4 text-neutral-400" />
                                <Input
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Cari berdasarkan judul berita atau slug..."
                                    className="pl-9 h-11"
                                />
                            </div>
                            
                            <div className="flex w-full md:w-auto gap-4 items-center">
                                <div className="flex-1 md:flex-initial">
                                    <select
                                        value={statusFilter}
                                        onChange={e => handleStatusFilterChange(e.target.value)}
                                        className="h-11 w-full md:w-48 rounded-md border border-neutral-200 bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none dark:border-neutral-850 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200"
                                    >
                                        <option value="">Semua Status</option>
                                        <option value="Draft">Draft</option>
                                        <option value="Published">Published</option>
                                    </select>
                                </div>

                                <Button type="submit" className="h-11 px-5">
                                    Cari
                                </Button>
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
                                    <th className="px-6 py-4" style={{ width: '10%' }}>Sampul</th>
                                    <th className="px-6 py-4" style={{ width: '40%' }}>Judul Berita</th>
                                    <th className="px-6 py-4" style={{ width: '15%' }}>Penulis</th>
                                    <th className="px-6 py-4 text-center" style={{ width: '12%' }}>Status</th>
                                    <th className="px-6 py-4 text-center" style={{ width: '13%' }}>Tanggal Dibuat</th>
                                    <th className="px-6 py-4 text-right" style={{ width: '10%' }}>Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                {news.data.length > 0 ? (
                                    news.data.map(newsItem => (
                                        <tr key={newsItem.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="w-14 h-10 bg-neutral-100 dark:bg-neutral-950 rounded border border-neutral-200 dark:border-neutral-850 overflow-hidden flex items-center justify-center shrink-0">
                                                    {newsItem.thumbnail ? (
                                                        <img
                                                            src={newsItem.thumbnail}
                                                            alt={newsItem.title}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <Newspaper className="w-4 h-4 text-neutral-400" />
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-semibold text-neutral-800 dark:text-neutral-200">
                                                <div className="line-clamp-2">{newsItem.title}</div>
                                                <div className="text-[10px] font-mono text-neutral-400 mt-0.5 truncate">/berita/{newsItem.slug}</div>
                                            </td>
                                            <td className="px-6 py-4 text-neutral-600 dark:text-neutral-400">
                                                {newsItem.author?.name || 'Staf PPID'}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <Badge className={`border text-xs px-2.5 py-0.5 font-medium rounded-full ${getStatusBadgeClass(newsItem.status)}`}>
                                                    {newsItem.status}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-center text-xs text-neutral-400">
                                                {new Date(newsItem.created_at).toLocaleDateString('id-ID')}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    {newsItem.status === 'Published' && (
                                                        <a
                                                            href={`/berita/${newsItem.slug}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            title="Buka Halaman Publik"
                                                        >
                                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-neutral-500 hover:text-blue-600">
                                                                <Eye className="w-4 h-4" />
                                                            </Button>
                                                        </a>
                                                    )}
                                                    <Link href={`/admin/news/${newsItem.id}/edit`} title="Edit Berita">
                                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-neutral-500 hover:text-amber-600">
                                                            <Edit2 className="w-4 h-4" />
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="h-8 w-8 text-neutral-500 hover:text-red-600"
                                                        onClick={() => handleDelete(newsItem.id, newsItem.title)}
                                                        title="Hapus Berita"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-neutral-400 dark:text-neutral-500">
                                            Tidak ditemukan data berita.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {news.links.length > 3 && (
                        <div className="bg-neutral-50 dark:bg-neutral-950 px-6 py-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                            <span className="text-xs text-neutral-500">
                                Menampilkan {news.data.length} dari {news.total} berita
                            </span>
                            <div className="flex items-center gap-1">
                                {news.links.map((link, idx) => {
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

NewsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Kelola Berita',
            href: '/admin/news',
        },
    ],
};
