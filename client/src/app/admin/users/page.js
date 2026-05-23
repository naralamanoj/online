'use client';

import React, { useState, useEffect } from 'react';
import api from '../../../services/api';
import Card, { CardContent } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import {
    Search,
    UserPlus,
    Shield,
    Trash2,
    Mail,
    Phone,
    Calendar,
    ChevronLeft,
    ChevronRight,
    CheckCircle2,
    XCircle,
    UserCircle
} from 'lucide-react';

export default function AdminUsersPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const { data } = await api.get(`/admin/users?page=${page}&limit=10&search=${search}`);
            setUsers(data.users || []);
            setTotalPages(data.pagination?.totalPages || 1);
        } catch (error) {
            console.error('Failed to fetch users:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [page]);

    const handleUpdateRole = async (id, newRole) => {
        try {
            await api.put(`/admin/users/role/${id}`, { role: newRole });
            setUsers(users.map(u => u._id === id ? { ...u, role: newRole } : u));
        } catch (error) {
            alert('Failed to update user role');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this user account? This cannot be undone.')) {
            try {
                await api.delete(`/admin/users/${id}`);
                setUsers(users.filter(u => u._id !== id));
            } catch (error) {
                alert('Failed to delete user');
            }
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">User Directory</h1>
                    <p className="text-sm text-slate-500 mt-1 font-medium italic">Manage user accounts, permissions, and security roles</p>
                </div>
                <Button className="rounded-2xl h-12 bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 shadow-lg shadow-slate-900/10">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Invite Staff Member
                </Button>
            </div>

            <Card className="border-none shadow-xs overflow-hidden">
                <CardContent className="p-0">
                    <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between bg-white">
                        <form onSubmit={(e) => { e.preventDefault(); setPage(1); fetchUsers(); }} className="relative w-full md:w-96 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search by name or email..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full h-11 pl-12 pr-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm outline-none focus:bg-white focus:border-brand/30 transition-all font-medium"
                            />
                        </form>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50/50 text-[11px] uppercase font-bold text-slate-500 tracking-widest border-b border-slate-100">
                                    <th className="px-8 py-5">User Profile</th>
                                    <th className="px-6 py-5">Contact Details</th>
                                    <th className="px-6 py-5">Access Role</th>
                                    <th className="px-6 py-5">Verification</th>
                                    <th className="px-6 py-5">Joined on</th>
                                    <th className="px-8 py-5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {loading ? (
                                    [...Array(3)].map((_, i) => (
                                        <tr key={i} className="animate-pulse">
                                            <td colSpan="6" className="px-8 py-8"><div className="h-10 bg-slate-100 rounded-2xl" /></td>
                                        </tr>
                                    ))
                                ) : users.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="px-8 py-20 text-center text-slate-400 italic font-medium">Zero users matching your search.</td>
                                    </tr>
                                ) : (
                                    users.map((u) => (
                                        <tr key={u._id} className="hover:bg-slate-50/50 transition-colors group">
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-11 w-11 rounded-2xl bg-brand/10 text-brand flex items-center justify-center font-black text-sm border border-brand/20">
                                                        {u.name?.[0].toUpperCase()}
                                                    </div>
                                                    <div className="flex flex-col min-w-0">
                                                        <span className="text-sm font-black text-slate-900 group-hover:text-brand transition-colors">{u.name}</span>
                                                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-tighter">ID: {u._id.substring(0, 10)}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-6">
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5"><Mail size={12} className="text-slate-400" /> {u.email}</span>
                                                    {u.phone && <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1.5"><Phone size={11} /> {u.phone}</span>}
                                                </div>
                                            </td>
                                            <td className="px-6 py-6">
                                                <select
                                                    value={u.role}
                                                    onChange={(e) => handleUpdateRole(u._id, e.target.value)}
                                                    className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border outline-none cursor-pointer transition-all ${u.role === 'admin' ? 'bg-indigo-50 border-indigo-200 text-indigo-700' :
                                                        u.role === 'seller' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                                                            'bg-emerald-50 border-emerald-200 text-emerald-700'
                                                        }`}
                                                >
                                                    <option value="customer">Customer</option>
                                                    <option value="seller">Seller</option>
                                                    <option value="admin">Admin</option>
                                                </select>
                                            </td>
                                            <td className="px-6 py-6 text-center">
                                                {u.isVerified ? (
                                                    <div className="flex items-center justify-center gap-1.5 text-emerald-600 bg-emerald-50 w-fit px-2.5 py-1 rounded-full border border-emerald-200">
                                                        <CheckCircle2 size={12} />
                                                        <span className="text-[9px] font-black uppercase tracking-wider">Verified</span>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center justify-center gap-1.5 text-slate-400 bg-slate-50 w-fit px-2.5 py-1 rounded-full border border-slate-100">
                                                        <XCircle size={12} />
                                                        <span className="text-[9px] font-black uppercase tracking-wider">Unverified</span>
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-6">
                                                <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                                                    <Calendar size={12} className="text-slate-300" />
                                                    {new Date(u.createdAt).toLocaleDateString()}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <button
                                                    onClick={() => handleDelete(u._id)}
                                                    disabled={u.role === 'admin'}
                                                    className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-6 bg-slate-50/20 flex items-center justify-between border-t border-slate-100">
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
