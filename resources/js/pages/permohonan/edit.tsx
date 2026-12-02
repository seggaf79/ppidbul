import React, { useState, useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
    CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Save, X } from 'lucide-react';
import InputError from '@/components/input-error';
import { toast } from 'sonner';

interface RequestDetails {
    id: number;
    reg_number: string;
    name: string;
    address: string;
    phone: string;
    email: string;
    occupation: string;
    info_details: string;
    info_purpose: string;
    obtain_method: string;
    copy_format: string | null;
    status: string;
    rejection_reason: string | null;
    accepted_by_id?: number | null;
    completed_document_url?: string | null;
    completed_document_path?: string | null;
    created_at: string;
    updated_at: string;
}

interface Officer {
    id: number;
    name: string;
    role: string;
}

export default function PermohonanEdit({
    requestDetails,
    officers = [],
}: {
    requestDetails: RequestDetails;
    officers: Officer[];
}) {
    const { data, setData, post, processing, errors } = useForm({
        name: requestDetails.name,
        address: requestDetails.address,
        phone: requestDetails.phone,
        email: requestDetails.email,
        occupation: requestDetails.occupation,
        info_details: requestDetails.info_details,
        info_purpose: requestDetails.info_purpose,
        obtain_method: requestDetails.obtain_method,
        copy_format: requestDetails.copy_format || '',
        status: requestDetails.status,
        rejection_reason: requestDetails.rejection_reason || '',
        accepted_by_id: requestDetails.accepted_by_id || '',
        completed_document: null as File | null,
        _method: 'PUT',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post(`/admin/permohonan/${requestDetails.id}`, {
            forceFormData: true,
            onSuccess: () => toast.success('Permohonan berhasil diperbarui'),
        });
    };

    return (
        <>
            <Head title={`Edit Permohonan - ${requestDetails.reg_number}`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex items-center gap-3">
                    <Link href={`/admin/permohonan/${requestDetails.id}`}>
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
                            Edit Permohonan {requestDetails.reg_number}
                        </h1>
                        <p className="text-xs text-neutral-500">
                            Perbarui status penanganan dan rincian formulir
                            permohonan.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        {/* Left column - details & fields */}
                        <div className="space-y-6 lg:col-span-2">
                            {/* Profile Info Form */}
                            <Card className="border border-neutral-200 dark:border-neutral-800">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold">
                                        Identitas Pemohon
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 p-6">
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">
                                                Nama Lengkap
                                            </Label>
                                            <Input
                                                id="name"
                                                value={data.name}
                                                onChange={(e) =>
                                                    setData(
                                                        'name',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                            />
                                            <InputError message={errors.name} />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="occupation">
                                                Pekerjaan
                                            </Label>
                                            <Input
                                                id="occupation"
                                                value={data.occupation}
                                                onChange={(e) =>
                                                    setData(
                                                        'occupation',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                            />
                                            <InputError
                                                message={errors.occupation}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="email">
                                                Alamat E-mail
                                            </Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                value={data.email}
                                                onChange={(e) =>
                                                    setData(
                                                        'email',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                            />
                                            <InputError
                                                message={errors.email}
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="phone">
                                                Nomor Telepon/HP
                                            </Label>
                                            <Input
                                                id="phone"
                                                value={data.phone}
                                                onChange={(e) =>
                                                    setData(
                                                        'phone',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                            />
                                            <InputError
                                                message={errors.phone}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="address">
                                            Alamat Lengkap
                                        </Label>
                                        <textarea
                                            id="address"
                                            value={data.address}
                                            onChange={(e) =>
                                                setData(
                                                    'address',
                                                    e.target.value,
                                                )
                                            }
                                            rows={3}
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800"
                                            required
                                        />
                                        <InputError message={errors.address} />
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Details Requested Form */}
                            <Card className="border border-neutral-200 dark:border-neutral-800">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold">
                                        Rincian Informasi & Tujuan
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 p-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="info_details">
                                            Rincian Informasi Yang Dibutuhkan
                                        </Label>
                                        <textarea
                                            id="info_details"
                                            value={data.info_details}
                                            onChange={(e) =>
                                                setData(
                                                    'info_details',
                                                    e.target.value,
                                                )
                                            }
                                            rows={4}
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800"
                                            required
                                        />
                                        <InputError
                                            message={errors.info_details}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="info_purpose">
                                            Tujuan Penggunaan Informasi
                                        </Label>
                                        <textarea
                                            id="info_purpose"
                                            value={data.info_purpose}
                                            onChange={(e) =>
                                                setData(
                                                    'info_purpose',
                                                    e.target.value,
                                                )
                                            }
                                            rows={3}
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800"
                                            required
                                        />
                                        <InputError
                                            message={errors.info_purpose}
                                        />
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Obtain Method Form */}
                            <Card className="border border-neutral-200 dark:border-neutral-800">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold">
                                        Metode Perolehan Informasi
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 p-6">
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="obtain_method">
                                                Cara Memperoleh Informasi
                                            </Label>
                                            <select
                                                id="obtain_method"
                                                value={data.obtain_method}
                                                onChange={(e) => {
                                                    const value =
                                                        e.target.value;
                                                    setData((d) => ({
                                                        ...d,
                                                        obtain_method: value,
                                                        copy_format:
                                                            value ===
                                                            'Melihat/Membaca/Mendengarkan/Mencatat'
                                                                ? ''
                                                                : d.copy_format ||
                                                                  'Mengambil Langsung',
                                                    }));
                                                }}
                                                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900"
                                            >
                                                <option value="Melihat/Membaca/Mendengarkan/Mencatat">
                                                    Melihat/Membaca/Mendengarkan/Mencatat
                                                </option>
                                                <option value="Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)">
                                                    Mendapatkan Salinan
                                                    Informasi (Hard Copy/Soft
                                                    Copy)
                                                </option>
                                            </select>
                                            <InputError
                                                message={errors.obtain_method}
                                            />
                                        </div>

                                        {data.obtain_method ===
                                            'Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)' && (
                                            <div className="space-y-2">
                                                <Label htmlFor="copy_format">
                                                    Cara Mendapatkan Salinan
                                                </Label>
                                                <select
                                                    id="copy_format"
                                                    value={data.copy_format}
                                                    onChange={(e) =>
                                                        setData(
                                                            'copy_format',
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900"
                                                    required
                                                >
                                                    <option value="Mengambil Langsung">
                                                        Mengambil Langsung
                                                    </option>
                                                    <option value="Kurir">
                                                        Kurir
                                                    </option>
                                                    <option value="Pos">
                                                        Pos
                                                    </option>
                                                    <option value="E-mail">
                                                        E-mail
                                                    </option>
                                                </select>
                                                <InputError
                                                    message={errors.copy_format}
                                                />
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right column - Status control */}
                        <div className="space-y-6">
                            <Card className="border border-neutral-200 shadow-md dark:border-neutral-800">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold text-blue-600 dark:text-blue-400">
                                        Kontrol Permohonan
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 p-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="status">
                                            Status Permohonan
                                        </Label>
                                        <select
                                            id="status"
                                            value={data.status}
                                            onChange={(e) =>
                                                setData(
                                                    'status',
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm font-bold text-slate-800 focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 dark:text-slate-200"
                                        >
                                            <option value="Diterima">
                                                Diterima
                                            </option>
                                            <option value="Diproses">
                                                Diproses
                                            </option>
                                            <option value="Ditolak">
                                                Ditolak
                                            </option>
                                            <option value="Selesai">
                                                Selesai
                                            </option>
                                        </select>
                                        <InputError message={errors.status} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="accepted_by_id">
                                            Diterima Oleh
                                        </Label>
                                        <select
                                            id="accepted_by_id"
                                            value={data.accepted_by_id}
                                            onChange={(e) =>
                                                setData(
                                                    'accepted_by_id',
                                                    e.target.value,
                                                )
                                            }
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

                                     {data.status === 'Selesai' && (
                                         <div className="animate-fadeIn space-y-2">
                                             <Label htmlFor="completed_document" className="font-semibold text-emerald-600 dark:text-emerald-400">
                                                 Unggah Dokumen Hasil Penyelesaian
                                             </Label>
                                             <Input
                                                 id="completed_document"
                                                 type="file"
                                                 onChange={(e) => setData('completed_document', e.target.files?.[0] || null)}
                                                 accept=".pdf,.zip,.rar,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
                                                 className="cursor-pointer border-emerald-300 dark:border-emerald-800"
                                             />
                                             <InputError message={errors.completed_document} />
                                             {requestDetails.completed_document_url && (
                                                 <div className="text-xs text-neutral-500">
                                                     File saat ini:{' '}
                                                     <a
                                                         href={requestDetails.completed_document_url}
                                                         target="_blank"
                                                         rel="noopener noreferrer"
                                                         className="font-bold text-blue-600 hover:underline dark:text-blue-400"
                                                     >
                                                         Lihat Dokumen
                                                     </a>
                                                 </div>
                                             )}
                                         </div>
                                     )}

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
                                                onChange={(e) =>
                                                    setData(
                                                        'rejection_reason',
                                                        e.target.value,
                                                    )
                                                }
                                                rows={4}
                                                className="w-full rounded-md border border-red-300 bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-red-500 focus-visible:outline-none dark:border-red-900"
                                                placeholder="Tulis alasan mengapa permohonan informasi ditolak..."
                                                required
                                            />
                                            <InputError
                                                message={
                                                    errors.rejection_reason
                                                }
                                            />
                                        </div>
                                    )}
                                </CardContent>
                                <CardFooter className="flex items-center justify-between gap-3 border-t border-neutral-100 p-6 dark:border-neutral-800">
                                    <Link
                                        href={`/admin/permohonan/${requestDetails.id}`}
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

PermohonanEdit.layout = {
    breadcrumbs: [
        {
            title: 'Permohonan Informasi',
            href: '/admin/permohonan',
        },
        {
            title: 'Edit',
            href: '',
        },
    ],
};
