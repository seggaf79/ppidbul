import React, { useState } from 'react';
import { useForm, Head, Link, usePage } from '@inertiajs/react';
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

export default function CreateDIP({
    opdList = [],
    defaultOpd = '',
}: {
    opdList: string[];
    defaultOpd: string;
}) {
    const { auth } = usePage().props as any;
    const isSuperAdmin = auth?.user?.role === 'super_admin';
    const userOpd = auth?.user?.opd || '';

    const currentYear = new Date().getFullYear();

    const { data, setData, post, processing, errors } = useForm({
        info_summary: '',
        info_type: 'Informasi Berkala',
        managing_officer: isSuperAdmin ? '' : userOpd,
        responsible_person: '',
        creation_place_time: '',
        available_format: 'Cetak',
        retention_period: '',
        document: null as File | null,
        year: currentYear,
        opd: isSuperAdmin ? '' : userOpd,
    });

    const [fileName, setFileName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/dip', {
            forceFormData: true,
        });
    };

    return (
        <>
            <Head title="Tambah Daftar Informasi Publik (DIP)" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex items-center gap-3">
                    <Link href="/admin/dip">
                        <Button size="icon" variant="outline" className="h-9 w-9">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            Tambah Data Daftar Informasi Publik (DIP)
                        </h1>
                        <p className="text-xs text-neutral-500">
                            Buat data arsip informasi publik baru dan unggah dokumen terkait.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card className="border border-neutral-200 dark:border-neutral-800">
                        <CardHeader className="border-b border-neutral-100 pb-6 dark:border-neutral-800">
                            <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">
                                Formulir Data DIP Baru
                            </CardTitle>
                            <CardDescription>
                                Input ringkasan informasi, jenis informasi, pejabat yang menguasai, serta detail retensi arsip.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-8 pt-6">
                            
                            {/* Section 1: OPD & Tahun */}
                            <div className="space-y-4">
                                <h3 className="border-l-4 border-blue-500 pl-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                                    Kepemilikan & Periode
                                </h3>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="opd">OPD Pengampu</Label>
                                        {isSuperAdmin ? (
                                            <select
                                                id="opd"
                                                value={data.opd}
                                                onChange={(e) => {
                                                    setData((d) => ({
                                                        ...d,
                                                        opd: e.target.value,
                                                        managing_officer: e.target.value,
                                                    }));
                                                }}
                                                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 text-neutral-800 dark:text-neutral-250"
                                                required
                                            >
                                                <option value="">Pilih OPD</option>
                                                {opdList.map((opd) => (
                                                    <option key={opd} value={opd}>
                                                        {opd}
                                                    </option>
                                                ))}
                                            </select>
                                        ) : (
                                            <Input
                                                id="opd"
                                                value={userOpd}
                                                disabled
                                                className="bg-neutral-100 dark:bg-neutral-900"
                                            />
                                        )}
                                        <InputError message={errors.opd} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="year">Tahun DIP</Label>
                                        <Input
                                            id="year"
                                            type="number"
                                            value={data.year}
                                            onChange={(e) => setData('year', parseInt(e.target.value) || currentYear)}
                                            placeholder="Contoh: 2026"
                                            min={1900}
                                            max={2100}
                                            required
                                        />
                                        <InputError message={errors.year} />
                                    </div>
                                </div>
                            </div>

                            {/* Section 2: Ringkasan & Jenis */}
                            <div className="space-y-4">
                                <h3 className="border-l-4 border-blue-500 pl-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                                    Detail Informasi Publik
                                </h3>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="info_type">Jenis Informasi</Label>
                                        <select
                                            id="info_type"
                                            value={data.info_type}
                                            onChange={(e) => setData('info_type', e.target.value)}
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 text-neutral-800 dark:text-neutral-250"
                                            required
                                        >
                                            <option value="Informasi Berkala">Informasi Berkala</option>
                                            <option value="Informasi Setiap Saat">Informasi Setiap Saat</option>
                                            <option value="Informasi Serta Merta">Informasi Serta Merta</option>
                                        </select>
                                        <InputError message={errors.info_type} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="managing_officer">
                                            Pejabat/Unit/Satker Yang Menguasai Informasi
                                        </Label>
                                        <Input
                                            id="managing_officer"
                                            value={data.managing_officer}
                                            onChange={(e) => setData('managing_officer', e.target.value)}
                                            placeholder="Contoh: Kepala Bidang Hubungan Masyarakat"
                                            required
                                        />
                                        <InputError message={errors.managing_officer} />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="info_summary">Ringkasan Isi Informasi</Label>
                                    <textarea
                                        id="info_summary"
                                        value={data.info_summary}
                                        onChange={(e) => setData('info_summary', e.target.value)}
                                        rows={4}
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200"
                                        placeholder="Ringkasan penjelasan mengenai informasi yang diarsipkan..."
                                        required
                                    />
                                    <InputError message={errors.info_summary} />
                                </div>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="responsible_person">Penanggung Jawab Pembuatan/Penerbitan</Label>
                                        <Input
                                            id="responsible_person"
                                            value={data.responsible_person}
                                            onChange={(e) => setData('responsible_person', e.target.value)}
                                            placeholder="Contoh: Sekretaris Dinas Kesehatan"
                                            required
                                        />
                                        <InputError message={errors.responsible_person} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="creation_place_time">Tempat dan Waktu Pembuatan</Label>
                                        <Input
                                            id="creation_place_time"
                                            value={data.creation_place_time}
                                            onChange={(e) => setData('creation_place_time', e.target.value)}
                                            placeholder="Contoh: Tanjung Selor, 12 Januari 2026"
                                            required
                                        />
                                        <InputError message={errors.creation_place_time} />
                                    </div>
                                </div>
                            </div>

                            {/* Section 3: Bentuk & Retensi */}
                            <div className="space-y-4">
                                <h3 className="border-l-4 border-blue-500 pl-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                                    Format & Penyimpanan
                                </h3>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="available_format">Bentuk Informasi Yang Tersedia</Label>
                                        <select
                                            id="available_format"
                                            value={data.available_format}
                                            onChange={(e) => setData('available_format', e.target.value)}
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 text-neutral-800 dark:text-neutral-250"
                                            required
                                        >
                                            <option value="Cetak">Cetak</option>
                                            <option value="Rekam">Rekam</option>
                                            <option value="Online">Online</option>
                                        </select>
                                        <InputError message={errors.available_format} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="retention_period">Jangka Waktu Penyimpanan / Retensi Arsip</Label>
                                        <Input
                                            id="retention_period"
                                            value={data.retention_period}
                                            onChange={(e) => setData('retention_period', e.target.value)}
                                            placeholder="Contoh: 5 Tahun, Selamanya, dll"
                                            required
                                        />
                                        <InputError message={errors.retention_period} />
                                    </div>
                                </div>
                            </div>

                            {/* Section 4: File Upload */}
                            <div className="space-y-4">
                                <h3 className="border-l-4 border-blue-500 pl-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                                    Dokumen Lampiran
                                </h3>

                                <div className="space-y-2">
                                    <Label htmlFor="document">Upload Dokumen DIP</Label>
                                    <div className="relative cursor-pointer rounded-lg border-2 border-dashed border-slate-300 bg-slate-50/50 p-6 text-center transition-colors hover:border-blue-500 dark:border-slate-800 dark:bg-slate-950/20 dark:hover:border-blue-400">
                                        <input
                                            id="document"
                                            type="file"
                                            accept=".pdf,.doc,.docx,.xls,.xlsx,.zip,.rar,.png,.jpg,.jpeg"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0] || null;
                                                setData('document', file);
                                                setFileName(file ? file.name : '');
                                            }}
                                            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                                            required
                                        />
                                        <div className="flex flex-col items-center justify-center space-y-2">
                                            <FileText className="h-8 w-8 text-slate-400" />
                                            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                                {fileName || 'Pilih file Dokumen DIP'}
                                            </p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                                Format: PDF, Word, Excel, ZIP, RAR, atau Gambar (Maks. 20MB)
                                            </p>
                                        </div>
                                    </div>
                                    <InputError message={errors.document} />
                                </div>
                            </div>
                        </CardContent>

                        <CardFooter className="flex flex-col items-center justify-between gap-4 border-t border-neutral-100 p-6 md:flex-row dark:border-neutral-800">
                            <div className="text-center text-xs text-neutral-400 dark:text-neutral-500">
                                Pastikan data yang dimasukkan akurat dan dokumen yang dilampirkan sah.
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
                                        Simpan Data DIP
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

CreateDIP.layout = {
    breadcrumbs: [
        {
            title: 'Daftar Informasi Publik',
            href: '/admin/dip',
        },
        {
            title: 'Tambah',
            href: '',
        },
    ],
};
