'use client';

import React, { useState, useEffect } from 'react';
import api from '../../../services/api';
import Card, { CardContent, CardHeader } from '../../../components/ui/Card';
import {
    TrendingUp,
    Users,
    ShoppingCart,
    DollarSign,
    ArrowUpCircle,
    ArrowDownCircle,
    Globe,
    MousePointer2,
    Clock,
    Zap
} from 'lucide-react';

export default function AdminAnalyticsPage() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                setLoading(true);
                const { data } = await api.get('/admin/stats');
                setStats(data);
            } catch (error) {
                console.error('Failed to fetch analytics:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    const metrics = [
        { name: 'Conversion Rate', value: '3.45%', change: '+0.8%', pos: true, icon: <MousePointer2 size={18} /> },
        { name: 'Average Order Value', value: '$84.20', change: '-2.1%', pos: false, icon: <DollarSign size={18} /> },
        { name: 'Customer Retention', value: '62.8%', change: '+12.4%', pos: true, icon: <Users size={18} /> },
        { name: 'Bounce Rate', value: '28.4%', change: '+4.2%', pos: false, icon: <Zap size={18} /> },
    ];

    if (loading) return <div className="animate-pulse space-y-10"><div className="h-20 bg-slate-100 rounded-3xl" /><div className="grid grid-cols-4 gap-6"><div className="h-32 bg-slate-100 rounded-3xl" /></div></div>;

    return (
        <div className="space-y-10">
            <div>
                <h1 className="text-3xl font-black tracking-tight text-slate-900">Advanced Analytics</h1>
                <p className="text-sm text-slate-500 mt-1 font-medium italic">Deep dive into user behavior and financial trends</p>
            </div>

            {/* Top Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {metrics.map((m, idx) => (
                    <Card key={idx} className="border-none shadow-xs group hover:shadow-md transition-all">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start">
                                <div className="p-2.5 rounded-2xl bg-slate-50 text-slate-400 group-hover:text-brand group-hover:bg-brand/10 transition-all">
                                    {m.icon}
                                </div>
                                <div className={`flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-lg ${m.pos ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                                    {m.pos ? <ArrowUpCircle size={10} /> : <ArrowDownCircle size={10} />}
                                    {m.change}
                                </div>
                            </div>
                            <div className="mt-4">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{m.name}</p>
                                <p className="text-2xl font-black text-slate-900 mt-1">{m.value}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Sales Chart Placeholder */}
                <div className="lg:col-span-8">
                    <Card className="border-none shadow-xs h-[450px] relative overflow-hidden">
                        <CardHeader title="Revenue Insights" subtitle="Last 30 days performance" border />
                        <CardContent className="p-8 h-full flex items-center justify-center">
                            <div className="flex flex-col items-center gap-4 text-center">
                                <div className="p-6 rounded-full bg-brand/5 text-brand animate-bounce">
                                    <TrendingUp size={48} />
                                </div>
                                <div>
                                    <h3 className="font-black text-slate-900">Real-time Visualization</h3>
                                    <p className="text-sm text-slate-500 max-w-xs mx-auto mt-1">Connecting to live data stream... Charts will render once enough data points are collected.</p>
                                </div>
                            </div>
                            {/* Decorative background stripes */}
                            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-slate-50/50 to-transparent pointer-events-none" />
                        </CardContent>
                    </Card>
                </div>

                {/* Geography / Device Split */}
                <div className="lg:col-span-4 space-y-6">
                    <Card className="border-none shadow-xs">
                        <CardHeader title="Traffic Origin" subtitle="Global session distribution" />
                        <CardContent className="space-y-4">
                            {[
                                { name: 'United States', val: 45, color: 'bg-indigo-500' },
                                { name: 'Europe', val: 32, color: 'bg-emerald-500' },
                                { name: 'Asia', val: 18, color: 'bg-amber-500' },
                                { name: 'Others', val: 5, color: 'bg-slate-300' }
                            ].map((loc, idx) => (
                                <div key={idx} className="space-y-2">
                                    <div className="flex justify-between text-[11px] font-black uppercase tracking-tighter">
                                        <span className="text-slate-600">{loc.name}</span>
                                        <span className="text-slate-400">{loc.val}%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div className={`h-full ${loc.color}`} style={{ width: `${loc.val}%` }} />
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-xs bg-slate-900 text-white">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-8 w-8 rounded-xl bg-white/10 flex items-center justify-center">
                                    <Globe size={18} className="text-white" />
                                </div>
                                <h3 className="font-black text-sm tracking-tight text-white uppercase italic">Live Feed</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4 p-3 rounded-2xl bg-white/5 border border-white/5">
                                    <Clock size={14} className="mt-1 text-slate-400" />
                                    <div>
                                        <p className="text-[11px] font-bold">New Customer from Berlin, DE</p>
                                        <p className="text-[10px] text-slate-400 mt-0.5">Purchased Vortex Quantum • 2m ago</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-3 rounded-2xl bg-white/5 border border-white/5 opacity-80">
                                    <Clock size={14} className="mt-1 text-slate-400" />
                                    <div>
                                        <p className="text-[11px] font-bold">Checkout Abandoned</p>
                                        <p className="text-[10px] text-slate-400 mt-0.5">User from New York, US • 15m ago</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
