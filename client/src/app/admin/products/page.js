'use client';

import React, { useState, useEffect } from 'react';
import api from '../../../services/api';
import Card, { CardContent } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import {
    Plus,
    Search,
    Filter,
    Edit,
    Trash2,
    MoreVertical,
    ExternalLink,
    Package,
    AlertCircle,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import Link from 'next/link';

export default function AdminProductsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const { data } = await api.get(`/products?page=${page}&limit=10&search=${search}${category !== 'All' ? `&category=${category}` : ''}`);
            setProducts(data.products || []);
            setTotalPages(data.pagination?.totalPages || 1);
        } catch (error) {
            console.error('Failed to fetch products:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [page, category]);

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1);
        fetchProducts();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
            try {
                await api.delete(`/products/${id}`);
                setProducts(products.filter(p => p._id !== id));
            } catch (error) {
                alert('Failed to delete product');
            }
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">Inventory Management</h1>
                    <p className="text-sm text-slate-500 mt-1 font-medium">Manage your product catalog, stock levels, and pricing</p>
                </div>
                <Link href="/admin/products/new">
                    <Button className="rounded-2xl h-12 bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 shadow-lg shadow-slate-900/10">
                        <Plus className="h-4 w-4 mr-2" />
                        Create New Product
                    </Button>
                </Link>
            </div>

            <Card className="border-none shadow-xs overflow-hidden">
                <CardContent className="p-0">
                    {/* Filters bar */}
                    <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-50/50">
                        <form onSubmit={handleSearch} className="relative w-full md:w-96 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search by name, brand or SKU..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full h-11 pl-12 pr-4 bg-white border border-slate-200 rounded-2xl text-sm outline-none focus:border-brand/50 focus:ring-4 focus:ring-brand/5 transition-all font-medium shadow-sm"
                            />
                        </form>

                        <div className="flex gap-3 w-full md:w-auto">
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="h-11 px-4 bg-white border border-slate-200 rounded-2xl text-sm outline-none focus:border-brand/50 transition-all font-medium shadow-sm min-w-[140px]"
                            >
                                <option value="All">All Categories</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Fashion">Fashion</option>
                                <option value="Home & Kitchen">Home & Kitchen</option>
                                <option value="Fitness & Sports">Fitness & Sports</option>
                            </select>
                            <Button variant="outline" className="rounded-2xl h-11 border-slate-200 bg-white">
                                <Filter size={18} className="mr-2" />
                                More Filters
                            </Button>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/50 text-[11px] uppercase font-bold text-slate-500 tracking-widest border-b border-slate-100">
                                    <th className="px-8 py-5">Product Info</th>
                                    <th className="px-6 py-5">Category</th>
                                    <th className="px-6 py-5 text-right">Price</th>
                                    <th className="px-6 py-5 text-center">Stock</th>
                                    <th className="px-6 py-5 text-center">Sales</th>
                                    <th className="px-8 py-5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {loading ? (
                                    [...Array(5)].map((_, i) => (
                                        <tr key={i} className="animate-pulse">
                                            <td colSpan="6" className="px-8 py-6">
                                                <div className="h-12 bg-slate-100 rounded-xl w-full" />
                                            </td>
                                        </tr>
                                    ))
                                ) : products.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="px-8 py-20 text-center">
                                            <div className="flex flex-col items-center gap-3">
                                                <Package size={48} className="text-slate-200" />
                                                <h3 className="font-bold text-slate-900">No products found</h3>
                                                <p className="text-sm text-slate-500">Try adjusting your filters or search term</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    products.map((product) => (
                                        <tr key={product._id} className="hover:bg-slate-50/50 transition-colors group">
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-12 w-12 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 shadow-sm relative group-hover:scale-105 transition-transform">
                                                        <img
                                                            src={product.thumbnail || (product.images?.[0]?.url) || 'https://via.placeholder.com/48'}
                                                            alt=""
                                                            className="object-cover w-full h-full"
                                                        />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="text-sm font-bold text-slate-900 truncate group-hover:text-brand transition-colors">{product.name}</p>
                                                        <div className="flex items-center gap-2 mt-0.5">
                                                            <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded leading-none border border-slate-200/50 uppercase tracking-tighter">SKU: {product.sku || 'N/A'}</span>
                                                            <span className="text-[10px] font-bold text-slate-400 lowercase">{product.brand}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider border border-slate-200/50">
                                                    {product.category?.name || product.category || 'Uncategorized'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 text-right font-black text-sm text-slate-900">
                                                ${product.price}
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="flex flex-col items-center">
                                                    <span className={`text-xs font-bold ${product.stock < 10 ? 'text-red-500' : 'text-slate-700'}`}>
                                                        {product.stock} units
                                                    </span>
                                                    <div className="w-16 bg-slate-100 rounded-full h-1 mt-1.5 overflow-hidden">
                                                        <div
                                                            className={`h-full rounded-full ${product.stock < 10 ? 'bg-red-500' : 'bg-emerald-500'}`}
                                                            style={{ width: `${Math.min(100, product.stock)}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5 text-center">
                                                <div className="flex flex-col items-center">
                                                    <span className="text-xs font-bold text-slate-600">{product.sold || 0}</span>
                                                    <span className="text-[9px] text-slate-400 uppercase font-black tracking-tighter mt-0.5">Sold</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5 text-right">
                                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Link href={`/products/${product.slug}`} target="_blank">
                                                        <button className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-white border border-transparent hover:border-slate-200 transition-all shadow-sm shadow-transparent hover:shadow-slate-200/20">
                                                            <ExternalLink size={16} />
                                                        </button>
                                                    </Link>
                                                    <Link href={`/admin/products/${product._id}/edit`}>
                                                        <button className="p-2 rounded-xl text-slate-400 hover:text-brand hover:bg-brand/5 border border-transparent hover:border-brand/20 transition-all shadow-sm shadow-transparent hover:shadow-brand/20">
                                                            <Edit size={16} />
                                                        </button>
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(product._id)}
                                                        className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 border border-transparent hover:border-red-100 transition-all shadow-sm shadow-transparent hover:shadow-red-200/20"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="p-6 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                            Showing Page {page} of {totalPages}
                        </p>
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                className="rounded-xl h-10 border-slate-200 bg-white px-4 font-bold text-xs disabled:opacity-50"
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                            >
                                <ChevronLeft size={16} className="mr-1" />
                                Previous
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                className="rounded-xl h-10 border-slate-200 bg-white px-4 font-bold text-xs disabled:opacity-50"
                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                            >
                                Next
                                <ChevronRight size={16} className="ml-1" />
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Low Stock Alerts */}
            {products.some(p => p.stock < 10) && (
                <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 flex items-start gap-4 shadow-sm shadow-amber-200/20">
                    <div className="p-2.5 rounded-2xl bg-amber-200/50 text-amber-600 shrink-0">
                        <AlertCircle size={24} />
                    </div>
                    <div>
                        <h4 className="font-black text-amber-900 tracking-tight">Low Inventory Detected</h4>
                        <p className="text-sm text-amber-700 font-medium mt-1">Some products in your catalog are running low on stock. Consider restocking soon to avoid missed sales opportunities.</p>
                        <div className="flex flex-wrap gap-2 mt-4 text-[10px] font-black uppercase tracking-tighter">
                            {products.filter(p => p.stock < 10).slice(0, 5).map(p => (
                                <span key={p._id} className="bg-amber-100 border border-amber-200 px-2 py-1 rounded-lg text-amber-800">{p.name} ({p.stock})</span>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
