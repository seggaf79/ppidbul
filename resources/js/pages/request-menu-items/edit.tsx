import React from 'react';
import { useForm, Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Save } from 'lucide-react';
import InputError from '@/components/input-error';

interface PageItem {
    id: number;
    title: string;
    slug: string;
}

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
}

export default function EditRequestMenuItem({
    requestMenuItem,
    pages = []
}: {
    requestMenuItem: RequestMenuItem;
    pages?: PageItem[];
}) {
    const { data, setData, put, processing, errors } = useForm({
        title: requestMenuItem.title,
        type: requestMenuItem.type,
        page_id: (requestMenuItem.page_id || '') as string | number,
        module_route: requestMenuItem.module_route || '',
        url: requestMenuItem.url || '',
        sort_order: requestMenuItem.sort_order,
        is_active: requestMenuItem.is_active,
        is_button: requestMenuItem.is_button,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/admin/request-menu-items/${requestMenuItem.id}`);
    };

    return (
        <>
            <Head title={`Edit Menu - ${requestMenuItem.title}`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header */}
                <div className="flex items-center gap-3">
                    <Link href="/admin/request-menu-items">
                        <Button size="icon" variant="outline" className="h-9 w-9">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            Edit Menu Permohonan: {requestMenuItem.title}
                        </h1>
                        <p className="text-xs text-neutral-500">
                            Perbarui konfigurasi tautan pada blok &quot;Ingin Mengajukan Permohonan?&quot;.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
                    <Card className="border border-neutral-200 dark:border-neutral-800">
                        <CardHeader className="border-b border-neutral-100 pb-6 dark:border-neutral-800">
                            <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">
                                Edit Detail Menu
                            </CardTitle>
                            <CardDescription>
                                Perbarui label, tujuan link halaman/modul/URL, dan jenis tampilan tombol.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-6 pt-6">
                            
                            {/* Title */}
                            <div className="space-y-2">
                                <Label htmlFor="title">Label Menu</Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    placeholder="Contoh: Tata Cara Permohonan Informasi, Ajukan Sekarang"
                                    required
                                />
                                <InputError message={errors.title} />
                            </div>

                            {/* Type */}
                            <div className="space-y-2">
                                <Label htmlFor="type">Tipe Link Menu</Label>
                                <select
                                    id="type"
                                    value={data.type}
                                    onChange={(e) => setData('type', e.target.value)}
                                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 text-neutral-800 dark:text-neutral-200"
                                    required
                                >
                                    <option value="page">Halaman Statis (Custom Page)</option>
                                    <option value="module">Halaman Modul Sistem (Default Module)</option>
                                    <option value="url">Tautan Luar / URL Kustom (Custom URL)</option>
                                </select>
                                <InputError message={errors.type} />
                            </div>

                            {/* Conditional Page Selection */}
                            {data.type === 'page' && (
                                <div className="space-y-2">
                                    <Label htmlFor="page_id">Hubungkan ke Halaman Statis</Label>
                                    <select
                                        id="page_id"
                                        value={data.page_id}
                                        onChange={(e) => setData('page_id', e.target.value)}
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 text-neutral-800 dark:text-neutral-200"
                                        required
                                    >
                                        <option value="">Pilih Halaman...</option>
                                        {pages.map((p) => (
                                            <option key={p.id} value={p.id}>
                                                {p.title} (/halaman/{p.slug})
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.page_id} />
                                </div>
                            )}

                            {/* Conditional Module Selection */}
                            {data.type === 'module' && (
                                <div className="space-y-2">
                                    <Label htmlFor="module_route">Hubungkan ke Modul Sistem</Label>
                                    <select
                                        id="module_route"
                                        value={data.module_route}
                                        onChange={(e) => setData('module_route', e.target.value)}
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 text-neutral-800 dark:text-neutral-200"
                                        required
                                    >
                                        <option value="">Pilih Modul...</option>
                                        <option value="permohonan.create">Form Permohonan Informasi (/permohonan/baru)</option>
                                        <option value="permohonan.lacak">Lacak Permohonan Informasi (/permohonan/lacak)</option>
                                        <option value="keberatan.create">Form Keberatan Informasi (/keberatan/baru)</option>
                                        <option value="keberatan.lacak">Lacak Keberatan Informasi (/keberatan/lacak)</option>
                                        <option value="berita.index">Berita & Kabar (/berita)</option>
                                        <option value="faq.index">FAQ (Tanya Jawab) (/faq)</option>
                                        <option value="kontak.index">Kontak Kami (/kontak-kami)</option>
                                        <option value="download.public.index">Download / Unduhan (/download)</option>
                                        <option value="survei.index">Survei Kepuasan (SKM) (/survei)</option>
                                        <option value="dip.public.index">Daftar Informasi Publik (DIP) (/dip)</option>
                                    </select>
                                    <InputError message={errors.module_route} />
                                </div>
                            )}

                            {/* Conditional URL Selection */}
                            {data.type === 'url' && (
                                <div className="space-y-2">
                                    <Label htmlFor="url">URL / Tautan Kustom</Label>
                                    <Input
                                        id="url"
                                        value={data.url}
                                        onChange={(e) => setData('url', e.target.value)}
                                        placeholder="Contoh: https://google.com atau /halaman-kustom"
                                        required
                                    />
                                    <InputError message={errors.url} />
                                </div>
                            )}

                            {/* Option: Is CTA Button */}
                            <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-4 bg-neutral-50/50 dark:bg-neutral-900/50 space-y-2">
                                <div className="flex items-center space-x-2">
                                    <input
                                        type="checkbox"
                                        id="is_button"
                                        checked={data.is_button}
                                        onChange={(e) => setData('is_button', e.target.checked)}
                                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    <Label htmlFor="is_button" className="font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                                        Tampilkan sebagai Tombol Utama (CTA Button)
                                    </Label>
                                </div>
                                <p className="text-xs text-neutral-500 dark:text-neutral-400 pl-6">
                                    Jika dicentang, tautan ini akan dirender sebagai tombol utama kuning besar di blok permohonan. Jika tidak dicentang, tautan akan tampil sebagai daftar link berikon centang di bawah tombol.
                                </p>
                            </div>

                            {/* Sort Order */}
                            <div className="space-y-2">
                                <Label htmlFor="sort_order">Urutan Tampil (Angka)</Label>
                                <Input
                                    id="sort_order"
                                    type="number"
                                    value={data.sort_order}
                                    onChange={(e) => setData('sort_order', parseInt(e.target.value) || 0)}
                                    placeholder="0"
                                    required
                                />
                                <InputError message={errors.sort_order} />
                            </div>

                            {/* Active Switch */}
                            <div className="flex items-center space-x-2 pt-2">
                                <input
                                    type="checkbox"
                                    id="is_active"
                                    checked={data.is_active}
                                    onChange={(e) => setData('is_active', e.target.checked)}
                                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                />
                                <Label htmlFor="is_active" className="cursor-pointer font-medium">
                                    Aktifkan menu ini (tampilkan di blok permohonan)
                                </Label>
                            </div>

                        </CardContent>

                        <CardFooter className="flex justify-between border-t border-neutral-100 p-6 dark:border-neutral-800">
                            <Link href="/admin/request-menu-items">
                                <Button type="button" variant="outline">
                                    Batal
                                </Button>
                            </Link>
                            <Button type="submit" disabled={processing} className="bg-blue-600 hover:bg-blue-700 text-white">
                                <Save className="mr-2 h-4 w-4" />
                                Simpan Perubahan
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </>
    );
}

EditRequestMenuItem.layout = {
    breadcrumbs: [
        {
            title: 'Kelola Menu Permohonan',
            href: '/admin/request-menu-items',
        },
        {
            title: 'Edit Menu',
            href: '',
        },
    ],
};
