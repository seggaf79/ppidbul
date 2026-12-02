import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { login } from '@/routes';

export default function Register() {
    return (
        <>
            <Head title="Pendaftaran Dinonaktifkan" />
            <div className="flex flex-col gap-4 text-center">
                <p className="text-sm text-muted-foreground">
                    Fasilitas pendaftaran mandiri dinonaktifkan. Silakan hubungi administrator PPID Utama untuk mendapatkan akun petugas.
                </p>
                <Link href={login()}>
                    <Button className="w-full">
                        Kembali ke Halaman Login
                    </Button>
                </Link>
            </div>
        </>
    );
}

Register.layout = {
    title: 'Pendaftaran Dinonaktifkan',
    description: 'Fasilitas pendaftaran mandiri dinonaktifkan.',
};
