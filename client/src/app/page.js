'use client';

import React, { useState, useEffect } from 'react';
import Container from '../components/layout/Container';
import BannerCarousel from '../components/common/BannerCarousel';
import ProductCard from '../components/common/ProductCard';
import { ProductCardSkeleton } from '../components/ui/Skeleton';
import api from '../services/api';
import { seedProducts } from '../../../server/src/seed/seedData';
import { ShieldCheck, Truck, RotateCcw, Headphones, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        // Attempt to load products from Express API
        const response = await api.get('/products');
        setProducts(response.data.products);
      } catch (error) {
        console.warn('API connection failed, falling back to local seed data for demonstration.', error);
        // Fallback to local mock products with generated slugs
        setProducts(seedProducts.map((p, index) => ({
          ...p,
          _id: `mock-${index}`,
          slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
        })));
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);
  const trendingProducts = products.filter(p => p.isTrending).slice(0, 4);

  const valueProps = [
    { icon: <Truck className="h-6 w-6 text-brand" />, title: 'Free Shipping', desc: 'On orders over $100' },
    { icon: <RotateCcw className="h-6 w-6 text-brand" />, title: 'Easy Returns', desc: '30-day money back guarantee' },
    { icon: <ShieldCheck className="h-6 w-6 text-brand" />, title: 'Secure Payments', desc: 'Fully encrypted connections' },
    { icon: <Headphones className="h-6 w-6 text-brand" />, title: '24/7 Support', desc: 'Dedicated customer service desk' },
  ];

  return (
    <div className="space-y-12 pb-16">

      {/* Hero Slideshow Section */}
      <section className="mt-4">
        <Container>
          <BannerCarousel />
        </Container>
      </section>

      {/* Value Propositions */}
      <section>
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 rounded-3xl bg-card border border-border-custom shadow-xs">
            {valueProps.map((prop, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <div className="p-2.5 rounded-2xl bg-brand/10 border border-brand/20 shrink-0">
                  {prop.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm leading-tight">{prop.title}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{prop.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Products Grid */}
      <section>
        <Container className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">Featured Masterpieces</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Top-tier product recommendations selected by our style editors</p>
            </div>
            <Link href="/products" className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:text-brand/90 transition-colors">
              Browse all
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, idx) => <ProductCardSkeleton key={idx} />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Dynamic Mid-Page Marketing Banner */}
      <section>
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 md:p-12 text-white border border-white/5 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-brand font-bold text-xs uppercase tracking-widest">Limited Offer</span>
              <h3 className="font-display font-extrabold text-2xl md:text-3xl leading-tight">Build the Perfect Desk Setup</h3>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                Unlock high productivity and reduce stress with walnut wood design accessories and ergonomic workout accessories. Free shipping and discounts apply for a limited time.
              </p>
            </div>
            <div className="shrink-0">
              <Link href="/products" className="inline-flex h-11 items-center justify-center rounded-full bg-white hover:bg-slate-100 px-6 text-xs font-semibold text-slate-900 shadow-sm active:scale-98 transition-all">
                Shop Workspace
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Trending Products Grid */}
      <section>
        <Container className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">Trending Right Now</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Most-purchased items by our worldwide shopping community</p>
            </div>
            <Link href="/products" className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:text-brand/90 transition-colors">
              See what is new
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, idx) => <ProductCardSkeleton key={idx} />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {trendingProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </Container>
      </section>

    </div>
  );
}
