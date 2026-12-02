import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    ArrowLeft,
    CheckCircle,
    Clock,
    XCircle,
    FileCheck,
    Check,
    Calendar,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    FileText,
} from 'lucide-react';
import PublicLayout from '@/layouts/public-layout';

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
    completed_document_url?: string | null;
    completed_document_path?: string | null;
    created_at: string;
    updated_at: string;
}

export default function TrackShowPermohonan({
    requestDetails,
}: {
    requestDetails: RequestDetails;
}) {
    const { flash } = usePage().props as any;

    const getStatusColor = (status: string) => {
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

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Diterima':
                return <Clock className="h-5 w-5 text-blue-500" />;
            case 'Diproses':
                return <Clock className="h-5 w-5 text-amber-500" />;
            case 'Ditolak':
                return <XCircle className="h-5 w-5 text-red-500" />;
            case 'Selesai':
                return <CheckCircle className="h-5 w-5 text-emerald-500" />;
            default:
                return null;
        }
    };

    const getTimelineIndex = (status: string) => {
        switch (status) {
            case 'Diterima':
                return 0;
            case 'Diproses':
                return 1;
            case 'Ditolak':
                return 1; // Show rejection at processed/final
            case 'Selesai':
                return 2;
            default:
                return 0;
        }
    };

    const timelineSteps = [
        {
            label: 'Diterima',
            desc: 'Permohonan berhasil dikirim & diterima PPID.',
        },
        {
            label: 'Diproses',
            desc: 'PPID sedang memproses & menindaklanjuti permintaan.',
        },
        {
            label: 'Selesai',
            desc: 'Informasi siap diambil/dikirim ke pemohon.',
        },
    ];

    const currentStepIndex = getTimelineIndex(requestDetails.status);

    return (
        <PublicLayout>
            <Head title={`Pelacakan ${requestDetails.reg_number}`} />

            <div className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto">
                    {/* Navigation */}
                    <div className="mb-8 flex items-center justify-between print:hidden">
                        <Link
                            href="/permohonan/lacak"
                            className="inline-flex items-center text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Kembali ke Pelacakan
                        </Link>

                        <button
                            onClick={() => window.open(`/permohonan/lacak/${requestDetails.reg_number}/pdf/formulir`, '_blank')}
                            className="inline-flex items-center text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                        >
                            PDF Bukti Pengajuan
                        </button>
                    </div>

                    {/* Success Alert */}
                    {flash?.success && (
                        <div className="animate-slideIn mb-6 flex items-start space-x-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400">
                            <CheckCircle className="mt-0.5 h-6 w-6 flex-shrink-0 text-emerald-500" />
                            <div>
                                <h4 className="font-semibold">
                                    Berhasil Diajukan!
                                </h4>
                                <p className="mt-0.5 text-sm">
                                    {flash.success}
                                </p>
                                <p className="mt-1 text-xs text-emerald-600/80 dark:text-emerald-500/80">
                                    Simpan nomor pendaftaran di atas untuk
                                    melacak permohonan Anda di masa mendatang.
                                </p>
                            </div>
                        </div>
                    )}
                    {/* Resolved / Selesai Alert */}
                    {requestDetails.status === 'Selesai' && (
                        <div className="animate-slideIn mb-6 flex items-start space-x-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400">
                            <CheckCircle className="mt-0.5 h-6 w-6 flex-shrink-0 text-emerald-500" />
                            <div className="flex-1 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div>
                                    <h4 className="font-semibold">
                                        Permohonan Selesai Dipenuhi!
                                    </h4>
                                    <p className="mt-0.5 text-sm">
                                        Informasi publik yang Anda ajukan telah diselesaikan dan dokumen telah diunggah oleh petugas.
                                    </p>
                                </div>
                                {requestDetails.completed_document_url && (
                                    <a
                                        href={requestDetails.completed_document_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-emerald-700 hover:text-white"
                                    >
                                        <FileText className="h-4 w-4" />
                                        Unduh Dokumen Hasil
                                    </a>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Request Summary Card */}
                    <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {/* Status Card */}
                        <Card className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg md:col-span-1 dark:border-slate-800 dark:bg-slate-900">
                            <CardHeader className="border-b border-slate-100 bg-slate-50 py-4 dark:border-slate-900 dark:bg-slate-950">
                                <CardTitle className="text-sm font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                                    Status Permohonan
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-1 flex-col items-center justify-center p-6 text-center">
                                <div className="mb-3 rounded-full bg-slate-50 p-3 dark:bg-slate-950">
                                    {getStatusIcon(requestDetails.status)}
                                </div>
                                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                                    {requestDetails.status}
                                </div>
                                <Badge
                                    className={`mt-2 rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusColor(requestDetails.status)}`}
                                >
                                    PPID Kab. Bulungan
                                </Badge>

                                <p className="mt-4 flex items-center justify-center text-xs text-slate-400 dark:text-slate-500">
                                    <Calendar className="mr-1 h-3.5 w-3.5" />
                                    Diajukan:{' '}
                                    {new Date(
                                        requestDetails.created_at,
                                    ).toLocaleDateString('id-ID', {
                                        day: 'numeric',
                                        month: 'long',
                                        year: 'numeric',
                                    })}
                                </p>
                            </CardContent>
                        </Card>

                        {/* Timeline Card */}
                        <Card className="rounded-2xl border border-slate-200 bg-white shadow-lg md:col-span-2 dark:border-slate-800 dark:bg-slate-900">
                            <CardHeader className="border-b border-slate-100 py-4 dark:border-slate-800">
                                <CardTitle className="text-sm font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                                    Progres Penanganan
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                {requestDetails.status === 'Ditolak' ? (
                                    <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-red-800 dark:border-red-900 dark:bg-red-950/20 dark:text-red-400">
                                        <div className="flex items-start space-x-2">
                                            <XCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
                                            <div>
                                                <h4 className="text-sm font-semibold">
                                                    Alasan Penolakan Permohonan:
                                                </h4>
                                                <p className="mt-1 text-sm whitespace-pre-line">
                                                    {requestDetails.rejection_reason ||
                                                        'Tidak ada alasan penolakan spesifik yang dicantumkan.'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="relative space-y-8 border-l-2 border-slate-200 py-2 pl-6 dark:border-slate-800">
                                        {timelineSteps.map((step, idx) => {
                                            const isCompleted =
                                                idx <= currentStepIndex;
                                            const isActive =
                                                idx === currentStepIndex;

                                            return (
                                                <div
                                                    key={idx}
                                                    className="relative"
                                                >
                                                    <div
                                                        className={`absolute top-0 -left-[31px] flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                                                            isActive
                                                                ? 'border-blue-600 bg-blue-600 ring-4 ring-blue-100 dark:ring-blue-900/40'
                                                                : isCompleted
                                                                  ? 'border-emerald-500 bg-emerald-500'
                                                                  : 'border-slate-300 bg-white dark:border-slate-800 dark:bg-slate-900'
                                                        }`}
                                                    >
                                                        {isCompleted &&
                                                            !isActive && (
                                                                <Check className="h-2.5 w-2.5 text-white" />
                                                            )}
                                                    </div>
                                                    <div>
                                                        <h4
                                                            className={`text-sm font-bold ${
                                                                isActive
                                                                    ? 'text-blue-600 dark:text-blue-400'
                                                                    : isCompleted
                                                                      ? 'text-emerald-600 dark:text-emerald-400'
                                                                      : 'text-slate-400 dark:text-slate-500'
                                                            }`}
                                                        >
                                                            {step.label}
                                                        </h4>
                                                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                                            {step.desc}
                                                        </p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Detailed Data */}
                    <Card className="rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-slate-900">
                        <CardHeader className="border-b border-slate-100 dark:border-slate-800">
                            <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-200">
                                Detail Permohonan: {requestDetails.reg_number}
                            </CardTitle>
                            <CardDescription className="text-slate-400">
                                Data lengkap yang diajukan pemohon informasi
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-8 p-6">
                            {/* Section 1: Profil */}
                            <div>
                                <h4 className="mb-4 text-sm font-extrabold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                                    Identitas Pemohon
                                </h4>
                                <div className="grid grid-cols-1 gap-x-6 gap-y-4 text-sm md:grid-cols-2">
                                    <div className="flex items-center space-x-3">
                                        <Briefcase className="h-4 w-4 flex-shrink-0 text-slate-400" />
                                        <div>
                                            <span className="block text-xs text-slate-400">
                                                Nama Lengkap & Pekerjaan
                                            </span>
                                            <span className="font-bold text-slate-700 dark:text-slate-200">
                                                {requestDetails.name} (
                                                {requestDetails.occupation})
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <Phone className="h-4 w-4 flex-shrink-0 text-slate-400" />
                                        <div>
                                            <span className="block text-xs text-slate-400">
                                                Nomor HP/Telepon
                                            </span>
                                            <span className="font-semibold text-slate-700 dark:text-slate-200">
                                                {requestDetails.phone}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <Mail className="h-4 w-4 flex-shrink-0 text-slate-400" />
                                        <div>
                                            <span className="block text-xs text-slate-400">
                                                Alamat Email
                                            </span>
                                            <span className="font-semibold text-slate-700 dark:text-slate-200">
                                                {requestDetails.email}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3">
                                        <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400" />
                                        <div>
                                            <span className="block text-xs text-slate-400">
                                                Alamat Rumah
                                            </span>
                                            <span className="text-slate-700 dark:text-slate-200">
                                                {requestDetails.address}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Section 2: Informasi */}
                            <div className="border-t border-slate-100 pt-6 dark:border-slate-800">
                                <h4 className="mb-4 text-sm font-extrabold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                                    Informasi Yang Diminta
                                </h4>
                                <div className="space-y-4 text-sm">
                                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                                        <span className="mb-1 block text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                            Rincian Informasi
                                        </span>
                                        <p className="leading-relaxed whitespace-pre-line text-slate-700 dark:text-slate-200">
                                            {requestDetails.info_details}
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                                        <span className="mb-1 block text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                            Tujuan Penggunaan
                                        </span>
                                        <p className="leading-relaxed whitespace-pre-line text-slate-700 dark:text-slate-200">
                                            {requestDetails.info_purpose}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Section 3: Pengambilan */}
                            <div className="border-t border-slate-100 pt-6 dark:border-slate-800">
                                <h4 className="mb-4 text-sm font-extrabold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                                    Metode Penyerahan Informasi
                                </h4>
                                <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
                                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                                        <span className="block text-xs text-slate-400">
                                            Cara Memperoleh
                                        </span>
                                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                                            {requestDetails.obtain_method}
                                        </span>
                                    </div>
                                    {requestDetails.copy_format && (
                                        <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                                            <span className="block text-xs text-slate-400">
                                                Cara Mendapatkan Salinan
                                            </span>
                                            <span className="font-semibold text-slate-700 dark:text-slate-200">
                                                {requestDetails.copy_format}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Section 4: Bukti Upload & Tanda Tangan */}
                            <div className="border-t border-slate-100 pt-6 dark:border-slate-800">
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    {/* Upload */}
                                    <div>
                                        <h4 className="mb-3 text-sm font-extrabold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                                            Bukti Identitas Diri
                                        </h4>
                                        {requestDetails.identity_proof_url ? (
                                            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                                                <span className="max-w-[200px] truncate text-sm text-slate-600 dark:text-slate-300">
                                                    Lihat Berkas Identitas
                                                </span>
                                                <a
                                                    href={
                                                        requestDetails.identity_proof_url
                                                    }
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/20 dark:text-blue-400 dark:hover:bg-blue-900/30"
                                                >
                                                    Buka File / Download
                                                </a>
                                            </div>
                                        ) : (
                                            <span className="text-xs text-slate-400 italic">
                                                Berkas tidak tersedia
                                            </span>
                                        )}
                                    </div>

                                    {/* Signature */}
                                    <div>
                                        <h4 className="mb-3 text-sm font-extrabold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                                            Tanda Tangan Pemohon
                                        </h4>
                                        {requestDetails.signature_url ? (
                                            <div className="max-w-[200px] rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-800">
                                                <img
                                                    src={
                                                        requestDetails.signature_url
                                                    }
                                                    alt="Tanda Tangan Pemohon"
                                                    className="h-auto w-full rounded border border-slate-100 bg-slate-50"
                                                />
                                            </div>
                                        ) : (
                                            <span className="text-xs text-slate-400 italic">
                                                Tanda tangan tidak tersedia
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
            </div>
        </PublicLayout>
    );
}
