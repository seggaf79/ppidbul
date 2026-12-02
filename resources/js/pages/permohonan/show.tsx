import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
    CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    ArrowLeft,
    Calendar,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    Edit2,
    Trash2,
    Printer,
    FileText,
    ExternalLink,
    FileCheck,
} from 'lucide-react';
import { toast } from 'sonner';
import { printRequest, printReceipt } from '@/lib/print-helper';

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
    identity_proof_url: string | null;
    signature_url: string | null;
    status: string;
    rejection_reason: string | null;
    accepted_by_officer?: {
        name: string;
        nip?: string | null;
        jabatan?: string | null;
        signature_url?: string | null;
    } | null;
    completed_document_url?: string | null;
    completed_document_path?: string | null;
    created_at: string;
    updated_at: string;
}

export default function PermohonanShow({
    requestDetails,
}: {
    requestDetails: RequestDetails;
}) {
    const handleDelete = () => {
        if (
            confirm(
                `Apakah Anda yakin ingin menghapus permohonan ${requestDetails.reg_number}?`,
            )
        ) {
            router.delete(`/admin/permohonan/${requestDetails.id}`, {
                onSuccess: () =>
                    toast.success(
                        `Permohonan ${requestDetails.reg_number} berhasil dihapus`,
                    ),
            });
        }
    };

    const getStatusBadgeClass = (status: string) => {
        switch (status) {
            case 'Diterima':
                return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800';
            case 'Diproses':
                return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800';
            case 'Ditolak':
                return 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400 dark:border-red-800';
            case 'Selesai':
                return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800';
            default:
                return 'bg-slate-50 text-slate-700 border-slate-200';
        }
    };

    return (
        <>
            <Head title={`Detail Permohonan - ${requestDetails.reg_number}`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Navigation and Actions Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/admin/permohonan">
                            <Button
                                size="icon"
                                variant="outline"
                                className="h-9 w-9"
                            >
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                        </Link>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                                    Detail Permohonan{' '}
                                    {requestDetails.reg_number}
                                </h1>
                                <Badge
                                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeClass(requestDetails.status)}`}
                                >
                                    {requestDetails.status}
                                </Badge>
                            </div>
                            <p className="text-xs text-neutral-500">
                                Dibuat pada:{' '}
                                {new Date(
                                    requestDetails.created_at,
                                ).toLocaleString('id-ID')}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => window.open(`/admin/permohonan/${requestDetails.id}/pdf/formulir`, '_blank')}
                            className="dark:hover:bg-neutral-850 inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-700 transition-all hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300"
                        >
                            <Printer className="h-4 w-4" />
                            PDF Formulir
                        </button>

                        <button
                            onClick={() => window.open(`/admin/permohonan/${requestDetails.id}/pdf/tanda-terima`, '_blank')}
                            className="dark:hover:bg-neutral-850 inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-700 transition-all hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300"
                        >
                            <FileCheck className="h-4 w-4" />
                            PDF Tanda Terima
                        </button>

                        <Link
                            href={`/admin/permohonan/${requestDetails.id}/edit`}
                        >
                            <Button className="inline-flex items-center gap-1.5 bg-amber-600 font-semibold text-white hover:bg-amber-700">
                                <Edit2 className="h-4 w-4" />
                                Edit / Update Status
                            </Button>
                        </Link>

                        <Button
                            variant="destructive"
                            onClick={handleDelete}
                            className="inline-flex items-center gap-1.5 font-semibold"
                        >
                            <Trash2 className="h-4 w-4" />
                            Hapus
                        </Button>
                    </div>
                </div>

                {/* Completed Document Info */}
                {requestDetails.status === 'Selesai' && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400">
                        <div className="flex items-center justify-between flex-wrap gap-3">
                            <div>
                                <h4 className="text-sm font-bold">Permohonan Selesai Dipenuhi:</h4>
                                <p className="mt-1 text-xs">
                                    Dokumen hasil penyelesaian permohonan informasi publik ini telah diunggah.
                                </p>
                            </div>
                            {requestDetails.completed_document_url ? (
                                <a
                                    href={requestDetails.completed_document_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow hover:bg-emerald-700 hover:text-white"
                                >
                                    <FileText className="h-4 w-4" />
                                    Unduh Dokumen Hasil
                                </a>
                            ) : (
                                <span className="text-xs text-neutral-500 font-semibold italic">Belum ada file terunggah</span>
                            )}
                        </div>
                    </div>
                )}

                {/* Rejection Alert */}
                {requestDetails.status === 'Ditolak' && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-800 dark:bg-red-950/20 dark:text-red-400">
                        <h4 className="text-sm font-bold">Alasan Penolakan:</h4>
                        <p className="mt-1 text-sm whitespace-pre-line">
                            {requestDetails.rejection_reason ||
                                'Tidak ada alasan penolakan spesifik.'}
                        </p>
                    </div>
                )}

                {/* Main Content Details */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Column Left: Information requested & Purpose */}
                    <div className="space-y-6 lg:col-span-2">
                        <Card className="border border-neutral-200 dark:border-neutral-800">
                            <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                <CardTitle className="text-base font-bold">
                                    Rincian Informasi & Tujuan
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6 p-6">
                                <div className="space-y-2">
                                    <span className="block text-xs font-bold tracking-wider text-neutral-400 uppercase dark:text-neutral-500">
                                        Rincian Informasi Yang Dibutuhkan
                                    </span>
                                    <div className="dark:border-neutral-850 rounded-lg border border-neutral-100 bg-neutral-50 p-4 text-sm leading-relaxed whitespace-pre-line text-neutral-700 dark:bg-neutral-950 dark:text-slate-200">
                                        {requestDetails.info_details}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <span className="block text-xs font-bold tracking-wider text-neutral-400 uppercase dark:text-neutral-500">
                                        Tujuan Penggunaan Informasi
                                    </span>
                                    <div className="dark:border-neutral-850 rounded-lg border border-neutral-100 bg-neutral-50 p-4 text-sm leading-relaxed whitespace-pre-line text-neutral-700 dark:bg-neutral-950 dark:text-slate-200">
                                        {requestDetails.info_purpose}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border border-neutral-200 dark:border-neutral-800">
                            <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                <CardTitle className="text-base font-bold">
                                    Metode Perolehan & Salinan
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="grid grid-cols-1 gap-6 text-sm md:grid-cols-2">
                                    <div className="space-y-1">
                                        <span className="block text-xs font-semibold text-neutral-400">
                                            Cara Memperoleh Informasi
                                        </span>
                                        <span className="font-bold text-neutral-700 dark:text-neutral-200">
                                            {requestDetails.obtain_method}
                                        </span>
                                    </div>
                                    <div className="space-y-1">
                                        <span className="block text-xs font-semibold text-neutral-400">
                                            Cara Mendapatkan Salinan
                                        </span>
                                        <span className="font-bold text-neutral-700 dark:text-neutral-200">
                                            {requestDetails.copy_format || '-'}
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Column Right: Profile and Files */}
                    <div className="space-y-6">
                        {/* Profile Info */}
                        <Card className="border border-neutral-200 dark:border-neutral-800">
                            <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                <CardTitle className="text-base font-bold">
                                    Profil Pemohon
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4 p-6 text-sm">
                                <div className="flex items-start gap-3">
                                    <Briefcase className="mt-0.5 h-4 w-4 text-neutral-400" />
                                    <div>
                                        <span className="block text-xs text-neutral-400">
                                            Nama Lengkap & Pekerjaan
                                        </span>
                                        <span className="font-bold text-neutral-800 dark:text-neutral-100">
                                            {requestDetails.name}
                                        </span>
                                        <span className="block text-xs text-neutral-400">
                                            {requestDetails.occupation}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Phone className="mt-0.5 h-4 w-4 text-neutral-400" />
                                    <div>
                                        <span className="block text-xs text-neutral-400">
                                            Nomor Telepon
                                        </span>
                                        <span className="font-semibold text-neutral-800 dark:text-neutral-100">
                                            {requestDetails.phone}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Mail className="mt-0.5 h-4 w-4 text-neutral-400" />
                                    <div>
                                        <span className="block text-xs text-neutral-400">
                                            E-mail
                                        </span>
                                        <span className="font-semibold text-neutral-800 dark:text-neutral-100">
                                            {requestDetails.email}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <MapPin className="mt-0.5 h-4 w-4 text-neutral-400" />
                                    <div>
                                        <span className="block text-xs text-neutral-400">
                                            Alamat Lengkap
                                        </span>
                                        <span className="dark:text-slate-350 text-neutral-700">
                                            {requestDetails.address}
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Files and signature */}
                        <Card className="border border-neutral-200 dark:border-neutral-800">
                            <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                <CardTitle className="text-base font-bold">
                                    Lampiran Validasi
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6 p-6">
                                {/* Uploaded file */}
                                <div className="space-y-2">
                                    <span className="block text-xs font-bold tracking-wider text-neutral-400 uppercase">
                                        Bukti Identitas Diri
                                    </span>
                                    {requestDetails.identity_proof_url ? (
                                        <div className="flex items-center justify-between rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs dark:border-neutral-800 dark:bg-neutral-950">
                                            <span className="max-w-[130px] truncate font-medium text-neutral-600 dark:text-neutral-400">
                                                Identitas Diri
                                            </span>
                                            <a
                                                href={
                                                    requestDetails.identity_proof_url
                                                }
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center font-semibold text-blue-600 hover:underline dark:text-blue-400"
                                            >
                                                Lihat Berkas
                                                <ExternalLink className="ml-1 h-3.5 w-3.5" />
                                            </a>
                                        </div>
                                    ) : (
                                        <span className="text-xs text-neutral-400 italic">
                                            Tidak tersedia
                                        </span>
                                    )}
                                </div>

                                {/* Signature */}
                                <div className="space-y-2">
                                    <span className="block text-xs font-bold tracking-wider text-neutral-400 uppercase">
                                        Tanda Tangan Pemohon
                                    </span>
                                    {requestDetails.signature_url ? (
                                        <div className="flex justify-center rounded-lg border border-neutral-200 bg-white p-2 dark:border-neutral-800">
                                            <img
                                                src={
                                                    requestDetails.signature_url
                                                }
                                                alt="Tanda Tangan Pemohon"
                                                className="h-28 w-auto rounded border border-neutral-100 bg-neutral-50"
                                            />
                                        </div>
                                    ) : (
                                        <span className="text-xs text-neutral-400 italic">
                                            Tidak tersedia
                                        </span>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
}

PermohonanShow.layout = {
    breadcrumbs: [
        {
            title: 'Permohonan Informasi',
            href: '/admin/permohonan',
        },
        {
            title: 'Detail',
            href: '',
        },
    ],
};
