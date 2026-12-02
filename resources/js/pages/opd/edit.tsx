import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Save, Building2 } from 'lucide-react';
import InputError from '@/components/input-error';
import { toast } from 'sonner';

interface Opd {
    id: number;
    name: string;
    singkatan: string | null;
}

export default function OpdEdit({ opd }: { opd: Opd }) {
    const { data, setData, put, processing, errors } = useForm({
        name: opd.name,
        singkatan: opd.singkatan || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/admin/opds/${opd.id}`, {
            onSuccess: () => toast.success('Data OPD berhasil diperbarui'),
        });
    };

    return (
        <>
            <Head title="Edit OPD - Admin PPID" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header Section */}
                <div className="flex items-center gap-3">
                    <Link href="/admin/opds">
                        <Button size="icon" variant="outline" className="h-9 w-9">
                            <ArrowLeft className="w-4 h-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <Building2 className="w-5 h-5 text-blue-600" />
                            Edit Data OPD
                        </h1>
                        <p className="text-xs text-neutral-500">
                            Perbarui detail nama atau singkatan Organisasi Perangkat Daerah.
                        </p>
                    </div>
                </div>

                <div className="max-w-2xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Card className="border border-neutral-200 dark:border-neutral-800">
                            <CardHeader className="border-b border-neutral-100 dark:border-neutral-800">
                                <CardTitle className="text-base font-bold">Informasi OPD</CardTitle>
                                <CardDescription>Masukkan nama resmi OPD beserta singkatan atau nama pendeknya.</CardDescription>
                            </CardHeader>
                            <CardContent className="p-6 space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Nama Lengkap OPD</Label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={e => setData('name', e.target.value)}
                                        placeholder="Contoh: Dinas Kesehatan"
                                        required
                                    />
                                    <InputError message={errors.name} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="singkatan">Singkatan OPD</Label>
                                    <Input
                                        id="singkatan"
                                        value={data.singkatan}
                                        onChange={e => setData('singkatan', e.target.value)}
                                        placeholder="Contoh: Dinkes"
                                    />
                                    <InputError message={errors.singkatan} />
                                </div>
                            </CardContent>
                            <CardFooter className="border-t border-neutral-100 dark:border-neutral-800 p-6 flex justify-end gap-3">
                                <Link href="/admin/opds">
                                    <Button type="button" variant="outline" className="font-semibold">
                                        Batal
                                    </Button>
                                </Link>
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold inline-flex items-center gap-1.5"
                                >
                                    <Save className="w-4 h-4" />
                                    Simpan
                                </Button>
                            </CardFooter>
                        </Card>
                    </form>
                </div>
            </div>
        </>
    );
}

OpdEdit.layout = {
    breadcrumbs: [
        {
            title: 'Kelola OPD',
            href: '/admin/opds',
        },
        {
            title: 'Edit OPD',
            href: '',
        },
    ],
};
