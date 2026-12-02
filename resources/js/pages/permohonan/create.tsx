import React, { useState } from 'react';
import { useForm, Head, Link } from '@inertiajs/react';
import { SignaturePad } from '@/components/signature-pad';
import { FileText } from 'lucide-react';
import InputError from '@/components/input-error';
import PublicLayout from '@/layouts/public-layout';

export default function CreatePermohonan() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        address: '',
        phone: '',
        email: '',
        occupation: '',
        info_details: '',
        info_purpose: '',
        obtain_method: 'Melihat/Membaca/Mendengarkan/Mencatat',
        copy_format: '',
        identity_proof: null as File | null,
        signature: '',
    });

    const [fileName, setFileName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/permohonan', { forceFormData: true });
    };

    const inputClass = "w-full rounded-lg border border-outline-variant dark:border-slate-700 bg-surface dark:bg-slate-900 px-4 py-2.5 text-sm text-on-surface focus:ring-1 focus:ring-primary focus:outline-none placeholder:text-on-surface-variant/50";
    const textareaClass = "w-full rounded-lg border border-outline-variant dark:border-slate-700 bg-surface dark:bg-slate-900 px-4 py-2.5 text-sm text-on-surface focus:ring-1 focus:ring-primary focus:outline-none placeholder:text-on-surface-variant/50";
    const labelClass = "block text-sm font-semibold text-on-surface dark:text-slate-200 mb-1";
    const sectionHeadClass = "border-l-4 border-primary pl-3 font-headline-md text-primary mb-4";

    return (
        <PublicLayout>
            <Head title="Pengajuan Permohonan Informasi Publik" />

            {/* Hero */}
            <section className="bg-primary py-12 px-4 md:px-8">
                <div className="max-w-container-max mx-auto text-center">
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="material-symbols-outlined text-3xl text-white">assignment</span>
                    </div>
                    <h1 className="font-display-lg text-display-lg text-white mb-2">Permohonan Informasi Publik</h1>
                    <p className="text-white/80 font-body-md max-w-2xl mx-auto">
                        Layanan Pengajuan Informasi Publik — Pejabat Pengelola Informasi dan Dokumentasi (PPID) Kabupaten Bulungan
                    </p>
                </div>
            </section>

            {/* Form Section */}
            <section className="py-section-gap px-margin-mobile md:px-margin-desktop">
                <div className="max-w-4xl mx-auto">

                    {/* Info Banner */}
                    <div className="bg-primary-fixed dark:bg-slate-900/60 border border-outline-variant/50 dark:border-slate-800 rounded-xl p-5 mb-8 flex items-start gap-4">
                        <span className="material-symbols-outlined text-primary text-2xl mt-0.5">info</span>
                        <div className="text-sm text-on-surface-variant dark:text-slate-300">
                            <strong className="text-on-surface dark:text-slate-100 block mb-1">Informasi Penting</strong>
                            Permohonan akan diproses paling lambat <strong>10 hari kerja</strong> sejak diterima. 
                            Layanan ini gratis (tidak dipungut biaya). Pastikan data yang diisi benar dan sesuai identitas.
                        </div>
                    </div>

                    {/* Form Card */}
                    <div className="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
                        <div className="border-b border-outline-variant dark:border-slate-800 px-8 py-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary-fixed rounded-lg flex items-center justify-center text-primary">
                                    <span className="material-symbols-outlined text-2xl">edit_document</span>
                                </div>
                                <div>
                                    <h2 className="font-headline-md text-headline-md text-primary">Formulir Permohonan Informasi</h2>
                                    <p className="text-on-surface-variant text-sm mt-0.5">Harap lengkapi semua kolom dengan data yang valid</p>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="p-8 space-y-10">

                            {/* Section 1: Data Diri */}
                            <div className="space-y-5">
                                <h3 className={sectionHeadClass}>Data Diri Pemohon</h3>

                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                    <div>
                                        <label htmlFor="name" className={labelClass}>Nama Lengkap <span className="text-error">*</span></label>
                                        <input
                                            id="name"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            placeholder="Nama sesuai tanda pengenal"
                                            className={inputClass}
                                            required
                                        />
                                        <InputError message={errors.name} />
                                    </div>
                                    <div>
                                        <label htmlFor="occupation" className={labelClass}>Pekerjaan <span className="text-error">*</span></label>
                                        <input
                                            id="occupation"
                                            value={data.occupation}
                                            onChange={(e) => setData('occupation', e.target.value)}
                                            placeholder="Contoh: PNS, Swasta, Mahasiswa"
                                            className={inputClass}
                                            required
                                        />
                                        <InputError message={errors.occupation} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                    <div>
                                        <label htmlFor="email" className={labelClass}>Alamat E-mail <span className="text-error">*</span></label>
                                        <input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            placeholder="nama@email.com"
                                            className={inputClass}
                                            required
                                        />
                                        <InputError message={errors.email} />
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className={labelClass}>Nomor Telepon/HP <span className="text-error">*</span></label>
                                        <input
                                            id="phone"
                                            value={data.phone}
                                            onChange={(e) => setData('phone', e.target.value)}
                                            placeholder="Contoh: 08123456789"
                                            className={inputClass}
                                            required
                                        />
                                        <InputError message={errors.phone} />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="address" className={labelClass}>Alamat Lengkap <span className="text-error">*</span></label>
                                    <textarea
                                        id="address"
                                        value={data.address}
                                        onChange={(e) => setData('address', e.target.value)}
                                        rows={3}
                                        className={textareaClass}
                                        placeholder="Tuliskan alamat domisili lengkap Anda saat ini..."
                                        required
                                    />
                                    <InputError message={errors.address} />
                                </div>
                            </div>

                            {/* Section 2: Rincian Informasi */}
                            <div className="space-y-5 border-t border-outline-variant dark:border-slate-800 pt-8">
                                <h3 className={sectionHeadClass}>Rincian Informasi</h3>

                                <div>
                                    <label htmlFor="info_details" className={labelClass}>Rincian Informasi yang Dibutuhkan <span className="text-error">*</span></label>
                                    <textarea
                                        id="info_details"
                                        value={data.info_details}
                                        onChange={(e) => setData('info_details', e.target.value)}
                                        rows={4}
                                        className={textareaClass}
                                        placeholder="Jelaskan secara rinci informasi publik apa yang Anda butuhkan..."
                                        required
                                    />
                                    <InputError message={errors.info_details} />
                                </div>

                                <div>
                                    <label htmlFor="info_purpose" className={labelClass}>Tujuan Penggunaan Informasi <span className="text-error">*</span></label>
                                    <textarea
                                        id="info_purpose"
                                        value={data.info_purpose}
                                        onChange={(e) => setData('info_purpose', e.target.value)}
                                        rows={3}
                                        className={textareaClass}
                                        placeholder="Tuliskan tujuan dan pemanfaatan informasi yang diperoleh..."
                                        required
                                    />
                                    <InputError message={errors.info_purpose} />
                                </div>
                            </div>

                            {/* Section 3: Metode Perolehan */}
                            <div className="space-y-5 border-t border-outline-variant dark:border-slate-800 pt-8">
                                <h3 className={sectionHeadClass}>Metode Perolehan Informasi</h3>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="space-y-3">
                                        <label className={labelClass}>Cara Memperoleh Informasi</label>
                                        <div className="space-y-3">
                                            {[
                                                { value: 'Melihat/Membaca/Mendengarkan/Mencatat', label: 'Melihat / Membaca / Mendengarkan / Mencatat' },
                                                { value: 'Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)', label: 'Mendapatkan Salinan (Hard Copy / Soft Copy)' },
                                            ].map((opt) => (
                                                <label key={opt.value} className="flex cursor-pointer items-start gap-3 rounded-lg border border-outline-variant dark:border-slate-700 p-3 hover:border-primary transition-colors">
                                                    <input
                                                        type="radio"
                                                        name="obtain_method"
                                                        value={opt.value}
                                                        checked={data.obtain_method === opt.value}
                                                        onChange={() => {
                                                            setData((d) => ({
                                                                ...d,
                                                                obtain_method: opt.value,
                                                                copy_format: opt.value === 'Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)' ? 'Mengambil Langsung' : '',
                                                            }));
                                                        }}
                                                        className="mt-0.5 accent-primary"
                                                    />
                                                    <span className="text-sm text-on-surface dark:text-slate-300">{opt.label}</span>
                                                </label>
                                            ))}
                                        </div>
                                        <InputError message={errors.obtain_method} />
                                    </div>

                                    {data.obtain_method === 'Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)' && (
                                        <div>
                                            <label htmlFor="copy_format" className={labelClass}>Cara Mendapatkan Salinan</label>
                                            <select
                                                id="copy_format"
                                                value={data.copy_format}
                                                onChange={(e) => setData('copy_format', e.target.value)}
                                                className="w-full rounded-lg border border-outline-variant dark:border-slate-700 bg-surface dark:bg-slate-900 px-4 py-2.5 text-sm text-on-surface focus:ring-1 focus:ring-primary focus:outline-none"
                                                required
                                            >
                                                <option value="Mengambil Langsung">Mengambil Langsung</option>
                                                <option value="Kurir">Kurir</option>
                                                <option value="Pos">Pos</option>
                                                <option value="E-mail">E-mail</option>
                                            </select>
                                            <InputError message={errors.copy_format} />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Section 4: Upload & Tanda Tangan */}
                            <div className="space-y-5 border-t border-outline-variant dark:border-slate-800 pt-8">
                                <h3 className={sectionHeadClass}>Validasi Dokumen &amp; Tanda Tangan</h3>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div>
                                        <label htmlFor="identity_proof" className={labelClass}>
                                            Bukti Identitas Diri (KTP/SIM/Paspor) <span className="text-error">*</span>
                                        </label>
                                        <div className="relative cursor-pointer rounded-xl border-2 border-dashed border-outline-variant dark:border-slate-700 bg-surface dark:bg-slate-950/20 p-6 text-center transition-colors hover:border-primary">
                                            <input
                                                id="identity_proof"
                                                type="file"
                                                accept=".jpg,.jpeg,.png,.pdf"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0] || null;
                                                    setData('identity_proof', file);
                                                    setFileName(file ? file.name : '');
                                                }}
                                                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                                                required
                                            />
                                            <div className="flex flex-col items-center justify-center gap-2">
                                                <span className="material-symbols-outlined text-3xl text-on-surface-variant">upload_file</span>
                                                <p className="text-sm font-medium text-on-surface dark:text-slate-300">
                                                    {fileName || 'Pilih file Identitas Diri'}
                                                </p>
                                                <p className="text-xs text-on-surface-variant dark:text-slate-400">
                                                    Format: JPG, PNG, atau PDF (Maks. 2MB)
                                                </p>
                                            </div>
                                        </div>
                                        <InputError message={errors.identity_proof} />
                                    </div>

                                    <div>
                                        <label className={labelClass}>Tanda Tangan Pemohon <span className="text-error">*</span></label>
                                        <SignaturePad onChange={(url) => setData('signature', url)} />
                                        <InputError message={errors.signature} />
                                    </div>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="border-t border-outline-variant dark:border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                                <p className="text-xs text-on-surface-variant dark:text-slate-400 md:text-left text-center max-w-md">
                                    Dengan menekan tombol kirim, Anda menyatakan bahwa seluruh data yang diisi benar dan dapat dipertanggungjawabkan.
                                </p>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex items-center justify-center px-8 py-3 bg-secondary-container text-on-secondary-container font-label-md rounded-lg hover:brightness-110 transition-all font-bold active:scale-95 disabled:opacity-60 shrink-0"
                                >
                                    {processing ? (
                                        <>
                                            <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent inline-block"></span>
                                            Mengirimkan...
                                        </>
                                    ) : (
                                        <>
                                            Kirim Permohonan
                                            <span className="material-symbols-outlined ml-2 text-base">send</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
