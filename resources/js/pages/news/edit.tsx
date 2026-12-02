import React, { useState } from 'react';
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
import { ArrowLeft, Save, Upload, Copy, Image, Loader2, Plus } from 'lucide-react';
import InputError from '@/components/input-error';
import { toast } from 'sonner';

interface NewsDetails {
    id: number;
    title: string;
    slug: string;
    content: string;
    status: string;
    thumbnail: string | null;
}

export default function EditNews({
    newsDetails,
    existingImages = [],
}: {
    newsDetails: NewsDetails;
    existingImages?: string[];
}) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        title: newsDetails.title || '',
        slug: newsDetails.slug || '',
        content: newsDetails.content || '',
        status: newsDetails.status || 'Draft',
        thumbnail: null as File | null,
    });

    const [uploadedImages, setUploadedImages] = useState<string[]>(existingImages);
    const [uploading, setUploading] = useState(false);
    const [coverPreview, setCoverPreview] = useState<string | null>(newsDetails.thumbnail);

    const handleTitleChange = (title: string) => {
        setData('title', title);
        const generatedSlug = title
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .trim()
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
        setData('slug', generatedSlug);
    };

    const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('thumbnail', file);
            setCoverPreview(URL.createObjectURL(file));
        }
    };

    const getCsrfToken = () => {
        const name = 'XSRF-TOKEN=';
        const decodedCookie = decodeURIComponent(document.cookie);
        const ca = decodedCookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i].trim();
            if (c.indexOf(name) === 0) {
                return c.substring(name.length, c.length);
            }
        }
        return '';
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);

        setUploading(true);
        try {
            const response = await fetch('/admin/news/upload-image', {
                method: 'POST',
                body: formData,
                headers: {
                    'X-XSRF-TOKEN': getCsrfToken(),
                    'Accept': 'application/json'
                }
            });

            const result = await response.json();
            
            if (response.ok && result.url) {
                setUploadedImages(prev => [result.url, ...prev]);
                toast.success('Gambar berhasil diunggah.');
            } else {
                const errorMsg = result.message || 'Gagal mengunggah gambar.';
                toast.error(errorMsg);
            }
        } catch (error: any) {
            toast.error('Gagal mengunggah gambar.');
        } finally {
            setUploading(false);
        }
    };

    const insertImageTag = (url: string) => {
        const imgTag = `\n<img src="${url}" alt="Gambar Berita" class="rounded-lg max-w-full my-4 shadow-md" />\n`;
        setData('content', data.content + imgTag);
        toast.success('Tag gambar disisipkan di akhir konten.');
    };

    const copyImageTag = (url: string) => {
        const imgTag = `<img src="${url}" alt="Gambar Berita" class="rounded-lg max-w-full my-4 shadow-md" />`;
        navigator.clipboard.writeText(imgTag);
        toast.success('Tag HTML gambar berhasil disalin.');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Method spoofing PUT using Inertia post
        post(`/admin/news/${newsDetails.id}`, {
            forceFormData: true,
        });
    };

    return (
        <>
            <Head title="Edit Berita" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex items-center gap-3">
                    <Link href="/admin/news">
                        <Button size="icon" variant="outline" className="h-9 w-9">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            Edit Berita
                        </h1>
                        <p className="text-xs text-neutral-500">
                            Perbarui judul berita, link URL, isi konten, atau gambar sampul utama.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
                        
                        {/* Left Side: News Content Form */}
                        <div className="lg:col-span-3 space-y-6">
                            <Card className="border border-neutral-200 dark:border-neutral-800">
                                <CardHeader className="border-b border-neutral-100 pb-6 dark:border-neutral-800">
                                    <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">
                                        Formulir Edit Berita
                                    </CardTitle>
                                    <CardDescription>
                                        Perbarui rincian artikel berita dan simpan perubahan Anda.
                                    </CardDescription>
                                </CardHeader>

                                <CardContent className="space-y-6 pt-6">
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        {/* Title */}
                                        <div className="space-y-2">
                                            <Label htmlFor="title">Judul Berita</Label>
                                            <Input
                                                id="title"
                                                value={data.title}
                                                onChange={(e) => handleTitleChange(e.target.value)}
                                                placeholder="Contoh: Pemerintah Resmikan Program Pembangunan Desa"
                                                required
                                            />
                                            <InputError message={errors.title} />
                                        </div>

                                        {/* Slug */}
                                        <div className="space-y-2">
                                            <Label htmlFor="slug">Slug / URL Path</Label>
                                            <div className="relative flex items-center">
                                                <span className="absolute left-3 text-xs font-mono text-neutral-400">
                                                    /berita/
                                                </span>
                                                <Input
                                                    id="slug"
                                                    value={data.slug}
                                                    onChange={(e) => setData('slug', e.target.value)}
                                                    placeholder="pemerintah-resmikan-program"
                                                    className="pl-20 font-mono text-xs"
                                                    required
                                                />
                                            </div>
                                            <InputError message={errors.slug} />
                                        </div>
                                    </div>

                                    {/* Thumbnail Cover Image */}
                                    <div className="space-y-2">
                                        <Label htmlFor="cover_image">Gambar Sampul Utama (Cover/Thumbnail)</Label>
                                        <div className="flex flex-col md:flex-row gap-4 items-start">
                                            <div className="relative flex-1 w-full">
                                                <Input
                                                    id="cover_image"
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleCoverChange}
                                                    className="cursor-pointer"
                                                />
                                                <p className="text-[10px] text-neutral-400 mt-1">Format: JPG, PNG, WEBP. Maks. 5MB. Kosongkan jika tidak ingin mengubah.</p>
                                            </div>
                                            {coverPreview && (
                                                <div className="w-32 h-20 bg-neutral-100 rounded border overflow-hidden shrink-0 flex items-center justify-center">
                                                    <img
                                                        src={coverPreview}
                                                        alt="Pratinjau Sampul"
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                            )}
                                        </div>
                                        <InputError message={errors.thumbnail} />
                                    </div>

                                    {/* Content */}
                                    <div className="space-y-2">
                                        <Label htmlFor="content">Konten Berita (HTML didukung)</Label>
                                        <textarea
                                            id="content"
                                            value={data.content}
                                            onChange={(e) => setData('content', e.target.value)}
                                            rows={16}
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800 text-neutral-800 dark:text-neutral-250 font-mono"
                                            placeholder="Tulis berita lengkap Anda di sini. Anda bisa menulis dalam format HTML untuk menyisipkan gambar dan memformat tampilan..."
                                            required
                                        />
                                        <InputError message={errors.content} />
                                    </div>

                                    {/* Status */}
                                    <div className="space-y-2 w-full md:w-1/3">
                                        <Label htmlFor="status">Status Penerbitan</Label>
                                        <select
                                            id="status"
                                            value={data.status}
                                            onChange={(e) => setData('status', e.target.value)}
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 text-neutral-800 dark:text-neutral-250"
                                            required
                                        >
                                            <option value="Draft">Draft (Simpan sebagai Draf)</option>
                                            <option value="Published">Published (Publikasikan Langsung)</option>
                                        </select>
                                        <InputError message={errors.status} />
                                    </div>
                                </CardContent>

                                <CardFooter className="flex flex-col items-center justify-between gap-4 border-t border-neutral-100 p-6 md:flex-row dark:border-neutral-800">
                                    <div className="text-center text-xs text-neutral-400 dark:text-neutral-500">
                                        Pastikan gambar pendukung telah diunggah dan disisipkan di dalam body berita secara rapi.
                                    </div>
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
                                                Perbarui Berita
                                                <Save className="ml-2 h-4 w-4" />
                                            </>
                                        )}
                                    </Button>
                                </CardFooter>
                            </Card>
                        </div>

                        {/* Right Side: Image Uploader Sidebar */}
                        <div className="lg:col-span-1 space-y-6">
                            <Card className="border border-neutral-200 dark:border-neutral-800">
                                <CardHeader className="border-b border-neutral-100 pb-4 dark:border-neutral-800">
                                    <CardTitle className="text-md font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                                        <Image className="w-4 h-4 text-blue-500" />
                                        Unggah & Sisipkan Gambar
                                    </CardTitle>
                                    <CardDescription className="text-xs">
                                        Unggah gambar pendukung untuk disisipkan langsung ke dalam isi berita.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="p-4 space-y-4">
                                    {/* Upload Button */}
                                    <div className="relative">
                                        <input
                                            type="file"
                                            id="sidebar_image"
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:pointer-events-none"
                                            disabled={uploading}
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            className="w-full border-dashed h-24 border-2 flex flex-col items-center justify-center text-xs font-semibold gap-1.5"
                                            disabled={uploading}
                                        >
                                            {uploading ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
                                                    <span>Mengunggah...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Upload className="w-5 h-5 text-neutral-500" />
                                                    <span>Pilih / Drop Gambar</span>
                                                    <span className="text-[10px] font-normal text-neutral-400">Maks. 5MB (JPG, PNG)</span>
                                                </>
                                            )}
                                        </Button>
                                    </div>

                                    {/* Image List */}
                                    <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                                        <Label className="text-xs font-bold text-neutral-500">Gambar Terunggah</Label>
                                        {uploadedImages.length > 0 ? (
                                            uploadedImages.map((url, idx) => (
                                                <div key={idx} className="flex gap-2.5 p-2 bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-lg group">
                                                    <div className="w-14 h-14 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-850 rounded overflow-hidden shrink-0">
                                                        <img
                                                            src={url}
                                                            alt="Body image"
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                    <div className="flex-1 flex flex-col justify-between min-w-0">
                                                        <div className="text-[10px] text-neutral-400 truncate">
                                                            {url.split('/').pop()}
                                                        </div>
                                                        <div className="flex gap-1.5">
                                                            <Button
                                                                type="button"
                                                                size="sm"
                                                                variant="outline"
                                                                onClick={() => insertImageTag(url)}
                                                                className="h-6 px-2 text-[10px] font-semibold bg-white hover:bg-neutral-50 dark:bg-neutral-850 dark:hover:bg-neutral-800 text-slate-700 dark:text-slate-300 inline-flex items-center gap-0.5"
                                                            >
                                                                <Plus className="w-3 h-3 text-emerald-500" />
                                                                Sisipkan
                                                            </Button>
                                                            <Button
                                                                type="button"
                                                                size="sm"
                                                                variant="outline"
                                                                onClick={() => copyImageTag(url)}
                                                                className="h-6 px-1.5 text-[10px] font-semibold bg-white hover:bg-neutral-50 dark:bg-neutral-850 dark:hover:bg-neutral-800 text-slate-500 hover:text-blue-600 inline-flex items-center"
                                                                title="Salin Tag HTML Gambar"
                                                            >
                                                                <Copy className="w-3 h-3" />
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-center py-6 text-xs text-neutral-400 italic">
                                                Belum ada gambar yang diunggah.
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                    </div>
                </form>
            </div>
        </>
    );
}

EditNews.layout = {
    breadcrumbs: [
        {
            title: 'Kelola Berita',
            href: '/admin/news',
        },
        {
            title: 'Edit',
            href: '',
        },
    ],
};
