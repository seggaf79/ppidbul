import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Save } from 'lucide-react';
import InputError from '@/components/input-error';
import { toast } from 'sonner';

interface ObjectionDetails {
    id: number;
    reg_number: string;
    request_reg_number: string;
    info_purpose: string;
    name: string;
    address: string;
    phone: string;
    email: string;
    occupation: string;
    proxy_name: string | null;
    proxy_address: string | null;
    proxy_phone: string | null;
    reasons: string[];
    case_position: string;
    status: string;
    rejection_reason: string | null;
    accepted_by_id: number | null;
    created_at: string;
    updated_at: string;
}

interface Officer {
    id: number;
    name: string;
    role: string;
}

export default function ObjectionEdit({
    objectionDetails,
    officers = [],
}: {
    objectionDetails: ObjectionDetails;
    officers: Officer[];
}) {
    const { data, setData, put, processing, errors } = useForm({
        request_reg_number: objectionDetails.request_reg_number,
        info_purpose: objectionDetails.info_purpose,
        name: objectionDetails.name,
        address: objectionDetails.address,
        phone: objectionDetails.phone,
        email: objectionDetails.email,
        occupation: objectionDetails.occupation,
        proxy_name: objectionDetails.proxy_name || '',
        proxy_address: objectionDetails.proxy_address || '',
        proxy_phone: objectionDetails.proxy_phone || '',
        reasons: objectionDetails.reasons || [],
        case_position: objectionDetails.case_position,
        status: objectionDetails.status,
        rejection_reason: objectionDetails.rejection_reason || '',
        accepted_by_id: objectionDetails.accepted_by_id || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        put(`/admin/keberatan/${objectionDetails.id}`, {
            onSuccess: () => toast.success('Keberatan berhasil diperbarui'),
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
            <Head title={`Edit Keberatan - ${objectionDetails.reg_number}`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center gap-3">
                    <Link href={`/admin/keberatan/${objectionDetails.id}`}>
                        <Button
                            size="icon"
                            variant="outline"
                            className="h-9 w-9"
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            Edit Keberatan {objectionDetails.reg_number}
                        </h1>
                        <p className="text-xs text-neutral-500">
                            Perbarui status penanganan dan rincian formulir pengajuan keberatan.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        {/* Left column - details & fields */}
                        <div className="space-y-6 lg:col-span-2">
                            {/* Section A: Informasi Dasar & Identitas */}
                            <Card className="border border-neutral-200 dark:border-neutral-800">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold">
                                        Identitas Pengaju Keberatan
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 p-6">
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="request_reg_number">Nomor Permohonan Informasi</Label>
                                            <Input
                                                id="request_reg_number"
                                                value={data.request_reg_number}
                                                onChange={(e) => setData('request_reg_number', e.target.value)}
                                                required
                                            />
                                            <InputError message={errors.request_reg_number} />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="info_purpose">Tujuan Penggunaan</Label>
                                            <Input
                                                id="info_purpose"
                                                value={data.info_purpose}
                                                onChange={(e) => setData('info_purpose', e.target.value)}
                                                required
                                            />
                                            <InputError message={errors.info_purpose} />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Nama Pemohon</Label>
                                            <Input
                                                id="name"
                                                value={data.name}
                                                onChange={(e) => setData('name', e.target.value)}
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
                                                required
                                            />
                                            <InputError message={errors.occupation} />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="email">Email</Label>
                                            <Input
                                                id="email"
                                                value={data.email}
                                                onChange={(e) => setData('email', e.target.value)}
                                                required
                                            />
                                            <InputError message={errors.email} />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="phone">Telepon/HP</Label>
                                            <Input
                                                id="phone"
                                                value={data.phone}
                                                onChange={(e) => setData('phone', e.target.value)}
                                                required
                                            />
                                            <InputError message={errors.phone} />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="address">Alamat Pemohon</Label>
                                        <textarea
                                            id="address"
                                            value={data.address}
                                            onChange={(e) => setData('address', e.target.value)}
                                            rows={2}
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring dark:border-neutral-800"
                                            required
                                        />
                                        <InputError message={errors.address} />
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Section: Kuasa Pemohon */}
                            {(objectionDetails.proxy_name || data.proxy_name) && (
                                <Card className="border border-neutral-200 dark:border-neutral-800">
                                    <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                        <CardTitle className="text-base font-bold">
                                            Penerima Kuasa Pemohon
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4 p-6">
                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                            <div className="space-y-2">
                                                <Label htmlFor="proxy_name">Nama Kuasa</Label>
                                                <Input
                                                    id="proxy_name"
                                                    value={data.proxy_name}
                                                    onChange={(e) => setData('proxy_name', e.target.value)}
                                                />
                                                <InputError message={errors.proxy_name} />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="proxy_phone">No. Telepon Kuasa</Label>
                                                <Input
                                                    id="proxy_phone"
                                                    value={data.proxy_phone}
                                                    onChange={(e) => setData('proxy_phone', e.target.value)}
                                                />
                                                <InputError message={errors.proxy_phone} />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="proxy_address">Alamat Kuasa</Label>
                                            <textarea
                                                id="proxy_address"
                                                value={data.proxy_address}
                                                onChange={(e) => setData('proxy_address', e.target.value)}
                                                rows={2}
                                                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring dark:border-neutral-800"
                                            />
                                            <InputError message={errors.proxy_address} />
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Section: Alasan & Kasus Posisi */}
                            <Card className="border border-neutral-200 dark:border-neutral-800">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold">
                                        Alasan & Kronologi Keberatan
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 p-6">
                                    <div className="space-y-2">
                                        <Label>Alasan Keberatan</Label>
                                        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 mt-1">
                                            {objectionReasonsList.map((item) => (
                                                <label
                                                    key={item.code}
                                                    className="flex cursor-pointer items-start space-x-2 text-sm"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={data.reasons.includes(item.code)}
                                                        onChange={(e) => handleCheckboxChange(item.code, e.target.checked)}
                                                        className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
                                                    />
                                                    <span className="text-slate-700 dark:text-slate-300">
                                                        {item.label}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                        <InputError message={errors.reasons} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="case_position">Kasus Posisi (Kronologi Kejadian)</Label>
                                        <textarea
                                            id="case_position"
                                            value={data.case_position}
                                            onChange={(e) => setData('case_position', e.target.value)}
                                            rows={5}
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring dark:border-neutral-800"
                                            required
                                        />
                                        <InputError message={errors.case_position} />
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right column - Status control */}
                        <div className="space-y-6">
                            <Card className="border border-neutral-200 shadow-md dark:border-neutral-800">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold text-red-600 dark:text-red-400">
                                        Kontrol Keberatan
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 p-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="status">Status Pengajuan</Label>
                                        <select
                                            id="status"
                                            value={data.status}
                                            onChange={(e) => setData('status', e.target.value)}
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm font-bold text-slate-800 focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 dark:text-slate-200"
                                        >
                                            <option value="Diterima">Diterima</option>
                                            <option value="Diproses">Diproses</option>
                                            <option value="Ditolak">Ditolak</option>
                                            <option value="Selesai">Selesai</option>
                                        </select>
                                        <InputError message={errors.status} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="accepted_by_id">Diterima Oleh</Label>
                                        <select
                                            id="accepted_by_id"
                                            value={data.accepted_by_id}
                                            onChange={(e) => setData('accepted_by_id', e.target.value)}
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm font-semibold text-slate-800 focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 dark:text-slate-200"
                                        >
                                            <option value="">Pilih Petugas Penerima</option>
                                            {officers.map((officer) => (
                                                <option key={officer.id} value={officer.id}>
                                                    {officer.name} ({officer.role === 'super_admin' ? 'Super Admin' : 'Admin'})
                                                </option>
                                            ))}
                                        </select>
                                        <InputError message={errors.accepted_by_id} />
                                    </div>

                                    {data.status === 'Ditolak' && (
                                        <div className="animate-fadeIn space-y-2">
                                            <Label
                                                htmlFor="rejection_reason"
                                                className="font-semibold text-red-500"
                                            >
                                                Alasan Penolakan
                                            </Label>
                                            <textarea
                                                id="rejection_reason"
                                                value={data.rejection_reason}
                                                onChange={(e) => setData('rejection_reason', e.target.value)}
                                                rows={4}
                                                className="w-full rounded-md border border-red-300 bg-transparent px-3 py-2 text-sm focus-visible:ring-1 focus-visible:ring-red-500 focus-visible:outline-none dark:border-red-900"
                                                placeholder="Tulis alasan mengapa pengajuan keberatan ditolak..."
                                                required
                                            />
                                            <InputError message={errors.rejection_reason} />
                                        </div>
                                    )}
                                </CardContent>
                                <CardFooter className="flex items-center justify-between gap-3 border-t border-slate-100 p-6 dark:border-slate-800">
                                    <Link
                                        href={`/admin/keberatan/${objectionDetails.id}`}
                                        className="flex-1"
                                    >
                                        <Button
                                            type="button"
                                            variant="outline"
                                            className="w-full font-semibold"
                                        >
                                            Batal
                                        </Button>
                                    </Link>

                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex flex-1 items-center justify-center gap-1.5 bg-blue-600 font-semibold text-white hover:bg-blue-700"
                                    >
                                        <Save className="h-4 w-4" />
                                        Simpan
                                    </Button>
                                </CardFooter>
                            </Card>
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
}

ObjectionEdit.layout = {
    breadcrumbs: [
        {
            title: 'Pengajuan Keberatan',
            href: '/admin/keberatan',
        },
        {
            title: 'Edit',
            href: '',
        },
    ],
};
