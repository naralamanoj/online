'use client';

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { updateUser } from '../../redux/slices/authSlice';
import Container from '../../components/layout/Container';
import Card, { CardContent, CardHeader } from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { User, Mail, Shield, Save, Settings, Package, Heart, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
    });
    const [loading, setLoading] = useState(false);

    if (!isAuthenticated) {
        if (typeof window !== 'undefined') router.push('/login');
        return null;
    }

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call for profile update
        setTimeout(() => {
            dispatch(updateUser(formData));
            setLoading(false);
            alert('Profile updated successfully!');
        }, 1000);
    };

    return (
        <div className="pb-24 pt-8">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Sidebar Navigation */}
                    <div className="lg:col-span-3 space-y-4">
                        <Card className="border-none shadow-xs overflow-hidden">
                            <div className="p-6 text-center bg-brand/5 border-b border-border-custom">
                                <div className="h-20 w-20 rounded-full bg-brand/10 border-2 border-brand/20 flex items-center justify-center text-3xl font-extrabold text-brand mx-auto">
                                    {user?.name?.[0].toUpperCase()}
                                </div>
                                <h3 className="mt-4 font-bold text-foreground truncate">{user?.name}</h3>
                                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                            </div>
                            <div className="p-2 space-y-1">
                                <Link href="/profile" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold bg-brand text-brand-foreground shadow-sm">
                                    <User className="h-4.5 w-4.5" />
                                    General Information
                                </Link>
                                <Link href="/profile/orders" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                                    <Package className="h-4.5 w-4.5" />
                                    My Orders
                                </Link>
                                <Link href="/profile/wishlist" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                                    <Heart className="h-4.5 w-4.5" />
                                    Wishlist
                                </Link>
                                <Link href="/profile/settings" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                                    <Settings className="h-4.5 w-4.5" />
                                    Settings & Security
                                </Link>
                            </div>
                        </Card>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-9 space-y-6">
                        <Card className="border-none shadow-xs">
                            <CardHeader
                                title="Account Settings"
                                subtitle="Manage your personal information and how we contact you"
                            />
                            <CardContent className="pt-2">
                                <form onSubmit={handleUpdate} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Input
                                            label="Full Name"
                                            name="name"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="Your Full Name"
                                            required
                                        />
                                        <Input
                                            label="Email Address"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            disabled
                                            className="bg-muted opacity-80"
                                        />
                                    </div>

                                    <div className="pt-4 flex justify-between items-center border-t border-border-custom">
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <Shield className="h-3.5 w-3.5 text-green-500" />
                                            Verified Account
                                        </div>
                                        <Button type="submit" loading={loading}>
                                            <Save className="h-4 w-4 mr-2" />
                                            Save Changes
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>

                        {/* Account Status */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Card className="border-none shadow-xs p-4 flex gap-4 items-center">
                                <div className="p-2.5 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400">
                                    <Package className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground leading-tight">Total Orders</p>
                                    <p className="text-xl font-bold tracking-tight">12</p>
                                </div>
                            </Card>
                            <Card className="border-none shadow-xs p-4 flex gap-4 items-center">
                                <div className="p-2.5 rounded-2xl bg-brand/10 border border-brand/20 text-brand">
                                    <Heart className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground leading-tight">Wishlist</p>
                                    <p className="text-xl font-bold tracking-tight">5 Items</p>
                                </div>
                            </Card>
                            <Card className="border-none shadow-xs p-4 flex gap-4 items-center">
                                <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400">
                                    <Shield className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground leading-tight">Trust Level</p>
                                    <p className="text-xl font-bold tracking-tight">Pro</p>
                                </div>
                            </Card>
                        </div>
                    </div>

                </div>
            </Container>
        </div>
    );
}
