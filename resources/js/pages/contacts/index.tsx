import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Search,
    Eye,
    Trash2,
    Mail,
    ChevronLeft,
    ChevronRight,
    Inbox
} from 'lucide-react';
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

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedContacts {
    data: ContactMessage[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    total: number;
    per_page: number;
}

interface Filters {
    search?: string;
    status?: string;
}

export default function ContactsIndex({
    contacts,
    filters,
}: {
    contacts: PaginatedContacts;
    filters: Filters;
}) {
    const { flash } = usePage().props as any;
    const [search, setSearch] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || '');

    React.useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/admin/contacts',
            { search, status: statusFilter },
            { preserveState: true }
        );
    };

    const handleStatusFilterChange = (status: string) => {
        setStatusFilter(status);
        router.get(
            '/admin/contacts',
            { search, status },
            { preserveState: true }
        );
    };

    const handleDelete = (id: number, name: string, subject: string) => {
        if (confirm(`Apakah Anda yakin ingin menghapus pesan dari "${name}" dengan subjek "${subject}"?`)) {
            router.delete(`/admin/contacts/${id}`, {
                onSuccess: () => toast.success('Pesan kontak berhasil dihapus'),
            });
        }
    };

    const getStatusBadgeClass = (isRead: boolean) => {
        return isRead
            ? 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-neutral-850 dark:text-slate-400 dark:border-neutral-800'
            : 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800';
    };

    return (
        <>
            <Head title="Manajemen Kontak Kami" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <Mail className="w-6 h-6 text-blue-500" />
                            Manajemen Kontak Kami
                        </h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Lihat dan kelola seluruh pesan masuk yang dikirim oleh publik melalui formulir Kontak Kami.
                        </p>
                    </div>
                </div>

                {/* Filter and Search */}
                <Card className="border border-neutral-200 dark:border-neutral-800">
                    <CardContent className="p-4">
                        <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-4 items-center justify-between">
                            <div className="flex-1 w-full relative">
                                <Search className="absolute left-3 top-3.5 w-4 h-4 text-neutral-400" />
                                <Input
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Cari berdasarkan nama, email, subjek, atau isi pesan..."
                                    className="pl-9 h-11"
                                />
                            </div>
                            
                            <div className="flex w-full md:w-auto gap-4 items-center">
                                <div className="flex-1 md:flex-initial">
                                    <select
                                        value={statusFilter}
                                        onChange={e => handleStatusFilterChange(e.target.value)}
                                        className="h-11 w-full md:w-48 rounded-md border border-neutral-200 bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none dark:border-neutral-850 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200"
                                    >
                                        <option value="">Semua Status</option>
                                        <option value="unread">Belum Dibaca (Unread)</option>
                                        <option value="read">Sudah Dibaca (Read)</option>
                                    </select>
                                </div>

                                <Button type="submit" className="h-11 px-5">
                                    Cari
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* Table */}
                <Card className="border border-neutral-200 dark:border-neutral-800 flex-1 flex flex-col justify-between overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-neutral-50 dark:bg-neutral-950 text-neutral-500 uppercase tracking-wider text-xs border-b border-neutral-200 dark:border-neutral-800 font-bold">
                                <tr>
                                    <th className="px-6 py-4" style={{ width: '20%' }}>Pengirim</th>
                                    <th className="px-6 py-4" style={{ width: '40%' }}>Subjek & Pesan</th>
                                    <th className="px-6 py-4 text-center" style={{ width: '15%' }}>Status</th>
                                    <th className="px-6 py-4 text-center" style={{ width: '15%' }}>Tanggal Masuk</th>
                                    <th className="px-6 py-4 text-right" style={{ width: '10%' }}>Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                {contacts.data.length > 0 ? (
                                    contacts.data.map(message => (
                                        <tr key={message.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-semibold text-neutral-850 dark:text-neutral-100">
                                                    {message.name}
                                                </div>
                                                <div className="text-xs text-neutral-400 font-mono">
                                                    {message.email}
                                                </div>
                                                {message.phone && (
                                                    <div className="text-xs text-neutral-400 font-mono">
                                                        {message.phone}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="font-semibold text-neutral-800 dark:text-neutral-200 max-w-md truncate">
                                                    {message.subject}
                                                </div>
                                                <div className="text-xs text-neutral-400 max-w-md truncate">
                                                    {message.message}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <Badge className={`border text-xs px-2.5 py-0.5 font-medium rounded-full ${getStatusBadgeClass(message.is_read)}`}>
                                                    {message.is_read ? 'Sudah Dibaca' : 'Belum Dibaca'}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-center text-xs text-neutral-400 font-medium">
                                                {new Date(message.created_at).toLocaleString('id-ID', {
                                                    day: 'numeric',
                                                    month: 'short',
                                                    year: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link href={`/admin/contacts/${message.id}`} title="Lihat Detail Pesan">
                                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-neutral-500 hover:text-blue-600">
                                                            <Eye className="w-4 h-4" />
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="h-8 w-8 text-neutral-500 hover:text-red-600"
                                                        onClick={() => handleDelete(message.id, message.name, message.subject)}
                                                        title="Hapus Pesan"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-neutral-400 dark:text-neutral-500 italic">
                                            Tidak ditemukan pesan masuk.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {contacts.links.length > 3 && (
                        <div className="bg-neutral-50 dark:bg-neutral-950 px-6 py-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                            <span className="text-xs text-neutral-500">
                                Menampilkan {contacts.data.length} dari {contacts.total} pesan masuk
                            </span>
                            <div className="flex items-center gap-1">
                                {contacts.links.map((link, idx) => {
                                    const isPrev = link.label.includes('Previous');
                                    const isNext = link.label.includes('Next');
                                    
                                    if (!link.url) return null;

                                    return (
                                        <Link
                                            key={idx}
                                            href={link.url}
                                            className={`h-8 min-w-[32px] px-2.5 rounded flex items-center justify-center text-xs font-semibold border transition-all ${
                                                link.active
                                                    ? 'bg-blue-600 border-blue-600 text-white'
                                                    : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-850'
                                            }`}
                                        >
                                            {isPrev ? <ChevronLeft className="w-4 h-4" /> : isNext ? <ChevronRight className="w-4 h-4" /> : link.label}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </>
    );
}

ContactsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Manajemen Kontak Kami',
            href: '/admin/contacts',
        },
    ],
};
