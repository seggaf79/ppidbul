import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Search,
    Filter,
    Eye,
    Edit2,
    Trash2,
    Calendar,
    ChevronLeft,
    ChevronRight,
    PlusCircle,
    Printer,
    FileCheck,
} from 'lucide-react';
import { toast } from 'sonner';
import { printRequest, printReceipt } from '@/lib/print-helper';

interface RequestItem {
    id: number;
    reg_number: string;
    name: string;
    email: string;
    phone: string;
    obtain_method: string;
    status: string;
    created_at: string;
    address: string;
    occupation: string;
    info_details: string;
    info_purpose: string;
    copy_format: string | null;
    identity_proof_url?: string | null;
    signature_url?: string | null;
    accepted_by_officer?: {
        name: string;
        nip?: string | null;
        jabatan?: string | null;
        signature_url?: string | null;
    } | null;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedRequests {
    data: RequestItem[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    total: number;
    per_page: number;
}

interface Filters {
    search?: string;
    status?: string;
    month?: string;
    year?: string;
}

export default function PermohonanIndex({
    requests,
    filters,
}: {
    requests: PaginatedRequests;
    filters: Filters;
}) {
    const { flash } = usePage().props as any;
    const [search, setSearch] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || '');
    const [monthFilter, setMonthFilter] = useState(filters.month || '');
    const [yearFilter, setYearFilter] = useState(filters.year || '');

    // Show toast message if there is a flashed success
    React.useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
    }, [flash]);

    const applyFilters = (newFilters: {
        search?: string;
        status?: string;
        month?: string;
        year?: string;
    }) => {
        const queryParams = {
            search: newFilters.hasOwnProperty('search') ? newFilters.search : search,
            status: newFilters.hasOwnProperty('status') ? newFilters.status : statusFilter,
            month: newFilters.hasOwnProperty('month') ? newFilters.month : monthFilter,
            year: newFilters.hasOwnProperty('year') ? newFilters.year : yearFilter,
        };

        // Filter out empty params
        const cleanParams = Object.fromEntries(
            Object.entries(queryParams).filter(([_, v]) => v !== '')
        );

        router.get('/admin/permohonan', cleanParams, { preserveState: true });
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        applyFilters({ search });
    };

    const handleStatusFilterChange = (status: string) => {
        setStatusFilter(status);
        applyFilters({ status });
    };

    const handleMonthFilterChange = (month: string) => {
        setMonthFilter(month);
        applyFilters({ month });
    };

    const handleYearFilterChange = (year: string) => {
        setYearFilter(year);
        applyFilters({ year });
    };

    const handlePrintReport = () => {
        const queryParams = new URLSearchParams();
        if (search) queryParams.append('search', search);
        if (statusFilter) queryParams.append('status', statusFilter);
        if (monthFilter) queryParams.append('month', monthFilter);
        if (yearFilter) queryParams.append('year', yearFilter);

        window.open(`/admin/permohonan/laporan/print?${queryParams.toString()}`, '_blank');
    };

    const handleDelete = (id: number, regNum: string) => {
        if (
            confirm(`Apakah Anda yakin ingin menghapus permohonan ${regNum}?`)
        ) {
            router.delete(`/admin/permohonan/${id}`, {
                onSuccess: () =>
                    toast.success(`Permohonan ${regNum} berhasil dihapus`),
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
            <Head title="Manajemen Permohonan Informasi Publik" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            Permohonan Informasi Publik
                        </h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Kelola semua pengajuan informasi publik dari
                            masyarakat Kabupaten Bulungan.
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <Link href="/permohonan/baru" target="_blank">
                            <Button variant="outline" className="h-9">
                                Form Publik
                            </Button>
                        </Link>
                        <Link href="/admin/permohonan/create" prefetch>
                            <Button className="inline-flex items-center gap-2 bg-blue-600 font-medium text-white hover:bg-blue-700">
                                <PlusCircle className="h-4 w-4" />
                                Tambah Permohonan
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Filter and Search Panel */}
                <Card className="border border-neutral-200 dark:border-neutral-800">
                    <CardContent className="p-4">
                        <form
                            onSubmit={handleSearchSubmit}
                            className="flex flex-col gap-4 w-full"
                        >
                            <div className="flex flex-col gap-4 md:flex-row">
                                <div className="relative flex-1">
                                    <Search className="absolute top-3.5 left-3 h-4 w-4 text-neutral-400" />
                                    <Input
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Cari berdasarkan nama pemohon atau nomor pendaftaran..."
                                        className="h-11 pl-9"
                                    />
                                </div>
                                <Button type="submit" className="h-11 px-6">
                                    Cari
                                </Button>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 items-end">
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-neutral-500">Bulan</label>
                                    <select
                                        value={monthFilter}
                                        onChange={(e) => handleMonthFilterChange(e.target.value)}
                                        className="dark:border-neutral-850 h-11 w-full rounded-md border border-neutral-200 bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none dark:bg-neutral-900"
                                    >
                                        <option value="">Semua Bulan</option>
                                        <option value="1">Januari</option>
                                        <option value="2">Februari</option>
                                        <option value="3">Maret</option>
                                        <option value="4">April</option>
                                        <option value="5">Mei</option>
                                        <option value="6">Juni</option>
                                        <option value="7">Juli</option>
                                        <option value="8">Agustus</option>
                                        <option value="9">September</option>
                                        <option value="10">Oktober</option>
                                        <option value="11">November</option>
                                        <option value="12">Desember</option>
                                    </select>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-neutral-500">Tahun</label>
                                    <select
                                        value={yearFilter}
                                        onChange={(e) => handleYearFilterChange(e.target.value)}
                                        className="dark:border-neutral-850 h-11 w-full rounded-md border border-neutral-200 bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none dark:bg-neutral-900"
                                    >
                                        <option value="">Semua Tahun</option>
                                        <option value="2024">2024</option>
                                        <option value="2025">2025</option>
                                        <option value="2026">2026</option>
                                        <option value="2027">2027</option>
                                        <option value="2028">2028</option>
                                        <option value="2029">2029</option>
                                        <option value="2030">2030</option>
                                    </select>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-neutral-500">Status</label>
                                    <select
                                        value={statusFilter}
                                        onChange={(e) => handleStatusFilterChange(e.target.value)}
                                        className="dark:border-neutral-850 h-11 w-full rounded-md border border-neutral-200 bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none dark:bg-neutral-900"
                                    >
                                        <option value="">Semua Status</option>
                                        <option value="Diterima">Diterima</option>
                                        <option value="Diproses">Diproses</option>
                                        <option value="Ditolak">Ditolak</option>
                                        <option value="Selesai">Selesai</option>
                                    </select>
                                </div>

                                <div className="sm:col-span-2 md:col-span-1 lg:col-span-2 flex justify-end">
                                    <Button
                                        type="button"
                                        onClick={handlePrintReport}
                                        className="h-11 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium inline-flex items-center justify-center gap-2"
                                    >
                                        <Printer className="h-4 w-4" />
                                        PDF Laporan
                                    </Button>
                                </div>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* Requests Table */}
                <Card className="flex flex-1 flex-col justify-between overflow-hidden border border-neutral-200 dark:border-neutral-800">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-neutral-200 bg-neutral-50 text-xs font-bold tracking-wider text-neutral-500 uppercase dark:border-neutral-800 dark:bg-neutral-950">
                                <tr>
                                    <th className="px-6 py-4">
                                        No. Pendaftaran
                                    </th>
                                    <th className="px-6 py-4">Nama Pemohon</th>
                                    <th className="px-6 py-4">Tanggal Masuk</th>
                                    <th className="px-6 py-4">
                                        Cara Memperoleh
                                    </th>
                                    <th className="px-6 py-4 text-center">
                                        Status
                                    </th>
                                    <th className="px-6 py-4 text-right">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                {requests.data.length > 0 ? (
                                    requests.data.map((req) => (
                                        <tr
                                            key={req.id}
                                            className="transition-colors hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50"
                                        >
                                            <td className="px-6 py-4 font-bold text-blue-600 dark:text-blue-400">
                                                {req.reg_number}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="font-semibold text-neutral-800 dark:text-neutral-200">
                                                    {req.name}
                                                </div>
                                                <div className="text-xs text-neutral-400">
                                                    {req.email}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-neutral-500">
                                                <span className="flex items-center gap-1.5 text-xs">
                                                    <Calendar className="h-3.5 w-3.5" />
                                                    {new Date(
                                                        req.created_at,
                                                    ).toLocaleDateString(
                                                        'id-ID',
                                                        {
                                                            day: 'numeric',
                                                            month: 'short',
                                                            year: 'numeric',
                                                        },
                                                    )}
                                                </span>
                                            </td>
                                            <td className="max-w-[200px] truncate px-6 py-4 text-xs text-neutral-600 dark:text-neutral-300">
                                                {req.obtain_method}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <Badge
                                                    className={`rounded-full border px-2 py-0.5 text-xs font-medium ${getStatusBadgeClass(req.status)}`}
                                                >
                                                    {req.status}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link
                                                        href={`/admin/permohonan/${req.id}`}
                                                        title="Lihat Rincian"
                                                    >
                                                        <Button
                                                            size="icon"
                                                            variant="ghost"
                                                            className="h-8 w-8 text-neutral-500 hover:text-blue-600"
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                        </Button>
                                                    </Link>
                                                    <Link
                                                        href={`/admin/permohonan/${req.id}/edit`}
                                                        title="Edit Status"
                                                    >
                                                        <Button
                                                            size="icon"
                                                            variant="ghost"
                                                            className="h-8 w-8 text-neutral-500 hover:text-amber-600"
                                                        >
                                                            <Edit2 className="h-4 w-4" />
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="h-8 w-8 text-neutral-500 hover:text-blue-600"
                                                        onClick={() => window.open(`/admin/permohonan/${req.id}/pdf/formulir`, '_blank')}
                                                        title="PDF Formulir"
                                                    >
                                                        <Printer className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="h-8 w-8 text-neutral-500 hover:text-emerald-600"
                                                        onClick={() => window.open(`/admin/permohonan/${req.id}/pdf/tanda-terima`, '_blank')}
                                                        title="PDF Tanda Terima"
                                                    >
                                                        <FileCheck className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="h-8 w-8 text-neutral-500 hover:text-red-600"
                                                        onClick={() =>
                                                            handleDelete(
                                                                req.id,
                                                                req.reg_number,
                                                            )
                                                        }
                                                        title="Hapus"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="px-6 py-12 text-center text-neutral-400 dark:text-neutral-500"
                                        >
                                            Tidak ditemukan permohonan
                                            informasi.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {requests.links.length > 3 && (
                        <div className="flex items-center justify-between border-t border-neutral-200 bg-neutral-50 px-6 py-4 dark:border-neutral-800 dark:bg-neutral-950">
                            <span className="text-xs text-neutral-500">
                                Menampilkan {requests.data.length} dari{' '}
                                {requests.total} permohonan
                            </span>
                            <div className="flex items-center gap-1">
                                {requests.links.map((link, idx) => {
                                    const isPrev =
                                        link.label.includes('Previous');
                                    const isNext = link.label.includes('Next');

                                    if (!link.url) return null;

                                    return (
                                        <Link
                                            key={idx}
                                            href={link.url}
                                            className={`flex h-8 min-w-[32px] items-center justify-center rounded border px-2.5 text-xs font-semibold transition-all ${
                                                link.active
                                                    ? 'border-blue-600 bg-blue-600 text-white'
                                                    : 'dark:hover:bg-neutral-850 border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400'
                                            }`}
                                        >
                                            {isPrev ? (
                                                <ChevronLeft className="h-4 w-4" />
                                            ) : isNext ? (
                                                <ChevronRight className="h-4 w-4" />
                                            ) : (
                                                link.label
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </>
    );
}

PermohonanIndex.layout = {
    breadcrumbs: [
        {
            title: 'Permohonan Informasi',
            href: '/admin/permohonan',
        },
    ],
};
