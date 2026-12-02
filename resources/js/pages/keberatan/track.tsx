import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';

export default function TrackObjection() {
    const [regNumber, setRegNumber] = useState('');
    const [error, setError] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        if (!regNumber.trim()) {
            setError('Nomor pengajuan keberatan tidak boleh kosong');
            return;
        }

        const cleanReg = regNumber.trim().toUpperCase();
        if (!cleanReg.startsWith('KEB-') || cleanReg.length < 8) {
            setError('Format nomor pengajuan salah. Contoh: KEB-12345678');
            return;
        }

        setError('');
        router.get(`/keberatan/lacak/${cleanReg}`);
    };

    return (
        <PublicLayout>
            <Head title="Lacak Pengajuan Keberatan Informasi" />

            {/* Hero */}
            <section className="bg-primary py-12 px-4 md:px-8">
                <div className="max-w-container-max mx-auto text-center">
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="material-symbols-outlined text-3xl text-white">gavel</span>
                    </div>
                    <h1 className="font-display-lg text-display-lg text-white mb-2">Lacak Pengajuan Keberatan</h1>
                    <p className="text-white/80 font-body-md max-w-xl mx-auto">
                        Pantau status penanganan pengajuan keberatan Anda secara real-time menggunakan nomor keberatan.
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="py-section-gap px-margin-mobile md:px-margin-desktop">
                <div className="max-w-lg mx-auto">

                    {/* Track Card */}
                    <div className="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
                        <div className="border-b border-outline-variant dark:border-slate-800 px-8 py-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-secondary-fixed rounded-lg flex items-center justify-center text-secondary">
                                    <span className="material-symbols-outlined text-2xl">policy</span>
                                </div>
                                <div>
                                    <h2 className="font-headline-md text-headline-md text-primary">Cek Status Keberatan</h2>
                                    <p className="text-on-surface-variant text-sm mt-0.5">Masukkan nomor pengajuan keberatan yang Anda terima</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-8">
                            <form onSubmit={handleSearch} className="space-y-5">
                                <div className="space-y-2">
                                    <label htmlFor="reg_number" className="block text-sm font-semibold text-on-surface dark:text-slate-200">
                                        Nomor Pengajuan Keberatan (KEB)
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                                            <span className="material-symbols-outlined text-on-surface-variant text-xl">search</span>
                                        </div>
                                        <input
                                            id="reg_number"
                                            value={regNumber}
                                            onChange={(e) => {
                                                setRegNumber(e.target.value);
                                                if (error) setError('');
                                            }}
                                            placeholder="Contoh: KEB-12345678"
                                            className="w-full rounded-lg border border-outline-variant dark:border-slate-700 bg-surface dark:bg-slate-900 pl-12 pr-4 py-3 text-base font-semibold tracking-wider uppercase focus:ring-1 focus:ring-primary focus:outline-none text-on-surface"
                                            required
                                        />
                                    </div>
                                    {error && (
                                        <p className="text-sm font-medium text-error mt-1 flex items-center gap-1">
                                            <span className="material-symbols-outlined text-base">error</span>
                                            {error}
                                        </p>
                                    )}
                                    <p className="text-xs text-on-surface-variant dark:text-slate-400">
                                        Nomor keberatan dimulai dengan <strong>KEB-</strong> diikuti angka unik.
                                    </p>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full inline-flex items-center justify-center py-3 bg-primary text-on-primary font-label-md rounded-lg hover:bg-primary-container transition-all active:scale-95 font-bold"
                                >
                                    <span className="material-symbols-outlined mr-2">search</span>
                                    Cari Pengajuan Keberatan
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="grid grid-cols-2 gap-4 mt-6">
                        <div className="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-xl p-5 text-center">
                            <span className="material-symbols-outlined text-primary text-3xl mb-2 block">assignment_add</span>
                            <p className="text-sm font-semibold text-on-surface dark:text-slate-200 mb-1">Ajukan permohonan baru?</p>
                            <Link href="/permohonan/baru" className="text-xs text-primary font-bold hover:underline flex items-center justify-center gap-1">
                                Form Permohonan <span className="material-symbols-outlined text-base">arrow_forward</span>
                            </Link>
                        </div>
                        <div className="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-xl p-5 text-center">
                            <span className="material-symbols-outlined text-secondary text-3xl mb-2 block">fact_check</span>
                            <p className="text-sm font-semibold text-on-surface dark:text-slate-200 mb-1">Lacak permohonan?</p>
                            <Link href="/permohonan/lacak" className="text-xs text-primary font-bold hover:underline flex items-center justify-center gap-1">
                                Cek Status <span className="material-symbols-outlined text-base">arrow_forward</span>
                            </Link>
                        </div>
                    </div>

                    {/* Info */}
                    <div className="mt-6 bg-secondary-fixed dark:bg-slate-900/60 border border-outline-variant/50 dark:border-slate-800 rounded-xl p-5">
                        <h4 className="font-label-md text-primary font-bold mb-3 flex items-center gap-2">
                            <span className="material-symbols-outlined text-base">schedule</span>
                            Waktu Penanganan Keberatan
                        </h4>
                        <p className="text-xs text-on-surface-variant dark:text-slate-400 leading-relaxed">
                            Tanggapan atas keberatan akan disampaikan paling lambat <strong>30 hari kerja</strong> sejak pengajuan diterima oleh Atasan PPID Kabupaten Bulungan.
                        </p>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
