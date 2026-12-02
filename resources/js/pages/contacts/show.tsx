import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Trash2, User, Mail, Phone, Calendar } from 'lucide-react';
import { toast } from 'sonner';

interface ContactMessage {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    subject: string;
    message: string;
    is_read: boolean;
    created_at: string;
}

export default function ContactShow({ contact }: { contact: ContactMessage }) {
    const handleDelete = () => {
        if (confirm(`Apakah Anda yakin ingin menghapus pesan dari "${contact.name}"?`)) {
            router.delete(`/admin/contacts/${contact.id}`, {
                onSuccess: () => toast.success('Pesan kontak berhasil dihapus'),
            });
        }
    };

    return (
        <>
            <Head title={`Pesan: ${contact.subject}`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <Link href="/admin/contacts">
                            <Button variant="outline" size="icon" className="h-9 w-9">
                                <ArrowLeft className="w-4 h-4" />
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                                Detail Pesan Masuk
                            </h1>
                            <p className="text-xs text-neutral-500">
                                Dari formulir Kontak Kami PPID Kabupaten Bulungan
                            </p>
                        </div>
                    </div>
                    
                    <div>
                        <Button 
                            variant="destructive" 
                            className="inline-flex items-center gap-2"
                            onClick={handleDelete}
                        >
                            <Trash2 className="w-4 h-4" />
                            Hapus Pesan
                        </Button>
                    </div>
                </div>

                {/* Message Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    
                    {/* Left Column: Metadata */}
                    <div className="lg:col-span-4 space-y-6">
                        <Card className="border border-neutral-200 dark:border-neutral-800">
                            <CardContent className="p-6 space-y-5">
                                <h3 className="font-bold text-sm text-neutral-400 uppercase tracking-wider">
                                    Informasi Pengirim
                                </h3>
                                
                                <div className="space-y-4">
                                    {/* Name */}
                                    <div className="flex gap-3">
                                        <User className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                        <div>
                                            <span className="block text-xs text-neutral-400 font-semibold">Nama Lengkap</span>
                                            <span className="text-sm font-semibold text-neutral-800 dark:text-neutral-250">
                                                {contact.name}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div className="flex gap-3">
                                        <Mail className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                        <div>
                                            <span className="block text-xs text-neutral-400 font-semibold">Alamat E-mail</span>
                                            <a 
                                                href={`mailto:${contact.email}`} 
                                                className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline break-all"
                                            >
                                                {contact.email}
                                            </a>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="flex gap-3">
                                        <Phone className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                        <div>
                                            <span className="block text-xs text-neutral-400 font-semibold">Nomor Telepon</span>
                                            <span className="text-sm font-semibold text-neutral-800 dark:text-neutral-250">
                                                {contact.phone || <em className="text-neutral-400 text-xs">Tidak ada telepon</em>}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Date */}
                                    <div className="flex gap-3">
                                        <Calendar className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                        <div>
                                            <span className="block text-xs text-neutral-400 font-semibold">Tanggal Kirim</span>
                                            <span className="text-sm font-semibold text-neutral-800 dark:text-neutral-250">
                                                {new Date(contact.created_at).toLocaleString('id-ID', {
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                    timeZoneName: 'short'
                                                })}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column: Message details */}
                    <div className="lg:col-span-8">
                        <Card className="border border-neutral-200 dark:border-neutral-800 h-full">
                            <CardContent className="p-6 md:p-8 space-y-6">
                                <div>
                                    <span className="block text-xs text-neutral-400 uppercase tracking-wider font-semibold mb-1">
                                        Subjek Pesan
                                    </span>
                                    <h2 className="text-xl font-bold text-neutral-900 dark:text-white leading-tight">
                                        {contact.subject}
                                    </h2>
                                </div>

                                <hr className="border-neutral-100 dark:border-neutral-800" />

                                <div>
                                    <span className="block text-xs text-neutral-400 uppercase tracking-wider font-semibold mb-3">
                                        Isi Pesan
                                    </span>
                                    <div className="bg-neutral-50 dark:bg-neutral-950/40 p-6 rounded-xl border border-neutral-200/50 dark:border-neutral-800/80 text-sm md:text-base text-neutral-800 dark:text-neutral-200 leading-relaxed whitespace-pre-wrap font-medium">
                                        {contact.message}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                </div>
            </div>
        </>
    );
}

ContactShow.layout = {
    breadcrumbs: [
        {
            title: 'Manajemen Kontak Kami',
            href: '/admin/contacts',
        },
        {
            title: 'Detail Pesan',
            href: '#',
        },
    ],
};
