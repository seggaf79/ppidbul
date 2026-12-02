import React, { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    User, 
    Briefcase, 
    GraduationCap, 
    Smile, 
    Heart, 
    ChevronLeft, 
    Send, 
    MessageSquare, 
    Clock, 
    ArrowRight 
} from 'lucide-react';

interface Question {
    key: 'u1' | 'u2' | 'u3' | 'u4' | 'u5' | 'u6' | 'u7' | 'u8' | 'u9';
    title: string;
    description: string;
}

const questions: Question[] = [
    {
        key: 'u1',
        title: '1. Persyaratan Pelayanan',
        description: 'Kemudahan melengkapi berkas syarat permohonan informasi di PPID.',
    },
    {
        key: 'u2',
        title: '2. Prosedur Pelayanan',
        description: 'Kemudahan alur dan tahapan pelayanan informasi dari awal hingga selesai.',
    },
    {
        key: 'u3',
        title: '3. Waktu Pelayanan',
        description: 'Kecepatan respon petugas dalam menanggapi permohonan informasi Anda.',
    },
    {
        key: 'u4',
        title: '4. Biaya / Tarif',
        description: 'Kewajaran biaya dalam mendapatkan pelayanan (softcopy gratis, fotokopi wajar).',
    },
    {
        key: 'u5',
        title: '5. Produk Spesifikasi Pelayanan',
        description: 'Kesesuaian hasil dan keakuratan data informasi publik yang Anda terima.',
    },
    {
        key: 'u6',
        title: '6. Kompetensi Petugas',
        description: 'Keahlian, kecakapan, dan pemahaman regulasi oleh petugas pelayanan.',
    },
    {
        key: 'u7',
        title: '7. Perilaku Petugas',
        description: 'Sikap sopan, ramah, disiplin, dan etika petugas dalam melayani Anda.',
    },
    {
        key: 'u8',
        title: '8. Maklumat Pelayanan',
        description: 'Ketersediaan sarana pengaduan serta tindak lanjut atas saran dan masukan Anda.',
    },
    {
        key: 'u9',
        title: '9. Sarana & Prasarana',
        description: 'Kualitas fasilitas fisik, kebersihan, kenyamanan, serta kemudahan akses website.',
    },
];

const emojis = [
    { value: 1, char: '😠', label: 'Tidak Baik', color: 'bg-red-100 border-red-300 text-red-600 hover:bg-red-200 focus:ring-red-400 active:bg-red-300 shadow-red-100/50' },
    { value: 2, char: '😐', label: 'Kurang Baik', color: 'bg-orange-100 border-orange-300 text-orange-600 hover:bg-orange-200 focus:ring-orange-400 active:bg-orange-300 shadow-orange-100/50' },
    { value: 3, char: '🙂', label: 'Baik', color: 'bg-sky-100 border-sky-300 text-sky-600 hover:bg-sky-200 focus:ring-sky-400 active:bg-sky-300 shadow-sky-100/50' },
    { value: 4, char: '😁', label: 'Sangat Baik', color: 'bg-emerald-100 border-emerald-300 text-emerald-600 hover:bg-emerald-200 focus:ring-emerald-400 active:bg-emerald-300 shadow-emerald-100/50' },
];

const jobs = ['ASN/TNI/Polri', 'Pegawai Swasta', 'Wiraswasta', 'Pelajar/Mahasiswa', 'Lainnya'];
const educations = [
    { value: 'Diploma', label: 'Diploma (D1 - D4)' },
    { value: 'S1', label: 'S1 / Sarjana' },
    { value: 'S2', label: 'S2 / Magister' },
    { value: 'S3', label: 'S3 / Doktor' },
    { value: 'Lainnya', label: 'Lainnya (SD/SMP/SMA)' },
];

export default function KioskSurvey() {
    const [currentStep, setCurrentStep] = useState(1);
    
    // Form States
    const [nama, setNama] = useState('');
    const [jenisKelamin, setJenisKelamin] = useState('');
    const [pekerjaan, setPekerjaan] = useState('');
    const [pendidikan, setPendidikan] = useState('');
    const [ratings, setRatings] = useState<Record<string, number>>({
        u1: 0, u2: 0, u3: 0, u4: 0, u5: 0, u6: 0, u7: 0, u8: 0, u9: 0
    });
    const [saran, setSaran] = useState('');
    
    // General UI states
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [countdown, setCountdown] = useState(10);
    const [formErrors, setFormErrors] = useState<Record<string, string>>({});

    // Read CSRF Token from cookie helper
    const getCsrfToken = () => {
        const name = 'XSRF-TOKEN';
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) {
            return decodeURIComponent(parts.pop()!.split(';').shift() || '');
        }
        return '';
    };

    // Auto-Reset Countdown for Step 14
    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (currentStep === 14) {
            setCountdown(10);
            timer = setInterval(() => {
                setCountdown((prev) => {
                    if (prev <= 1) {
                        clearInterval(timer);
                        resetForm();
                        return 10;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => {
            if (timer) clearInterval(timer);
        };
    }, [currentStep]);

    const resetForm = () => {
        setNama('');
        setJenisKelamin('');
        setPekerjaan('');
        setPendidikan('');
        setRatings({
            u1: 0, u2: 0, u3: 0, u4: 0, u5: 0, u6: 0, u7: 0, u8: 0, u9: 0
        });
        setSaran('');
        setFormErrors({});
        setErrorMsg('');
        setCurrentStep(1);
    };

    const handleRatingSelect = (key: string, val: number) => {
        setRatings((prev) => ({ ...prev, [key]: val }));
        
        // Auto-next to subsequent step
        setTimeout(() => {
            setCurrentStep((prev) => prev + 1);
        }, 300);
    };

    const validateIdentitas1 = () => {
        const errors: Record<string, string> = {};
        if (!nama.trim()) {
            errors.nama = 'Nama lengkap wajib diisi.';
        }
        if (!jenisKelamin) {
            errors.jenis_kelamin = 'Jenis kelamin wajib dipilih.';
        }
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const validateIdentitas2 = () => {
        const errors: Record<string, string> = {};
        if (!pekerjaan) {
            errors.pekerjaan = 'Pekerjaan wajib dipilih.';
        }
        if (!pendidikan) {
            errors.pendidikan = 'Pendidikan wajib dipilih.';
        }
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleNextStep2 = () => {
        if (validateIdentitas1()) {
            setCurrentStep(3);
        }
    };

    const handleNextStep3 = () => {
        if (validateIdentitas2()) {
            setCurrentStep(4);
        }
    };

    const handleSubmitSurvey = async () => {
        setLoading(true);
        setErrorMsg('');
        
        const payload = {
            nama,
            jenis_kelamin: jenisKelamin,
            pekerjaan,
            pendidikan,
            ...ratings,
            saran
        };

        try {
            const csrfToken = getCsrfToken();
            const response = await fetch('/api/survey', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-XSRF-TOKEN': csrfToken
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                setCurrentStep(14);
            } else {
                if (result.errors) {
                    // Map Laravel validation errors
                    const errors: Record<string, string> = {};
                    Object.keys(result.errors).forEach((key) => {
                        errors[key] = result.errors[key][0];
                    });
                    setFormErrors(errors);
                    setErrorMsg('Mohon lengkapi seluruh data dengan benar.');
                } else {
                    setErrorMsg(result.message || 'Terjadi kesalahan sistem. Coba lagi.');
                }
            }
        } catch (err) {
            console.error(err);
            setErrorMsg('Tidak dapat menghubungi server. Pastikan koneksi internet aktif.');
        } finally {
            setLoading(false);
        }
    };

    // Transition settings for sliding step-by-step
    const variants = {
        enter: { x: 300, opacity: 0 },
        center: { x: 0, opacity: 1 },
        exit: { x: -300, opacity: 0 }
    };

    return (
        <div className="min-h-screen h-screen bg-slate-950 font-sans flex flex-col justify-between select-none overflow-hidden text-white relative">
            <Head title="Kiosk Survei Kepuasan Masyarakat - PPID Bulungan" />

            {/* Background Accents */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

            {/* ================= HEADER ================= */}
            <header className="px-8 py-5 flex items-center justify-between border-b border-slate-800 bg-slate-900/60 backdrop-blur-md z-10 shrink-0">
                <div className="flex items-center gap-4">
                    <img 
                        src="/logo_pemkab.png" 
                        alt="Logo Pemkab Bulungan" 
                        className="h-16 w-auto"
                        onError={(e) => {
                            // Fallback if logo not found
                            (e.target as HTMLElement).style.display = 'none';
                        }}
                    />
                    <div>
                        <h2 className="font-bold text-lg tracking-wide uppercase text-amber-400">
                            Survei Kepuasan Masyarakat (SKM)
                        </h2>
                        <p className="text-slate-400 text-xs font-semibold">
                            PPID KABUPATEN BULUNGAN • PERMENPAN RB NO. 14 TAHUN 2017
                        </p>
                    </div>
                </div>

                {currentStep > 1 && currentStep < 14 && (
                    <button 
                        onClick={resetForm}
                        className="px-6 py-3 border-2 border-slate-700 bg-slate-850 hover:bg-slate-800 hover:border-slate-600 rounded-xl font-bold text-sm text-slate-300 transition active:scale-95 flex items-center gap-1.5"
                    >
                        Batal / Reset
                    </button>
                )}
            </header>

            {/* ================= MAIN WIZARD CONTAINER ================= */}
            <main className="flex-1 w-full flex items-center justify-center p-6 relative z-10 overflow-hidden">
                <div className="w-full max-w-4xl h-full flex flex-col justify-center max-h-[580px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.25 }}
                            className="w-full h-full flex flex-col"
                        >
                            {/* LAYAR 1: Welcome Screen */}
                            {currentStep === 1 && (
                                <div className="text-center py-6 flex flex-col items-center justify-center h-full gap-8">
                                    <div className="p-6 rounded-3xl bg-slate-900 border-2 border-slate-800 shadow-lg shadow-amber-500/5 animate-pulse">
                                        <img 
                                            src="/logo_pemkab.png" 
                                            alt="Logo Pemkab Bulungan" 
                                            className="w-32 h-auto"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <h1 className="text-5xl font-extrabold tracking-tight text-white leading-tight">
                                            Selamat Datang di <span className="text-amber-400 font-black">Kiosk Survei</span>
                                        </h1>
                                        <p className="text-slate-350 text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                                            Masukan Anda sangat berharga untuk meningkatkan kualitas pelayanan informasi publik di Kabupaten Bulungan.
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setCurrentStep(2)}
                                        className="w-full max-w-md py-8 bg-amber-400 text-slate-950 hover:bg-amber-300 active:scale-98 rounded-3xl font-black text-2xl tracking-wider shadow-2xl shadow-amber-400/20 border-b-4 border-amber-600 transition duration-150 flex items-center justify-center gap-3 mt-4"
                                    >
                                        Sentuh untuk Mulai
                                        <ArrowRight className="w-8 h-8 font-black" />
                                    </button>
                                </div>
                            )}

                            {/* LAYAR 2: Identitas 1 (Nama & Gender) */}
                            {currentStep === 2 && (
                                <div className="flex flex-col justify-between h-full py-4 gap-6">
                                    <div className="space-y-2">
                                        <h2 className="text-3xl font-black text-amber-400 flex items-center gap-2.5">
                                            <span className="p-1.5 rounded-lg bg-amber-400/10"><User className="w-7 h-7 text-amber-400" /></span>
                                            Profil Responden (1/2)
                                        </h2>
                                        <p className="text-slate-400 text-lg">Silakan masukkan nama dan jenis kelamin Anda.</p>
                                    </div>

                                    <div className="space-y-6">
                                        {/* Input Nama */}
                                        <div className="space-y-2.5">
                                            <label className="block text-xl font-bold text-slate-200">Nama Lengkap / Inisial</label>
                                            <input 
                                                type="text"
                                                value={nama}
                                                onChange={(e) => setNama(e.target.value)}
                                                placeholder="Ketik nama Anda di sini..."
                                                className="w-full py-5 px-6 rounded-2xl bg-slate-900 border-2 border-slate-750 text-white text-xl placeholder-slate-500 focus:outline-none focus:border-amber-400 font-semibold"
                                            />
                                            {formErrors.nama && (
                                                <p className="text-red-400 text-base font-bold">{formErrors.nama}</p>
                                            )}
                                        </div>

                                        {/* Pilihan Gender */}
                                        <div className="space-y-2.5">
                                            <label className="block text-xl font-bold text-slate-200">Jenis Kelamin</label>
                                            <div className="grid grid-cols-2 gap-4">
                                                <button
                                                    onClick={() => setJenisKelamin('Laki-laki')}
                                                    className={`py-5 px-6 rounded-2xl border-2 text-xl font-black transition flex items-center justify-center gap-3 ${
                                                        jenisKelamin === 'Laki-laki' 
                                                            ? 'bg-amber-400 border-amber-400 text-slate-950 shadow-lg shadow-amber-400/10' 
                                                            : 'bg-slate-900 border-slate-800 text-slate-350 hover:bg-slate-850'
                                                    }`}
                                                >
                                                    👨 Laki-laki
                                                </button>
                                                <button
                                                    onClick={() => setJenisKelamin('Perempuan')}
                                                    className={`py-5 px-6 rounded-2xl border-2 text-xl font-black transition flex items-center justify-center gap-3 ${
                                                        jenisKelamin === 'Perempuan' 
                                                            ? 'bg-amber-400 border-amber-400 text-slate-950 shadow-lg shadow-amber-400/10' 
                                                            : 'bg-slate-900 border-slate-800 text-slate-350 hover:bg-slate-850'
                                                    }`}
                                                >
                                                    👩 Perempuan
                                                </button>
                                            </div>
                                            {formErrors.jenis_kelamin && (
                                                <p className="text-red-400 text-base font-bold">{formErrors.jenis_kelamin}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex justify-between items-center mt-4">
                                        <button
                                            onClick={() => setCurrentStep(1)}
                                            className="px-8 py-5 bg-slate-900 border-2 border-slate-850 hover:bg-slate-800 text-slate-300 rounded-2xl text-lg font-bold flex items-center gap-2"
                                        >
                                            <ChevronLeft className="w-5 h-5" /> Kembali
                                        </button>
                                        <button
                                            onClick={handleNextStep2}
                                            className="px-10 py-5 bg-amber-400 hover:bg-amber-350 active:scale-95 text-slate-950 rounded-2xl text-lg font-extrabold shadow-lg shadow-amber-400/10"
                                        >
                                            Lanjutkan
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* LAYAR 3: Identitas 2 (Pekerjaan & Pendidikan) */}
                            {currentStep === 3 && (
                                <div className="flex flex-col justify-between h-full py-4 gap-4">
                                    <div className="space-y-1">
                                        <h2 className="text-3xl font-black text-amber-400 flex items-center gap-2.5">
                                            <span className="p-1.5 rounded-lg bg-amber-400/10"><Briefcase className="w-7 h-7 text-amber-400" /></span>
                                            Profil Responden (2/2)
                                        </h2>
                                        <p className="text-slate-400 text-lg">Pilih Pekerjaan dan Pendidikan Terakhir Anda.</p>
                                    </div>

                                    <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                                        {/* Pekerjaan Grid */}
                                        <div className="space-y-2">
                                            <label className="block text-lg font-bold text-slate-200 flex items-center gap-1.5">
                                                <Briefcase className="w-5 h-5 text-amber-400" /> Pekerjaan
                                            </label>
                                            <div className="grid grid-cols-3 gap-2">
                                                {jobs.map((job) => (
                                                    <button
                                                        key={job}
                                                        onClick={() => setPekerjaan(job)}
                                                        className={`py-3.5 px-3 rounded-xl border text-sm font-bold transition ${
                                                            pekerjaan === job 
                                                                ? 'bg-amber-400 border-amber-400 text-slate-950 shadow-md' 
                                                                : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850'
                                                        }`}
                                                    >
                                                        {job}
                                                    </button>
                                                ))}
                                            </div>
                                            {formErrors.pekerjaan && (
                                                <p className="text-red-400 text-sm font-bold">{formErrors.pekerjaan}</p>
                                            )}
                                        </div>

                                        {/* Pendidikan Grid */}
                                        <div className="space-y-2">
                                            <label className="block text-lg font-bold text-slate-200 flex items-center gap-1.5">
                                                <GraduationCap className="w-5 h-5 text-amber-400" /> Pendidikan Terakhir
                                            </label>
                                            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                                                {educations.map((edu) => (
                                                    <button
                                                        key={edu.value}
                                                        onClick={() => setPendidikan(edu.value)}
                                                        className={`py-3.5 px-2 rounded-xl border text-xs font-bold transition flex flex-col justify-center items-center ${
                                                            pendidikan === edu.value 
                                                                ? 'bg-amber-400 border-amber-400 text-slate-950 shadow-md' 
                                                                : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850'
                                                        }`}
                                                    >
                                                        <span className="text-base mb-0.5">🎓</span>
                                                        <span>{edu.label}</span>
                                                    </button>
                                                ))}
                                            </div>
                                            {formErrors.pendidikan && (
                                                <p className="text-red-400 text-sm font-bold">{formErrors.pendidikan}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex justify-between items-center mt-3">
                                        <button
                                            onClick={() => setCurrentStep(2)}
                                            className="px-8 py-5 bg-slate-900 border-2 border-slate-850 hover:bg-slate-800 text-slate-300 rounded-2xl text-lg font-bold flex items-center gap-2"
                                        >
                                            <ChevronLeft className="w-5 h-5" /> Kembali
                                        </button>
                                        <button
                                            onClick={handleNextStep3}
                                            className="px-10 py-5 bg-amber-400 hover:bg-amber-350 active:scale-95 text-slate-950 rounded-2xl text-lg font-extrabold shadow-lg shadow-amber-400/10"
                                        >
                                            Mulai Pertanyaan
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* LAYAR 4 s.d 12: 9 Parameter Pertanyaan Unsur (U1 - U9) */}
                            {currentStep >= 4 && currentStep <= 12 && (() => {
                                const questionIndex = currentStep - 4;
                                const question = questions[questionIndex];
                                const currentRatingValue = ratings[question.key];

                                return (
                                    <div className="flex flex-col justify-between h-full py-4 gap-6">
                                        <div className="flex items-center justify-between">
                                            <span className="px-4 py-1.5 bg-amber-400/15 border border-amber-400/30 rounded-full font-black text-xs uppercase tracking-widest text-amber-400">
                                                Layar {currentStep - 3} dari 9
                                            </span>
                                            <span className="text-slate-400 text-sm font-semibold">
                                                Koresponden: {nama}
                                            </span>
                                        </div>

                                        <div className="space-y-4 text-center">
                                            <h2 className="text-4xl font-extrabold tracking-tight text-white leading-tight">
                                                {question.title}
                                            </h2>
                                            <p className="text-slate-350 text-xl max-w-3xl mx-auto leading-relaxed">
                                                {question.description}
                                            </p>
                                        </div>

                                        {/* Emoji Options Cards */}
                                        <div className="grid grid-cols-4 gap-4 px-2">
                                            {emojis.map((emoji) => {
                                                const isSelected = currentRatingValue === emoji.value;
                                                
                                                return (
                                                    <button
                                                        key={emoji.value}
                                                        onClick={() => handleRatingSelect(question.key, emoji.value)}
                                                        className={`flex flex-col items-center justify-center p-6 border-2 rounded-3xl transition duration-150 relative active:scale-95 shadow-lg group focus:outline-none focus:ring-4 ${emoji.color} ${
                                                            isSelected 
                                                                ? 'ring-4 ring-amber-400/50 scale-102 border-amber-400 bg-amber-950/20' 
                                                                : ''
                                                        }`}
                                                    >
                                                        <span className="text-7xl mb-4 group-hover:scale-110 group-active:scale-90 transition duration-150 select-none">
                                                            {emoji.char}
                                                        </span>
                                                        <span className="text-slate-100 font-extrabold text-base tracking-wide uppercase">
                                                            {emoji.label}
                                                        </span>
                                                        <span className="text-slate-500 font-bold text-xs mt-1">
                                                            Skor: {emoji.value}
                                                        </span>

                                                        {isSelected && (
                                                            <div className="absolute top-3 right-3 bg-amber-400 text-slate-950 rounded-full p-0.5">
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 font-bold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                                </svg>
                                                            </div>
                                                        )}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {/* Action Navigation */}
                                        <div className="flex justify-between items-center mt-2">
                                            <button
                                                onClick={() => setCurrentStep((prev) => prev - 1)}
                                                className="px-8 py-5 bg-slate-900 border-2 border-slate-850 hover:bg-slate-800 text-slate-300 rounded-2xl text-lg font-bold flex items-center gap-2"
                                            >
                                                <ChevronLeft className="w-5 h-5" /> Kembali
                                            </button>
                                            
                                            <div className="flex gap-2">
                                                {questions.map((_, idx) => (
                                                    <div 
                                                        key={idx}
                                                        className={`w-3.5 h-3.5 rounded-full border transition ${
                                                            idx === questionIndex 
                                                                ? 'bg-amber-400 border-amber-400 scale-110' 
                                                                : idx < questionIndex 
                                                                    ? 'bg-slate-700 border-slate-700' 
                                                                    : 'bg-transparent border-slate-800'
                                                        }`}
                                                    />
                                                ))}
                                            </div>

                                            <button
                                                onClick={() => setCurrentStep((prev) => prev + 1)}
                                                disabled={currentRatingValue === 0}
                                                className="px-10 py-5 bg-amber-400 hover:bg-amber-350 disabled:bg-slate-800 disabled:text-slate-600 disabled:cursor-not-allowed text-slate-950 rounded-2xl text-lg font-extrabold shadow-lg shadow-amber-400/5"
                                            >
                                                Lewati
                                            </button>
                                        </div>
                                    </div>
                                );
                            })()}

                            {/* LAYAR 13: Saran & Kirim */}
                            {currentStep === 13 && (
                                <div className="flex flex-col justify-between h-full py-4 gap-6">
                                    <div className="space-y-2">
                                        <h2 className="text-3xl font-black text-amber-400 flex items-center gap-2.5">
                                            <span className="p-1.5 rounded-lg bg-amber-400/10"><MessageSquare className="w-7 h-7 text-amber-400" /></span>
                                            Saran & Masukan (Opsional)
                                        </h2>
                                        <p className="text-slate-400 text-lg">Berikan masukan singkat agar kami bisa terus berbenah.</p>
                                    </div>

                                    <div className="flex-1 flex flex-col gap-2">
                                        <textarea
                                            value={saran}
                                            onChange={(e) => setSaran(e.target.value)}
                                            placeholder="Ketik saran atau masukan Anda di sini (opsional)..."
                                            rows={6}
                                            className="w-full flex-1 p-6 bg-slate-900 border-2 border-slate-800 rounded-3xl text-white text-xl placeholder-slate-600 focus:outline-none focus:border-amber-400 font-semibold resize-none"
                                        />
                                        {errorMsg && (
                                            <p className="text-red-400 text-base font-black text-center py-1">{errorMsg}</p>
                                        )}
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex justify-between items-center mt-2">
                                        <button
                                            onClick={() => setCurrentStep(12)}
                                            className="px-8 py-5 bg-slate-900 border-2 border-slate-850 hover:bg-slate-800 text-slate-300 rounded-2xl text-lg font-bold flex items-center gap-2"
                                            disabled={loading}
                                        >
                                            <ChevronLeft className="w-5 h-5" /> Kembali
                                        </button>
                                        <button
                                            onClick={handleSubmitSurvey}
                                            disabled={loading}
                                            className="px-12 py-5 bg-amber-400 hover:bg-amber-350 disabled:bg-slate-800 disabled:text-slate-650 disabled:cursor-not-allowed text-slate-950 rounded-2xl text-xl font-black shadow-2xl shadow-amber-400/25 flex items-center gap-2"
                                        >
                                            {loading ? (
                                                <>
                                                    <span className="w-5 h-5 border-2 border-slate-950 border-t-transparent animate-spin rounded-full"></span>
                                                    Mengirim...
                                                </>
                                            ) : (
                                                <>
                                                    Kirim Survei
                                                    <Send className="w-5 h-5" />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* LAYAR 14: Thank You (Auto-reset 10 detik) */}
                            {currentStep === 14 && (
                                <div className="text-center py-8 flex flex-col items-center justify-center h-full gap-8">
                                    <div className="p-8 rounded-full bg-emerald-500/10 border-2 border-emerald-500/20 shadow-lg shadow-emerald-500/5">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: [0, 1.2, 1] }}
                                            transition={{ duration: 0.5, ease: 'easeOut' }}
                                        >
                                            <Heart className="w-28 h-28 text-emerald-400 fill-emerald-400/10" />
                                        </motion.div>
                                    </div>
                                    <div className="space-y-4">
                                        <h1 className="text-5xl font-black text-white tracking-tight">
                                            Terima Kasih, <span className="text-amber-400 font-extrabold">{nama}</span>!
                                        </h1>
                                        <p className="text-slate-350 text-xl font-medium max-w-xl mx-auto leading-relaxed">
                                            Survei kepuasan Anda telah berhasil dikirimkan. Penilaian Anda berkontribusi besar untuk kemajuan pelayanan kami.
                                        </p>
                                    </div>

                                    {/* Timer Countdown Badge */}
                                    <div className="mt-4 px-6 py-3 bg-slate-900 border border-slate-800 rounded-full inline-flex items-center gap-2 text-slate-400 text-sm font-semibold">
                                        <Clock className="w-4 h-4 text-amber-400" />
                                        Kembali ke Beranda dalam <span className="text-amber-400 font-bold">{countdown} detik</span>
                                    </div>

                                    <button
                                        onClick={resetForm}
                                        className="mt-2 text-amber-400 hover:text-amber-300 underline font-bold text-lg"
                                    >
                                        Kembali Sekarang
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>

            {/* ================= FOOTER / STATUS BAR ================= */}
            <footer className="px-8 py-4 border-t border-slate-900 bg-slate-950 text-slate-500 text-sm flex items-center justify-between shrink-0">
                <span className="font-semibold text-xs tracking-wider uppercase">
                    Kiosk Mode • Kab. Bulungan
                </span>
                <span className="font-semibold text-xs text-slate-650 flex items-center gap-1.5">
                    © {new Date().getFullYear()} PPID Bulungan
                </span>
            </footer>
        </div>
    );
}
