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
} from 'lucide-react';
import { toast } from 'sonner';
import { printObjection } from '@/lib/objection-print-helper';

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
    proxy_letter_url: string | null;
    reasons: string[];
    case_position: string;
    signature_url: string | null;
    status: string;
    rejection_reason: string | null;
    created_at: string;
    updated_at: string;
    accepted_by_officer?: {
        name: string;
        nip?: string | null;
        jabatan?: string | null;
        signature_url?: string | null;
    } | null;
}

export default function ObjectionShow({
    objectionDetails,
}: {
    objectionDetails: ObjectionDetails;
}) {
    const handleDelete = () => {
        if (
            confirm(
                `Apakah Anda yakin ingin menghapus pengajuan keberatan ${objectionDetails.reg_number}?`,
            )
        ) {
            router.delete(`/admin/keberatan/${objectionDetails.id}`, {
                onSuccess: () =>
                    toast.success(
                        `Pengajuan keberatan ${objectionDetails.reg_number} berhasil dihapus`,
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

    const reasonsMap: Record<string, string> = {
        a: 'Permohonan informasi ditolak',
        b: 'Informasi tidak berkala disediakan',
        c: 'Permintaan informasi tidak ditanggapi',
        d: 'Permintaan informasi ditanggapi tidak sebagaimana yang diminta',
        e: 'Permintaan informasi tidak dipenuhi',
        f: 'Biaya yang dikenakan terlalu tinggi',
        g: 'Informasi disampaikan melebihi jangka waktu yang ditentukan',
    };

    return (
        <>
            <Head title={`Detail Keberatan - ${objectionDetails.reg_number}`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Navigation and Actions Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/admin/keberatan">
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
                                    Detail Keberatan {objectionDetails.reg_number}
                                </h1>
                                <Badge
                                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeClass(objectionDetails.status)}`}
                                >
                                    {objectionDetails.status}
                                </Badge>
                            </div>
                            <p className="text-xs text-neutral-500">
                                Dibuat pada:{' '}
                                {new Date(objectionDetails.created_at).toLocaleString('id-ID')}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => window.open(`/admin/keberatan/${objectionDetails.id}/pdf/formulir`, '_blank')}
                            className="dark:hover:bg-neutral-850 inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-700 transition-all hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300"
                        >
                            <Printer className="h-4 w-4" />
                            PDF Formulir
                        </button>

                        <Link href={`/admin/keberatan/${objectionDetails.id}/edit`}>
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

                {/* Rejection Alert */}
                {objectionDetails.status === 'Ditolak' && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-800 dark:bg-red-950/20 dark:text-red-400">
                        <h4 className="text-sm font-bold">Alasan Penolakan Keberatan:</h4>
                        <p className="mt-1 text-sm whitespace-pre-line">
                            {objectionDetails.rejection_reason || 'Tidak ada alasan penolakan spesifik.'}
                        </p>
                    </div>
                )}

                {/* Main Content Details */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Column Left: Alasan & Kasus Posisi */}
                    <div className="space-y-6 lg:col-span-2">
                        <Card className="border border-neutral-200 dark:border-neutral-800">
                            <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                <CardTitle className="text-base font-bold">
                                    Alasan & Kasus Posisi Keberatan
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6 p-6">
                                <div className="space-y-2">
                                    <span className="block text-xs font-bold tracking-wider text-neutral-400 uppercase dark:text-neutral-500">
                                        Alasan Pengajuan Keberatan
                                    </span>
                                    <ul className="list-inside list-disc space-y-1.5 rounded-lg border border-neutral-100 bg-neutral-50/50 p-4 text-sm text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-slate-200">
                                        {objectionDetails.reasons.map((code) => (
                                            <li key={code} className="leading-relaxed">
                                                {reasonsMap[code] || code}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="space-y-2">
                                    <span className="block text-xs font-bold tracking-wider text-neutral-400 uppercase dark:text-neutral-500">
                                        Kasus Posisi (Kronologi Kejadian)
                                    </span>
                                    <div className="dark:border-neutral-850 rounded-lg border border-neutral-100 bg-neutral-50 p-4 text-sm leading-relaxed whitespace-pre-line text-neutral-700 dark:bg-neutral-950 dark:text-slate-200">
                                        {objectionDetails.case_position}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border border-neutral-200 dark:border-neutral-800">
                            <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                <CardTitle className="text-base font-bold">
                                    Informasi Pengaju Keberatan
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="grid grid-cols-1 gap-6 text-sm md:grid-cols-2">
                                    <div className="space-y-1">
                                        <span className="block text-xs font-semibold text-neutral-400">
                                            Nomor Pendaftaran Permohonan Informasi
                                        </span>
                                        <span className="font-bold text-neutral-700 dark:text-neutral-200">
                                            {objectionDetails.request_reg_number}
                                        </span>
                                    </div>
                                    <div className="space-y-1">
                                        <span className="block text-xs font-semibold text-neutral-400">
                                            Tujuan Penggunaan Informasi
                                        </span>
                                        <span className="font-semibold text-neutral-700 dark:text-neutral-200">
                                            {objectionDetails.info_purpose}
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
                                            {objectionDetails.name}
                                        </span>
                                        <span className="block text-xs text-neutral-400">
                                            {objectionDetails.occupation}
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
                                            {objectionDetails.phone}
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
                                            {objectionDetails.email}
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
                                            {objectionDetails.address}
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Penerima Kuasa Info */}
                        {objectionDetails.proxy_name && (
                            <Card className="border border-neutral-200 dark:border-neutral-800">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold">
                                        Penerima Kuasa Pemohon
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 p-6 text-sm">
                                    <div>
                                        <span className="block text-xs text-neutral-400">Nama Kuasa</span>
                                        <span className="font-bold text-neutral-850 dark:text-neutral-200">
                                            {objectionDetails.proxy_name}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="block text-xs text-neutral-400">No. Telepon Kuasa</span>
                                        <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                                            {objectionDetails.proxy_phone || '-'}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="block text-xs text-neutral-400">Alamat Kuasa</span>
                                        <span className="text-neutral-700 dark:text-neutral-350 leading-relaxed">
                                            {objectionDetails.proxy_address || '-'}
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Files and signature */}
                        <Card className="border border-neutral-200 dark:border-neutral-800">
                            <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                <CardTitle className="text-base font-bold">
                                    Lampiran Validasi
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6 p-6">
                                {/* Uploaded Surat Kuasa */}
                                {objectionDetails.proxy_name && (
                                    <div className="space-y-2">
                                        <span className="block text-xs font-bold tracking-wider text-neutral-400 uppercase">
                                            Dokumen Surat Kuasa
                                        </span>
                                        {objectionDetails.proxy_letter_url ? (
                                            <div className="flex items-center justify-between rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs dark:border-neutral-800 dark:bg-neutral-950">
                                                <span className="max-w-[130px] truncate font-medium text-neutral-600 dark:text-neutral-400">
                                                    Surat Kuasa
                                                </span>
                                                <a
                                                    href={objectionDetails.proxy_letter_url}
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
                                                Tidak diunggah
                                            </span>
                                        )}
                                    </div>
                                )}

                                {/* Signature */}
                                <div className="space-y-2">
                                    <span className="block text-xs font-bold tracking-wider text-neutral-400 uppercase">
                                        Tanda Tangan Pemohon
                                    </span>
                                    {objectionDetails.signature_url ? (
                                        <div className="flex justify-center rounded-lg border border-neutral-200 bg-white p-2 dark:border-neutral-800">
                                            <img
                                                src={objectionDetails.signature_url}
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

ObjectionShow.layout = {
    breadcrumbs: [
        {
            title: 'Pengajuan Keberatan',
            href: '/admin/keberatan',
        },
        {
            title: 'Detail',
            href: '',
        },
    ],
};
