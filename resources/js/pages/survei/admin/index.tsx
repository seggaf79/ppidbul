import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import {
    BarChart4,
    Users,
    Activity,
    ClipboardList,
    TrendingUp,
    MessageSquare,
    UserCircle2,
    Calendar,
    ChevronDown,
    FileDown
} from 'lucide-react';
import { toast } from 'sonner';

interface SaranItem {
    nama: string;
    saran: string;
    created_at: string;
}

interface AdminDashboardProps {
    total_responden: number;
    nilai_skm_akhir: number;
    classification: 'A' | 'B' | 'C' | 'D';
    classification_label: string;
    element_averages: Record<string, number>;
    demografi_jenis_kelamin: Record<string, number>;
    demografi_pekerjaan: Record<string, number>;
    demografi_pendidikan: Record<string, number>;
    saran_list: SaranItem[];
    monthly_responden: number[];
    available_years: number[];
    filters: { year: number };
}

const elementNames = [
    { key: 'u1', label: 'U1 - Persyaratan', desc: 'Kesesuaian berkas persyaratan' },
    { key: 'u2', label: 'U2 - Prosedur', desc: 'Kemudahan tahapan pelayanan' },
    { key: 'u3', label: 'U3 - Waktu Pelayanan', desc: 'Kecepatan respon petugas' },
    { key: 'u4', label: 'U4 - Biaya/Tarif', desc: 'Kewajaran biaya pelayanan' },
    { key: 'u5', label: 'U5 - Spesifikasi Produk', desc: 'Kesesuaian hasil informasi' },
    { key: 'u6', label: 'U6 - Kompetensi Petugas', desc: 'Keahlian petugas pelaksana' },
    { key: 'u7', label: 'U7 - Perilaku Petugas', desc: 'Kesopanan dan etika petugas' },
    { key: 'u8', label: 'U8 - Pengaduan & Saran', desc: 'Penanganan komplain/saran' },
    { key: 'u9', label: 'U9 - Sarana & Prasarana', desc: 'Kualitas fasilitas fisik & web' },
];

export default function SurveyAdminDashboard({
    total_responden,
    nilai_skm_akhir,
    classification,
    classification_label,
    element_averages,
    demografi_jenis_kelamin,
    demografi_pekerjaan,
    demografi_pendidikan,
    saran_list,
    monthly_responden,
    available_years,
    filters,
}: AdminDashboardProps) {
    const { flash } = usePage().props as any;
    const [selectedYear, setSelectedYear] = useState(filters.year);

    React.useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    const handleYearChange = (year: number) => {
        setSelectedYear(year);
        router.get(
            '/admin/survei',
            { year },
            { preserveState: true }
        );
    };

    const getClassificationBadgeClass = (cls: string) => {
        switch (cls) {
            case 'A':
                return 'bg-emerald-50 text-emerald-700 border-emerald-250 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800';
            case 'B':
                return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800';
            case 'C':
                return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800';
            default:
                return 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400 dark:border-red-800';
        }
    };

    const getProgressBarColor = (score: number) => {
        if (score >= 3.5) return 'bg-emerald-500';
        if (score >= 3.0) return 'bg-blue-500';
        if (score >= 2.5) return 'bg-amber-500';
        return 'bg-red-500';
    };

    // Helper to calculate percentage of total respondents for demography tables
    const getPercentage = (count: number) => {
        if (total_responden === 0) return 0;
        return Math.round((count / total_responden) * 100);
    };

    // Calculate maximum monthly respondents for charts scaling
    const maxMonthly = Math.max(...monthly_responden, 1);

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

    return (
        <>
            <Head title="Dashboard SKM" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <BarChart4 className="w-6 h-6 text-blue-500" />
                            Dashboard Survei Kepuasan Masyarakat (SKM)
                        </h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Analitik data indeks kepuasan pelayanan publik berdasarkan Permenpan RB Nomor 14 Tahun 2017.
                        </p>
                    </div>

                    {/* Filter Tahun & Export PDF Button */}
                    <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-neutral-500" />
                            <span className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">Tahun Analisis:</span>
                            <div className="relative">
                                <select
                                    value={selectedYear}
                                    onChange={(e) => handleYearChange(parseInt(e.target.value))}
                                    className="h-9 rounded-md border border-neutral-200 bg-white dark:bg-slate-900 px-3 py-1 text-sm shadow-sm focus-visible:outline-none pr-8 cursor-pointer text-neutral-800 dark:text-neutral-200"
                                >
                                    {available_years.map((y) => (
                                        <option key={y} value={y}>{y}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <Button
                            onClick={() => window.open(`/admin/survei/pdf?year=${selectedYear}`, '_blank')}
                            variant="destructive"
                            className="h-9 px-4 gap-2 text-xs font-semibold shadow-xs"
                        >
                            <FileDown className="w-4 h-4" />
                            PDF Laporan SKM
                        </Button>
                    </div>
                </div>

                {/* Metrics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Total Responden */}
                    <Card className="border border-neutral-200 dark:border-neutral-800 bg-surface-container-lowest dark:bg-slate-900 shadow-sm flex flex-col justify-between">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">Total Responden</CardTitle>
                            <Users className="w-4 h-4 text-neutral-500" />
                        </CardHeader>
                        <CardContent className="pt-2">
                            <div className="text-3xl font-extrabold text-neutral-900 dark:text-white">{total_responden}</div>
                            <p className="text-xs text-neutral-450 dark:text-neutral-500 mt-1">Orang pengisi survei tahun {selectedYear}</p>
                        </CardContent>
                    </Card>

                    {/* Indeks SKM Akhir */}
                    <Card className="border border-neutral-200 dark:border-neutral-800 bg-surface-container-lowest dark:bg-slate-900 shadow-sm flex flex-col justify-between">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">Nilai SKM Akhir</CardTitle>
                            <TrendingUp className="w-4 h-4 text-primary" />
                        </CardHeader>
                        <CardContent className="pt-2">
                            <div className="text-3xl font-extrabold text-neutral-900 dark:text-white flex items-baseline gap-2">
                                {nilai_skm_akhir.toFixed(2)}
                                <span className="text-xs font-mono text-neutral-450">/ 100</span>
                            </div>
                            <p className="text-xs text-neutral-450 dark:text-neutral-500 mt-1">Indeks kepuasan rata-rata tertimbang</p>
                        </CardContent>
                    </Card>

                    {/* Kategori Mutu */}
                    <Card className="border border-neutral-200 dark:border-neutral-800 bg-surface-container-lowest dark:bg-slate-900 shadow-sm flex flex-col justify-between">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">Mutu Pelayanan</CardTitle>
                            <Activity className="w-4 h-4 text-neutral-500" />
                        </CardHeader>
                        <CardContent className="pt-2">
                            {total_responden > 0 ? (
                                <div className="flex items-center gap-2.5">
                                    <span className="text-3xl font-extrabold text-neutral-900 dark:text-white">
                                        Mutu {classification}
                                    </span>
                                    <Badge className={`border text-xs px-2.5 py-0.5 font-bold rounded-full ${getClassificationBadgeClass(classification)}`}>
                                        {classification_label}
                                    </Badge>
                                </div>
                            ) : (
                                <span className="text-neutral-400 dark:text-neutral-500 text-sm italic font-medium">Belum ada data survei</span>
                            )}
                            <p className="text-xs text-neutral-450 dark:text-neutral-500 mt-1">Tingkat performa kualitas pelayanan</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Dashboard Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                    
                    {/* Left: Element Breakdown */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="border border-neutral-200 dark:border-neutral-800 bg-surface-container-lowest dark:bg-slate-900 shadow-sm">
                            <CardHeader className="border-b border-neutral-100 dark:border-neutral-800/60 pb-5">
                                <CardTitle className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                                    <ClipboardList className="w-5 h-5 text-blue-500" />
                                    Analisis Kinerja per Unsur Layanan
                                </CardTitle>
                                <CardDescription className="text-xs">
                                    Rata-rata skor per unsur (Skala Likert 1.00 - 4.00) untuk mendeteksi kelemahan layanan.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="p-6 space-y-5">
                                {total_responden > 0 ? (
                                    elementNames.map((el) => {
                                        const score = element_averages[el.key] || 0;
                                        const pct = (score / 4) * 100;
                                        return (
                                            <div key={el.key} className="space-y-1.5">
                                                <div className="flex items-center justify-between text-xs font-semibold">
                                                    <div>
                                                        <span className="text-neutral-800 dark:text-neutral-200 font-bold block">{el.label}</span>
                                                        <span className="text-[10px] text-neutral-450 font-normal">{el.desc}</span>
                                                    </div>
                                                    <span className="font-mono text-neutral-850 dark:text-neutral-250 bg-neutral-100 dark:bg-slate-950 px-2 py-0.5 rounded border border-neutral-200/40 text-xs">
                                                        Skor: {score.toFixed(2)}
                                                    </span>
                                                </div>
                                                <div className="w-full bg-neutral-100 dark:bg-neutral-800 rounded-full h-3">
                                                    <div 
                                                        className={`h-3 rounded-full transition-all duration-300 ${getProgressBarColor(score)}`} 
                                                        style={{ width: `${pct}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <div className="text-center py-12 text-neutral-450 italic text-sm">
                                        Belum ada responden survei untuk tahun {selectedYear}
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Respondent Monthly Activity (Bar Chart) */}
                        <Card className="border border-neutral-200 dark:border-neutral-800 bg-surface-container-lowest dark:bg-slate-900 shadow-sm">
                            <CardHeader className="border-b border-neutral-100 dark:border-neutral-800/60 pb-5">
                                <CardTitle className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                                    <Activity className="w-5 h-5 text-emerald-500" />
                                    Aktivitas Responden Bulanan
                                </CardTitle>
                                <CardDescription className="text-xs">
                                    Distribusi jumlah responden per-bulan sepanjang tahun {selectedYear}.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="h-48 flex items-end justify-between gap-2.5 pt-4 font-semibold text-[10px] text-neutral-500">
                                    {monthly_responden.map((count, i) => {
                                        const pct = (count / maxMonthly) * 80; // scale to 80% max height
                                        return (
                                            <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                                                {count > 0 && (
                                                    <span className="font-mono text-[9px] text-neutral-800 dark:text-neutral-300 bg-neutral-100 dark:bg-slate-950 px-1 py-0.5 rounded border border-neutral-200/20">{count}</span>
                                                )}
                                                <div 
                                                    className={`w-full max-w-[28px] rounded-t transition-all duration-300 hover:opacity-85 ${
                                                        count > 0 ? 'bg-primary dark:bg-emerald-600' : 'bg-neutral-100 dark:bg-neutral-850'
                                                    }`}
                                                    style={{ height: count > 0 ? `${pct}%` : '4%' }}
                                                ></div>
                                                <span className="text-[10px] mt-1">{monthNames[i]}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right: Demographics & Feedback Feed */}
                    <div className="lg:col-span-1 space-y-6">
                        
                        {/* Demography Metrics */}
                        <Card className="border border-neutral-200 dark:border-neutral-800 bg-surface-container-lowest dark:bg-slate-900 shadow-sm">
                            <CardHeader className="border-b border-neutral-100 dark:border-neutral-800/60 pb-4">
                                <CardTitle className="text-base font-bold text-slate-800 dark:text-slate-100">
                                    Sebaran Demografis
                                </CardTitle>
                                <CardDescription className="text-xs">
                                    Persentase responden berdasarkan data kelompok demografi.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="p-4 space-y-5">
                                
                                {/* Jenis Kelamin */}
                                <div className="space-y-2">
                                    <Label className="text-xs font-bold text-neutral-500 block uppercase">Jenis Kelamin</Label>
                                    <div className="space-y-1.5">
                                        {Object.entries(demografi_jenis_kelamin).map(([key, count]) => (
                                            <div key={key} className="text-xs font-medium space-y-0.5">
                                                <div className="flex justify-between text-neutral-700 dark:text-neutral-300">
                                                    <span>{key}</span>
                                                    <span>{count} orang ({getPercentage(count)}%)</span>
                                                </div>
                                                <div className="w-full bg-neutral-100 dark:bg-neutral-850 rounded-full h-1.5">
                                                    <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${getPercentage(count)}%` }}></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Pendidikan */}
                                <div className="space-y-2 pt-2 border-t border-neutral-100 dark:border-neutral-800/50">
                                    <Label className="text-xs font-bold text-neutral-500 block uppercase">Pendidikan Terakhir</Label>
                                    <div className="space-y-1.5">
                                        {Object.entries(demografi_pendidikan).map(([key, count]) => (
                                            <div key={key} className="text-xs font-medium space-y-0.5">
                                                <div className="flex justify-between text-neutral-700 dark:text-neutral-300">
                                                    <span>{key}</span>
                                                    <span>{count} orang ({getPercentage(count)}%)</span>
                                                </div>
                                                <div className="w-full bg-neutral-100 dark:bg-neutral-850 rounded-full h-1.5">
                                                    <div className="bg-purple-600 h-1.5 rounded-full" style={{ width: `${getPercentage(count)}%` }}></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Pekerjaan */}
                                <div className="space-y-2 pt-2 border-t border-neutral-100 dark:border-neutral-800/50">
                                    <Label className="text-xs font-bold text-neutral-500 block uppercase">Pekerjaan</Label>
                                    <div className="space-y-1.5">
                                        {Object.entries(demografi_pekerjaan).map(([key, count]) => (
                                            <div key={key} className="text-xs font-medium space-y-0.5">
                                                <div className="flex justify-between text-neutral-700 dark:text-neutral-300">
                                                    <span>{key}</span>
                                                    <span>{count} orang ({getPercentage(count)}%)</span>
                                                </div>
                                                <div className="w-full bg-neutral-100 dark:bg-neutral-850 rounded-full h-1.5">
                                                    <div className="bg-emerald-600 h-1.5 rounded-full" style={{ width: `${getPercentage(count)}%` }}></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                            </CardContent>
                        </Card>

                        {/* Recent Feedback Feed */}
                        <Card className="border border-neutral-200 dark:border-neutral-800 bg-surface-container-lowest dark:bg-slate-900 shadow-sm flex-1 flex flex-col justify-between overflow-hidden">
                            <CardHeader className="border-b border-neutral-100 dark:border-neutral-800/60 pb-4">
                                <CardTitle className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                                    <MessageSquare className="w-5 h-5 text-purple-500" />
                                    Saran & Masukan Responden
                                </CardTitle>
                                <CardDescription className="text-xs">
                                    10 saran terkini yang dikirim oleh masyarakat.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="p-4 space-y-4 max-h-[420px] overflow-y-auto pr-1">
                                {saran_list.length > 0 ? (
                                    saran_list.map((item, idx) => (
                                        <div key={idx} className="p-3 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/70 rounded-xl space-y-1.5 group">
                                            <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-semibold">
                                                <UserCircle2 className="w-4 h-4 text-neutral-400 group-hover:text-primary transition-colors" />
                                                <span className="text-neutral-750 dark:text-neutral-350 truncate">{item.nama}</span>
                                                <span className="text-[10px] opacity-75 font-normal ml-auto">
                                                    {new Date(item.created_at).toLocaleDateString('id-ID', {
                                                        day: 'numeric',
                                                        month: 'short',
                                                    })}
                                                </span>
                                            </div>
                                            <p className="text-xs text-neutral-600 dark:text-neutral-400 font-normal leading-relaxed whitespace-pre-line break-words border-t border-neutral-200/30 dark:border-neutral-800/30 pt-1.5 italic">
                                                "{item.saran}"
                                            </p>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-8 text-neutral-450 italic text-xs">
                                        Belum ada saran saran masuk untuk tahun ini.
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                </div>
            </div>
        </>
    );
}

SurveyAdminDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard SKM',
            href: '/admin/survei',
        },
    ],
};
