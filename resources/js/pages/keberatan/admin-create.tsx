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

export default function AdminCreateObjection() {
    const { data, setData, post, processing, errors } = useForm({
        request_reg_number: '',
        info_purpose: '',
        name: '',
        address: '',
        phone: '',
        email: '',
        occupation: '',
        proxy_name: '',
        proxy_address: '',
        proxy_phone: '',
        proxy_letter: null as File | null,
        reasons: [] as string[],
        case_position: '',
        signature: '',
    });

    const [fileName, setFileName] = useState('');
    const [hasProxy, setHasProxy] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post('/admin/keberatan', {
            forceFormData: true,
        });
    };

    const handleCheckboxChange = (code: string, checked: boolean) => {
        if (checked) {
            setData('reasons', [...data.reasons, code]);
        } else {
            setData('reasons', data.reasons.filter((r) => r !== code));
        }
    };

    const objectionReasonsList = [
        { code: 'a', label: 'a. Permohonan informasi ditolak' },
        { code: 'b', label: 'b. Informasi tidak berkala disediakan' },
        { code: 'c', label: 'c. Permintaan informasi tidak ditanggapi' },
        { code: 'd', label: 'd. Permintaan informasi ditanggapi tidak sebagaimana yang diminta' },
        { code: 'e', label: 'e. Permintaan informasi tidak dipenuhi' },
        { code: 'f', label: 'f. Biaya yang dikenakan terlalu tinggi' },
        { code: 'g', label: 'g. Informasi disampaikan melebihi jangka waktu yang ditentukan' },
    ];

    return (
        <>
            <Head title="Tambah Pengajuan Keberatan Baru" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center gap-3">
                    <Link href="/admin/keberatan">
                        <Button size="icon" variant="outline" className="h-9 w-9">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            Tambah Pengajuan Keberatan Baru
                        </h1>
                        <p className="text-xs text-neutral-500">
                            Masukkan data pernyataan keberatan informasi secara manual melalui panel admin.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card className="border border-neutral-200 dark:border-neutral-800">
                        <CardHeader className="border-b border-neutral-100 pb-6 dark:border-neutral-800">
                            <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">
                                Formulir Keberatan Informasi Publik (Admin)
                            </CardTitle>
                            <CardDescription>
                                Input data nomor permohonan, alasan keberatan, identitas pemohon/kuasa, bukti tanda tangan, dan berkas pendukung.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-8 pt-6">
                            {/* Section A: Informasi Pengaju Keberatan */}
                            <div className="space-y-4">
                                <h3 className="border-l-4 border-blue-500 pl-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                                    A. Informasi Pengaju Keberatan
                                </h3>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="request_reg_number">
                                            Nomor Pendaftaran Permohonan Informasi *
                                        </Label>
                                        <Input
                                            id="request_reg_number"
                                            value={data.request_reg_number}
                                            onChange={(e) => setData('request_reg_number', e.target.value)}
                                            placeholder="Contoh: PPID-xxxxxxxx"
                                            required
                                        />
                                        <InputError message={errors.request_reg_number} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="info_purpose">
                                            Tujuan Penggunaan Informasi *
                                        </Label>
                                        <Input
                                            id="info_purpose"
                                            value={data.info_purpose}
                                            onChange={(e) => setData('info_purpose', e.target.value)}
                                            placeholder="Tuliskan tujuan penggunaan informasi..."
                                            required
                                        />
                                        <InputError message={errors.info_purpose} />
                                    </div>
                                </div>

                                {/* Identitas Pemohon */}
                                <div className="mt-4 space-y-4 border-t border-neutral-100 pt-4 dark:border-neutral-800">
                                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">Identitas Pemohon</h4>

                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Nama Lengkap *</Label>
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
                                            <Label htmlFor="occupation">Pekerjaan *</Label>
                                            <Input
                                                id="occupation"
                                                value={data.occupation}
                                                onChange={(e) => setData('occupation', e.target.value)}
                                                placeholder="Pekerjaan pemohon"
                                                required
                                            />
                                            <InputError message={errors.occupation} />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="email">Alamat E-mail *</Label>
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
                                            <Label htmlFor="phone">Nomor Telepon/HP *</Label>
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
                                        <Label htmlFor="address">Alamat Lengkap *</Label>
                                        <textarea
                                            id="address"
                                            value={data.address}
                                            onChange={(e) => setData('address', e.target.value)}
                                            rows={2}
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring dark:border-neutral-800"
                                            placeholder="Tuliskan alamat lengkap..."
                                            required
                                        />
                                        <InputError message={errors.address} />
                                    </div>
                                </div>

                                {/* Proxy checkbox and details */}
                                <div className="mt-6 border-t border-neutral-100 pt-4 dark:border-neutral-800">
                                    <label className="flex cursor-pointer items-center space-x-3 text-sm font-semibold">
                                        <input
                                            type="checkbox"
                                            checked={hasProxy}
                                            onChange={(e) => {
                                                setHasProxy(e.target.checked);
                                                if (!e.target.checked) {
                                                    setData((d) => ({
                                                        ...d,
                                                        proxy_name: '',
                                                        proxy_address: '',
                                                        proxy_phone: '',
                                                        proxy_letter: null,
                                                    }));
                                                    setFileName('');
                                                }
                                            }}
                                            className="rounded text-blue-600 focus:ring-blue-500"
                                        />
                                        <span className="text-slate-800 dark:text-slate-200">
                                            Menggunakan Penerima Kuasa (Dikuasakan)?
                                        </span>
                                    </label>

                                    {hasProxy && (
                                        <div className="animate-fadeIn mt-4 space-y-4 rounded-xl border border-neutral-200 bg-slate-50/30 p-4 dark:border-neutral-800 dark:bg-slate-900/20">
                                            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">Identitas Penerima Kuasa</h4>

                                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                                <div className="space-y-2">
                                                    <Label htmlFor="proxy_name">Nama Kuasa *</Label>
                                                    <Input
                                                        id="proxy_name"
                                                        value={data.proxy_name}
                                                        onChange={(e) => setData('proxy_name', e.target.value)}
                                                        placeholder="Nama lengkap kuasa"
                                                        required={hasProxy}
                                                    />
                                                    <InputError message={errors.proxy_name} />
                                                </div>

                                                <div className="space-y-2">
                                                    <Label htmlFor="proxy_phone">No. Telepon Kuasa *</Label>
                                                    <Input
                                                        id="proxy_phone"
                                                        value={data.proxy_phone}
                                                        onChange={(e) => setData('proxy_phone', e.target.value)}
                                                        placeholder="Contoh: 0812345678"
                                                        required={hasProxy}
                                                    />
                                                    <InputError message={errors.proxy_phone} />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="proxy_address">Alamat Kuasa *</Label>
                                                <textarea
                                                    id="proxy_address"
                                                    value={data.proxy_address}
                                                    onChange={(e) => setData('proxy_address', e.target.value)}
                                                    rows={2}
                                                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring dark:border-neutral-800"
                                                    placeholder="Alamat lengkap penerima kuasa..."
                                                    required={hasProxy}
                                                />
                                                <InputError message={errors.proxy_address} />
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="proxy_letter">Unggah Surat Kuasa *</Label>
                                                <div className="relative cursor-pointer rounded-lg border-2 border-dashed border-slate-300 bg-white p-4 text-center hover:border-blue-500 dark:border-slate-800 dark:bg-slate-950/20">
                                                    <input
                                                        id="proxy_letter"
                                                        type="file"
                                                        accept=".jpg,.jpeg,.png,.pdf"
                                                        onChange={(e) => {
                                                            const file = e.target.files?.[0] || null;
                                                            setData('proxy_letter', file);
                                                            setFileName(file ? file.name : '');
                                                        }}
                                                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                                                        required={hasProxy}
                                                    />
                                                    <div className="flex flex-col items-center justify-center space-y-1">
                                                        <FileText className="h-6 w-6 text-slate-400" />
                                                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                                            {fileName || 'Pilih berkas Surat Kuasa'}
                                                        </p>
                                                        <p className="text-[10px] text-slate-400">
                                                            JPG, PNG, atau PDF (Maks. 2MB)
                                                        </p>
                                                    </div>
                                                </div>
                                                <InputError message={errors.proxy_letter} />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Section B: Alasan Pengajuan Keberatan */}
                            <div className="space-y-4 border-t border-neutral-100 pt-6 dark:border-neutral-800">
                                <h3 className="border-l-4 border-blue-500 pl-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                                    B. Alasan Pengajuan Keberatan *
                                </h3>
                                <p className="text-xs text-slate-400">Pilih satu atau lebih alasan yang sah sesuai pengajuan.</p>

                                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                    {objectionReasonsList.map((item) => (
                                        <label
                                            key={item.code}
                                            className="flex cursor-pointer items-start space-x-3 rounded-lg border border-neutral-200 p-3 text-sm hover:bg-neutral-50/50 dark:border-neutral-800 dark:hover:bg-neutral-900/30"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={data.reasons.includes(item.code)}
                                                onChange={(e) => handleCheckboxChange(item.code, e.target.checked)}
                                                className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
                                            />
                                            <span className="text-slate-700 dark:text-slate-300 leading-normal">
                                                {item.label}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                                <InputError message={errors.reasons} />
                            </div>

                            {/* Section C: Kasus Posisi */}
                            <div className="space-y-4 border-t border-neutral-100 pt-6 dark:border-neutral-800">
                                <h3 className="border-l-4 border-blue-500 pl-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                                    C. Kasus Posisi *
                                </h3>

                                <div className="space-y-2">
                                    <Label htmlFor="case_position">Kronologi / Penjelasan Masalah</Label>
                                    <textarea
                                        id="case_position"
                                        value={data.case_position}
                                        onChange={(e) => setData('case_position', e.target.value)}
                                        rows={5}
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring dark:border-neutral-800"
                                        placeholder="Tuliskan kasus posisi atau penjelasan konkret mengenai alasan keberatan..."
                                        required
                                    />
                                    <InputError message={errors.case_position} />
                                </div>
                            </div>

                            {/* Section D: Tanda Tangan */}
                            <div className="space-y-4 border-t border-neutral-100 pt-6 dark:border-neutral-800">
                                <h3 className="border-l-4 border-blue-500 pl-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                                    D. Tanda Tangan
                                </h3>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="flex flex-col justify-center space-y-2 text-neutral-500 dark:text-neutral-400">
                                        <p className="text-xs">
                                            Masukkan tanda tangan pemohon menggunakan signature pad digital untuk memvalidasi berkas secara administrasi.
                                        </p>
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Tanda Tangan Pemohon *</Label>
                                        <SignaturePad onChange={(url) => setData('signature', url)} />
                                        <InputError message={errors.signature} />
                                    </div>
                                </div>
                            </div>
                        </CardContent>

                        <CardFooter className="flex flex-col items-center justify-between gap-4 border-t border-neutral-100 p-6 md:flex-row dark:border-neutral-800">
                            <div className="text-center text-xs text-neutral-400 dark:text-neutral-500">
                                Pastikan berkas dan alasan di atas telah lengkap dan sesuai.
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
                                        Simpan Keberatan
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

AdminCreateObjection.layout = {
    breadcrumbs: [
        {
            title: 'Pengajuan Keberatan',
            href: '/admin/keberatan',
        },
        {
            title: 'Tambah',
            href: '',
        },
    ],
};
