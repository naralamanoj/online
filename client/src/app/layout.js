import Script from 'next/script';
import { ReduxProvider } from '../redux/provider';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import './globals.css';

export const metadata = {
  title: 'ShopVerse — Premium E-Commerce Store',
  description: 'ShopVerse is a modern, enterprise-grade capstone platform combining advanced frontend engineering and scalable backend architecture.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen antialiased bg-surface-bg text-surface-text">
        <ReduxProvider>
          <Header />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
        </ReduxProvider>
        {/* Script to prevent theme flashing (FOUC) */}
        <Script
          id="theme-initializer"
          src="/theme-init.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
