import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SignaturePad } from '@/components/signature-pad';
import { ArrowLeft, Save } from 'lucide-react';
import InputError from '@/components/input-error';
import { toast } from 'sonner';

interface UserDetails {
    id: number;
    name: string;
    email: string;
    role: string;
    opd: string | null;
    opd_id: number | null;
    nip: string | null;
    jabatan: string | null;
    signature_url: string | null;
}

interface OpdOption {
    id: number;
    name: string;
    singkatan: string | null;
}

export default function UserEdit({ userDetails, opdList = [] }: { userDetails: UserDetails; opdList?: OpdOption[] }) {
    const { data, setData, put, processing, errors } = useForm({
        name: userDetails.name,
        email: userDetails.email,
        password: '',
        role: userDetails.role,
        opd_id: userDetails.opd_id || '',
        nip: userDetails.nip || '',
        jabatan: userDetails.jabatan || '',
        signature: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        put(`/admin/users/${userDetails.id}`, {
            onSuccess: () => toast.success('Profil pengguna berhasil diperbarui'),
        });
    };

    return (
        <>
            <Head title={`Edit Pengguna - ${userDetails.name}`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header Section */}
                <div className="flex items-center gap-3">
                    <Link href="/admin/users">
                        <Button size="icon" variant="outline" className="h-9 w-9">
                            <ArrowLeft className="w-4 h-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            Edit Pengguna: {userDetails.name}
                        </h1>
                        <p className="text-xs text-neutral-500">
                            Perbarui kredensial akun, instansi OPD, data NIP, Jabatan, atau Tanda Tangan.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* Left & Middle Column: Core Info Form */}
                        <div className="lg:col-span-2 space-y-6">
                            <Card className="border border-neutral-200 dark:border-neutral-800">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold">Informasi Akun</CardTitle>
                                    <CardDescription>Ubah detail nama, email, atau buat password baru.</CardDescription>
                                </CardHeader>
                                <CardContent className="p-6 space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Nama Lengkap</Label>
                                            <Input
                                                id="name"
                                                value={data.name}
                                                onChange={e => setData('name', e.target.value)}
                                                required
                                            />
                                            <InputError message={errors.name} />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="email">Alamat E-mail</Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                value={data.email}
                                                onChange={e => setData('email', e.target.value)}
                                                required
                                            />
                                            <InputError message={errors.email} />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="password">Password Baru</Label>
                                        <Input
                                            id="password"
                                            type="password"
                                            value={data.password}
                                            onChange={e => setData('password', e.target.value)}
                                            placeholder="Kosongkan jika tidak ingin mengubah password"
                                        />
                                        <InputError message={errors.password} />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border border-neutral-200 dark:border-neutral-800">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold">Profil Kepegawaian</CardTitle>
                                    <CardDescription>Ubah data instansi OPD, NIP, atau Jabatan.</CardDescription>
                                </CardHeader>
                                <CardContent className="p-6 space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="nip">NIP (Nomor Induk Pegawai)</Label>
                                            <Input
                                                id="nip"
                                                value={data.nip}
                                                onChange={e => setData('nip', e.target.value)}
                                                placeholder="Contoh: 199607152026031001"
                                            />
                                            <InputError message={errors.nip} />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="jabatan">Jabatan</Label>
                                            <Input
                                                id="jabatan"
                                                value={data.jabatan}
                                                onChange={e => setData('jabatan', e.target.value)}
                                                placeholder="Contoh: Petugas Komunikasi, Kasi Dokumentasi, dll"
                                            />
                                            <InputError message={errors.jabatan} />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="opd_id">Organisasi Perangkat Daerah (OPD)</Label>
                                        {data.role === 'opd' ? (
                                            <>
                                                <select
                                                    id="opd_id"
                                                    value={data.opd_id}
                                                    onChange={e => setData('opd_id', e.target.value)}
                                                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none dark:bg-slate-900 dark:border-neutral-800"
                                                    required
                                                >
                                                    <option value="">-- Pilih OPD --</option>
                                                    {opdList.map(opd => (
                                                        <option key={opd.id} value={opd.id}>
                                                            {opd.name} {opd.singkatan ? `(${opd.singkatan})` : ''}
                                                        </option>
                                                    ))}
                                                </select>
                                                <InputError message={errors.opd_id} />
                                            </>
                                        ) : (
                                            <div className="p-3 bg-neutral-50 dark:bg-neutral-900 rounded-md border border-neutral-200 dark:border-neutral-800 font-semibold text-sm text-neutral-600 dark:text-neutral-400">
                                                PPID Utama (Otomatis untuk Admin/Super Admin)
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right Column: Role selection & Signature Pad */}
                        <div className="space-y-6">
                            {/* Role selection */}
                            <Card className="border border-neutral-200 dark:border-neutral-800 shadow-sm">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold text-blue-600 dark:text-blue-400">
                                        Otoritas & Hak Akses
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-6 space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="role">Tingkatan User / Role</Label>
                                        <select
                                            id="role"
                                            value={data.role}
                                            onChange={e => setData('role', e.target.value)}
                                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm focus-visible:outline-none dark:bg-slate-900 dark:border-neutral-800 font-bold"
                                        >
                                            <option value="opd">Penghubung OPD (OPD)</option>
                                            <option value="admin">Admin PPID (Admin)</option>
                                            <option value="super_admin">Super Admin PPID (Super Admin)</option>
                                        </select>
                                        <InputError message={errors.role} />
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Signature selection and drawing */}
                            <Card className="border border-neutral-200 dark:border-neutral-800 shadow-sm">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold">Tanda Tangan</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 space-y-4">
                                    {userDetails.signature_url && (
                                        <div className="space-y-1.5">
                                            <span className="text-xs text-neutral-400 font-semibold block">Tanda Tangan Terdaftar Saat Ini:</span>
                                            <div className="border border-neutral-200 dark:border-neutral-800 rounded bg-white p-2 flex justify-center max-w-[160px]">
                                                <img
                                                    src={userDetails.signature_url}
                                                    alt="Tanda Tangan Saat Ini"
                                                    className="h-16 w-auto object-contain"
                                                />
                                            </div>
                                        </div>
                                    )}
                                    <div className="space-y-1.5">
                                        <span className="text-xs text-neutral-400 font-semibold block">Ganti Tanda Tangan:</span>
                                        <SignaturePad onChange={url => setData('signature', url)} />
                                        <InputError message={errors.signature} />
                                    </div>
                                </CardContent>
                                <CardFooter className="border-t border-neutral-100 dark:border-neutral-800 p-6 flex gap-3">
                                    <Link href="/admin/users" className="flex-1">
                                        <Button type="button" variant="outline" className="w-full font-semibold">
                                            Batal
                                        </Button>
                                    </Link>
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold inline-flex items-center justify-center gap-1.5"
                                    >
                                        <Save className="w-4 h-4" />
                                        Simpan
                                    </Button>
                                </CardFooter>
                            </Card>
                        </div>

                    </div>
                </form>

            </div>
        </>
    );
}

UserEdit.layout = {
    breadcrumbs: [
        {
            title: 'Manajemen Pengguna',
            href: '/admin/users',
        },
        {
            title: 'Edit Pengguna',
            href: '',
        },
    ],
};
