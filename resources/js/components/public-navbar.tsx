import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { useAppearance } from '@/hooks/use-appearance';
import { Button } from '@/components/ui/button';
import { Menu, X, Sun, Moon, LogIn, LayoutGrid, ChevronDown } from 'lucide-react';
import AppLogo from '@/components/app-logo';

interface MenuItem {
    id: number;
    title: string;
    type: string;
    url: string;
    children?: MenuItem[];
}

export default function PublicNavbar() {
    const { auth, menuItems = [] } = usePage().props as any;
    const { appearance, updateAppearance } = useAppearance();
    const [mobileOpen, setMobileOpen] = useState(false);

    const toggleTheme = () => {
        updateAppearance(appearance === 'light' ? 'dark' : 'light');
    };

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80 transition-colors duration-200 print:hidden">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    
                    {/* Brand Logo */}
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center shrink-0">
                            <AppLogo />
                        </Link>
                    </div>

                    {/* Desktop Menu Items */}
                    <div className="hidden md:flex items-center gap-6">
                        {menuItems.map((item: MenuItem) => {
                            const hasChildren = item.children && item.children.length > 0;
                            if (hasChildren) {
                                return (
                                    <div key={item.id} className="relative group py-2">
                                        <button className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-350 dark:hover:text-blue-400 transition-colors focus:outline-none">
                                            {item.title}
                                            <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                                        </button>
                                        
                                        {/* Dropdown Card Wrapper */}
                                        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-48 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-50">
                                            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-2 shadow-lg">
                                                {item.children.map((child: MenuItem) => (
                                                    <Link
                                                        key={child.id}
                                                        href={child.url}
                                                        className="block rounded-lg px-4 py-2 text-xs font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-350 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                                                    >
                                                        {child.title}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                );
                            }

                            return (
                                <Link
                                    key={item.id}
                                    href={item.url}
                                    className="text-sm font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-350 dark:hover:text-blue-400 transition-colors"
                                >
                                    {item.title}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Right side actions */}
                    <div className="hidden md:flex items-center gap-3">
                        {/* Theme Toggle */}
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleTheme}
                            className="h-9 w-9 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                            title="Ubah Tema"
                        >
                            {appearance === 'light' ? (
                                <Moon className="h-4.5 w-4.5" />
                            ) : (
                                <Sun className="h-4.5 w-4.5" />
                            )}
                        </Button>

                        {/* Auth Button */}
                        {auth.user && (
                            <Link href="/dashboard">
                                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold inline-flex items-center gap-1.5 rounded-lg px-4 h-9">
                                    <LayoutGrid className="w-4 h-4" />
                                    Dashboard
                                </Button>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex md:hidden items-center gap-2">
                        {/* Theme Toggle (Mobile) */}
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleTheme}
                            className="h-9 w-9 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                        >
                            {appearance === 'light' ? (
                                <Moon className="h-4.5 w-4.5" />
                            ) : (
                                <Sun className="h-4.5 w-4.5" />
                            )}
                        </Button>

                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="h-9 w-9 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                        >
                            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </Button>
                    </div>

                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {mobileOpen && (
                <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-3 transition-all duration-200">
                    <div className="flex flex-col gap-3">
                        {menuItems.map((item: MenuItem) => {
                            const hasChildren = item.children && item.children.length > 0;
                            return (
                                <div key={item.id} className="space-y-1">
                                    {hasChildren ? (
                                        <>
                                            <div className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-450 py-1.5 mt-2 select-none">
                                                {item.title}
                                            </div>
                                            <div className="pl-3 border-l border-slate-200 dark:border-slate-800 space-y-2 flex flex-col">
                                                {item.children.map((child: MenuItem) => (
                                                    <Link
                                                        key={child.id}
                                                        href={child.url}
                                                        onClick={() => setMobileOpen(false)}
                                                        className="text-sm font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 py-0.5"
                                                    >
                                                        {child.title}
                                                    </Link>
                                                ))}
                                            </div>
                                        </>
                                    ) : (
                                        <Link
                                            href={item.url}
                                            onClick={() => setMobileOpen(false)}
                                            className="text-sm font-semibold text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 py-1 block"
                                        >
                                            {item.title}
                                        </Link>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <hr className="border-slate-150 dark:border-slate-800 my-2" />

                    <div className="flex flex-col gap-2">
                        {auth.user && (
                            <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="w-full">
                                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold inline-flex items-center justify-center gap-1.5">
                                    <LayoutGrid className="w-4 h-4" />
                                    Dashboard
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
