'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { ShoppingBag, Heart, Shield, RefreshCw, Truck } from 'lucide-react';
import Container from '../../../components/layout/Container';
import Rating from '../../../components/ui/Rating';
import ProductCard from '../../../components/common/ProductCard';
import Skeleton from '../../../components/ui/Skeleton';
import { addItemLocal } from '../../../redux/slices/cartSlice';
import api from '../../../services/api';
import { seedProducts } from '../../../../../server/src/seed/seedData';
import { toast } from 'react-hot-toast';

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        // Attempt backend fetch
        const response = await api.get(`/products/${slug}`);
        setProduct(response.data);
        setActiveImage(response.data.thumbnail || response.data.images[0]?.url);

        // Fetch related products
        const relatedRes = await api.get(`/products/related/${response.data._id}/${response.data.category}`);
        setRelated(relatedRes.data);
      } catch (error) {
        console.warn('API lookup failed, searching local fallback data.', error);

        const localProduct = seedProducts.find(p => p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') === slug);
        if (localProduct) {
          const formatted = {
            ...localProduct,
            _id: `mock-${localProduct.sku}`,
            slug: slug
          };
          setProduct(formatted);
          setActiveImage(formatted.thumbnail || formatted.images[0]?.url);

          // Generate local related products from same category
          const sameCategory = seedProducts
            .filter(p => p.sku !== localProduct.sku && p.category === localProduct.category)
            .slice(0, 4)
            .map((p, idx) => ({
              ...p,
              _id: `mock-rel-${idx}`,
              slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
            }));
          setRelated(sameCategory.length > 0 ? sameCategory : seedProducts
            .filter(p => p.sku !== localProduct.sku)
            .slice(0, 4)
            .map((p, idx) => ({
              ...p,
              _id: `mock-rel-${idx}`,
              slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
            })));
        } else {
          toast.error('Product not found');
          router.push('/products');
        }
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchProductDetails();
    }
  }, [slug]);

  const handleAddToCart = () => {
    if (product.stock < quantity) {
      toast.error(`Only ${product.stock} items available in stock`);
      return;
    }
    dispatch(addItemLocal({ product, quantity, price: product.price }));
    toast.success(`${product.name} (${quantity}) added to cart`);
  };

  if (loading) {
    return (
      <Container className="py-12 space-y-8 animate-pulse">
        <div className="flex flex-col md:flex-row gap-8">
          <Skeleton className="w-full md:w-1/2 aspect-square rounded-3xl" />
          <div className="flex-1 space-y-6">
            <Skeleton className="h-4 w-1/4" variant="text" />
            <Skeleton className="h-8 w-3/4" variant="text" />
            <Skeleton className="h-6 w-1/3" variant="text" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-10 w-1/3 rounded-full" />
          </div>
        </div>
      </Container>
    );
  }

  if (!product) return null;

  return (
    <div className="pb-16">

      {/* Product Details Section */}
      <section className="py-8 border-b border-border-custom bg-card">
        <Container>
          <div className="flex flex-col md:flex-row gap-8 md:gap-12">

            {/* Image Panel */}
            <div className="w-full md:w-1/2 space-y-4">
              <div className="relative aspect-square overflow-hidden rounded-3xl border border-border-custom bg-muted">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Thumbnails */}
              {product.images?.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img.url)}
                      className={`h-16 w-16 rounded-xl border overflow-hidden bg-muted transition-all cursor-pointer ${activeImage === img.url ? 'border-brand ring-2 ring-brand/10' : 'border-border-custom'
                        }`}
                    >
                      <img src={img.url} alt={img.alt || product.name} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Description & Selection Panel */}
            <div className="flex-1 space-y-6">

              {/* Brand and Stock info */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-brand uppercase tracking-widest">{product.brand}</span>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wide uppercase ${product.stock > 0 ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'
                  }`}>
                  {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <Rating value={product.ratings?.average || 0} count={product.ratings?.count || 0} size={18} />

              {/* Price display */}
              <div className="flex items-baseline gap-3 pt-2">
                <span className="text-2xl md:text-3xl font-display font-extrabold text-foreground">
                  ${product.price?.toFixed(2)}
                </span>
                {product.comparePrice > product.price && (
                  <>
                    <span className="text-sm text-muted-foreground line-through decoration-muted-foreground/60">
                      ${product.comparePrice?.toFixed(2)}
                    </span>
                    <span className="text-xs font-bold text-red-500">
                      ({Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}% OFF)
                    </span>
                  </>
                )}
              </div>

              {/* Short description */}
              <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>

              {/* Purchase Options */}
              {product.stock > 0 && (
                <div className="space-y-4 pt-4 border-t border-border-custom">

                  {/* Quantity selector */}
                  <div className="flex items-center gap-3">
                    <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Qty</label>
                    <div className="flex items-center rounded-full border border-border-custom bg-background h-10 px-1">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="h-8 w-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                      <button
                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                        className="h-8 w-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Add to Cart & Buy buttons */}
                  <div className="flex gap-4">
                    <button
                      onClick={handleAddToCart}
                      className="flex-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand hover:bg-brand/95 text-brand-foreground text-sm font-semibold cursor-pointer shadow-sm hover:shadow-md transition-all duration-200"
                    >
                      <ShoppingCart className="h-5 w-5" />
                      Add to Cart
                    </button>
                  </div>

                </div>
              )}

              {/* Technical Specifications */}
              {product.specifications?.length > 0 && (
                <div className="space-y-3 pt-6 border-t border-border-custom">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">Specifications</h3>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
                    {product.specifications.map((spec, index) => (
                      <div key={index} className="flex justify-between py-1.5 border-b border-border-custom/50">
                        <span className="text-muted-foreground">{spec.name}</span>
                        <span className="font-semibold text-foreground">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>
        </Container>
      </section>

      {/* Related Products Grid */}
      {related.length > 0 && (
        <section className="py-12">
          <Container className="space-y-6">
            <h2 className="text-xl font-bold tracking-tight text-foreground">Explore Related Masterpieces</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {related.map((prod) => (
                <ProductCard key={prod._id} product={prod} />
              ))}
            </div>
          </Container>
        </section>
      )}

    </div>
  );
}
// Helper icons
const ShoppingCart = ShoppingBag;
