import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Search,
    Edit2,
    Trash2,
    PlusCircle,
    ChevronLeft,
    ChevronRight,
    UserCheck,
    UserX,
    FileText,
} from 'lucide-react';
import { toast } from 'sonner';

interface UserItem {
    id: number;
    name: string;
    email: string;
    role: string;
    opd: string | null;
    nip: string | null;
    jabatan: string | null;
    signature_url: string | null;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedUsers {
    data: UserItem[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    total: number;
    per_page: number;
}

interface Filters {
    search?: string;
    role?: string;
}

export default function UsersIndex({
    users,
    filters,
}: {
    users: PaginatedUsers;
    filters: Filters;
}) {
    const { flash, auth } = usePage().props as any;
    const [search, setSearch] = useState(filters.search || '');
    const [roleFilter, setRoleFilter] = useState(filters.role || '');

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
            '/admin/users',
            { search, role: roleFilter },
            { preserveState: true }
        );
    };

    const handleRoleFilterChange = (role: string) => {
        setRoleFilter(role);
        router.get(
            '/admin/users',
            { search, role },
            { preserveState: true }
        );
    };

    const handleDelete = (id: number, name: string) => {
        if (id === auth.user.id) {
            toast.error('Anda tidak dapat menghapus akun Anda sendiri.');
            return;
        }

        if (confirm(`Apakah Anda yakin ingin menghapus pengguna "${name}"?`)) {
            router.delete(`/admin/users/${id}`, {
                onSuccess: () => toast.success(`Pengguna "${name}" berhasil dihapus`),
            });
        }
    };

    const getRoleBadgeClass = (role: string) => {
        switch (role) {
            case 'super_admin':
                return 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-400 dark:border-purple-800';
            case 'admin':
                return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800';
            case 'opd':
                return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800';
            default:
                return 'bg-slate-50 text-slate-700 border-slate-200';
        }
    };

    const getRoleLabel = (role: string) => {
        switch (role) {
            case 'super_admin': return 'Super Admin';
            case 'admin': return 'Admin';
            case 'opd': return 'Penghubung OPD';
            default: return role;
        }
    };

    return (
        <>
            <Head title="Manajemen Pengguna PPID" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            Manajemen Pengguna
                        </h1>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Kelola data akun pengguna, role/tingkatan, OPD, NIP, Jabatan, dan Tanda Tangan Petugas.
                        </p>
                    </div>
                    
                    <div>
                        <Link href="/admin/users/create" prefetch>
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium inline-flex items-center gap-2">
                                <PlusCircle className="w-4 h-4" />
                                Tambah Pengguna Baru
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Filter and Search Panel */}
                <Card className="border border-neutral-200 dark:border-neutral-800">
                    <CardContent className="p-4">
                        <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-4 items-center justify-between">
                            <div className="flex-1 w-full relative">
                                <Search className="absolute left-3 top-3.5 w-4 h-4 text-neutral-400" />
                                <Input
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Cari berdasarkan nama, email, NIP, atau OPD..."
                                    className="pl-9 h-11"
                                />
                            </div>
                            
                            <div className="flex w-full md:w-auto gap-4 items-center">
                                <div className="flex-1 md:flex-initial">
                                    <select
                                        value={roleFilter}
                                        onChange={e => handleRoleFilterChange(e.target.value)}
                                        className="h-11 w-full md:w-48 rounded-md border border-neutral-200 bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none dark:border-neutral-850 dark:bg-neutral-900"
                                    >
                                        <option value="">Semua Tingkatan</option>
                                        <option value="super_admin">Super Admin</option>
                                        <option value="admin">Admin</option>
                                        <option value="opd">Penghubung OPD</option>
                                    </select>
                                </div>

                                <Button type="submit" className="h-11 px-5">
                                    Cari
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* Users Table */}
                <Card className="border border-neutral-200 dark:border-neutral-800 flex-1 flex flex-col justify-between overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-neutral-50 dark:bg-neutral-950 text-neutral-500 uppercase tracking-wider text-xs border-b border-neutral-200 dark:border-neutral-800 font-bold">
                                <tr>
                                    <th className="px-6 py-4">Nama & E-mail</th>
                                    <th className="px-6 py-4">NIP / Jabatan</th>
                                    <th className="px-6 py-4">OPD</th>
                                    <th className="px-6 py-4 text-center">Tingkatan</th>
                                    <th className="px-6 py-4 text-center">Tanda Tangan</th>
                                    <th className="px-6 py-4 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                {users.data.length > 0 ? (
                                    users.data.map(userItem => (
                                        <tr key={userItem.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-semibold text-neutral-800 dark:text-neutral-200 flex items-center gap-1.5">
                                                    {userItem.name}
                                                    {userItem.id === auth.user.id && (
                                                        <Badge variant="outline" className="text-[10px] px-1 py-0 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400">
                                                            Anda
                                                        </Badge>
                                                    )}
                                                </div>
                                                <div className="text-xs text-neutral-400">{userItem.email}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {userItem.nip ? (
                                                    <>
                                                        <div className="font-medium text-neutral-700 dark:text-neutral-300 text-xs">NIP. {userItem.nip}</div>
                                                        <div className="text-xs text-neutral-400">{userItem.jabatan || '-'}</div>
                                                    </>
                                                ) : (
                                                    <span className="text-xs text-neutral-400 italic">Bukan Pegawai (N/A)</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                                                {userItem.opd || '-'}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <Badge className={`border text-xs px-2 py-0.5 font-medium rounded-full ${getRoleBadgeClass(userItem.role)}`}>
                                                    {getRoleLabel(userItem.role)}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                {userItem.signature_url ? (
                                                    <div className="inline-block border border-neutral-200 dark:border-neutral-800 bg-white p-1 rounded max-w-[80px]">
                                                        <img
                                                            src={userItem.signature_url}
                                                            alt="TTD"
                                                            className="h-8 w-auto object-contain mx-auto"
                                                        />
                                                    </div>
                                                ) : (
                                                    <span className="text-xs text-neutral-400 italic">Tidak ada</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link href={`/admin/users/${userItem.id}/edit`} title="Edit Pengguna">
                                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-neutral-500 hover:text-amber-600">
                                                            <Edit2 className="w-4 h-4" />
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="h-8 w-8 text-neutral-500 hover:text-red-600 disabled:opacity-30 disabled:pointer-events-none"
                                                        onClick={() => handleDelete(userItem.id, userItem.name)}
                                                        disabled={userItem.id === auth.user.id}
                                                        title="Hapus Pengguna"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-neutral-400 dark:text-neutral-500">
                                            Tidak ditemukan data pengguna.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {users.links.length > 3 && (
                        <div className="bg-neutral-50 dark:bg-neutral-950 px-6 py-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                            <span className="text-xs text-neutral-500">
                                Menampilkan {users.data.length} dari {users.total} pengguna
                            </span>
                            <div className="flex items-center gap-1">
                                {users.links.map((link, idx) => {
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

UsersIndex.layout = {
    breadcrumbs: [
        {
            title: 'Manajemen Pengguna',
            href: '/admin/users',
        },
    ],
};
