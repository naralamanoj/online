'use client';

import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { clearCartLocal } from '../../redux/slices/cartSlice';
import api from '../../services/api';
import Container from '../../components/layout/Container';
import Card, { CardContent } from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { CheckCircle2, Truck, CreditCard, ChevronRight, ShieldCheck, ArrowLeft, PackageCheck } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
    const router = useRouter();
    const dispatch = useDispatch();
    const { items, totalPrice } = useSelector((state) => state.cart);
    const { isAuthenticated } = useSelector((state) => state.auth);

    const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
    const [loading, setLoading] = useState(false);
    const [orderData, setOrderData] = useState(null);

    const [shippingAddress, setShippingAddress] = useState({
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'United States'
    });

    const [paymentMethod, setPaymentMethod] = useState('card');

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login?redirect=checkout');
        }
        if (items.length === 0 && step !== 3) {
            router.push('/cart');
        }
    }, [isAuthenticated, items, router, step]);

    const handleNextStep = () => setStep(prev => prev + 1);
    const handlePrevStep = () => setStep(prev => prev - 1);

    const handleSubmitOrder = async () => {
        try {
            setLoading(true);

            const payload = {
                shippingAddress: `${shippingAddress.street}, ${shippingAddress.city}, ${shippingAddress.state} ${shippingAddress.zipCode}, ${shippingAddress.country}`,
                paymentMethod,
                paymentResult: { id: 'dummy_pay_id', status: 'succeeded' }, // Dummy for capstone
                notes: ''
            };

            const response = await api.post('/orders', payload);
            setOrderData(response.data);
            dispatch(clearCartLocal());
            setStep(3);
        } catch (error) {
            alert(error.message || 'Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    const steps = [
        { id: 1, name: 'Shipping', icon: <Truck className="h-4 w-4" /> },
        { id: 2, name: 'Payment', icon: <CreditCard className="h-4 w-4" /> },
        { id: 3, name: 'Review', icon: <CheckCircle2 className="h-4 w-4" /> }
    ];

    if (step === 3) {
        return (
            <Container className="max-w-2xl py-24 text-center">
                <div className="mb-8 flex justify-center">
                    <div className="h-24 w-24 rounded-full bg-green-500/10 border-2 border-green-500/20 flex items-center justify-center text-green-500 animate-bounce">
                        <PackageCheck className="h-12 w-12" />
                    </div>
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight mb-4">Order Placed Successfully!</h1>
                <p className="text-muted-foreground text-lg mb-10 max-w-md mx-auto">
                    Thank you for your purchase. Your order <span className="font-bold text-foreground">#{orderData?._id?.substring(0, 8).toUpperCase()}</span> has been received and is being processed.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/profile/orders">
                        <Button size="lg" className="w-full sm:w-auto h-14 px-8">Track My Order</Button>
                    </Link>
                    <Link href="/products">
                        <Button variant="outline" size="lg" className="w-full sm:w-auto h-14 px-8">Continue Shopping</Button>
                    </Link>
                </div>
            </Container>
        );
    }

    return (
        <div className="pb-24 pt-8">
            <Container>
                {/* Progress Stepper */}
                <div className="flex justify-center mb-12">
                    <div className="flex items-center gap-4">
                        {steps.map((s, idx) => (
                            <React.Fragment key={s.id}>
                                <div className="flex flex-col items-center gap-2">
                                    <div className={`
                    h-10 w-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                    ${step >= s.id ? 'bg-brand border-brand text-brand-foreground shadow-md' : 'bg-muted border-border-custom text-muted-foreground'}
                  `}>
                                        {s.icon}
                                    </div>
                                    <span className={`text-[10px] font-bold uppercase tracking-widest ${step >= s.id ? 'text-brand' : 'text-muted-foreground'}`}>
                                        {s.name}
                                    </span>
                                </div>
                                {idx < steps.length - 1 && (
                                    <div className={`h-0.5 w-12 sm:w-24 mt-[-18px] transition-colors duration-300 ${step > s.id ? 'bg-brand' : 'bg-border-custom'}`} />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Main Checkout Form */}
                    <div className="lg:col-span-8">
                        <Card className="border-none shadow-xs">
                            <CardContent className="p-8">
                                {step === 1 ? (
                                    <div className="space-y-6">
                                        <h2 className="text-2xl font-bold tracking-tight">Shipping Information</h2>
                                        <div className="grid grid-cols-1 gap-6">
                                            <Input
                                                label="Street Address"
                                                placeholder="123 Main St"
                                                value={shippingAddress.street}
                                                onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                                            />
                                            <div className="grid grid-cols-2 gap-4">
                                                <Input
                                                    label="City"
                                                    placeholder="New York"
                                                    value={shippingAddress.city}
                                                    onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                                                />
                                                <Input
                                                    label="State"
                                                    placeholder="NY"
                                                    value={shippingAddress.state}
                                                    onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <Input
                                                    label="Zip Code"
                                                    placeholder="10001"
                                                    value={shippingAddress.zipCode}
                                                    onChange={(e) => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
                                                />
                                                <Input
                                                    label="Country"
                                                    value={shippingAddress.country}
                                                    disabled
                                                    className="bg-muted opacity-80"
                                                />
                                            </div>
                                        </div>
                                        <div className="pt-6 flex justify-end">
                                            <Button onClick={handleNextStep} size="lg" className="px-10 h-14">
                                                Next: Payment
                                                <ChevronRight className="ml-2 h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        <h2 className="text-2xl font-bold tracking-tight">Payment Method</h2>

                                        <div className="space-y-3">
                                            <div
                                                onClick={() => setPaymentMethod('card')}
                                                className={`
                          cursor-pointer p-4 rounded-2xl border-2 transition-all flex items-center justify-between
                          ${paymentMethod === 'card' ? 'border-brand bg-brand/5 shadow-sm' : 'border-border-custom hover:border-brand/40'}
                        `}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={`p-2 rounded-xl ${paymentMethod === 'card' ? 'bg-brand text-brand-foreground' : 'bg-muted text-muted-foreground'}`}>
                                                        <CreditCard className="h-5 w-5" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-sm">Credit / Debit Card</p>
                                                        <p className="text-[11px] text-muted-foreground">Secure payment via Stripe</p>
                                                    </div>
                                                </div>
                                                <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-brand' : 'border-border-custom'}`}>
                                                    {paymentMethod === 'card' && <div className="h-2.5 w-2.5 rounded-full bg-brand" />}
                                                </div>
                                            </div>

                                            <div
                                                onClick={() => setPaymentMethod('cod')}
                                                className={`
                          cursor-pointer p-4 rounded-2xl border-2 transition-all flex items-center justify-between
                          ${paymentMethod === 'cod' ? 'border-brand bg-brand/5 shadow-sm' : 'border-border-custom hover:border-brand/40'}
                        `}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={`p-2 rounded-xl ${paymentMethod === 'cod' ? 'bg-brand text-brand-foreground' : 'bg-muted text-muted-foreground'}`}>
                                                        <Truck className="h-5 w-5" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-sm">Cash on Delivery</p>
                                                        <p className="text-[11px] text-muted-foreground">Pay when your order arrives</p>
                                                    </div>
                                                </div>
                                                <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-brand' : 'border-border-custom'}`}>
                                                    {paymentMethod === 'cod' && <div className="h-2.5 w-2.5 rounded-full bg-brand" />}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="pt-6 flex justify-between border-t border-border-custom">
                                            <Button variant="outline" onClick={handlePrevStep} className="h-12">
                                                <ArrowLeft className="mr-2 h-4 w-4" />
                                                Back
                                            </Button>
                                            <Button onClick={handleSubmitOrder} size="lg" className="px-10 h-14" loading={loading}>
                                                Place Order (${totalPrice + 10})
                                                <PackageCheck className="ml-2 h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Side Summary */}
                    <div className="lg:col-span-4">
                        <Card className="border-none shadow-lg sticky top-24">
                            <CardContent className="p-6 space-y-6">
                                <h3 className="font-bold text-lg">Order Summary</h3>

                                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                    {items.map((item) => (
                                        <div key={item.product._id} className="flex gap-3">
                                            <div className="h-12 w-12 rounded-lg bg-muted border border-border-custom overflow-hidden shrink-0">
                                                <img src={item.product.images?.[0]} alt={item.name} className="object-cover w-full h-full" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-bold truncate">{item.product.name}</p>
                                                <p className="text-[10px] text-muted-foreground">{item.quantity} x ${item.price}</p>
                                            </div>
                                            <p className="text-xs font-bold">${item.quantity * item.price}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t border-border-custom pt-4 space-y-3">
                                    <div className="flex justify-between text-xs text-muted-foreground">
                                        <span>Subtotal</span>
                                        <span className="text-foreground font-semibold">${totalPrice}</span>
                                    </div>
                                    <div className="flex justify-between text-xs text-muted-foreground">
                                        <span>Shipping</span>
                                        <span className="text-foreground font-semibold">$10.00</span>
                                    </div>
                                    <div className="flex justify-between pt-2 border-t border-dashed border-border-custom">
                                        <span className="font-bold">Total</span>
                                        <span className="font-extrabold text-xl text-brand">${totalPrice + 10}</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-center gap-2 pt-2 text-[10px] text-muted-foreground">
                                    <ShieldCheck className="h-3.5 w-3.5 text-green-500" />
                                    Your data is protected by industry standard encryption.
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </Container>
        </div>
    );
}
