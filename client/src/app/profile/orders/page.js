'use client';

import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import api from '../../../services/api';
import Container from '../../../components/layout/Container';
import Card, { CardContent } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import { Package, Search, ChevronRight, Filter, Clock, CheckCircle2, XCircle, Truck } from 'lucide-react';
import Link from 'next/link';

export default function OrdersPage() {
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const router = useRouter();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login');
            return;
        }

        const fetchOrders = async () => {
            try {
                setLoading(true);
                const response = await api.get('/orders/my');
                setOrders(response.data);
            } catch (error) {
                console.error('Failed to fetch orders:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [isAuthenticated, router]);

    const getStatusStyle = (status) => {
        switch (status) {
            case 'delivered': return 'bg-green-500/10 text-green-600 border-green-500/20';
            case 'shipped': return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
            case 'processing': return 'bg-amber-500/10 text-amber-600 border-amber-500/20';
            case 'pending': return 'bg-slate-500/10 text-slate-600 border-slate-500/20';
            case 'cancelled': return 'bg-red-500/10 text-red-600 border-red-500/20';
            default: return 'bg-slate-500/10 text-slate-600 border-slate-500/20';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'delivered': return <CheckCircle2 className="h-3.5 w-3.5" />;
            case 'shipped': return <Truck className="h-3.5 w-3.5" />;
            case 'processing': return <Clock className="h-3.5 w-3.5" />;
            case 'cancelled': return <XCircle className="h-3.5 w-3.5" />;
            default: return <Clock className="h-3.5 w-3.5" />;
        }
    };

    return (
        <div className="pb-24 pt-8">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Sidebar - Same as Profile */}
                    <div className="lg:col-span-3 space-y-4">
                        <Card className="border-none shadow-xs overflow-hidden">
                            <div className="p-6 text-center bg-brand/5 border-b border-border-custom">
                                <div className="h-20 w-20 rounded-full bg-brand/10 border-2 border-brand/20 flex items-center justify-center text-3xl font-extrabold text-brand mx-auto">
                                    {user?.name?.[0].toUpperCase()}
                                </div>
                                <h3 className="mt-4 font-bold text-foreground truncate">{user?.name}</h3>
                                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                            </div>
                            <div className="p-2 space-y-1">
                                <Link href="/profile" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                                    <User className="h-4.5 w-4.5" />
                                    General Information
                                </Link>
                                <Link href="/profile/orders" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold bg-brand text-brand-foreground shadow-sm">
                                    <Package className="h-4.5 w-4.5" />
                                    My Orders
                                </Link>
                                <Link href="/profile/wishlist" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                                    <Heart className="h-4.5 w-4.5" />
                                    Wishlist
                                </Link>
                                <Link href="/profile/settings" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                                    <Settings className="h-4.5 w-4.5" />
                                    Settings & Security
                                </Link>
                            </div>
                        </Card>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-9 space-y-6">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
                            <h1 className="text-2xl font-bold tracking-tight">Order History</h1>
                            <div className="flex gap-2 w-full sm:w-auto">
                                <div className="relative flex-1 sm:w-64">
                                    <input
                                        type="text"
                                        placeholder="Search orders..."
                                        className="w-full h-10 pl-10 pr-4 rounded-xl border border-border-custom bg-card text-xs outline-none focus:border-brand transition-colors shadow-xs"
                                    />
                                    <Search className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
                                </div>
                                <Button variant="outline" size="sm" className="h-10 rounded-xl">
                                    <Filter className="h-4 w-4 mr-2" />
                                    Filter
                                </Button>
                            </div>
                        </div>

                        {loading ? (
                            <div className="space-y-4">
                                {[...Array(3)].map((_, idx) => (
                                    <div key={idx} className="h-40 w-full animate-pulse bg-muted rounded-3xl" />
                                ))}
                            </div>
                        ) : orders.length === 0 ? (
                            <Card className="border-dashed border-2 flex flex-col items-center justify-center p-12 text-center space-y-4">
                                <div className="p-4 rounded-full bg-muted">
                                    <Package className="h-10 w-10 text-muted-foreground/40" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">No orders yet</h3>
                                    <p className="text-sm text-muted-foreground max-w-xs mx-auto mt-1">
                                        When you place an order, it will appear here for you to track and manage.
                                    </p>
                                </div>
                                <Link href="/products">
                                    <Button variant="outline" className="rounded-xl mt-2">Start Shopping</Button>
                                </Link>
                            </Card>
                        ) : (
                            <div className="space-y-4">
                                {orders.map((order) => (
                                    <Card key={order._id} className="border-none shadow-xs group cursor-pointer hover:shadow-md transition-all active:scale-[0.99]">
                                        <CardContent className="p-0">
                                            <div className="p-5 flex flex-wrap items-center justify-between gap-4 border-b border-border-custom/50">
                                                <div className="flex items-center gap-4">
                                                    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getStatusStyle(order.status)}`}>
                                                        {getStatusIcon(order.status)}
                                                        {order.status}
                                                    </div>
                                                    <span className="text-xs font-semibold text-muted-foreground">#{order._id.substring(0, 8).toUpperCase()}</span>
                                                </div>
                                                <div className="text-xs font-medium text-muted-foreground">
                                                    Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                </div>
                                            </div>

                                            <div className="p-5 flex flex-col sm:flex-row gap-6 justify-between items-center">
                                                <div className="flex -space-x-4 overflow-hidden">
                                                    {order.orderItems.map((item, idx) => (
                                                        <div key={idx} className="h-14 w-14 rounded-xl border-2 border-card bg-muted overflow-hidden relative z-[10-idx]">
                                                            <img src={item.image} alt={item.name} className="object-cover w-full h-full" />
                                                        </div>
                                                    ))}
                                                    {order.orderItems.length > 3 && (
                                                        <div className="h-14 w-14 rounded-xl border-2 border-card bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground relative z-0">
                                                            +{order.orderItems.length - 3}
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="flex items-center gap-8 w-full sm:w-auto justify-between sm:justify-end">
                                                    <div className="text-right">
                                                        <p className="text-[10px] uppercase font-bold text-muted-foreground leading-tight">Total Amount</p>
                                                        <p className="text-lg font-extrabold text-foreground">${order.totalPrice}</p>
                                                    </div>
                                                    <div className="p-2 rounded-full bg-muted group-hover:bg-brand/10 transition-colors">
                                                        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-brand" />
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </Container>
        </div>
    );
}

// Minimal icons for the sidebar
function User(props) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>; }
function Heart(props) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>; }
function Settings(props) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>; }
