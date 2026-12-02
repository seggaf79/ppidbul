import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SignaturePad } from '@/components/signature-pad';
import { ArrowLeft, Save, UserPlus } from 'lucide-react';
import InputError from '@/components/input-error';
import { toast } from 'sonner';

interface OpdOption {
    id: number;
    name: string;
    singkatan: string | null;
}

export default function UserCreate({ opdList = [] }: { opdList?: OpdOption[] }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        role: 'opd',
        opd_id: '',
        nip: '',
        jabatan: '',
        signature: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        post('/admin/users', {
            onSuccess: () => toast.success('Pengguna berhasil ditambahkan'),
        });
    };

    return (
        <>
            <Head title="Tambah Pengguna Baru" />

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
                            Tambah Pengguna Baru
                        </h1>
                        <p className="text-xs text-neutral-500">
                            Daftarkan akun petugas PPID atau Penghubung OPD baru.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* Column Left & Middle: Core Fields */}
                        <div className="lg:col-span-2 space-y-6">
                            <Card className="border border-neutral-200 dark:border-neutral-800">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold">Informasi Akun</CardTitle>
                                    <CardDescription>Masukkan detail nama, email, dan password login.</CardDescription>
                                </CardHeader>
                                <CardContent className="p-6 space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Nama Lengkap</Label>
                                            <Input
                                                id="name"
                                                value={data.name}
                                                onChange={e => setData('name', e.target.value)}
                                                placeholder="Nama lengkap user"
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
                                                placeholder="nama@domain.com"
                                                required
                                            />
                                            <InputError message={errors.email} />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="password">Password</Label>
                                        <Input
                                            id="password"
                                            type="password"
                                            value={data.password}
                                            onChange={e => setData('password', e.target.value)}
                                            placeholder="Minimal 8 karakter"
                                            required
                                        />
                                        <InputError message={errors.password} />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border border-neutral-200 dark:border-neutral-800">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold">Profil Kepegawaian</CardTitle>
                                    <CardDescription>Lengkapi data NIP, Jabatan, dan Instansi/OPD.</CardDescription>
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
                                                placeholder="Contoh: Staf Dokumentasi, Kepala Seksi, dll"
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

                        {/* Column Right: Role selection & Signature */}
                        <div className="space-y-6">
                            
                            {/* Role selection card */}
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

                            {/* Signature pad card */}
                            <Card className="border border-neutral-200 dark:border-neutral-800 shadow-sm">
                                <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                    <CardTitle className="text-base font-bold">Tanda Tangan Petugas</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4">
                                    <SignaturePad onChange={url => setData('signature', url)} />
                                    <InputError message={errors.signature} />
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

UserCreate.layout = {
    breadcrumbs: [
        {
            title: 'Manajemen Pengguna',
            href: '/admin/users',
        },
        {
            title: 'Tambah Pengguna',
            href: '',
        },
    ],
};
