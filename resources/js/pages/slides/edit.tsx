import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Save, Image as ImageIcon } from 'lucide-react';
import InputError from '@/components/input-error';

interface Slide {
    id: number;
    image_path: string;
    title: string;
    description: string | null;
    button_text: string | null;
    button_link: string | null;
    sort_order: number;
    is_active: boolean;
}

export default function EditSlide({ slide }: { slide: Slide }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        title: slide.title,
        description: slide.description || '',
        button_text: slide.button_text || '',
        button_link: slide.button_link || '',
        sort_order: slide.sort_order.toString(),
        is_active: slide.is_active ? '1' : '0',
        image: null as File | null,
    });

    const [imagePreview, setImagePreview] = useState<string | null>(slide.image_path);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setData('image', file);

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            setImagePreview(slide.image_path);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // POST submit with _method='PUT' is required by Laravel for file uploads on update
        post(`/admin/slides/${slide.id}`, {
            forceFormData: true,
        });
    };

    return (
        <>
            <Head title="Ubah Slide Utama" />

            <div className="flex flex-col gap-6 p-6 max-w-4xl mx-auto w-full">
                <div className="flex items-center gap-2">
                    <Link href="/admin/slides">
                        <Button variant="outline" size="icon" className="h-8 w-8">
                            <ArrowLeft className="w-4 h-4" />
                        </Button>
                    </Link>
                    <div>
                        <h2 className="text-xl font-bold tracking-tight">Ubah Slide Utama</h2>
                        <p className="text-sm text-neutral-500">Edit data banner utama carousel halaman depan.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <Card className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                        <CardHeader className="border-b border-slate-100 dark:border-slate-800 pb-5">
                            <CardTitle className="text-lg">Formulir Slide</CardTitle>
                            <CardDescription>Lengkapi isian data dan unggah gambar pengganti jika ingin memperbarui visual banner.</CardDescription>
                        </CardHeader>
                        
                        <CardContent className="p-6 space-y-6">
                            {/* Grid 2 Column */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                
                                {/* Image Uploader and Preview */}
                                <div className="md:col-span-1 space-y-2">
                                    <Label>Gambar Banner</Label>
                                    <div className="relative border-2 border-dashed border-slate-200 hover:border-blue-500 dark:border-slate-800 dark:hover:border-blue-400 rounded-xl overflow-hidden bg-slate-50/50 dark:bg-slate-950/20 aspect-[16/10] flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-colors group">
                                        <input
                                            type="file"
                                            accept=".jpg,.jpeg,.png,.gif,.webp"
                                            onChange={handleImageChange}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                                        />
                                        {imagePreview ? (
                                            <div className="absolute inset-0 w-full h-full z-10">
                                                <img
                                                    src={imagePreview}
                                                    alt="Preview"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center justify-center space-y-1 text-slate-400 dark:text-slate-600 group-hover:text-blue-500">
                                                <ImageIcon className="w-8 h-8" />
                                                <span className="text-xs font-semibold">Pilih Gambar</span>
                                                <span className="text-[10px]">Rasio 16:9 (Maks. 5MB)</span>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-[10px] text-neutral-400 dark:text-neutral-500 italic">Biarkan kosong jika tidak ingin mengubah gambar.</p>
                                    <InputError message={errors.image} />
                                </div>

                                {/* Slide Data */}
                                <div className="md:col-span-2 space-y-4">
                                    <div className="space-y-1.5">
                                        <Label htmlFor="title">Judul Banner *</Label>
                                        <Input
                                            id="title"
                                            value={data.title}
                                            onChange={e => setData('title', e.target.value)}
                                            placeholder="Masukkan judul menarik..."
                                            required
                                        />
                                        <InputError message={errors.title} />
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label htmlFor="description">Deskripsi Singkat</Label>
                                        <textarea
                                            id="description"
                                            value={data.description}
                                            onChange={e => setData('description', e.target.value)}
                                            rows={3}
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring dark:border-neutral-800"
                                            placeholder="Tuliskan keterangan detail slide..."
                                        />
                                        <InputError message={errors.description} />
                                    </div>
                                </div>
                            </div>

                            {/* Additional Actions & Controls */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 dark:border-slate-800 pt-6">
                                <div className="space-y-4">
                                    <div className="space-y-1.5">
                                        <Label htmlFor="button_text">Teks Tombol Aksi (Optional)</Label>
                                        <Input
                                            id="button_text"
                                            value={data.button_text}
                                            onChange={e => setData('button_text', e.target.value)}
                                            placeholder="Contoh: Ajukan Sekarang, Lihat FAQ"
                                        />
                                        <InputError message={errors.button_text} />
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label htmlFor="button_link">Tautan Tombol Aksi (Optional)</Label>
                                        <Input
                                            id="button_link"
                                            value={data.button_link}
                                            onChange={e => setData('button_link', e.target.value)}
                                            placeholder="Contoh: /permohonan/baru, https://google.com"
                                        />
                                        <InputError message={errors.button_link} />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-1.5">
                                        <Label htmlFor="sort_order">Nomor Urutan Tampil *</Label>
                                        <Input
                                            id="sort_order"
                                            type="number"
                                            min="0"
                                            value={data.sort_order}
                                            onChange={e => setData('sort_order', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.sort_order} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Status Tampil</Label>
                                        <div className="flex items-center gap-4 mt-1">
                                            <label className="flex cursor-pointer items-center space-x-2 text-sm">
                                                <input
                                                    type="radio"
                                                    name="is_active"
                                                    value="1"
                                                    checked={data.is_active === '1'}
                                                    onChange={() => setData('is_active', '1')}
                                                    className="text-blue-600 focus:ring-blue-500"
                                                />
                                                <span className="text-slate-700 dark:text-slate-300">Aktif (Tampilkan)</span>
                                            </label>
                                            <label className="flex cursor-pointer items-center space-x-2 text-sm">
                                                <input
                                                    type="radio"
                                                    name="is_active"
                                                    value="0"
                                                    checked={data.is_active === '0'}
                                                    onChange={() => setData('is_active', '0')}
                                                    className="text-blue-600 focus:ring-blue-500"
                                                />
                                                <span className="text-slate-700 dark:text-slate-300">Nonaktif (Sembunyikan)</span>
                                            </label>
                                        </div>
                                        <InputError message={errors.is_active} />
                                    </div>
                                </div>
                            </div>
                        </CardContent>

                        <CardFooter className="border-t border-slate-100 dark:border-slate-800 p-6 flex justify-end gap-3">
                            <Link href="/admin/slides">
                                <Button type="button" variant="outline" className="font-semibold rounded-lg px-4 h-9">
                                    Batal
                                </Button>
                            </Link>
                            <Button type="submit" disabled={processing} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold inline-flex items-center gap-1.5 rounded-lg px-4 h-9 shadow-md shadow-blue-500/10">
                                <Save className="w-4 h-4" />
                                Perbarui Slide
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </>
    );
}

EditSlide.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Kelola Slider', href: '/admin/slides' },
        { title: 'Ubah Slide', href: '' },
    ],
};
