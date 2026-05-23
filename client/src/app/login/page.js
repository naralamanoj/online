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
import { LogIn, ArrowRight, Mail } from 'lucide-react';

// Custom Github Icon
const Github = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
);

export default function LoginPage() {
    const router = useRouter();
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.auth);

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            dispatch(loginStart());
            const response = await api.post('/auth/login', formData);
            dispatch(loginSuccess(response.data));
            router.push('/');
        } catch (err) {
            dispatch(loginFailure(err.message || 'Login failed'));
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
            <Container className="max-w-md">
                <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
                    <CardHeader
                        className="text-center pt-8"
                        title="Welcome Back"
                        subtitle="Enter your credentials to access your account"
                    />

                    <CardContent className="space-y-6 pb-8">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <Input
                                label="Email Address"
                                placeholder="name@example.com"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <div className="space-y-1">
                                <Input
                                    label="Password"
                                    placeholder="••••••••"
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                                <div className="flex justify-end">
                                    <Link href="/forgot-password" size="sm" className="text-[11px] font-semibold text-brand hover:underline">
                                        Forgot password?
                                    </Link>
                                </div>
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
                                <LogIn className="h-4 w-4 mr-2" />
                                Sign In
                            </Button>
                        </form>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-border-custom"></span>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Button variant="outline" className="rounded-2xl h-11">
                                <Github className="h-4 w-4 mr-2" />
                                GitHub
                            </Button>
                            <Button variant="outline" className="rounded-2xl h-11">
                                <Mail className="h-4 w-4 mr-2" />
                                Google
                            </Button>
                        </div>

                        <p className="text-center text-sm text-muted-foreground">
                            Don&apos;t have an account?{' '}
                            <Link href="/register" className="font-bold text-brand hover:underline inline-flex items-center gap-0.5">
                                Create account
                                <ArrowRight className="h-3 w-3" />
                            </Link>
                        </p>
                    </CardContent>
                </Card>
            </Container>
        </div>
    );
}
