'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import CartDrawer from '@/components/cart/CartDrawer';
import Footer from '@/components/footer/Footer';
import Navbar from '@/components/navigation/Navbar';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { toastMessage } = useStore();

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#171717]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />

      {/* Subtle feedback toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 border border-[#D7CFC3] bg-[#171717] px-5 py-3 text-xs tracking-[0.04em] text-[#F7F5F0] shadow-lg"
          >
            <Check className="h-3.5 w-3.5 text-[#9A7655]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
