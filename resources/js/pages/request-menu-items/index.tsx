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
    Link as LinkIcon,
    Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';

interface RequestMenuItem {
    id: number;
    title: string;
    type: string;
    page_id: number | null;
    module_route: string | null;
    url: string | null;
    sort_order: number;
    is_active: boolean;
    is_button: boolean;
    created_at: string;
    page?: {
        title: string;
        slug: string;
    };
}

export default function RequestMenuItemsIndex({ requestMenuItems }: { requestMenuItems: RequestMenuItem[] }) {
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
        if (confirm(`Apakah Anda yakin ingin menghapus menu permohonan "${title}"?`)) {
            router.delete(`/admin/request-menu-items/${id}`, {
                onSuccess: () => toast.success(`Menu permohonan "${title}" berhasil dihapus`),
            });
        }
    };

    const getStatusBadgeClass = (isActive: boolean) => {
        return isActive
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800'
            : 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-neutral-850 dark:text-slate-400 dark:border-neutral-800';
    };

    const resolveUrlPath = (item: RequestMenuItem) => {
        if (item.type === 'page') {
            return item.page ? `/halaman/${item.page.slug}` : '-';
        }
        if (item.type === 'url') {
            return item.url || '-';
        }

        switch (item.module_route) {
            case 'permohonan.create': return '/permohonan/baru';
            case 'permohonan.lacak': return '/permohonan/lacak';
            case 'keberatan.create': return '/keberatan/baru';
            case 'keberatan.lacak': return '/keberatan/lacak';
            case 'faq.index': return '/faq';
            case 'berita.index': return '/berita';
            case 'kontak.index': return '/kontak-kami';
            case 'download.public.index': return '/download';
            case 'survei.index': return '/survei';
            case 'dip.public.index': return '/dip';
            default: return '#';
        }
    };

    const resolveTargetLabel = (item: RequestMenuItem) => {
        if (item.type === 'page') {
            return item.page ? `Halaman: ${item.page.title}` : 'Halaman Terhapus';
        }
        if (item.type === 'url') {
            return 'URL Kustom';
        }

        switch (item.module_route) {
            case 'permohonan.create': return 'Modul: Form Permohonan Baru';
            case 'permohonan.lacak': return 'Modul: Lacak Permohonan';
            case 'keberatan.create': return 'Modul: Form Keberatan Baru';
            case 'keberatan.lacak': return 'Modul: Lacak Keberatan';
            case 'faq.index': return 'Modul: FAQ';
            case 'berita.index': return 'Modul: Berita & Kabar';
            case 'kontak.index': return 'Modul: Kontak Kami';
            case 'download.public.index': return 'Modul: Download Unduhan';
            case 'survei.index': return 'Modul: Survei Kepuasan (SKM)';
            case 'dip.public.index': return 'Modul: Daftar Informasi Publik (DIP)';
            default: return 'Modul Kustom';
        }
    };

    return (
        <>
            <Head title="Kelola Menu Permohonan" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <Menu className="w-6 h-6 text-blue-500" />
                            Kelola Menu Permohonan
                        </h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Atur tautan menu pada blok &quot;Ingin Mengajukan Permohonan?&quot; di halaman beranda secara dinamis.
                        </p>
                    </div>
                    
                    <div>
                        <Link href="/admin/request-menu-items/create" prefetch>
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
                                    <th className="px-6 py-4" style={{ width: '28%' }}>Label Menu</th>
                                    <th className="px-6 py-4" style={{ width: '30%' }}>Target Link / Tipe</th>
                                    <th className="px-6 py-4 text-center" style={{ width: '16%' }}>Tampilan</th>
                                    <th className="px-6 py-4 text-center" style={{ width: '8%' }}>Urutan</th>
                                    <th className="px-6 py-4 text-center" style={{ width: '8%' }}>Status</th>
                                    <th className="px-6 py-4 text-right" style={{ width: '10%' }}>Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                {requestMenuItems.length > 0 ? (
                                    requestMenuItems.map(item => (
                                        <tr key={item.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50 transition-colors">
                                            <td className="px-6 py-4 font-semibold text-neutral-800 dark:text-neutral-200 flex items-center gap-2">
                                                <LinkIcon className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                                                <span>{item.title}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-neutral-700 dark:text-neutral-300 text-xs flex items-center gap-1.5">
                                                    {resolveTargetLabel(item)}
                                                </div>
                                                <div className="text-[10px] font-mono text-neutral-400 mt-0.5 truncate">
                                                    {resolveUrlPath(item)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                {item.is_button ? (
                                                    <Badge className="border text-xs px-2.5 py-0.5 font-medium rounded-full bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800 inline-flex items-center gap-1">
                                                        <Sparkles className="w-3 h-3" />
                                                        Tombol Utama (CTA)
                                                    </Badge>
                                                ) : (
                                                    <Badge className="border text-xs px-2.5 py-0.5 font-medium rounded-full bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800">
                                                        Link Menu List
                                                    </Badge>
                                                )}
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
                                                    <Link href={`/admin/request-menu-items/${item.id}/edit`} title="Edit Menu">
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
                                        <td colSpan={6} className="px-6 py-12 text-center text-neutral-400 dark:text-neutral-500">
                                            Belum ada menu permohonan yang dibuat.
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

RequestMenuItemsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Kelola Menu Permohonan',
            href: '/admin/request-menu-items',
        },
    ],
};
