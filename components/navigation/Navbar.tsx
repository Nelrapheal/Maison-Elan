'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

const NAV_LINKS = [
  { label: 'NEW ARRIVALS', href: '/shop?filter=new' },
  { label: 'CLOTHING', href: '/shop?category=Clothing' },
  { label: 'BAGS', href: '/shop?category=Bags' },
  { label: 'SHOES', href: '/shop?category=Shoes' },
  { label: 'ACCESSORIES', href: '/shop?category=Accessories' },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, setIsCartOpen, isSearchOpen, setIsSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpenedAtPath, setMenuOpenedAtPath] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const mobileMenuOpen = menuOpenedAtPath === pathname;
  const setMobileMenuOpen = (open: boolean) => {
    setMenuOpenedAtPath(open ? pathname : null);
  };

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setIsSearchOpen(false);
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  const solidSurface = !isHome || scrolled || mobileMenuOpen || isSearchOpen;

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#171717] px-3 py-2 text-center text-[9.5px] font-medium uppercase tracking-[0.11em] text-[#F7F5F0] whitespace-nowrap sm:px-4 sm:text-[11px] sm:tracking-[0.22em]">
        COMPLIMENTARY DELIVERY ON ORDERS ABOVE ₦150,000
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          solidSurface
            ? 'border-b border-[#D7CFC3] bg-[#F7F5F0] text-[#171717]'
            : 'border-b border-transparent bg-[#F7F5F0]/85 text-[#171717]'
        }`}
      >
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 sm:px-8 lg:flex lg:justify-between lg:gap-8 lg:px-12">
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="-ml-2 flex h-10 w-10 items-center justify-center text-[#171717]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {/* Zone 1: Brand Wordmark */}
          <Link
            href="/"
            className="font-serif-editorial justify-self-center whitespace-nowrap shrink-0 text-lg font-semibold tracking-[0.14em] text-[#171717] sm:text-2xl lg:justify-self-auto"
          >
            MAISON ÉLAN
          </Link>

          {/* Zone 2: Center Navigation Links */}
          <nav
            aria-label="Primary categories"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group relative whitespace-nowrap shrink-0 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#171717] transition-colors hover:text-[#9A7655]"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#9A7655] transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          {/* Zone 3: Right Actions */}
          <div className="flex items-center justify-end gap-0.5 shrink-0 sm:gap-2">
            <button
              type="button"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Search collection"
              aria-expanded={isSearchOpen}
              className="flex h-9 w-9 items-center justify-center text-[#171717] transition-colors hover:text-[#9A7655] sm:h-10 sm:w-10"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <Link
              href="/admin"
              aria-label="Store administration and account"
              className="hidden h-9 w-9 items-center justify-center text-[#171717] transition-colors hover:text-[#9A7655] sm:flex sm:h-10 sm:w-10"
            >
              <User className="h-[18px] w-[18px]" />
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="relative flex h-9 items-center gap-1 px-1.5 text-[#171717] transition-colors hover:text-[#9A7655] sm:h-10 sm:gap-1.5 sm:px-2"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              <span
                data-testid="nav-cart-count"
                className="tabular-nums text-[11px] font-medium tracking-[0.06em]"
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="border-t border-[#D7CFC3] bg-[#F7F5F0] px-4 py-3.5 sm:px-8 sm:py-4 lg:px-12"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="mx-auto flex max-w-2xl items-center gap-2 sm:gap-3"
              >
                <Search className="h-4 w-4 shrink-0 text-[#A99D8D]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pieces, bags, mules..."
                  aria-label="Search products"
                  autoFocus
                  className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#171717] placeholder:text-[#A99D8D] focus:outline-none"
                />
                <button
                  type="submit"
                  className="whitespace-nowrap shrink-0 bg-[#171717] px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655] sm:px-5"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close search"
                  className="flex h-9 w-9 shrink-0 items-center justify-center text-[#171717] hover:text-[#9A7655]"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#171717]/40"
            />
            <motion.nav
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col justify-between bg-[#F7F5F0] p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#D7CFC3] pb-4">
                  <span className="font-serif-editorial text-xl font-semibold tracking-[0.14em] text-[#171717]">
                    MAISON ÉLAN
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close menu"
                    className="flex h-10 w-10 items-center justify-center text-[#171717]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <ul className="mt-6 space-y-1">
                  {NAV_LINKS.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#171717] hover:text-[#9A7655]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/shop"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#171717] hover:text-[#9A7655]"
                    >
                      THE COLLECTION
                    </Link>
                  </li>
                </ul>

                <div className="mt-8 border-t border-[#D7CFC3] pt-6 space-y-2">
                  <Link
                    href="/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-sm text-[#171717] hover:text-[#9A7655]"
                  >
                    Our Story
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-sm text-[#171717] hover:text-[#9A7655]"
                  >
                    Contact &amp; Concierge
                  </Link>
                  <Link
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-sm text-[#171717] hover:text-[#9A7655]"
                  >
                    Store Management (Demo)
                  </Link>
                </div>
              </div>

              <div className="border-t border-[#D7CFC3] pt-4 text-xs text-[#A99D8D]">
                <p>Lagos, Nigeria · Est. 2022</p>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
