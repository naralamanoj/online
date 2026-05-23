'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Container from '../../components/layout/Container';
import ProductCard from '../../components/common/ProductCard';
import { ProductCardSkeleton } from '../../components/ui/Skeleton';
import api from '../../services/api';
import { seedProducts } from '../../../../server/src/seed/seedData';
import { Filter, SlidersHorizontal, Search } from 'lucide-react';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const querySearch = searchParams.get('search') || '';
  const queryCategory = searchParams.get('category') || '';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Local Filter States
  const [search, setSearch] = useState(querySearch);
  const [category, setCategory] = useState(queryCategory);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Trigger search updates when query parameters change
  useEffect(() => {
    setSearch(querySearch);
    setCategory(queryCategory);
  }, [querySearch, queryCategory]);

  useEffect(() => {
    const fetchFilteredProducts = async () => {
      try {
        setLoading(true);
        const params = {};
        if (search) params.search = search;
        if (category && category !== 'All') params.category = category;
        if (minPrice) params.minPrice = minPrice;
        if (maxPrice) params.maxPrice = maxPrice;
        params.sort = sortBy;

        const response = await api.get('/products', { params });
        setProducts(response.data.products);
      } catch (error) {
        console.warn('API error, using client-side mock filter logic.', error);

        let filtered = [...seedProducts].map((p, index) => ({
          ...p,
          _id: `mock-${index}`,
          slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
        }));

        if (search) {
          filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.description.toLowerCase().includes(search.toLowerCase())
          );
        }

        if (category && category !== 'All') {
          const categorySlug = category.toLowerCase();
          filtered = filtered.filter(p => {
            const prodCat = (p.category || '').toLowerCase();
            if (categorySlug === 'electronics') return prodCat === 'electronics';
            if (categorySlug === 'fashion') return prodCat === 'fashion';
            if (categorySlug === 'home') return prodCat.includes('home');
            if (categorySlug === 'fitness') return prodCat.includes('fitness');
            return true;
          });
        }

        if (minPrice) {
          filtered = filtered.filter(p => p.price >= parseFloat(minPrice));
        }

        if (maxPrice) {
          filtered = filtered.filter(p => p.price <= parseFloat(maxPrice));
        }

        // Sort
        if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
        else if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
        else if (sortBy === 'rating') filtered.sort((a, b) => (b.ratings?.average || 0) - (a.ratings?.average || 0));

        setProducts(filtered);
      } finally {
        setLoading(false);
      }
    };

    fetchFilteredProducts();
  }, [search, category, minPrice, maxPrice, sortBy]);

  const handleClearFilters = () => {
    setSearch('');
    setCategory('All');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('newest');
    router.push('/products');
  };

  const categories = ['All', 'Electronics', 'Fashion', 'Home', 'Fitness'];

  return (
    <Container className="py-8">
      <div className="flex flex-col lg:flex-row gap-8">

        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-6 shrink-0">
          <div className="flex items-center justify-between pb-4 border-b border-border-custom">
            <h2 className="text-md font-bold text-foreground flex items-center gap-2">
              <SlidersHorizontal className="h-4.5 w-4.5" />
              Filter Products
            </h2>
            <button
              onClick={handleClearFilters}
              className="text-xs font-semibold text-brand hover:underline cursor-pointer"
            >
              Reset
            </button>
          </div>

          {/* Search Input */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Search Keywords</label>
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Type to search..."
                className="w-full h-9 pl-9 pr-3 rounded-lg border border-border-custom bg-card text-xs outline-none focus:border-brand"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          {/* Categories Filter */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Product Categories</label>
            <div className="flex flex-col gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${category === cat
                    ? 'bg-brand/10 border border-brand/20 text-brand'
                    : 'border border-transparent hover:bg-muted text-muted-foreground'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Price Bounds ($)</label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-border-custom bg-card text-xs outline-none focus:border-brand"
              />
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-border-custom bg-card text-xs outline-none focus:border-brand"
              />
            </div>
          </div>

          {/* Sort By Filter */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Sort Results</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full h-9 px-2 rounded-lg border border-border-custom bg-card text-xs outline-none focus:border-brand"
            >
              <option value="newest">Newest Releases</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

        </aside>

        {/* Product Catalog Grid */}
        <div className="flex-1 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-border-custom/50">
            <p className="text-xs text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{products.length}</span> items
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, idx) => <ProductCardSkeleton key={idx} />)}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border border-dashed border-border-custom rounded-3xl bg-card">
              <p className="text-sm text-muted-foreground">No products match your active search filters.</p>
              <button
                onClick={handleClearFilters}
                className="mt-4 px-5 h-9 rounded-full bg-brand text-xs font-semibold text-brand-foreground shadow-xs cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

      </div>
    </Container>
  );
}
