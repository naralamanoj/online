'use client';

import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    BarChart3,
    Settings,
    LogOut,
    Menu,
    X,
    ChevronRight,
    Search
} from 'lucide-react';
import Container from '../../components/layout/Container';

export default function AdminLayout({ children }) {
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!isAuthenticated || user?.role !== 'admin') {
            router.push('/login');
        }
    }, [isAuthenticated, user, router]);

    const navItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={18} />, href: '/admin' },
        { name: 'Products', icon: <Package size={18} />, href: '/admin/products' },
        { name: 'Orders', icon: <ShoppingCart size={18} />, href: '/admin/orders' },
        { name: 'Customers', icon: <Users size={18} />, href: '/admin/users' },
        { name: 'Analytics', icon: <BarChart3 size={18} />, href: '/admin/analytics' },
    ];

    if (!isAuthenticated || user?.role !== 'admin') {
        return <div className="min-h-screen bg-slate-50 animate-pulse" />;
    }

    return (
        <div className="min-h-screen bg-[#f8fafc] flex flex-col lg:flex-row">
            {/* Sidebar Desktop */}
            <aside className="hidden lg:flex w-72 flex-col bg-slate-900 text-white sticky top-0 h-screen">
                <div className="p-8">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-brand flex items-center justify-center">
                            <Package className="text-white" size={20} />
                        </div>
                        <span className="text-xl font-black tracking-tight italic">ShopVerse<span className="text-brand">.</span></span>
                    </Link>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-1.5">
                    <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">Main Menu</p>
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`
                                    flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-200 group
                                    ${isActive
                                        ? 'bg-brand text-white shadow-lg shadow-brand/20'
                                        : 'text-slate-400 hover:bg-white/5 hover:text-white'}
                                `}
                            >
                                <div className="flex items-center gap-3">
                                    <span className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-brand transition-colors'}>
                                        {item.icon}
                                    </span>
                                    <span className="text-sm font-semibold">{item.name}</span>
                                </div>
                                {isActive && <ChevronRight size={14} className="opacity-50" />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 mt-auto border-t border-white/5">
                    <div className="bg-white/5 rounded-2xl p-4 flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-brand/20 border border-brand/30 flex items-center justify-center font-bold text-brand">
                            {user?.name?.[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold truncate">{user?.name}</p>
                            <p className="text-[10px] text-slate-400 truncate">Administrator</p>
                        </div>
                        <button className="text-slate-500 hover:text-red-400 transition-colors">
                            <LogOut size={16} />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 min-w-0 overflow-y-auto">
                {/* Topbar */}
                <header className="h-20 bg-white border-b border-slate-200 sticky top-0 z-40 flex items-center justify-between px-6 lg:px-10">
                    <div className="flex items-center flex-1 max-w-xl">
                        <div className="relative w-full group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search everything..."
                                className="w-full h-11 pl-12 pr-4 bg-slate-50 border-none rounded-2xl text-sm outline-none ring-0 focus:ring-2 focus:ring-brand/20 transition-all font-medium"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4 lg:gap-6 ml-4">
                        <div className="hidden sm:flex flex-col text-right">
                            <span className="text-xs font-bold text-slate-900 leading-tight">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                            <span className="text-[10px] text-slate-500 font-medium tracking-wide uppercase mt-0.5">System Operational</span>
                        </div>
                        <div className="h-10 w-10 rounded-2xl bg-brand/10 text-brand flex items-center justify-center font-black animate-pulse shadow-sm">
                            SV
                        </div>
                    </div>
                </header>

                <div className="p-6 lg:p-10">
                    {children}
                </div>
            </main>
        </div>
    );
}
