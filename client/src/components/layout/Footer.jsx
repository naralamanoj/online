'use client';

import React from 'react';
import Link from 'next/link';
import Container from './Container';
import { Mail, Phone, MapPin } from 'lucide-react';

// Custom Social Icons since Lucide removed brand icons in v1.0
const Facebook = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Twitter = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Instagram = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Github = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-card border-t border-border-custom text-muted-foreground mt-auto">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand Info */}
          <div className="space-y-4">
            <span className="font-display text-2xl font-bold tracking-tight text-brand">
              Shop<span className="text-foreground">Verse</span>
            </span>
            <p className="text-sm leading-relaxed">
              Your premium gateway to curated, high-quality, and modern products. Experience the next era of e-commerce shopping with smooth payments and fast delivery.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="p-2 rounded-full border border-border-custom hover:bg-muted text-muted-foreground hover:text-foreground transition-all">
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 rounded-full border border-border-custom hover:bg-muted text-muted-foreground hover:text-foreground transition-all">
                <Twitter className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 rounded-full border border-border-custom hover:bg-muted text-muted-foreground hover:text-foreground transition-all">
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 rounded-full border border-border-custom hover:bg-muted text-muted-foreground hover:text-foreground transition-all">
                <Github className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/products" className="hover:text-foreground transition-colors">Shop Catalog</Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-foreground transition-colors">View Cart</Link>
              </li>
              <li>
                <Link href="/profile/orders" className="hover:text-foreground transition-colors">Track Orders</Link>
              </li>
              <li>
                <Link href="/profile/wishlist" className="hover:text-foreground transition-colors">My Wishlist</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">Customer Support</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">FAQ & Help</a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">Shipping & Returns</a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4.5 w-4.5 text-brand shrink-0 mt-0.5" />
                <span>100 Technology Dr, Suite 300, San Francisco, CA 94107</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4.5 w-4.5 text-brand shrink-0" />
                <span>+1 (800) 555-0199</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4.5 w-4.5 text-brand shrink-0" />
                <span>support@shopverse.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-border-custom mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {currentYear} ShopVerse Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground">Premium Capstone Application</span>
            <span className="text-border-custom">|</span>
            <span className="text-muted-foreground">Version 1.0.0</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
