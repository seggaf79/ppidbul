import { Link, usePage } from '@inertiajs/react';
import { BookOpen, FolderGit2, LayoutGrid, FileText, Users, AlertCircle, HelpCircle, Newspaper, Menu, Image, BarChart3, Mail, DownloadCloud, BarChart4, Building2 } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Statistik DIP',
        href: '/admin/dip-statistics',
        icon: BarChart3,
    },
    {
        title: 'Permohonan Informasi',
        href: '/admin/permohonan',
        icon: FileText,
    },
    {
        title: 'Keberatan Informasi',
        href: '/admin/keberatan',
        icon: AlertCircle,
    },
    {
        title: 'Daftar Informasi Publik',
        href: '/admin/dip',
        icon: BookOpen,
    },
    {
        title: 'Manajemen Pengguna',
        href: '/admin/users',
        icon: Users,
    },
    {
        title: 'Kelola OPD',
        href: '/admin/opds',
        icon: Building2,
    },
    {
        title: 'Manajemen Kontak',
        href: '/admin/contacts',
        icon: Mail,
    },
    {
        title: 'Kelola Download',
        href: '/admin/downloads',
        icon: DownloadCloud,
    },
    {
        title: 'Survei Kepuasan',
        href: '/admin/survei',
        icon: BarChart4,
    },
    {
        title: 'Kelola Halaman',
        href: '/admin/pages',
        icon: FileText,
    },
    {
        title: 'Kelola FAQ',
        href: '/admin/faqs',
        icon: HelpCircle,
    },
    {
        title: 'Kelola Berita',
        href: '/admin/news',
        icon: Newspaper,
    },
    {
        title: 'Kelola Menu',
        href: '/admin/menu-items',
        icon: Menu,
    },
    {
        title: 'Kelola Menu Footer',
        href: '/admin/footer-menu-items',
        icon: Menu,
    },
    {
        title: 'Kelola Menu Permohonan',
        href: '/admin/request-menu-items',
        icon: Menu,
    },
    {
        title: 'Kelola Slider',
        href: '/admin/slides',
        icon: Image,
    },
];

export function AppSidebar() {
    const { state } = useSidebar();
    const { auth } = usePage().props as any;
    const userRole = auth?.user?.role;
    const hasPermohonanAccess = userRole === 'super_admin' || userRole === 'admin';
    const isSuperAdmin = userRole === 'super_admin';
    const hasDIPAccess = userRole === 'super_admin' || userRole === 'opd';

    const filteredNavItems = mainNavItems.filter((item) => {
        if (item.title === 'Permohonan Informasi' || item.title === 'Keberatan Informasi') {
            return hasPermohonanAccess;
        }
        if (item.title === 'Daftar Informasi Publik') {
            return hasDIPAccess;
        }
        if (item.title === 'Manajemen Pengguna' || item.title === 'Kelola OPD' || item.title === 'Kelola Halaman' || item.title === 'Kelola FAQ' || item.title === 'Kelola Berita' || item.title === 'Kelola Menu' || item.title === 'Kelola Menu Footer' || item.title === 'Kelola Menu Permohonan' || item.title === 'Kelola Slider' || item.title === 'Statistik DIP' || item.title === 'Manajemen Kontak' || item.title === 'Kelola Download' || item.title === 'Survei Kepuasan') {
            return isSuperAdmin;
        }
        return true;
    });

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader className="transition-all duration-200">
                <SidebarMenu>
                    <SidebarMenuItem className="flex justify-center">
                        <SidebarMenuButton
                            size={state === 'collapsed' ? 'default' : 'lg'}
                            className={state === 'expanded' ? 'h-20 p-2 w-auto justify-center hover:bg-transparent active:bg-transparent' : 'justify-center'}
                            asChild
                        >
                            <Link href={dashboard()} prefetch>
                                <AppLogo size={state === 'collapsed' ? 'small' : 'large'} />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={filteredNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
