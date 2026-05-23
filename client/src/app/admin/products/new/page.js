'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../../../services/api';
import ProductForm from '../ProductForm';

export default function NewProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (formData) => {
        try {
            setLoading(true);
            await api.post('/products', formData);
            router.push('/admin/products');
        } catch (error) {
            console.error('Error creating product:', error);
            alert(error.message || 'Failed to create product');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ProductForm
            title="Design a New Product"
            onSubmit={handleSubmit}
            loading={loading}
        />
    );
}
