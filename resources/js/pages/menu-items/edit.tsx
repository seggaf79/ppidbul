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

interface MenuItem {
    id: number;
    title: string;
    type: string;
    page_id: number | null;
    module_route: string | null;
    url: string | null;
    parent_id?: number | null;
    sort_order: number;
    is_active: boolean;
}

interface PageItem {
    id: number;
    title: string;
    slug: string;
}

export default function EditMenuItem({
    menuItem,
    pages = [],
    parentMenuItems = [],
}: {
    menuItem: MenuItem;
    pages?: PageItem[];
    parentMenuItems?: { id: number; title: string }[];
}) {
    const { data, setData, put, processing, errors } = useForm({
        title: menuItem.title || '',
        type: menuItem.type || 'page',
        page_id: menuItem.page_id || '',
        module_route: menuItem.module_route || '',
        url: menuItem.url || '',
        sort_order: menuItem.sort_order ?? 0,
        is_active: menuItem.is_active ?? true,
        parent_id: menuItem.parent_id || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/admin/menu-items/${menuItem.id}`);
    };

    return (
        <>
            <Head title="Edit Menu" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header */}
                <div className="flex items-center gap-3">
                    <Link href="/admin/menu-items">
                        <Button size="icon" variant="outline" className="h-9 w-9">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            Edit Menu Navigasi
                        </h1>
                        <p className="text-xs text-neutral-500">
                            Perbarui rincian label menu, tujuan link, status, atau urutan tampilannya.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
                    <Card className="border border-neutral-200 dark:border-neutral-800">
                        <CardHeader className="border-b border-neutral-100 pb-6 dark:border-neutral-800">
                            <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">
                                Formulir Edit Menu
                            </CardTitle>
                            <CardDescription>
                                Perbarui detail menu dan simpan perubahan Anda.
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
                                    placeholder="Contoh: Profil, Layanan, Berita"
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
                                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 text-neutral-800 dark:text-neutral-250"
                                    required
                                >
                                    <option value="page">Halaman Statis (Custom Page)</option>
                                    <option value="module">Halaman Modul Sistem (Default Module)</option>
                                    <option value="url">Tautan Luar / URL Kustom (Custom URL)</option>
                                </select>
                                <InputError message={errors.type} />
                            </div>

                            {/* Parent Menu */}
                            <div className="space-y-2">
                                <Label htmlFor="parent_id">Induk Menu (Parent Menu)</Label>
                                <select
                                    id="parent_id"
                                    value={data.parent_id}
                                    onChange={(e) => setData('parent_id', e.target.value)}
                                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 text-neutral-800 dark:text-neutral-250"
                                >
                                    <option value="">Tanpa Induk (Menu Utama / Top Level)</option>
                                    {parentMenuItems.map((p) => (
                                        <option key={p.id} value={p.id}>
                                            {p.title}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={errors.parent_id} />
                            </div>

                            {/* Conditional Page Selection */}
                            {data.type === 'page' && (
                                <div className="space-y-2">
                                    <Label htmlFor="page_id">Hubungkan ke Halaman Statis</Label>
                                    <select
                                        id="page_id"
                                        value={data.page_id}
                                        onChange={(e) => setData('page_id', e.target.value)}
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 text-neutral-800 dark:text-neutral-250"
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
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 text-neutral-800 dark:text-neutral-250"
                                        required
                                    >
                                        <option value="">Pilih Modul...</option>
                                        <option value="berita.index">Berita & Kabar (/berita)</option>
                                        <option value="faq.index">FAQ (Tanya Jawab) (/faq)</option>
                                        <option value="permohonan.create">Form Permohonan Informasi (/permohonan/baru)</option>
                                        <option value="permohonan.lacak">Lacak Permohonan Informasi (/permohonan/lacak)</option>
                                        <option value="keberatan.create">Form Keberatan Informasi (/keberatan/baru)</option>
                                        <option value="keberatan.lacak">Lacak Keberatan Informasi (/keberatan/lacak)</option>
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

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {/* Sort Order */}
                                <div className="space-y-2">
                                    <Label htmlFor="sort_order">Urutan Tampilan</Label>
                                    <Input
                                        id="sort_order"
                                        type="number"
                                        min="0"
                                        value={data.sort_order}
                                        onChange={(e) => setData('sort_order', parseInt(e.target.value) || 0)}
                                        required
                                    />
                                    <InputError message={errors.sort_order} />
                                </div>

                                {/* Status */}
                                <div className="space-y-2">
                                    <Label htmlFor="is_active">Status Menu</Label>
                                    <select
                                        id="is_active"
                                        value={data.is_active ? '1' : '0'}
                                        onChange={(e) => setData('is_active', e.target.value === '1')}
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 text-neutral-800 dark:text-neutral-250"
                                        required
                                    >
                                        <option value="1">Aktif (Tampilkan)</option>
                                        <option value="0">Nonaktif (Sembunyikan)</option>
                                    </select>
                                    <InputError message={errors.is_active} />
                                </div>
                            </div>
                        </CardContent>

                        <CardFooter className="flex items-center justify-end border-t border-neutral-100 p-6 dark:border-neutral-800">
                            <Button
                                type="submit"
                                disabled={processing}
                                className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-6 py-2.5 font-semibold text-white hover:bg-blue-700 md:w-auto"
                            >
                                {processing ? (
                                    <>
                                        <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                                        Menyimpan...
                                    </>
                                ) : (
                                    <>
                                        Simpan Perubahan
                                        <Save className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </>
    );
}

EditMenuItem.layout = {
    breadcrumbs: [
        {
            title: 'Kelola Menu',
            href: '/admin/menu-items',
        },
        {
            title: 'Edit Menu',
            href: '',
        },
    ],
};
