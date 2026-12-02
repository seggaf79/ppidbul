import React from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';
import { toast } from 'sonner';
import { ClipboardCheck, Send } from 'lucide-react';

interface Question {
    key: 'u1' | 'u2' | 'u3' | 'u4' | 'u5' | 'u6' | 'u7' | 'u8' | 'u9';
    title: string;
    description: string;
}

const questions: Question[] = [
    {
        key: 'u1',
        title: '1. Persyaratan Pelayanan',
        description: 'Kesesuaian persyaratan pelayanan dengan jenis pelayanannya (kemudahan melengkapi berkas syarat permohonan informasi).',
    },
    {
        key: 'u2',
        title: '2. Sistem, Mekanisme, dan Prosedur',
        description: 'Kemudahan tahapan pelayanan yang diberikan kepada Anda dari awal hingga akhir proses permohonan.',
    },
    {
        key: 'u3',
        title: '3. Waktu Penyelesaian',
        description: 'Kecepatan waktu petugas dalam menanggapi permohonan informasi Anda (sesuai standar waktu UU KIP 10+7 hari kerja).',
    },
    {
        key: 'u4',
        title: '4. Biaya / Tarif',
        description: 'Kewajaran biaya dalam mendapatkan pelayanan (pelayanan softcopy gratis, biaya fotokopi salinan fisik wajar).',
    },
    {
        key: 'u5',
        title: '5. Produk Spesifikasi Jenis Pelayanan',
        description: 'Kesesuaian hasil/data informasi yang Anda terima dengan regulasi dan rincian permohonan yang diajukan.',
    },
    {
        key: 'u6',
        title: '6. Kompetensi Pelaksana',
        description: 'Keahlian, pemahaman regulasi, serta keterampilan petugas PPID dalam melayani permintaan informasi Anda.',
    },
    {
        key: 'u7',
        title: '7. Perilaku Pelaksana',
        description: 'Sikap petugas pelayanan PPID dalam hal kesopanan, keramahan, kedisiplinan, serta etika pelayanan.',
    },
    {
        key: 'u8',
        title: '8. Penanganan Pengaduan, Saran, dan Masukan',
        description: 'Ketersediaan sarana pengaduan serta keaktifan respon petugas dalam menindaklanjuti keluhan/masukan Anda.',
    },
    {
        key: 'u9',
        title: '9. Sarana dan Prasarana',
        description: 'Kualitas sarana fisik, kemudahan akses website PPID, kebersihan, dan kenyamanan fasilitas pelayanan.',
    },
];

const optionLabels = [
    { value: 1, label: 'Tidak Baik' },
    { value: 2, label: 'Kurang Baik' },
    { value: 3, label: 'Baik' },
    { value: 4, label: 'Sangat Baik' },
];

export default function SurveyPublicIndex() {
    const { flash } = usePage().props as any;

    const { data, setData, post, processing, errors, reset } = useForm({
        nama: '',
        jenis_kelamin: '',
        pekerjaan: '',
        pendidikan: '',
        u1: 0,
        u2: 0,
        u3: 0,
        u4: 0,
        u5: 0,
        u6: 0,
        u7: 0,
        u8: 0,
        u9: 0,
        saran: '',
    });

    React.useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Basic pre-validation on radio buttons
        for (let i = 1; i <= 9; $i++) {
            if ((data as any)[`u${i}`] === 0) {
                toast.error(`Mohon isi pilihan jawaban untuk Pertanyaan unsur nomor ${i}.`);
                return;
            }
        }

        post('/survei', {
            onSuccess: () => {
                reset();
                toast.success('Survei berhasil dikirim! Terima kasih atas partisipasi Anda.');
            },
        });
    };

    const handleRatingChange = (key: string, val: number) => {
        setData(key as any, val);
    };

    return (
        <PublicLayout>
            <Head title="Survei Kepuasan Masyarakat (SKM) - PPID Bulungan" />

            {/* Hero Section */}
            <section className="bg-primary py-12 px-4 md:px-8">
                <div className="max-w-container-max mx-auto text-center">
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <ClipboardCheck className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="font-display-lg text-display-lg text-white mb-2 font-bold">Survei Kepuasan Masyarakat (SKM)</h1>
                    <p className="text-white/80 font-body-md max-w-2xl mx-auto font-medium">
                        Bantu kami meningkatkan kualitas layanan informasi publik dengan mengisi survei singkat yang mengacu pada Peraturan Menteri PANRB No. 14 Tahun 2017.
                    </p>
                </div>
            </section>

            {/* Form Section */}
            <section className="py-12 px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-8">
                    
                    {/* 1. Demografi Responden */}
                    <Card className="border border-outline-variant dark:border-slate-800 bg-surface-container-lowest dark:bg-slate-900 shadow-sm">
                        <CardHeader className="border-b border-outline-variant/30 pb-5">
                            <CardTitle className="text-lg font-bold text-on-surface dark:text-slate-100">
                                Profil Koresponden
                            </CardTitle>
                            <CardDescription>
                                Lengkapi data diri Anda sebelum mengisi indikator survei pelayanan.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                            
                            {/* Nama */}
                            <div className="space-y-2">
                                <Label htmlFor="nama">Nama Lengkap</Label>
                                <Input
                                    id="nama"
                                    value={data.nama}
                                    onChange={(e) => setData('nama', e.target.value)}
                                    placeholder="Masukkan nama lengkap atau inisial Anda..."
                                    required
                                    maxLength={255}
                                    className="border-outline-variant bg-transparent dark:text-white"
                                />
                                <InputError message={errors.nama} />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Jenis Kelamin */}
                                <div className="space-y-2">
                                    <Label htmlFor="jenis_kelamin">Jenis Kelamin</Label>
                                    <select
                                        id="jenis_kelamin"
                                        value={data.jenis_kelamin}
                                        onChange={(e) => setData('jenis_kelamin', e.target.value)}
                                        required
                                        className="w-full h-10 rounded-md border border-outline-variant bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none dark:border-slate-800 text-neutral-800 dark:text-neutral-200"
                                    >
                                        <option value="">Pilih Jenis Kelamin</option>
                                        <option value="Laki-laki">Laki-laki</option>
                                        <option value="Perempuan">Perempuan</option>
                                    </select>
                                    <InputError message={errors.jenis_kelamin} />
                                </div>

                                {/* Pekerjaan */}
                                <div className="space-y-2">
                                    <Label htmlFor="pekerjaan">Pekerjaan</Label>
                                    <select
                                        id="pekerjaan"
                                        value={data.pekerjaan}
                                        onChange={(e) => setData('pekerjaan', e.target.value)}
                                        required
                                        className="w-full h-10 rounded-md border border-outline-variant bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none dark:border-slate-800 text-neutral-800 dark:text-neutral-200"
                                    >
                                        <option value="">Pilih Pekerjaan</option>
                                        <option value="ASN/TNI/Polri">ASN / TNI / Polri</option>
                                        <option value="Pegawai Swasta">Pegawai Swasta</option>
                                        <option value="Wiraswasta">Wiraswasta</option>
                                        <option value="Pelajar/Mahasiswa">Pelajar / Mahasiswa</option>
                                        <option value="Lainnya">Lainnya</option>
                                    </select>
                                    <InputError message={errors.pekerjaan} />
                                </div>

                                {/* Pendidikan */}
                                <div className="space-y-2">
                                    <Label htmlFor="pendidikan">Pendidikan Terakhir</Label>
                                    <select
                                        id="pendidikan"
                                        value={data.pendidikan}
                                        onChange={(e) => setData('pendidikan', e.target.value)}
                                        required
                                        className="w-full h-10 rounded-md border border-outline-variant bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none dark:border-slate-800 text-neutral-800 dark:text-neutral-200"
                                    >
                                        <option value="">Pilih Pendidikan</option>
                                        <option value="Diploma">Diploma (D1/D3/D4)</option>
                                        <option value="S1">S1 / Sarjana</option>
                                        <option value="S2">S2 / Magister</option>
                                        <option value="S3">S3 / Doktor</option>
                                        <option value="Lainnya">Lainnya (SD/SMP/SMA/Sederajat)</option>
                                    </select>
                                    <InputError message={errors.pendidikan} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* 2. Indikator Kinerja Pelayanan */}
                    <div className="space-y-6">
                        <div className="border-l-4 border-primary pl-4 py-1">
                            <h2 className="text-xl font-bold text-on-surface dark:text-white">Unsur Kepuasan Layanan</h2>
                            <p className="text-sm text-on-surface-variant dark:text-slate-400">Pilihlah salah satu penilaian yang paling sesuai menurut pengalaman Anda.</p>
                        </div>

                        {questions.map((q, idx) => (
                            <Card key={q.key} className="border border-outline-variant dark:border-slate-800 bg-surface-container-lowest dark:bg-slate-900 shadow-sm overflow-hidden hover:border-neutral-300 dark:hover:border-slate-700 transition-colors">
                                <CardHeader className="bg-neutral-50/50 dark:bg-slate-950/20 py-4 px-6 border-b border-outline-variant/10">
                                    <CardTitle className="text-base font-bold text-primary dark:text-emerald-500">
                                        {q.title}
                                    </CardTitle>
                                    <CardDescription className="text-xs text-on-surface-variant dark:text-slate-450 mt-1 font-medium leading-relaxed">
                                        {q.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {optionLabels.map((opt) => {
                                            const isSelected = (data as any)[q.key] === opt.value;
                                            return (
                                                <label 
                                                    key={opt.value}
                                                    className={`flex flex-col items-center justify-center p-4 border rounded-xl cursor-pointer text-center select-none transition-all active:scale-95 ${
                                                        isSelected 
                                                            ? 'border-primary bg-primary-fixed/40 dark:bg-slate-950 dark:border-emerald-500 text-primary dark:text-emerald-400 font-bold ring-1 ring-primary dark:ring-emerald-500' 
                                                            : 'border-outline-variant hover:bg-neutral-50 dark:hover:bg-slate-850 dark:border-slate-800 text-on-surface-variant dark:text-slate-400'
                                                    }`}
                                                >
                                                    <input
                                                        type="radio"
                                                        name={q.key}
                                                        value={opt.value}
                                                        checked={isSelected}
                                                        onChange={() => handleRatingChange(q.key, opt.value)}
                                                        className="hidden"
                                                    />
                                                    <span className={`w-5 h-5 rounded-full border-2 mb-2 flex items-center justify-center transition-all ${
                                                        isSelected 
                                                            ? 'border-primary dark:border-emerald-500 bg-primary dark:bg-emerald-500' 
                                                            : 'border-neutral-300 dark:border-slate-700'
                                                    }`}>
                                                        {isSelected && <span className="w-2 h-2 rounded-full bg-white"></span>}
                                                    </span>
                                                    <span className="text-xs font-semibold">{opt.label}</span>
                                                    <span className="text-[10px] opacity-75 font-mono mt-0.5">({opt.value})</span>
                                                </label>
                                            );
                                        })}
                                    </div>
                                    <InputError message={errors[q.key]} className="mt-2" />
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* 3. Saran & Masukan */}
                    <Card className="border border-outline-variant dark:border-slate-800 bg-surface-container-lowest dark:bg-slate-900 shadow-sm">
                        <CardHeader className="border-b border-outline-variant/30 pb-5">
                            <CardTitle className="text-lg font-bold text-on-surface dark:text-slate-100">
                                Saran & Masukan (Opsional)
                            </CardTitle>
                            <CardDescription>
                                Berikan ulasan singkat mengenai kendala yang dihadapi atau saran perbaikan untuk layanan kami ke depan.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-6">
                            <textarea
                                id="saran"
                                value={data.saran}
                                onChange={(e) => setData('saran', e.target.value)}
                                rows={5}
                                maxLength={5000}
                                className="w-full rounded-md border border-outline-variant bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 text-neutral-800 dark:text-neutral-200"
                                placeholder="Masukkan saran perbaikan pelayanan Anda di sini..."
                            />
                            <InputError message={errors.saran} />
                        </CardContent>
                    </Card>

                    {/* Submit Section */}
                    <div className="flex justify-end pt-4">
                        <Button
                            type="submit"
                            disabled={processing}
                            className="bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container text-base font-bold px-8 py-6 rounded-xl transition-all shadow-md active:scale-95 inline-flex items-center gap-2"
                        >
                            {processing ? (
                                <>
                                    <span className="w-5 h-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                                    Mengirim Survei...
                                </>
                            ) : (
                                <>
                                    Kirim Survei SKM
                                    <Send className="w-4 h-4" />
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </section>
        </PublicLayout>
    );
}
