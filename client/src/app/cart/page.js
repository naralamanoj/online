'use client';

import React from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { removeItemLocal, updateQuantityLocal } from '../../redux/slices/cartSlice';
import Container from '../../components/layout/Container';
import Card, { CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

export default function CartPage() {
    const dispatch = useDispatch();
    const { items, totalPrice, totalQuantity } = useSelector((state) => state.cart);

    const handleUpdateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) return;
        dispatch(updateQuantityLocal({ productId, quantity: newQuantity }));
    };

    const handleRemoveItem = (productId) => {
        dispatch(removeItemLocal(productId));
    };

    if (items.length === 0) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-6">
                <div className="p-8 rounded-full bg-muted border border-border-custom">
                    <ShoppingBag className="h-16 w-16 text-muted-foreground/50" />
                </div>
                <div className="text-center space-y-2">
                    <h2 className="text-2xl font-bold tracking-tight">Your cart is empty</h2>
                    <p className="text-muted-foreground text-sm">Looks like you haven't added anything to your cart yet.</p>
                </div>
                <Link href="/products">
                    <Button size="lg">
                        Start Shopping
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="pb-24 pt-8">
            <Container>
                <h1 className="text-3xl font-extrabold tracking-tight mb-8">Shopping Cart ({totalQuantity})</h1>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Cart Items List */}
                    <div className="lg:col-span-8 space-y-4">
                        {items.map((item) => (
                            <Card key={item.product._id || item.product} className="border-none shadow-xs">
                                <CardContent className="p-4 sm:p-6">
                                    <div className="flex gap-4 sm:gap-6">
                                        {/* Product Image */}
                                        <div className="relative h-24 w-24 sm:h-32 sm:w-32 rounded-2xl overflow-hidden bg-muted border border-border-custom shrink-0">
                                            <img
                                                src={item.product.thumbnail || item.product.images?.[0]?.url || 'https://via.placeholder.com/150'}
                                                alt={item.product.name}
                                                className="object-cover w-full h-full"
                                            />
                                        </div>

                                        {/* Product Info */}
                                        <div className="flex-1 flex flex-col justify-between min-w-0">
                                            <div className="flex justify-between gap-4">
                                                <div>
                                                    <Link href={`/products/${item.product.slug || item.product._id}`}>
                                                        <h3 className="font-bold text-foreground hover:text-brand transition-colors truncate">
                                                            {item.product.name}
                                                        </h3>
                                                    </Link>
                                                    <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{item.product.category?.name || 'Accessories'}</p>
                                                </div>
                                                <p className="font-bold text-foreground">${item.price}</p>
                                            </div>

                                            <div className="flex items-center justify-between mt-4">
                                                {/* Quantity Selector */}
                                                <div className="flex items-center gap-1 p-1 bg-muted rounded-full border border-border-custom">
                                                    <button
                                                        onClick={() => handleUpdateQuantity(item.product._id, item.quantity - 1)}
                                                        className="p-1.5 rounded-full hover:bg-background transition-colors"
                                                    >
                                                        <Minus className="h-3.5 w-3.5" />
                                                    </button>
                                                    <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                                                    <button
                                                        onClick={() => handleUpdateQuantity(item.product._id, item.quantity + 1)}
                                                        className="p-1.5 rounded-full hover:bg-background transition-colors"
                                                    >
                                                        <Plus className="h-3.5 w-3.5" />
                                                    </button>
                                                </div>

                                                {/* Remove Button */}
                                                <button
                                                    onClick={() => handleRemoveItem(item.product._id)}
                                                    className="flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:text-red-600 transition-colors"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                    <span className="hidden sm:inline">Remove</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-24">
                            <Card className="border-none shadow-lg">
                                <CardContent className="p-6 space-y-6">
                                    <h3 className="font-bold text-lg">Order Summary</h3>

                                    <div className="space-y-4 text-sm">
                                        <div className="flex justify-between text-muted-foreground">
                                            <span>Subtotal</span>
                                            <span className="text-foreground font-semibold">${totalPrice}</span>
                                        </div>
                                        <div className="flex justify-between text-muted-foreground">
                                            <span>Shipping</span>
                                            <span className="text-green-600 font-semibold">Free</span>
                                        </div>
                                        <div className="flex justify-between text-muted-foreground">
                                            <span>Estimated Tax</span>
                                            <span className="text-foreground font-semibold">$0.00</span>
                                        </div>
                                        <div className="border-t border-border-custom pt-4 flex justify-between">
                                            <span className="font-bold text-base">Total</span>
                                            <span className="font-extrabold text-xl text-brand">${totalPrice}</span>
                                        </div>
                                    </div>

                                    <Link href="/checkout">
                                        <Button variant="primary" className="w-full h-12 text-sm">
                                            Proceed to Checkout
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Button>
                                    </Link>

                                    <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-muted-foreground">
                                        <ShieldCheck className="h-3.5 w-3.5 text-green-500" />
                                        Secure Checkout powered by ShopVerse
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Promo Code Card */}
                            <Card className="mt-4 border-none shadow-xs">
                                <CardContent className="p-4">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            placeholder="Promo code"
                                            className="flex-1 h-10 px-4 rounded-xl border border-border-custom bg-muted/30 text-xs outline-none focus:border-brand transition-colors"
                                        />
                                        <Button variant="outline" size="sm" className="h-10 rounded-xl">Apply</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
}
