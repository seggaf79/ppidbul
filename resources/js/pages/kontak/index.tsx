import React from 'react';
import { useForm, Head, usePage } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PublicLayout from '@/layouts/public-layout';

export default function ContactUs({ captcha_question }: { captcha_question: string }) {
    const { flash } = usePage().props as any;
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        captcha: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/kontak-kami', {
            onSuccess: () => {
                reset('name', 'email', 'phone', 'subject', 'message', 'captcha');
            },
        });
    };

    const inputClass = "w-full rounded-lg border border-outline-variant dark:border-slate-700 bg-surface dark:bg-slate-900 px-4 py-2.5 text-sm text-on-surface focus:ring-1 focus:ring-primary focus:outline-none placeholder:text-on-surface-variant/50 dark:text-white";
    const textareaClass = "w-full rounded-lg border border-outline-variant dark:border-slate-700 bg-surface dark:bg-slate-900 px-4 py-2.5 text-sm text-on-surface focus:ring-1 focus:ring-primary focus:outline-none placeholder:text-on-surface-variant/50 dark:text-white";
    const labelClass = "block text-sm font-semibold text-on-surface dark:text-slate-200 mb-1";

    return (
        <PublicLayout>
            <Head title="Kontak Kami - PPID Kabupaten Bulungan" />

            {/* Hero */}
            <section className="bg-primary py-12 px-4 md:px-8">
                <div className="max-w-container-max mx-auto text-center">
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="material-symbols-outlined text-3xl text-white">mail</span>
                    </div>
                    <h1 className="font-display-lg text-display-lg text-white mb-2 font-bold">Hubungi Kami</h1>
                    <p className="text-white/80 font-body-md max-w-2xl mx-auto font-medium">
                        Miliki pertanyaan atau memerlukan bantuan? Kirimkan pesan Anda melalui formulir di bawah ini.
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-12 px-4 md:px-8 max-w-5xl mx-auto">
                {flash?.success && (
                    <div className="mb-6 p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-400 text-sm font-medium flex items-center gap-3">
                        <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400">check_circle</span>
                        {flash.success}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    {/* Contact Info Card */}
                    <div className="md:col-span-4 space-y-6">
                        <div className="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
                            <h3 className="font-bold text-lg text-primary">Informasi Kontak</h3>
                            
                            {/* Address */}
                            <div className="flex gap-4">
                                <span className="material-symbols-outlined text-primary shrink-0">location_on</span>
                                <div className="text-sm">
                                    <strong className="block text-on-surface dark:text-slate-200">Alamat Kantor</strong>
                                    <span className="text-on-surface-variant dark:text-slate-400">
                                        Jalan Jelarai Raya, Tanjung Selor, Kabupaten Bulungan, Kalimantan Utara
                                    </span>
                                </div>
                            </div>

                            {/* Telepon */}
                            <div className="flex gap-4">
                                <span className="material-symbols-outlined text-primary shrink-0">call</span>
                                <div className="text-sm">
                                    <strong className="block text-on-surface dark:text-slate-200">Telepon</strong>
                                    <span className="text-on-surface-variant dark:text-slate-400">
                                        (0552) 21001
                                    </span>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex gap-4">
                                <span className="material-symbols-outlined text-primary shrink-0">mail</span>
                                <div className="text-sm">
                                    <strong className="block text-on-surface dark:text-slate-200">E-mail</strong>
                                    <span className="text-on-surface-variant dark:text-slate-400">
                                        ppid@bulungan.go.id
                                    </span>
                                </div>
                            </div>

                            {/* Working Hours */}
                            <div className="flex gap-4">
                                <span className="material-symbols-outlined text-primary shrink-0">schedule</span>
                                <div className="text-sm">
                                    <strong className="block text-on-surface dark:text-slate-200">Jam Layanan</strong>
                                    <span className="text-on-surface-variant dark:text-slate-400 leading-relaxed">
                                        Senin - Kamis: 08.00 - 16.00 WITA<br />
                                        Jumat: 08.00 - 11.30 WITA
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Card */}
                    <div className="md:col-span-8">
                        <div className="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-xl shadow-sm p-6 md:p-8">
                            <h3 className="font-bold text-lg text-primary mb-6">Kirim Pesan</h3>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    {/* Name */}
                                    <div>
                                        <label htmlFor="name" className={labelClass}>Nama Lengkap <span className="text-error">*</span></label>
                                        <input
                                            id="name"
                                            value={data.name}
                                            onChange={e => setData('name', e.target.value)}
                                            placeholder="Nama lengkap Anda"
                                            className={inputClass}
                                            required
                                        />
                                        <InputError message={errors.name} />
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label htmlFor="email" className={labelClass}>Email <span className="text-error">*</span></label>
                                        <input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={e => setData('email', e.target.value)}
                                            placeholder="alamat@email.com"
                                            className={inputClass}
                                            required
                                        />
                                        <InputError message={errors.email} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    {/* Phone */}
                                    <div>
                                        <label htmlFor="phone" className={labelClass}>Nomor Telepon (HP)</label>
                                        <input
                                            id="phone"
                                            value={data.phone}
                                            onChange={e => setData('phone', e.target.value)}
                                            placeholder="Contoh: 0812345678"
                                            className={inputClass}
                                        />
                                        <InputError message={errors.phone} />
                                    </div>

                                    {/* Subject */}
                                    <div>
                                        <label htmlFor="subject" className={labelClass}>Subjek <span className="text-error">*</span></label>
                                        <input
                                            id="subject"
                                            value={data.subject}
                                            onChange={e => setData('subject', e.target.value)}
                                            placeholder="Subjek/Judul pesan"
                                            className={inputClass}
                                            required
                                        />
                                        <InputError message={errors.subject} />
                                    </div>
                                </div>

                                {/* Message */}
                                <div>
                                    <label htmlFor="message" className={labelClass}>Pesan <span className="text-error">*</span></label>
                                    <textarea
                                        id="message"
                                        value={data.message}
                                        onChange={e => setData('message', e.target.value)}
                                        placeholder="Tuliskan pesan Anda secara lengkap di sini..."
                                        rows={5}
                                        className={textareaClass}
                                        required
                                    />
                                    <InputError message={errors.message} />
                                </div>

                                {/* Captcha */}
                                <div className="border border-outline-variant dark:border-slate-800 rounded-lg p-4 bg-surface dark:bg-slate-950/20">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div className="space-y-1">
                                            <label htmlFor="captcha" className="text-sm font-bold text-on-surface dark:text-slate-350">
                                                Verifikasi Keamanan <span className="text-error">*</span>
                                            </label>
                                            <p className="text-xs text-on-surface-variant dark:text-slate-400">
                                                Selesaikan penjumlahan matematika berikut untuk membuktikan Anda bukan bot:
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-3 shrink-0">
                                            <div className="bg-primary-fixed text-primary px-4 py-2 rounded-lg font-mono font-bold text-base select-none">
                                                {captcha_question} = ?
                                            </div>
                                            <input
                                                id="captcha"
                                                type="number"
                                                value={data.captcha}
                                                onChange={e => setData('captcha', e.target.value)}
                                                placeholder="Hasil"
                                                className="w-24 rounded-lg border border-outline-variant dark:border-slate-700 bg-surface dark:bg-slate-900 px-3 py-2 text-center text-sm focus:ring-1 focus:ring-primary focus:outline-none dark:text-white"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <InputError message={errors.captcha} />
                                </div>

                                {/* Submit Button */}
                                <div className="flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container px-6 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm active:scale-95 disabled:opacity-50 flex items-center gap-2"
                                    >
                                        {processing ? (
                                            <>
                                                <span>Mengirim...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Kirim Pesan</span>
                                                <span className="material-symbols-outlined text-[16px]">send</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
