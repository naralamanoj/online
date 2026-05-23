'use client';

import React, { useState } from 'react';
import Card, { CardContent } from '../../../components/ui/Card';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import {
    Save,
    X,
    Image as ImageIcon,
    Plus,
    Trash2,
    Upload,
    CheckCircle2
} from 'lucide-react';
import Link from 'next/link';

export default function ProductForm({ initialData, onSubmit, title, loading }) {
    const [formData, setFormData] = useState(initialData || {
        name: '',
        brand: '',
        price: '',
        comparePrice: '',
        category: '',
        stock: '',
        sku: '',
        description: '',
        richDescription: '',
        images: [{ url: '', alt: '' }],
        thumbnail: '',
        isFeatured: false,
        isTrending: false,
        tags: ''
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleImageChange = (index, field, value) => {
        const newImages = [...formData.images];
        newImages[index][field] = value;
        setFormData({ ...formData, images: newImages });
        // Set first image as thumbnail if thumbnail is empty
        if (field === 'url' && index === 0 && !formData.thumbnail) {
            setFormData(prev => ({ ...prev, images: newImages, thumbnail: value }));
        }
    };

    const addImageField = () => {
        setFormData({ ...formData, images: [...formData.images, { url: '', alt: '' }] });
    };

    const removeImageField = (index) => {
        if (formData.images.length > 1) {
            const newImages = formData.images.filter((_, i) => i !== index);
            setFormData({ ...formData, images: newImages });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Prepare tags as array
        const tagsArray = typeof formData.tags === 'string'
            ? formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
            : formData.tags;

        onSubmit({ ...formData, tags: tagsArray });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">{title}</h1>
                    <p className="text-sm text-slate-500 mt-1 font-medium">Capture high-quality product details for the ShopVerse storefront</p>
                </div>
                <div className="flex gap-3">
                    <Link href="/admin/products">
                        <Button variant="outline" type="button" className="rounded-2xl h-12 border-slate-200 text-slate-700 font-bold px-6 bg-white hover:bg-slate-50 transition-all">
                            <X size={18} className="mr-2" />
                            Cancel
                        </Button>
                    </Link>
                    <Button type="submit" loading={loading} className="rounded-2xl h-12 bg-brand hover:bg-brand/90 text-white font-bold px-8 shadow-lg shadow-brand/20 transition-all active:scale-95">
                        <Save size={18} className="mr-2" />
                        Save Product
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Main Product Info */}
                <div className="lg:col-span-8 space-y-8">
                    <Card className="border-none shadow-xs">
                        <CardContent className="p-8 space-y-6">
                            <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                                Basic Identity
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input
                                    label="Product Name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="e.g. AeroSound Pro Headphones"
                                    required
                                    className="h-12 rounded-xl"
                                />
                                <Input
                                    label="Brand"
                                    name="brand"
                                    value={formData.brand}
                                    onChange={handleChange}
                                    placeholder="e.g. AeroSound"
                                    required
                                    className="h-12 rounded-xl"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <Input
                                    label="Stock Quantity"
                                    name="stock"
                                    type="number"
                                    value={formData.stock}
                                    onChange={handleChange}
                                    placeholder="0"
                                    required
                                    className="h-12 rounded-xl"
                                />
                                <Input
                                    label="SKU Code"
                                    name="sku"
                                    value={formData.sku}
                                    onChange={handleChange}
                                    placeholder="EL-HP-001"
                                    className="h-12 rounded-xl"
                                />
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-black tracking-widest uppercase text-slate-500 ml-1">Category</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                        className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:bg-white focus:border-brand/30 transition-all font-medium"
                                    >
                                        <option value="">Select Category</option>
                                        <option value="Electronics">Electronics</option>
                                        <option value="Fashion">Fashion</option>
                                        <option value="Home & Kitchen">Home & Kitchen</option>
                                        <option value="Fitness & Sports">Fitness & Sports</option>
                                    </select>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-xs">
                        <CardContent className="p-8 space-y-6">
                            <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                                Pricing Strategy
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input
                                    label="Standard Price ($)"
                                    name="price"
                                    type="number"
                                    step="0.01"
                                    value={formData.price}
                                    onChange={handleChange}
                                    required
                                    className="h-12 rounded-xl"
                                />
                                <Input
                                    label="MSRP / Compare Price ($)"
                                    name="comparePrice"
                                    type="number"
                                    step="0.01"
                                    value={formData.comparePrice}
                                    onChange={handleChange}
                                    placeholder="Optional"
                                    className="h-12 rounded-xl"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-xs">
                        <CardContent className="p-8 space-y-6">
                            <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                                Narrative & SEO
                            </h3>
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-black tracking-widest uppercase text-slate-500 ml-1">Short Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="3"
                                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:bg-white focus:border-brand/30 transition-all font-medium resize-none"
                                    placeholder="Brief overview of the product..."
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-black tracking-widest uppercase text-slate-500 ml-1">Rich Content / Details</label>
                                <textarea
                                    name="richDescription"
                                    value={formData.richDescription}
                                    onChange={handleChange}
                                    rows="6"
                                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:bg-white focus:border-brand/30 transition-all font-medium"
                                    placeholder="Extended description, specs, features..."
                                />
                            </div>
                            <Input
                                label="Meta Tags (Comma separated)"
                                name="tags"
                                value={formData.tags}
                                onChange={handleChange}
                                placeholder="electronics, audio, wireless..."
                                className="h-12 rounded-xl"
                            />
                        </CardContent>
                    </Card>
                </div>

                {/* Media & Meta */}
                <div className="lg:col-span-4 space-y-8">
                    <Card className="border-none shadow-xs">
                        <CardContent className="p-8 space-y-6">
                            <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                                Product Visuals
                            </h3>

                            <div className="space-y-4">
                                {formData.images.map((img, idx) => (
                                    <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Image {idx + 1}</span>
                                            {formData.images.length > 1 && (
                                                <button type="button" onClick={() => removeImageField(idx)} className="text-red-400 hover:text-red-600 transition-colors">
                                                    <Trash2 size={14} />
                                                </button>
                                            )}
                                        </div>
                                        <Input
                                            placeholder="https://images.unsplash.com/..."
                                            value={img.url}
                                            onChange={(e) => handleImageChange(idx, 'url', e.target.value)}
                                            className="h-10 text-xs rounded-lg"
                                        />
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-lg bg-slate-200 border border-slate-300 overflow-hidden shrink-0">
                                                {img.url ? <img src={img.url} className="object-cover w-full h-full" /> : <ImageIcon className="m-auto text-slate-400 mt-2.5" size={20} />}
                                            </div>
                                            <Input
                                                placeholder="Alt text"
                                                value={img.alt}
                                                onChange={(e) => handleImageChange(idx, 'alt', e.target.value)}
                                                className="h-10 text-xs rounded-lg flex-1"
                                            />
                                        </div>
                                    </div>
                                ))}
                                <Button type="button" variant="outline" onClick={addImageField} className="w-full rounded-2xl h-11 border-dashed border-2 hover:border-brand/40 hover:bg-brand/5 border-slate-200 text-slate-400 hover:text-brand transition-all text-xs font-black uppercase">
                                    <Plus size={16} className="mr-2" />
                                    Add More Images
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-xs bg-slate-900 text-white overflow-hidden relative">
                        <CardContent className="p-8 space-y-6 relative z-10">
                            <h3 className="font-black text-white hover:text-brand transition-colors uppercase tracking-widest text-xs flex items-center gap-2">
                                <CheckCircle2 size={14} className="text-brand" />
                                Storefront Visibility
                            </h3>

                            <div className="space-y-4">
                                <label className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 cursor-pointer transition-all">
                                    <input
                                        type="checkbox"
                                        name="isFeatured"
                                        checked={formData.isFeatured}
                                        onChange={handleChange}
                                        className="h-5 w-5 rounded-lg border-white/20 bg-transparent text-brand focus:ring-brand accent-brand"
                                    />
                                    <div>
                                        <p className="text-sm font-bold">Featured Product</p>
                                        <p className="text-[10px] text-slate-400 mt-0.5">Showcase on homepage main grid</p>
                                    </div>
                                </label>

                                <label className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 cursor-pointer transition-all">
                                    <input
                                        type="checkbox"
                                        name="isTrending"
                                        checked={formData.isTrending}
                                        onChange={handleChange}
                                        className="h-5 w-5 rounded-lg border-white/20 bg-transparent text-brand focus:ring-brand accent-brand"
                                    />
                                    <div>
                                        <p className="text-sm font-bold">Trending Item</p>
                                        <p className="text-[10px] text-slate-400 mt-0.5">Highlight in trending section</p>
                                    </div>
                                </label>
                            </div>

                            <div className="pt-4 flex flex-col gap-4">
                                <div className="text-center">
                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Live Preview Status</p>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest animate-pulse">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                        Ready to Publish
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                        {/* Abstract background element */}
                        <div className="absolute -bottom-12 -right-12 h-40 w-40 bg-brand/10 rounded-full blur-3xl pointer-events-none" />
                    </Card>
                </div>
            </div>
        </form>
    );
}
