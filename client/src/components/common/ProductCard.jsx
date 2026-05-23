'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { addItemLocal } from '../../redux/slices/cartSlice';
import Rating from '../ui/Rating';
import { toast } from 'react-hot-toast'; // We can safely assume it is installed or will be configured

export function ProductCard({ product }) {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  const {
    _id,
    name,
    slug,
    brand,
    price,
    comparePrice,
    thumbnail,
    ratings,
    stock
  } = product;

  const discountPercent = comparePrice > price 
    ? Math.round(((comparePrice - price) / comparePrice) * 100)
    : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (stock < 1) {
      toast.error('Product is out of stock');
      return;
    }
    dispatch(addItemLocal({ product, quantity: 1, price }));
    toast.success(`${name} added to cart`);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please sign in to manage wishlist');
      return;
    }
    toast.success('Wishlist updated');
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border-custom bg-card shadow-xs hover:shadow-md transition-all duration-300">
      
      {/* Product Image Panel */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Link href={`/products/${slug}`} className="block h-full w-full">
          <img
            src={thumbnail || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=60'}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Badges */}
        {discountPercent > 0 && (
          <span className="absolute left-3 top-3 inline-flex items-center justify-center rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
            {discountPercent}% OFF
          </span>
        )}
        {stock === 0 && (
          <span className="absolute left-3 top-3 inline-flex items-center justify-center rounded-full bg-slate-900 px-2.5 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
            OUT OF STOCK
          </span>
        )}

        {/* Quick Actions Panel */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleWishlistToggle}
            className="p-2 rounded-full bg-card hover:bg-muted border border-border-custom text-muted-foreground hover:text-foreground cursor-pointer shadow-xs transition-colors"
            title="Add to Wishlist"
          >
            <Heart className="h-4 w-4" />
          </button>
          <Link
            href={`/products/${slug}`}
            className="p-2 rounded-full bg-card hover:bg-muted border border-border-custom text-muted-foreground hover:text-foreground shadow-xs transition-colors"
            title="Quick View"
          >
            <Eye className="h-4 w-4" />
          </Link>
        </div>

      </div>

      {/* Product Info Panel */}
      <div className="flex flex-1 flex-col p-4">
        
        {/* Brand Name */}
        <span className="text-[10px] font-bold text-brand uppercase tracking-wider mb-1">{brand}</span>
        
        {/* Product Title */}
        <Link href={`/products/${slug}`} className="block flex-1 mb-2">
          <h3 className="font-display font-semibold text-foreground text-sm line-clamp-2 leading-tight group-hover:text-brand transition-colors">
            {name}
          </h3>
        </Link>

        {/* Rating Summary */}
        <Rating value={ratings?.average || 0} count={ratings?.count || 0} className="mb-3" />

        {/* Price & Cart Actions */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border-custom/50">
          <div className="flex flex-col">
            {comparePrice > price && (
              <span className="text-[11px] text-muted-foreground line-through decoration-muted-foreground/60 leading-none">
                ${comparePrice.toFixed(2)}
              </span>
            )}
            <span className="font-display font-bold text-foreground text-base leading-none">
              ${price.toFixed(2)}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={stock < 1}
            className="h-9 w-9 rounded-full bg-brand hover:bg-brand/95 disabled:bg-muted text-brand-foreground disabled:text-muted-foreground flex items-center justify-center cursor-pointer transition-colors shadow-xs hover:shadow-md"
            title="Add to Cart"
          >
            <ShoppingBag className="h-4.5 w-4.5" />
          </button>
        </div>

      </div>

    </div>
  );
}

export default ProductCard;
