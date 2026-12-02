import React, { useState } from 'react';
import { useForm, Head, Link } from '@inertiajs/react';
import { SignaturePad } from '@/components/signature-pad';
import InputError from '@/components/input-error';
import PublicLayout from '@/layouts/public-layout';

export default function CreateObjection() {
    const { data, setData, post, processing, errors } = useForm({
        request_reg_number: '',
        info_purpose: '',
        name: '',
        address: '',
        phone: '',
        email: '',
        occupation: '',
        proxy_name: '',
        proxy_address: '',
        proxy_phone: '',
        proxy_letter: null as File | null,
        reasons: [] as string[],
        case_position: '',
        signature: '',
    });

    const [fileName, setFileName] = useState('');
    const [hasProxy, setHasProxy] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/keberatan', { forceFormData: true });
    };

    const handleCheckboxChange = (code: string, checked: boolean) => {
        if (checked) {
            setData('reasons', [...data.reasons, code]);
        } else {
            setData('reasons', data.reasons.filter((r) => r !== code));
        }
    };

    const objectionReasonsList = [
        { code: 'a', label: 'a. Permohonan informasi ditolak' },
        { code: 'b', label: 'b. Informasi tidak berkala disediakan' },
        { code: 'c', label: 'c. Permintaan informasi tidak ditanggapi' },
        { code: 'd', label: 'd. Permintaan informasi ditanggapi tidak sebagaimana yang diminta' },
        { code: 'e', label: 'e. Permintaan informasi tidak dipenuhi' },
        { code: 'f', label: 'f. Biaya yang dikenakan terlalu tinggi' },
        { code: 'g', label: 'g. Informasi disampaikan melebihi jangka waktu yang ditentukan' },
    ];

    const inputClass = "w-full rounded-lg border border-outline-variant dark:border-slate-700 bg-surface dark:bg-slate-900 px-4 py-2.5 text-sm text-on-surface focus:ring-1 focus:ring-primary focus:outline-none placeholder:text-on-surface-variant/50";
    const textareaClass = "w-full rounded-lg border border-outline-variant dark:border-slate-700 bg-surface dark:bg-slate-900 px-4 py-2.5 text-sm text-on-surface focus:ring-1 focus:ring-primary focus:outline-none placeholder:text-on-surface-variant/50";
    const labelClass = "block text-sm font-semibold text-on-surface dark:text-slate-200 mb-1";
    const sectionHeadClass = "border-l-4 border-primary pl-3 font-headline-md text-primary mb-4";

    return (
        <PublicLayout>
            <Head title="Pernyataan Keberatan atas Permohonan Informasi" />

            {/* Hero */}
            <section className="bg-primary py-12 px-4 md:px-8">
                <div className="max-w-container-max mx-auto text-center">
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="material-symbols-outlined text-3xl text-white">gavel</span>
                    </div>
                    <h1 className="font-display-lg text-display-lg text-white mb-2">Pernyataan Keberatan Informasi</h1>
                    <p className="text-white/80 font-body-md max-w-2xl mx-auto">
                        Pengajuan keberatan atas penanganan permohonan informasi publik PPID Kabupaten Bulungan
                    </p>
                </div>
            </section>

            {/* Form Section */}
            <section className="py-section-gap px-margin-mobile md:px-margin-desktop">
                <div className="max-w-4xl mx-auto">

                    {/* Info Banner */}
                    <div className="bg-secondary-fixed dark:bg-slate-900/60 border border-outline-variant/50 dark:border-slate-800 rounded-xl p-5 mb-8 flex items-start gap-4">
                        <span className="material-symbols-outlined text-primary text-2xl mt-0.5">schedule</span>
                        <div className="text-sm text-on-surface-variant dark:text-slate-300">
                            <strong className="text-on-surface dark:text-slate-100 block mb-1">Informasi Penting</strong>
                            Tanggapan atas keberatan akan disampaikan paling lambat <strong>30 hari kerja</strong> sejak pengajuan diterima. 
                            Pastikan Anda memiliki nomor pendaftaran permohonan informasi sebelumnya.
                        </div>
                    </div>

                    {/* Form Card */}
                    <div className="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
                        <div className="border-b border-outline-variant dark:border-slate-800 px-8 py-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-secondary-fixed rounded-lg flex items-center justify-center text-secondary">
                                    <span className="material-symbols-outlined text-2xl">policy</span>
                                </div>
                                <div>
                                    <h2 className="font-headline-md text-headline-md text-primary">Formulir Keberatan Informasi Publik</h2>
                                    <p className="text-on-surface-variant text-sm mt-0.5">Lengkapi rincian alasan keberatan dan identitas Anda</p>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="p-8 space-y-10">

                            {/* Section A: Data Pengaju */}
                            <div className="space-y-5">
                                <h3 className={sectionHeadClass}>A. Informasi Pengaju Keberatan</h3>

                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                    <div>
                                        <label htmlFor="request_reg_number" className={labelClass}>
                                            Nomor Pendaftaran Permohonan Informasi <span className="text-error">*</span>
                                        </label>
                                        <input
                                            id="request_reg_number"
                                            value={data.request_reg_number}
                                            onChange={(e) => setData('request_reg_number', e.target.value)}
                                            placeholder="Contoh: PPID-xxxxxxxx"
                                            className={inputClass}
                                            required
                                        />
                                        <InputError message={errors.request_reg_number} />
                                    </div>
                                    <div>
                                        <label htmlFor="info_purpose" className={labelClass}>
                                            Tujuan Penggunaan Informasi <span className="text-error">*</span>
                                        </label>
                                        <input
                                            id="info_purpose"
                                            value={data.info_purpose}
                                            onChange={(e) => setData('info_purpose', e.target.value)}
                                            placeholder="Tuliskan tujuan penggunaan informasi..."
                                            className={inputClass}
                                            required
                                        />
                                        <InputError message={errors.info_purpose} />
                                    </div>
                                </div>

                                {/* Identitas Pemohon */}
                                <div className="border border-outline-variant dark:border-slate-700 rounded-xl p-5 space-y-4 bg-surface dark:bg-slate-950/20">
                                    <h4 className="text-sm font-bold text-on-surface dark:text-slate-300 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-base text-primary">person</span>
                                        Identitas Pemohon
                                    </h4>

                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <label htmlFor="name" className={labelClass}>Nama Lengkap <span className="text-error">*</span></label>
                                            <input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} placeholder="Nama sesuai tanda pengenal" className={inputClass} required />
                                            <InputError message={errors.name} />
                                        </div>
                                        <div>
                                            <label htmlFor="occupation" className={labelClass}>Pekerjaan <span className="text-error">*</span></label>
                                            <input id="occupation" value={data.occupation} onChange={(e) => setData('occupation', e.target.value)} placeholder="Pekerjaan Anda saat ini" className={inputClass} required />
                                            <InputError message={errors.occupation} />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <label htmlFor="email" className={labelClass}>Alamat E-mail <span className="text-error">*</span></label>
                                            <input id="email" type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} placeholder="nama@email.com" className={inputClass} required />
                                            <InputError message={errors.email} />
                                        </div>
                                        <div>
                                            <label htmlFor="phone" className={labelClass}>Nomor Telepon/HP <span className="text-error">*</span></label>
                                            <input id="phone" value={data.phone} onChange={(e) => setData('phone', e.target.value)} placeholder="Contoh: 08123456789" className={inputClass} required />
                                            <InputError message={errors.phone} />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="address" className={labelClass}>Alamat Lengkap <span className="text-error">*</span></label>
                                        <textarea id="address" value={data.address} onChange={(e) => setData('address', e.target.value)} rows={2} className={textareaClass} placeholder="Tuliskan alamat lengkap Anda..." required />
                                        <InputError message={errors.address} />
                                    </div>
                                </div>

                                {/* Proxy Section */}
                                <div className="border-t border-outline-variant dark:border-slate-800 pt-4">
                                    <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-outline-variant dark:border-slate-700 p-4 hover:border-primary transition-colors">
                                        <input
                                            type="checkbox"
                                            checked={hasProxy}
                                            onChange={(e) => {
                                                setHasProxy(e.target.checked);
                                                if (!e.target.checked) {
                                                    setData((d) => ({ ...d, proxy_name: '', proxy_address: '', proxy_phone: '', proxy_letter: null }));
                                                    setFileName('');
                                                }
                                            }}
                                            className="rounded accent-primary"
                                        />
                                        <div>
                                            <span className="text-sm font-semibold text-on-surface dark:text-slate-200">Menggunakan Penerima Kuasa (Dikuasakan)?</span>
                                            <p className="text-xs text-on-surface-variant dark:text-slate-400 mt-0.5">Centang jika pengajuan diwakili orang lain</p>
                                        </div>
                                    </label>

                                    {hasProxy && (
                                        <div className="mt-4 space-y-4 rounded-xl border border-outline-variant dark:border-slate-700 bg-surface dark:bg-slate-950/20 p-5">
                                            <h4 className="text-sm font-bold text-on-surface dark:text-slate-300 flex items-center gap-2">
                                                <span className="material-symbols-outlined text-base text-secondary">badge</span>
                                                Identitas Penerima Kuasa
                                            </h4>

                                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                                <div>
                                                    <label htmlFor="proxy_name" className={labelClass}>Nama Kuasa <span className="text-error">*</span></label>
                                                    <input id="proxy_name" value={data.proxy_name} onChange={(e) => setData('proxy_name', e.target.value)} placeholder="Nama lengkap kuasa" className={inputClass} required={hasProxy} />
                                                    <InputError message={errors.proxy_name} />
                                                </div>
                                                <div>
                                                    <label htmlFor="proxy_phone" className={labelClass}>No. Telepon Kuasa <span className="text-error">*</span></label>
                                                    <input id="proxy_phone" value={data.proxy_phone} onChange={(e) => setData('proxy_phone', e.target.value)} placeholder="Contoh: 0812345678" className={inputClass} required={hasProxy} />
                                                    <InputError message={errors.proxy_phone} />
                                                </div>
                                            </div>

                                            <div>
                                                <label htmlFor="proxy_address" className={labelClass}>Alamat Kuasa <span className="text-error">*</span></label>
                                                <textarea id="proxy_address" value={data.proxy_address} onChange={(e) => setData('proxy_address', e.target.value)} rows={2} className={textareaClass} placeholder="Alamat lengkap penerima kuasa..." required={hasProxy} />
                                                <InputError message={errors.proxy_address} />
                                            </div>

                                            <div>
                                                <label htmlFor="proxy_letter" className={labelClass}>Unggah Surat Kuasa <span className="text-error">*</span></label>
                                                <div className="relative cursor-pointer rounded-xl border-2 border-dashed border-outline-variant dark:border-slate-700 bg-surface p-5 text-center hover:border-primary transition-colors">
                                                    <input
                                                        id="proxy_letter"
                                                        type="file"
                                                        accept=".jpg,.jpeg,.png,.pdf"
                                                        onChange={(e) => {
                                                            const file = e.target.files?.[0] || null;
                                                            setData('proxy_letter', file);
                                                            setFileName(file ? file.name : '');
                                                        }}
                                                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                                                        required={hasProxy}
                                                    />
                                                    <span className="material-symbols-outlined text-2xl text-on-surface-variant">upload_file</span>
                                                    <p className="text-xs font-semibold text-on-surface dark:text-slate-300 mt-1">{fileName || 'Pilih berkas Surat Kuasa'}</p>
                                                    <p className="text-[10px] text-on-surface-variant">JPG, PNG, atau PDF (Maks. 2MB)</p>
                                                </div>
                                                <InputError message={errors.proxy_letter} />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Section B: Alasan */}
                            <div className="space-y-4 border-t border-outline-variant dark:border-slate-800 pt-8">
                                <h3 className={sectionHeadClass}>B. Alasan Pengajuan Keberatan</h3>
                                <p className="text-xs text-on-surface-variant">Pilih satu atau lebih alasan yang sah sesuai pengajuan Anda.</p>

                                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                    {objectionReasonsList.map((item) => (
                                        <label
                                            key={item.code}
                                            className="flex cursor-pointer items-start gap-3 rounded-lg border border-outline-variant dark:border-slate-700 p-4 hover:border-primary transition-colors hover:bg-primary-fixed/30 dark:hover:bg-slate-800/50"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={data.reasons.includes(item.code)}
                                                onChange={(e) => handleCheckboxChange(item.code, e.target.checked)}
                                                className="mt-0.5 rounded accent-primary"
                                            />
                                            <span className="text-sm text-on-surface dark:text-slate-300 leading-normal">{item.label}</span>
                                        </label>
                                    ))}
                                </div>
                                <InputError message={errors.reasons} />
                            </div>

                            {/* Section C: Kasus Posisi */}
                            <div className="space-y-4 border-t border-outline-variant dark:border-slate-800 pt-8">
                                <h3 className={sectionHeadClass}>C. Kasus Posisi</h3>
                                <div>
                                    <label htmlFor="case_position" className={labelClass}>Kronologi / Penjelasan Masalah <span className="text-error">*</span></label>
                                    <textarea
                                        id="case_position"
                                        value={data.case_position}
                                        onChange={(e) => setData('case_position', e.target.value)}
                                        rows={5}
                                        className={textareaClass}
                                        placeholder="Tuliskan kasus posisi atau penjelasan konkret mengenai alasan keberatan yang Anda ajukan..."
                                        required
                                    />
                                    <InputError message={errors.case_position} />
                                </div>
                            </div>

                            {/* Section D: Tanda Tangan */}
                            <div className="space-y-4 border-t border-outline-variant dark:border-slate-800 pt-8">
                                <h3 className={sectionHeadClass}>D. Tanggapan &amp; Tanda Tangan</h3>

                                <div className="rounded-xl border border-outline-variant dark:border-amber-900/30 bg-secondary-fixed/30 dark:bg-amber-950/15 p-4 text-xs leading-relaxed text-on-surface-variant dark:text-amber-400 flex items-start gap-3">
                                    <span className="material-symbols-outlined text-secondary text-base mt-0.5 shrink-0">schedule</span>
                                    Tanggapan atas keberatan permohonan informasi publik akan disampaikan dalam jangka waktu paling lambat <strong>30 (tiga puluh) hari kerja</strong> sejak diterimanya keberatan.
                                </div>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="flex flex-col justify-center text-sm text-on-surface-variant dark:text-slate-400 space-y-2">
                                        <p>Dengan membubuhkan tanda tangan secara digital, Anda menyetujui pernyataan keberatan ini dengan benar dan sadar.</p>
                                        <p className="text-xs">Tanda tangan digunakan sebagai bukti pengajuan keberatan yang sah.</p>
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
                                    Pastikan data di atas sudah benar sebelum menekan tombol Kirim.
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
                                            Kirim Keberatan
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
