import React from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Edit2,
    Trash2,
    PlusCircle,
    Menu,
    Link as LinkIcon
} from 'lucide-react';
import { toast } from 'sonner';

interface MenuItem {
    id: number;
    title: string;
    type: string;
    page_id: number | null;
    module_route: string | null;
    url: string | null;
    parent_id: number | null;
    sort_order: number;
    is_active: boolean;
    created_at: string;
    page?: {
        title: string;
        slug: string;
    };
    parent?: {
        title: string;
    } | null;
}

export default function MenuItemsIndex({ menuItems }: { menuItems: MenuItem[] }) {
    const { flash } = usePage().props as any;

    React.useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    const handleDelete = (id: number, title: string) => {
        if (confirm(`Apakah Anda yakin ingin menghapus menu "${title}"?`)) {
            router.delete(`/admin/menu-items/${id}`, {
                onSuccess: () => toast.success(`Menu "${title}" berhasil dihapus`),
            });
        }
    };

    const getStatusBadgeClass = (isActive: boolean) => {
        return isActive
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800'
            : 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-neutral-850 dark:text-slate-400 dark:border-neutral-800';
    };

    const resolveUrlPath = (item: MenuItem) => {
        if (item.type === 'page') {
            return item.page ? `/halaman/${item.page.slug}` : '-';
        }
        if (item.type === 'url') {
            return item.url || '-';
        }

        switch (item.module_route) {
            case 'faq.index': return '/faq';
            case 'berita.index': return '/berita';
            case 'permohonan.create': return '/permohonan/baru';
            case 'permohonan.lacak': return '/permohonan/lacak';
            case 'keberatan.create': return '/keberatan/baru';
            case 'keberatan.lacak': return '/keberatan/lacak';
            default: return '#';
        }
    };

    const resolveTargetLabel = (item: MenuItem) => {
        if (item.type === 'page') {
            return item.page ? `Halaman: ${item.page.title}` : 'Halaman Terhapus';
        }
        if (item.type === 'url') {
            return 'URL Kustom';
        }

        switch (item.module_route) {
            case 'faq.index': return 'Modul: FAQ';
            case 'berita.index': return 'Modul: Berita & Kabar';
            case 'permohonan.create': return 'Modul: Permohonan Baru';
            case 'permohonan.lacak': return 'Modul: Lacak Permohonan';
            case 'keberatan.create': return 'Modul: Keberatan Baru';
            case 'keberatan.lacak': return 'Modul: Lacak Keberatan';
            default: return 'Modul Kustom';
        }
    };

    return (
        <>
            <Head title="Kelola Menu Utama" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <Menu className="w-6 h-6 text-blue-500" />
                            Kelola Menu Utama
                        </h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Atur susunan menu navigasi utama situs portal publik secara dinamis.
                        </p>
                    </div>
                    
                    <div>
                        <Link href="/admin/menu-items/create" prefetch>
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium inline-flex items-center gap-2">
                                <PlusCircle className="w-4 h-4" />
                                Tambah Menu Baru
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Table */}
                <Card className="border border-neutral-200 dark:border-neutral-800 flex-1 flex flex-col justify-between overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-neutral-50 dark:bg-neutral-950 text-neutral-500 uppercase tracking-wider text-xs border-b border-neutral-200 dark:border-neutral-800 font-bold">
                                <tr>
                                    <th className="px-6 py-4" style={{ width: '25%' }}>Label Menu</th>
                                    <th className="px-6 py-4" style={{ width: '30%' }}>Target Link / Tipe</th>
                                    <th className="px-6 py-4 text-center" style={{ width: '15%' }}>Urutan</th>
                                    <th className="px-6 py-4 text-center" style={{ width: '15%' }}>Status</th>
                                    <th className="px-6 py-4 text-right" style={{ width: '15%' }}>Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                {menuItems.length > 0 ? (
                                    menuItems.map(item => (
                                        <tr key={item.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50 transition-colors">
                                            <td className="px-6 py-4 font-semibold text-neutral-800 dark:text-neutral-200 flex items-center gap-2">
                                                {item.parent_id ? (
                                                    <span className="text-neutral-400 font-mono pl-4 mr-1">└─</span>
                                                ) : (
                                                    <LinkIcon className="w-3.5 h-3.5 text-neutral-400" />
                                                )}
                                                {item.title}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-neutral-700 dark:text-neutral-300 text-xs flex items-center gap-1.5">
                                                    {resolveTargetLabel(item)}
                                                    {item.parent && (
                                                        <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-neutral-300 text-neutral-500 font-normal">
                                                            Induk: {item.parent.title}
                                                        </Badge>
                                                    )}
                                                </div>
                                                <div className="text-[10px] font-mono text-neutral-400 mt-0.5 truncate">
                                                    {resolveUrlPath(item)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center font-mono text-neutral-600 dark:text-neutral-400">
                                                {item.sort_order}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <Badge className={`border text-xs px-2.5 py-0.5 font-medium rounded-full ${getStatusBadgeClass(item.is_active)}`}>
                                                    {item.is_active ? 'Aktif' : 'Nonaktif'}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link href={`/admin/menu-items/${item.id}/edit`} title="Edit Menu">
                                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-neutral-500 hover:text-amber-600">
                                                            <Edit2 className="w-4 h-4" />
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="h-8 w-8 text-neutral-500 hover:text-red-600"
                                                        onClick={() => handleDelete(item.id, item.title)}
                                                        title="Hapus Menu"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-neutral-400 dark:text-neutral-500">
                                            Belum ada menu navigasi yang dibuat.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </>
    );
}

MenuItemsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Kelola Menu',
            href: '/admin/menu-items',
        },
    ],
};
