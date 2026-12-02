import React, { useState } from 'react';
import { useForm, Head, Link } from '@inertiajs/react';
import { SignaturePad } from '@/components/signature-pad';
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
import { ArrowLeft, Send, FileText } from 'lucide-react';
import InputError from '@/components/input-error';

export default function AdminCreatePermohonan() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        address: '',
        phone: '',
        email: '',
        occupation: '',
        info_details: '',
        info_purpose: '',
        obtain_method: 'Melihat/Membaca/Mendengarkan/Mencatat',
        copy_format: '',
        identity_proof: null as File | null,
        signature: '',
    });

    const [fileName, setFileName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post('/admin/permohonan', {
            forceFormData: true,
        });
    };

    return (
        <>
            <Head title="Tambah Permohonan Informasi Publik" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center gap-3">
                    <Link href="/admin/permohonan">
                        <Button size="icon" variant="outline" className="h-9 w-9">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            Tambah Permohonan Informasi Baru
                        </h1>
                        <p className="text-xs text-neutral-500">
                            Masukkan data permohonan informasi publik secara manual melalui panel admin.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card className="border border-neutral-200 dark:border-neutral-800">
                        <CardHeader className="border-b border-neutral-100 pb-6 dark:border-neutral-800">
                            <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">
                                Formulir Permohonan Informasi (Admin)
                            </CardTitle>
                            <CardDescription>
                                Input data pemohon, rincian informasi, bukti identitas, dan tanda tangan pemohon.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-8 pt-6">
                            {/* Section 1: Profil Pemohon */}
                            <div className="space-y-4">
                                <h3 className="border-l-4 border-blue-500 pl-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                                    Data Diri Pemohon
                                </h3>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Nama Lengkap</Label>
                                        <Input
                                            id="name"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            placeholder="Nama sesuai tanda pengenal"
                                            required
                                        />
                                        <InputError message={errors.name} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="occupation">Pekerjaan</Label>
                                        <Input
                                            id="occupation"
                                            value={data.occupation}
                                            onChange={(e) => setData('occupation', e.target.value)}
                                            placeholder="Contoh: PNS, Swasta, Mahasiswa, dll"
                                            required
                                        />
                                        <InputError message={errors.occupation} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Alamat E-mail</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            placeholder="nama@email.com"
                                            required
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Nomor Telepon/HP</Label>
                                        <Input
                                            id="phone"
                                            value={data.phone}
                                            onChange={(e) => setData('phone', e.target.value)}
                                            placeholder="Contoh: 08123456789"
                                            required
                                        />
                                        <InputError message={errors.phone} />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="address">Alamat Lengkap</Label>
                                    <textarea
                                        id="address"
                                        value={data.address}
                                        onChange={(e) => setData('address', e.target.value)}
                                        rows={3}
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800"
                                        placeholder="Tuliskan alamat domisili lengkap..."
                                        required
                                    />
                                    <InputError message={errors.address} />
                                </div>
                            </div>

                            {/* Section 2: Rincian Permohonan */}
                            <div className="space-y-4">
                                <h3 className="border-l-4 border-blue-500 pl-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                                    Rincian Informasi
                                </h3>

                                <div className="space-y-2">
                                    <Label htmlFor="info_details">Rincian Informasi Yang Dibutuhkan</Label>
                                    <textarea
                                        id="info_details"
                                        value={data.info_details}
                                        onChange={(e) => setData('info_details', e.target.value)}
                                        rows={4}
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800"
                                        placeholder="Jelaskan secara rinci informasi publik apa saja yang dibutuhkan..."
                                        required
                                    />
                                    <InputError message={errors.info_details} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="info_purpose">Tujuan Penggunaan Informasi</Label>
                                    <textarea
                                        id="info_purpose"
                                        value={data.info_purpose}
                                        onChange={(e) => setData('info_purpose', e.target.value)}
                                        rows={3}
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800"
                                        placeholder="Tuliskan tujuan penggunaan informasi..."
                                        required
                                    />
                                    <InputError message={errors.info_purpose} />
                                </div>
                            </div>

                            {/* Section 3: Cara Memperoleh */}
                            <div className="space-y-4">
                                <h3 className="border-l-4 border-blue-500 pl-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                                    Metode Perolehan Informasi
                                </h3>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label>Cara Memperoleh Informasi</Label>
                                        <div className="mt-2 space-y-2">
                                            <label className="flex cursor-pointer items-center space-x-3 text-sm">
                                                <input
                                                    type="radio"
                                                    name="obtain_method"
                                                    value="Melihat/Membaca/Mendengarkan/Mencatat"
                                                    checked={data.obtain_method === 'Melihat/Membaca/Mendengarkan/Mencatat'}
                                                    onChange={() => {
                                                        setData((d) => ({
                                                            ...d,
                                                            obtain_method: 'Melihat/Membaca/Mendengarkan/Mencatat',
                                                            copy_format: '',
                                                        }));
                                                    }}
                                                    className="text-blue-600 focus:ring-blue-500"
                                                />
                                                <span className="text-slate-700 dark:text-slate-300">
                                                    Melihat/Membaca/Mendengarkan/Mencatat
                                                </span>
                                            </label>
                                            <label className="flex cursor-pointer items-center space-x-3 text-sm">
                                                <input
                                                    type="radio"
                                                    name="obtain_method"
                                                    value="Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)"
                                                    checked={data.obtain_method === 'Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)'}
                                                    onChange={() => {
                                                        setData((d) => ({
                                                            ...d,
                                                            obtain_method: 'Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)',
                                                            copy_format: 'Mengambil Langsung',
                                                        }));
                                                    }}
                                                    className="text-blue-600 focus:ring-blue-500"
                                                />
                                                <span className="text-slate-700 dark:text-slate-300">
                                                    Mendapatkan Salinan (Hard Copy/Soft Copy)
                                                </span>
                                            </label>
                                        </div>
                                        <InputError message={errors.obtain_method} />
                                    </div>

                                    {data.obtain_method === 'Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)' && (
                                        <div className="space-y-2">
                                            <Label htmlFor="copy_format">Cara Mendapatkan Salinan</Label>
                                            <select
                                                id="copy_format"
                                                value={data.copy_format}
                                                onChange={(e) => setData('copy_format', e.target.value)}
                                                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900"
                                                required
                                            >
                                                <option value="Mengambil Langsung" className="bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                                                    Mengambil Langsung
                                                </option>
                                                <option value="Kurir" className="bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                                                    Kurir
                                                </option>
                                                <option value="Pos" className="bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                                                    Pos
                                                </option>
                                                <option value="E-mail" className="bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                                                    E-mail
                                                </option>
                                            </select>
                                            <InputError message={errors.copy_format} />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Section 4: Validasi & Tanda tangan */}
                            <div className="space-y-4">
                                <h3 className="border-l-4 border-blue-500 pl-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                                    Validasi Dokumen & Tanda Tangan
                                </h3>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="identity_proof">
                                            Bukti Identitas Diri (KTP/SIM/KITAS/Paspor)
                                        </Label>
                                        <div className="relative cursor-pointer rounded-lg border-2 border-dashed border-slate-300 bg-slate-50/50 p-6 text-center transition-colors hover:border-blue-500 dark:border-slate-800 dark:bg-slate-950/20 dark:hover:border-blue-400">
                                            <input
                                                id="identity_proof"
                                                type="file"
                                                accept=".jpg,.jpeg,.png,.pdf"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0] || null;
                                                    setData('identity_proof', file);
                                                    setFileName(file ? file.name : '');
                                                }}
                                                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                                                required
                                            />
                                            <div className="flex flex-col items-center justify-center space-y-2">
                                                <FileText className="h-8 w-8 text-slate-400" />
                                                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                                    {fileName || 'Pilih file Identitas Diri'}
                                                </p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                                    Format: JPG, PNG, atau PDF (Maks. 2MB)
                                                </p>
                                            </div>
                                        </div>
                                        <InputError message={errors.identity_proof} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Tanda Tangan Pemohon</Label>
                                        <SignaturePad onChange={(url) => setData('signature', url)} />
                                        <InputError message={errors.signature} />
                                    </div>
                                </div>
                            </div>
                        </CardContent>

                        <CardFooter className="flex flex-col items-center justify-between gap-4 border-t border-neutral-100 p-6 md:flex-row dark:border-neutral-800">
                            <div className="text-center text-xs text-neutral-400 dark:text-neutral-500">
                                Pastikan seluruh berkas dan data yang diunggah valid dan resmi.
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
                                        Simpan Permohonan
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

AdminCreatePermohonan.layout = {
    breadcrumbs: [
        {
            title: 'Permohonan Informasi',
            href: '/admin/permohonan',
        },
        {
            title: 'Tambah',
            href: '',
        },
    ],
};
