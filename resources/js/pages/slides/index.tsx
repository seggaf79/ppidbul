import React from 'react';
import { Head, Link, router } from '@inertiajs/react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
    Plus, 
    Edit, 
    Trash2, 
    ExternalLink, 
    Eye, 
    EyeOff, 
    ArrowUpDown,
    Check,
    X
} from 'lucide-react';


interface Slide {
    id: number;
    image_path: string;
    title: string;
    description: string | null;
    button_text: string | null;
    button_link: string | null;
    sort_order: number;
    is_active: boolean;
    created_at: string;
}

export default function SlidesIndex({ slides = [] }: { slides: Slide[] }) {
    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus slide ini?')) {
            router.delete(`/admin/slides/${id}`);
        }
    };

    return (
        <>
            <Head title="Kelola Slider Utama" />

            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Kelola Slider Utama</h2>
                        <p className="text-sm text-neutral-500">
                            Kelola gambar banner, judul, dan deskripsi carousel pada halaman depan portal PPID.
                        </p>
                    </div>
                    <Link href="/admin/slides/create">
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold inline-flex items-center gap-1.5 rounded-lg px-4 h-9">
                            <Plus className="w-4 h-4" />
                            Tambah Slide
                        </Button>
                    </Link>
                </div>

                <Card className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <CardContent className="p-0">
                        {slides.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-slate-50 dark:bg-slate-950 text-neutral-500 uppercase tracking-wider text-xs border-b border-slate-200 dark:border-slate-800 font-bold">
                                        <tr>
                                            <th className="px-6 py-4 w-[100px]">Preview</th>
                                            <th className="px-6 py-4">Judul Slide</th>
                                            <th className="px-6 py-4">Teks & Link Tombol</th>
                                            <th className="px-6 py-4 text-center w-[100px]">Urutan</th>
                                            <th className="px-6 py-4 text-center w-[120px]">Status</th>
                                            <th className="px-6 py-4 text-right w-[150px]">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                        {slides.map((slide) => (
                                            <tr key={slide.id} className="hover:bg-slate-50/30 dark:hover:bg-slate-950/10 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="relative w-16 aspect-[16/10] rounded-md overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800">
                                                        <img
                                                            src={slide.image_path}
                                                            alt={slide.title}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 font-semibold text-slate-800 dark:text-slate-200">
                                                    <div>
                                                        <span className="block">{slide.title}</span>
                                                        {slide.description && (
                                                            <span className="block text-xs font-normal text-slate-400 mt-1 max-w-sm truncate">
                                                                {slide.description}
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    {slide.button_text ? (
                                                        <div className="flex flex-col gap-0.5">
                                                            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                                                                "{slide.button_text}"
                                                            </span>
                                                            {slide.button_link && (
                                                                <span className="text-[10px] text-blue-500 font-mono truncate max-w-[150px] inline-flex items-center gap-0.5">
                                                                    {slide.button_link}
                                                                    <ExternalLink className="w-2.5 h-2.5" />
                                                                </span>
                                                            )}
                                                        </div>
                                                    ) : (
                                                        <span className="text-xs text-neutral-400 italic">Tanpa Tombol</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-center font-bold text-slate-700 dark:text-slate-350">
                                                    {slide.sort_order}
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    {slide.is_active ? (
                                                        <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-800/80 rounded-full text-xs font-medium px-2 py-0.5">
                                                            Aktif
                                                        </Badge>
                                                    ) : (
                                                        <Badge variant="secondary" className="bg-neutral-100 text-neutral-500 border border-neutral-200 hover:bg-neutral-100 dark:bg-neutral-900 dark:text-neutral-400 dark:border-neutral-800 rounded-full text-xs font-medium px-2 py-0.5">
                                                            Nonaktif
                                                        </Badge>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-1.5">
                                                        <Link href={`/admin/slides/${slide.id}/edit`}>
                                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-500 hover:text-slate-800 dark:hover:text-white" title="Ubah Slide">
                                                                <Edit className="w-4 h-4" />
                                                            </Button>
                                                        </Link>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleDelete(slide.id)}
                                                            className="h-8 w-8 text-neutral-500 hover:text-red-600 dark:hover:text-red-400"
                                                            title="Hapus Slide"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="py-16 text-center text-neutral-400 dark:text-neutral-500">
                                <p className="italic">Belum ada slide terdaftar di database.</p>
                                <p className="text-xs mt-1">Halaman depan akan otomatis menggunakan banner slide default.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

SlidesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Kelola Slider', href: '/admin/slides' },
    ],
};
