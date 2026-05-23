'use client';

import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import api from '../../services/api';
import Container from '../../components/layout/Container';
import Card, { CardContent, CardHeader } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import {
    BarChart3,
    Package,
    ShoppingCart,
    Users,
    TrendingUp,
    MoreHorizontal,
    ChevronRight,
    Plus
} from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        totalSales: 0,
        totalOrders: 0,
        totalProducts: 0,
        totalUsers: 0
    });
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                setLoading(true);
                // Use the dedicated admin stats endpoint
                const { data: statsData } = await api.get('/admin/stats');
                const { summary } = statsData;

                setStats({
                    totalSales: summary.totalSales,
                    totalOrders: summary.totalOrders,
                    totalProducts: summary.totalProducts,
                    totalUsers: summary.totalUsers
                });

                // Fetch recent orders separately for the table
                const { data: ordersData } = await api.get('/orders');
                setRecentOrders(ordersData.slice(0, 5));
            } catch (error) {
                console.error('Failed to fetch admin data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchAdminData();
    }, []);

    const cards = [
        { title: 'Total Revenue', value: `$${stats.totalSales}`, icon: <TrendingUp className="h-5 w-5" />, color: 'bg-emerald-500/10 text-emerald-600' },
        { title: 'Total Orders', value: stats.totalOrders, icon: <ShoppingCart className="h-5 w-5" />, color: 'bg-blue-500/10 text-blue-600' },
        { title: 'Inventory', value: stats.totalProducts, icon: <Package className="h-5 w-5" />, color: 'bg-amber-500/10 text-amber-600' },
        { title: 'Customers', value: stats.totalUsers, icon: <Users className="h-5 w-5" />, color: 'bg-purple-500/10 text-purple-600' },
    ];

    if (loading && !stats.totalOrders) {
        return (
            <div className="space-y-10">
                <div className="h-10 w-64 bg-slate-200 rounded-2xl animate-pulse" />
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => <div key={i} className="h-32 bg-slate-200 rounded-3xl animate-pulse" />)}
                </div>
                <div className="h-[400px] bg-slate-200 rounded-3xl animate-pulse" />
            </div>
        );
    }

    return (
        <div className="space-y-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">Platform Overview</h1>
                    <p className="text-sm text-slate-500 mt-1 font-medium italic">Monitor ShopVerse core performance metrics in real-time</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="rounded-2xl h-12 border-slate-200 text-slate-900 font-bold px-6">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Generate Report
                    </Button>
                    <Link href="/admin/products/new">
                        <Button className="rounded-2xl h-12 bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 shadow-lg shadow-slate-900/10">
                            <Plus className="h-4 w-4 mr-2" />
                            Add Product
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {cards.map((card, idx) => (
                    <Card key={idx} className="border-none shadow-xs">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start">
                                <div className={`p-2.5 rounded-2xl ${card.color}`}>
                                    {card.icon}
                                </div>
                                <button className="p-1 rounded-lg hover:bg-muted text-muted-foreground">
                                    <MoreHorizontal className="h-4 w-4" />
                                </button>
                            </div>
                            <div className="mt-4">
                                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{card.title}</p>
                                <p className="text-2xl font-black mt-1">{card.value}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Recent Orders Table */}
                <div className="lg:col-span-8">
                    <Card className="border-none shadow-xs h-full">
                        <CardHeader
                            title="Recent Orders"
                            subtitle="Most recent customer transactions"
                            className="border-b border-border-custom/50"
                        />
                        <CardContent className="p-0">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest border-b border-border-custom bg-muted/30">
                                            <th className="px-6 py-4">Order ID</th>
                                            <th className="px-6 py-4">Customer</th>
                                            <th className="px-6 py-4">Status</th>
                                            <th className="px-6 py-4 text-right">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border-custom">
                                        {recentOrders.map((order) => (
                                            <tr key={order._id} className="hover:bg-muted/30 transition-colors">
                                                <td className="px-6 py-4 text-xs font-mono font-bold">#{order._id.substring(0, 8).toUpperCase()}</td>
                                                <td className="px-6 py-4">
                                                    <div className="flex flex-col">
                                                        <span className="text-xs font-bold">{order.user?.name || 'Guest'}</span>
                                                        <span className="text-[10px] text-muted-foreground">{order.user?.email}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${order.status === 'delivered' ? 'bg-green-500/10 text-green-600 border-green-500/20' :
                                                        order.status === 'pending' ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' :
                                                            'bg-slate-500/10 text-slate-600 border-slate-500/20'
                                                        }`}>
                                                        {order.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right text-xs font-extrabold">${order.totalPrice}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="p-4 border-t border-border-custom">
                                <Link href="/admin/orders" className="text-xs font-bold text-brand hover:underline flex items-center justify-center gap-1">
                                    View all orders
                                    <ChevronRight className="h-3 w-3" />
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Actions / System Status */}
                <div className="lg:col-span-4 space-y-6">
                    <Card className="border-none shadow-xs bg-slate-900 text-white">
                        <CardContent className="p-6">
                            <h3 className="font-bold text-lg mb-4">System Activity</h3>
                            <div className="space-y-4">
                                <div className="flex gap-4 items-start pb-4 border-b border-white/10">
                                    <div className="h-2 w-2 rounded-full bg-emerald-500 mt-1.5 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                                    <div>
                                        <p className="text-xs font-bold">API Gateway Status</p>
                                        <p className="text-[10px] text-slate-400 mt-0.5">Primary node healthy, 100% uptime</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start pb-4 border-b border-white/10">
                                    <div className="h-2 w-2 rounded-full bg-emerald-500 mt-1.5 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                                    <div>
                                        <p className="text-xs font-bold">Database Connectivity</p>
                                        <p className="text-[10px] text-slate-400 mt-0.5">Cluster latency: 12ms</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <div className="h-2 w-2 rounded-full bg-brand mt-1.5 shadow-[0_0_8px_rgba(var(--brand-rgb),0.6)] animate-pulse" />
                                    <div>
                                        <p className="text-xs font-bold">Live Traffic</p>
                                        <p className="text-[10px] text-slate-400 mt-0.5">8 active sessions currently trading</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-xs overflow-hidden">
                        <CardHeader title="Top Categories" subtitle="By sales volume" />
                        <CardContent className="pt-0 space-y-4">
                            {[
                                { name: 'Electronics', perf: 85, color: 'bg-blue-500' },
                                { name: 'Fashion', perf: 65, color: 'bg-purple-500' },
                                { name: 'Home/Office', perf: 45, color: 'bg-amber-500' }
                            ].map((cat, idx) => (
                                <div key={idx} className="space-y-2">
                                    <div className="flex justify-between text-[11px] font-bold">
                                        <span>{cat.name}</span>
                                        <span className="text-muted-foreground">{cat.perf}%</span>
                                    </div>
                                    <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                                        <div className={`${cat.color} h-full rounded-full transition-all duration-1000`} style={{ width: `${cat.perf}%` }} />
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

            </div>
        </div>
    );
}
