'use client';

import React, { useState, useEffect } from 'react';
import api from '../../../services/api';
import Card, { CardContent } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import {
    Search,
    Filter,
    ChevronLeft,
    ChevronRight,
    Eye,
    Truck,
    CheckCircle2,
    Clock,
    XCircle,
    Calendar,
    ArrowUpRight,
    Download
} from 'lucide-react';

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await api.get('/orders');
            // Backend might return raw array or paginated object
            const data = Array.isArray(response) ? response : (response.data || []);

            let filtered = data;
            if (statusFilter !== 'All') {
                filtered = filtered.filter(o => o.status === statusFilter.toLowerCase());
            }
            if (search) {
                filtered = filtered.filter(o =>
                    o._id.toLowerCase().includes(search.toLowerCase()) ||
                    o.user?.name.toLowerCase().includes(search.toLowerCase()) ||
                    o.user?.email.toLowerCase().includes(search.toLowerCase())
                );
            }

            setOrders(filtered);
            setTotalPages(Math.ceil(filtered.length / 10) || 1);
        } catch (error) {
            console.error('Failed to fetch orders:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [statusFilter]);

    const handleUpdateStatus = async (id, newStatus) => {
        try {
            await api.put(`/orders/status/${id}`, { status: newStatus });
            setOrders(orders.map(o => o._id === id ? { ...o, status: newStatus } : o));
        } catch (error) {
            alert('Failed to update order status');
        }
    };

    const getStatusStyles = (status) => {
        switch (status) {
            case 'delivered': return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20';
            case 'shipped': return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
            case 'processing': return 'bg-amber-500/10 text-amber-600 border-amber-500/20';
            case 'pending': return 'bg-slate-500/10 text-slate-600 border-slate-500/20';
            case 'cancelled': return 'bg-red-500/10 text-red-600 border-red-500/20';
            default: return 'bg-slate-500/10 text-slate-600 border-slate-500/20';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'delivered': return <CheckCircle2 size={12} />;
            case 'shipped': return <Truck size={12} />;
            case 'processing': return <Clock size={12} />;
            case 'cancelled': return <XCircle size={12} />;
            default: return <Clock size={12} />;
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">Order Management</h1>
                    <p className="text-sm text-slate-500 mt-1 font-medium">Track and process customer transactions across the platform</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="rounded-2xl h-12 border-slate-200 text-slate-900 font-bold px-6 bg-white shadow-sm hover:shadow-md transition-all active:scale-95">
                        <Download size={18} className="mr-2" />
                        Export Data
                    </Button>
                </div>
            </div>

            <Card className="border-none shadow-xs overflow-hidden">
                <CardContent className="p-0">
                    {/* Filter Bar */}
                    <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between bg-white">
                        <div className="relative w-full md:w-96 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search by Order ID or customer..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyUp={(e) => e.key === 'Enter' && fetchOrders()}
                                className="w-full h-11 pl-12 pr-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm outline-none focus:bg-white focus:border-brand/30 transition-all font-medium"
                            />
                        </div>

                        <div className="flex gap-3 w-full md:w-auto">
                            <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
                                {['All', 'Pending', 'Processing', 'Shipped', 'Delivered'].map(status => (
                                    <button
                                        key={status}
                                        onClick={() => setStatusFilter(status)}
                                        className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-tighter transition-all ${statusFilter === status ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Orders Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left order-collapse">
                            <thead>
                                <tr className="bg-slate-50/50 text-[11px] uppercase font-bold text-slate-500 tracking-widest border-b border-slate-100">
                                    <th className="px-8 py-5">Order Reference</th>
                                    <th className="px-6 py-5">Customer Details</th>
                                    <th className="px-6 py-5">Status</th>
                                    <th className="px-6 py-5 text-right">Items</th>
                                    <th className="px-6 py-5 text-right">Total Price</th>
                                    <th className="px-8 py-5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {loading ? (
                                    [...Array(3)].map((_, i) => (
                                        <tr key={i} className="animate-pulse">
                                            <td colSpan="6" className="px-8 py-10"><div className="h-10 bg-slate-100 rounded-2xl" /></td>
                                        </tr>
                                    ))
                                ) : orders.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="px-8 py-20 text-center text-slate-400 italic">No orders found matching criteria.</td>
                                    </tr>
                                ) : (
                                    orders.map((order) => (
                                        <tr key={order._id} className="hover:bg-slate-50/50 transition-colors group">
                                            <td className="px-8 py-6">
                                                <div className="flex flex-col">
                                                    <span className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                                                        #{order._id.substring(0, 10).toUpperCase()}
                                                        <ArrowUpRight size={12} className="text-slate-300 group-hover:text-brand transition-colors" />
                                                    </span>
                                                    <span className="text-[10px] text-slate-400 font-bold mt-1 flex items-center gap-1">
                                                        <Calendar size={10} />
                                                        {new Date(order.createdAt).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-9 w-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-black text-slate-600 uppercase">
                                                        {order.user?.name?.[0]}
                                                    </div>
                                                    <div className="flex flex-col min-w-0">
                                                        <span className="text-xs font-bold text-slate-900 truncate">{order.user?.name}</span>
                                                        <span className="text-[10px] text-slate-400 truncate">{order.user?.email}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-6">
                                                <div className="relative group/status flex items-center gap-2">
                                                    <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5 border ${getStatusStyles(order.status)}`}>
                                                        {getStatusIcon(order.status)}
                                                        {order.status}
                                                    </span>

                                                    {order.status !== 'cancelled' && order.status !== 'delivered' && (
                                                        <div className="hidden group-hover/status:flex items-center gap-1">
                                                            {order.status === 'pending' && <button onClick={() => handleUpdateStatus(order._id, 'processing')} className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"><Clock size={12} /></button>}
                                                            {order.status === 'processing' && <button onClick={() => handleUpdateStatus(order._id, 'shipped')} className="p-1 rounded bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"><Truck size={12} /></button>}
                                                            {order.status === 'shipped' && <button onClick={() => handleUpdateStatus(order._id, 'delivered')} className="p-1 rounded bg-green-50 hover:bg-green-100 text-green-600 transition-colors"><CheckCircle2 size={12} /></button>}
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-6 text-right">
                                                <span className="text-sm font-bold text-slate-900">{order.orderItems?.length || 0}</span>
                                            </td>
                                            <td className="px-6 py-6 text-right font-black text-sm text-slate-900">
                                                ${order.totalPrice}
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <button className="h-10 w-10 flex items-center justify-center rounded-2xl bg-slate-50 border border-slate-100 text-slate-600 hover:bg-white hover:shadow-md transition-all active:scale-90">
                                                    <Eye size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-6 bg-slate-50/30 flex items-center justify-between border-t border-slate-100">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Page {page} of {totalPages}</span>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="rounded-xl h-10 px-4 bg-white border-slate-200 text-xs font-bold disabled:opacity-50" disabled={page === 1} onClick={() => setPage(p => p - 1)}><ChevronLeft size={16} /></Button>
                            <Button variant="outline" size="sm" className="rounded-xl h-10 px-4 bg-white border-slate-200 text-xs font-bold disabled:opacity-50" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}><ChevronRight size={16} /></Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
