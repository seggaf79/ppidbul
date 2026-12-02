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
import { ArrowLeft, Send, Upload, FileText, Download } from 'lucide-react';
import InputError from '@/components/input-error';

interface DownloadItem {
    id: number;
    title: string;
    description: string | null;
    file_path: string;
    file_size: string | null;
    download_count: number;
    created_at: string;
}

export default function EditDownload({ download }: { download: DownloadItem }) {
    const { data, setData, post, processing, errors, progress } = useForm({
        title: download.title || '',
        description: download.description || '',
        file: null as File | null,
        _method: 'PUT',
    });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setData('file', file);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/admin/downloads/${download.id}`);
    };

    // Extract filename from file path
    const existingFileName = download.file_path ? download.file_path.split('/').pop() : '';

    return (
        <>
            <Head title="Edit File" />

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
                            Edit File
                        </h1>
                        <p className="text-xs text-neutral-500">
                            Ubah informasi berkas atau unggah berkas baru untuk menggantikannya.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
                    <Card className="border border-neutral-200 dark:border-neutral-800">
                        <CardHeader className="border-b border-neutral-100 pb-6 dark:border-neutral-800">
                            <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">
                                Formulir Edit File Unduhan
                            </CardTitle>
                            <CardDescription>
                                Perbarui judul, keterangan, atau ganti berkas dokumen.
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

                            {/* Current File Display */}
                            <div className="p-4 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2">
                                <span className="text-xs font-bold text-neutral-500 dark:text-neutral-400 block uppercase tracking-wider">
                                    Berkas Saat Ini:
                                </span>
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex items-start gap-3 min-w-0">
                                        <div className="p-2 bg-neutral-200/60 dark:bg-neutral-800 rounded text-neutral-600 dark:text-neutral-400 shrink-0">
                                            <FileText className="w-5 h-5" />
                                        </div>
                                        <div className="min-w-0">
                                            <span className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 block truncate">
                                                {existingFileName}
                                            </span>
                                            <span className="text-xs text-neutral-450 dark:text-neutral-500 block">
                                                Ukuran: {download.file_size || '-'} | Diunduh: {download.download_count} kali
                                            </span>
                                        </div>
                                    </div>
                                    <a
                                        href={`/download/file/${download.id}`}
                                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline shrink-0"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <Download className="w-3.5 h-3.5" /> Unduh Berkas
                                    </a>
                                </div>
                            </div>

                            {/* File Upload (Optional replacement) */}
                            <div className="space-y-2">
                                <Label htmlFor="file">Ganti Berkas File (Opsional)</Label>
                                <div className="border-2 border-dashed border-neutral-200 dark:border-neutral-800 rounded-lg p-6 bg-neutral-50/50 dark:bg-neutral-900/30">
                                    <div className="flex flex-col items-center justify-center text-center">
                                        <Upload className="w-8 h-8 text-neutral-400 mb-2" />
                                        <span className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                                            {data.file ? data.file.name : 'Pilih Berkas Baru'}
                                        </span>
                                        <span className="text-xs text-neutral-400 mt-1 mb-4 block">
                                            {data.file 
                                                ? `Ukuran: ${(data.file.size / 1024 / 1024).toFixed(2)} MB` 
                                                : 'Mendukung format PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, ZIP, RAR, Gambar (Maksimal 20MB)'
                                            }
                                        </span>
                                        <label htmlFor="file" className="cursor-pointer">
                                            <span className="bg-white hover:bg-neutral-50 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-neutral-800 dark:text-neutral-200 font-semibold px-4 py-2 border rounded-md text-xs shadow-sm inline-block transition-all">
                                                Pilih Berkas Baru
                                            </span>
                                            <input
                                                id="file"
                                                type="file"
                                                onChange={handleFileChange}
                                                className="hidden"
                                            />
                                        </label>
                                    </div>
                                </div>
                                <p className="text-[10px] text-neutral-405 dark:text-neutral-500">
                                    Biarkan kosong jika tidak ingin mengganti file saat ini.
                                </p>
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
                                        Mengunggah berkas baru: {progress.percentage}% selesai...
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
                                        Simpan Perubahan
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

EditDownload.layout = {
    breadcrumbs: [
        {
            title: 'Kelola Download',
            href: '/admin/downloads',
        },
        {
            title: 'Edit File',
            href: '',
        },
    ],
};
