import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import {
    FileText,
    Clock,
    CheckCircle,
    Calendar,
    Eye,
    ArrowRight,
    Activity,
    ShieldAlert,
} from 'lucide-react';
import { dashboard } from '@/routes';

interface RequestItem {
    id: number;
    reg_number: string;
    name: string;
    email: string;
    phone: string;
    obtain_method: string;
    status: string;
    created_at: string;
}

interface DashboardStats {
    total: number;
    diterima: number;
    proses: number;
    selesai: number;
}

export default function Dashboard({
    stats,
    recentRequests,
}: {
    stats: DashboardStats;
    recentRequests: RequestItem[];
}) {
    const { auth } = usePage().props as any;
    const userRole = auth?.user?.role;
    const hasAccess = userRole === 'super_admin' || userRole === 'admin';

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
            <Head title="Dashboard PPID" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header Section */}
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                        Dashboard PPID Kabupaten Bulungan
                    </h1>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        Selamat datang, {auth?.user?.name || 'User'}. Anda masuk sebagai <span className="font-semibold uppercase text-blue-600 dark:text-blue-400">{userRole}</span>.
                    </p>
                </div>

                {!hasAccess ? (
                    /* OPD View - Restricted Dashboard */
                    <div className="grid gap-6">
                        <Card className="border border-neutral-200 dark:border-neutral-850 p-6 bg-white dark:bg-neutral-900 rounded-xl shadow-sm">
                            <div className="flex flex-col items-center justify-center text-center p-8">
                                <div className="p-4 bg-amber-50 dark:bg-amber-950/20 text-amber-500 rounded-full mb-4">
                                    <ShieldAlert className="w-12 h-12" />
                                </div>
                                <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-100">Akses Modul Terbatas</h2>
                                <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-md mt-2">
                                    Halaman manajemen permohonan informasi publik hanya dapat diakses oleh administrator utama (Super Admin & Admin).
                                </p>
                            </div>
                        </Card>
                        
                        {/* Placeholder visual area */}
                        <div className="relative min-h-[300px] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                            <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                        </div>
                    </div>
                ) : (
                    /* Admin & Super Admin View */
                    <>
                        {/* Stats Widgets */}
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                            {/* Total */}
                            <Card className="border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                                        Total Permohonan
                                    </CardTitle>
                                    <FileText className="h-5 w-5 text-blue-500" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-extrabold text-neutral-900 dark:text-white">
                                        {stats.total}
                                    </div>
                                    <p className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-1">
                                        Seluruh pengajuan informasi masuk
                                    </p>
                                </CardContent>
                            </Card>

                            {/* Diterima */}
                            <Card className="border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                                        Status Diterima
                                    </CardTitle>
                                    <Clock className="h-5 w-5 text-blue-400" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-extrabold text-neutral-900 dark:text-white">
                                        {stats.diterima}
                                    </div>
                                    <p className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-1">
                                        Menunggu verifikasi / baru masuk
                                    </p>
                                </CardContent>
                            </Card>

                            {/* Diproses */}
                            <Card className="border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                                        Sedang Diproses
                                    </CardTitle>
                                    <Activity className="h-5 w-5 text-amber-500" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-extrabold text-neutral-900 dark:text-white">
                                        {stats.proses}
                                    </div>
                                    <p className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-1">
                                        Dalam penanganan petugas PPID
                            </p>
                                </CardContent>
                            </Card>

                            {/* Selesai */}
                            <Card className="border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                                        Selesai
                                    </CardTitle>
                                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-extrabold text-neutral-900 dark:text-white">
                                        {stats.selesai}
                                    </div>
                                    <p className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-1">
                                        Permintaan informasi diselesaikan
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Recent Requests Section */}
                        <Card className="border border-neutral-200 dark:border-neutral-800 flex-1 flex flex-col justify-between overflow-hidden animate-fadeIn">
                            <CardHeader className="border-b border-neutral-100 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4">
                                <div>
                                    <CardTitle className="text-base font-bold">Permohonan Terbaru</CardTitle>
                                    <CardDescription>Lima berkas permohonan informasi publik terakhir yang masuk.</CardDescription>
                                </div>
                                <Link href="/admin/permohonan">
                                    <Button variant="ghost" size="sm" className="font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1">
                                        Lihat Semua
                                        <ArrowRight className="w-4 h-4" />
                                    </Button>
                                </Link>
                            </CardHeader>
                            
                            <div className="overflow-x-auto flex-1">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-neutral-50 dark:bg-neutral-950 text-neutral-500 uppercase tracking-wider text-xs border-b border-neutral-200 dark:border-neutral-800 font-bold">
                                        <tr>
                                            <th className="px-6 py-3.5">No. Pendaftaran</th>
                                            <th className="px-6 py-3.5">Nama Pemohon</th>
                                            <th className="px-6 py-3.5">Tanggal</th>
                                            <th className="px-6 py-3.5 text-center">Status</th>
                                            <th className="px-6 py-3.5 text-right">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                        {recentRequests.length > 0 ? (
                                            recentRequests.map(req => (
                                                <tr key={req.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50 transition-colors">
                                                    <td className="px-6 py-4 font-bold text-blue-600 dark:text-blue-400">
                                                        {req.reg_number}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="font-semibold text-neutral-800 dark:text-neutral-200">{req.name}</div>
                                                        <div className="text-xs text-neutral-400">{req.email}</div>
                                                    </td>
                                                    <td className="px-6 py-4 text-neutral-500">
                                                        <span className="flex items-center gap-1 text-xs">
                                                            <Calendar className="w-3.5 h-3.5" />
                                                            {new Date(req.created_at).toLocaleDateString('id-ID', {
                                                                day: 'numeric',
                                                                month: 'short',
                                                            })}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-center">
                                                        <Badge className={`border text-xs px-2 py-0.5 font-medium rounded-full ${getStatusBadgeClass(req.status)}`}>
                                                            {req.status}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <Link href={`/admin/permohonan/${req.id}`}>
                                                            <Button size="sm" variant="outline" className="font-semibold h-8 inline-flex items-center gap-1">
                                                                <Eye className="w-3.5 h-3.5" />
                                                                Detail
                                                            </Button>
                                                        </Link>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan={5} className="px-6 py-12 text-center text-neutral-400 dark:text-neutral-500">
                                                    Belum ada permohonan informasi publik.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </Card>
                    </>
                )}
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
