'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure } from '../../redux/slices/authSlice';
import api from '../../services/api';
import Container from '../../components/layout/Container';
import Card, { CardContent, CardHeader } from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { UserPlus, ArrowRight, ShieldCheck } from 'lucide-react';

export default function RegisterPage() {
    const router = useRouter();
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.auth);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [formError, setFormError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        if (formError) setFormError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            return setFormError('Passwords do not match');
        }

        try {
            dispatch(loginStart());
            const response = await api.post('/auth/register', {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });
            dispatch(loginSuccess(response.data));
            router.push('/');
        } catch (err) {
            dispatch(loginFailure(err.message || 'Registration failed'));
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
            <Container className="max-w-md">
                <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
                    <CardHeader
                        className="text-center pt-8"
                        title="Create Account"
                        subtitle="Join ShopVerse and start your journey with us"
                    />

                    <CardContent className="space-y-6 pb-8">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <Input
                                label="Full Name"
                                placeholder="John Doe"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Email Address"
                                placeholder="name@example.com"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Password"
                                placeholder="••••••••"
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Confirm Password"
                                placeholder="••••••••"
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                error={formError}
                            />

                            <div className="flex items-start gap-2 p-3 rounded-xl bg-muted/50 border border-border-custom">
                                <ShieldCheck className="h-4 w-4 text-brand shrink-0 mt-0.5" />
                                <p className="text-[10px] text-muted-foreground leading-tight">
                                    By clicking sign up, you agree to our <Link href="/terms" className="text-brand font-semibold hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-brand font-semibold hover:underline">Privacy Policy</Link>.
                                </p>
                            </div>

                            {error && (
                                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50">
                                    <p className="text-xs text-red-600 dark:text-red-400 text-center font-medium">
                                        {error}
                                    </p>
                                </div>
                            )}

                            <Button
                                type="submit"
                                className="w-full"
                                loading={loading}
                            >
                                <UserPlus className="h-4 w-4 mr-2" />
                                Create Account
                            </Button>
                        </form>

                        <p className="text-center text-sm text-muted-foreground">
                            Already have an account?{' '}
                            <Link href="/login" className="font-bold text-brand hover:underline inline-flex items-center gap-0.5">
                                Sign in
                                <ArrowRight className="h-3 w-3" />
                            </Link>
                        </p>
                    </CardContent>
                </Card>
            </Container>
        </div>
    );
}
