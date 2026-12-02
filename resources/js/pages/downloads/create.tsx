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
import { ArrowLeft, Send, Upload } from 'lucide-react';
import InputError from '@/components/input-error';

export default function CreateDownload() {
    const { data, setData, post, processing, errors, progress } = useForm({
        title: '',
        description: '',
        file: null as File | null,
    });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setData('file', file);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/downloads');
    };

    return (
        <>
            <Head title="Tambah File Baru" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header */}
                <div className="flex items-center gap-3">
                    <Link href="/admin/downloads">
                        <Button size="icon" variant="outline" className="h-9 w-9">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            Tambah File Baru
                        </h1>
                        <p className="text-xs text-neutral-500">
                            Unggah dokumen baru untuk pusat unduhan publik.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
                    <Card className="border border-neutral-200 dark:border-neutral-800">
                        <CardHeader className="border-b border-neutral-100 pb-6 dark:border-neutral-800">
                            <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">
                                Formulir File Unduhan Baru
                            </CardTitle>
                            <CardDescription>
                                Masukkan judul, keterangan, dan pilih file yang ingin diunggah.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-6 pt-6">
                            
                            {/* Title */}
                            <div className="space-y-2">
                                <Label htmlFor="title">Judul Dokumen / File</Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    placeholder="Contoh: Formulir Permohonan Informasi Publik (F-01)"
                                    required
                                    maxLength={255}
                                />
                                <InputError message={errors.title} />
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <Label htmlFor="description">Keterangan / Deskripsi (Opsional)</Label>
                                <textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    rows={4}
                                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200"
                                    placeholder="Masukkan penjelasan singkat mengenai berkas ini..."
                                    maxLength={5000}
                                />
                                <InputError message={errors.description} />
                            </div>

                            {/* File Upload */}
                            <div className="space-y-2">
                                <Label htmlFor="file">Berkas File</Label>
                                <div className="border-2 border-dashed border-neutral-200 dark:border-neutral-800 rounded-lg p-6 bg-neutral-50/50 dark:bg-neutral-900/30">
                                    <div className="flex flex-col items-center justify-center text-center">
                                        <Upload className="w-8 h-8 text-neutral-400 mb-2" />
                                        <span className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                                            {data.file ? data.file.name : 'Pilih Berkas'}
                                        </span>
                                        <span className="text-xs text-neutral-400 mt-1 mb-4 block">
                                            {data.file 
                                                ? `Ukuran: ${(data.file.size / 1024 / 1024).toFixed(2)} MB` 
                                                : 'Mendukung format PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, ZIP, RAR, Gambar (Maksimal 20MB)'
                                            }
                                        </span>
                                        <label htmlFor="file" className="cursor-pointer">
                                            <span className="bg-white hover:bg-neutral-50 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-neutral-800 dark:text-neutral-200 font-semibold px-4 py-2 border rounded-md text-xs shadow-sm inline-block transition-all">
                                                Cari File
                                            </span>
                                            <input
                                                id="file"
                                                type="file"
                                                onChange={handleFileChange}
                                                className="hidden"
                                                required
                                            />
                                        </label>
                                    </div>
                                </div>
                                <InputError message={errors.file} />
                            </div>

                            {/* Upload Progress */}
                            {progress && (
                                <div className="space-y-1.5">
                                    <div className="w-full bg-neutral-100 dark:bg-neutral-800 rounded-full h-2">
                                        <div 
                                            className="bg-blue-600 h-2 rounded-full transition-all duration-150" 
                                            style={{ width: `${progress.percentage}%` }}
                                        ></div>
                                    </div>
                                    <span className="text-xs text-neutral-550 dark:text-neutral-400 font-semibold block">
                                        Mengunggah berkas: {progress.percentage}% selesai...
                                    </span>
                                </div>
                            )}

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
                                        Simpan File
                                        <Send className="ml-2 h-4 w-4" />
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

CreateDownload.layout = {
    breadcrumbs: [
        {
            title: 'Kelola Download',
            href: '/admin/downloads',
        },
        {
            title: 'Tambah Baru',
            href: '',
        },
    ],
};
