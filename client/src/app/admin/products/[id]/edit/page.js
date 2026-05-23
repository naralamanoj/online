'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import api from '../../../../services/api';
import ProductForm from '../ProductForm';

export default function EditProductPage() {
    const router = useRouter();
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setFetching(true);
                // We need to fetch by ID, but the public API often uses slugs
                // For admin we'll use a special endpoint or just the ID if the controller supports it
                const { data } = await api.get(`/products/id/${id}`);
                setProduct(data);
            } catch (error) {
                console.error('Error fetching product:', error);
                alert('Could not load product data');
                router.push('/admin/products');
            } finally {
                setFetching(false);
            }
        };

        if (id) fetchProduct();
    }, [id]);

    const handleSubmit = async (formData) => {
        try {
            setLoading(true);
            await api.put(`/products/${id}`, formData);
            router.push('/admin/products');
        } catch (error) {
            console.error('Error updating product:', error);
            alert(error.message || 'Failed to update product');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div className="h-screen flex items-center justify-center animate-pulse"><div className="h-10 w-64 bg-slate-100 rounded-full" /></div>;

    return (
        <ProductForm
            title="Update Product Specifications"
            initialData={product}
            onSubmit={handleSubmit}
            loading={loading}
        />
    );
}
