'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { INITIAL_PRODUCTS } from '@/data/products';
import { INITIAL_DEMO_ORDERS } from '@/data/seedOrders';
import {
  addToCartPure,
  getCartItemCount,
  removeFromCartPure,
  updateQuantityPure,
} from '@/lib/cart';
import { calculateCartTotals } from '@/lib/currency';
import { StoreRepository } from '@/lib/repository';
import { CartItem, OrderRecord, OrderStatus } from '@/types/order';
import { Product } from '@/types/product';

interface StoreContextValue {
  products: Product[];
  orders: OrderRecord[];
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  cartTotals: ReturnType<typeof calculateCartTotals>;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isHydrated: boolean;
  toastMessage: string | null;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  showToast: (message: string) => void;
  addToCart: (
    product: Product,
    options: { size: string; color: string; colorHex: string; quantity?: number },
    openDrawer?: boolean
  ) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  isWishlisted: (productId: string) => boolean;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  addOrder: (order: OrderRecord) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_DEMO_ORDERS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const savedCart = window.localStorage.getItem(
          StoreRepository.storageKeys.CART
        );
        if (savedCart) {
          const parsed = JSON.parse(savedCart);
          if (Array.isArray(parsed)) setCart(parsed);
        }

        const savedWishlist = window.localStorage.getItem(
          StoreRepository.storageKeys.WISHLIST
        );
        if (savedWishlist) {
          const parsedWish = JSON.parse(savedWishlist);
          if (Array.isArray(parsedWish)) setWishlist(parsedWish);
        }

        setProducts(StoreRepository.getProducts());
        setOrders(StoreRepository.getOrders());
      } catch {
        // Fall back safely to initial seed data
      } finally {
        setIsHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(
        StoreRepository.storageKeys.CART,
        JSON.stringify(cart)
      );
    } catch {
      // Ignore storage write failure
    }
  }, [cart, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(
        StoreRepository.storageKeys.WISHLIST,
        JSON.stringify(wishlist)
      );
    } catch {
      // Ignore storage write failure
    }
  }, [wishlist, isHydrated]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = useCallback(
    (
      product: Product,
      options: { size: string; color: string; colorHex: string; quantity?: number },
      openDrawer: boolean = true
    ) => {
      if (!product.inStock) {
        showToast(`${product.name} is currently out of stock.`);
        return;
      }
      const primaryImg = product.images[0];
      const item: CartItem = {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        price: product.price,
        image: primaryImg?.src || '/images/clothing_sculpted_dress_1796421698832.jpg',
        imagePosition: primaryImg?.objectPosition,
        size: options.size,
        color: options.color,
        colorHex: options.colorHex,
        quantity: options.quantity ?? 1,
      };
      setCart((prev) => addToCartPure(prev, item));
      if (openDrawer) {
        setIsCartOpen(true);
      } else {
        showToast(`Added ${product.name} to your bag.`);
      }
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((key: string, quantity: number) => {
    setCart((prev) => updateQuantityPure(prev, key, quantity));
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => removeFromCartPure(prev, key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string, productName?: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists
          ? prev.filter((id) => id !== productId)
          : [...prev, productId];
        showToast(
          exists
            ? `Removed${productName ? ` ${productName}` : ''} from saved pieces.`
            : `Saved${productName ? ` ${productName}` : ''} to your wishlist.`
        );
        return next;
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const addProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => {
        const next = [product, ...prev];
        StoreRepository.saveProducts(next);
        return next;
      });
      showToast(`Added "${product.name}" to catalog.`);
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => {
        const next = prev.map((p) => (p.id === product.id ? product : p));
        StoreRepository.saveProducts(next);
        return next;
      });
      showToast(`Updated "${product.name}".`);
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      setProducts((prev) => {
        const next = prev.filter((p) => p.id !== productId);
        StoreRepository.saveProducts(next);
        return next;
      });
      showToast('Product removed from demo catalog.');
    },
    [showToast]
  );

  const addOrder = useCallback((order: OrderRecord) => {
    setOrders((prev) => {
      const next = [order, ...prev];
      StoreRepository.saveOrders(next);
      return next;
    });
  }, []);

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setOrders((prev) => StoreRepository.updateOrderStatus(prev, orderId, status));
      showToast(`Order status updated to ${status}.`);
    },
    [showToast]
  );

  const cartCount = useMemo(() => getCartItemCount(cart), [cart]);
  const cartTotals = useMemo(() => calculateCartTotals(cart), [cart]);

  const value = useMemo<StoreContextValue>(
    () => ({
      products,
      orders,
      cart,
      wishlist,
      cartCount,
      cartTotals,
      isCartOpen,
      isSearchOpen,
      isHydrated,
      toastMessage,
      setIsCartOpen,
      setIsSearchOpen,
      showToast,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      addProduct,
      updateProduct,
      deleteProduct,
      addOrder,
      updateOrderStatus,
    }),
    [
      products,
      orders,
      cart,
      wishlist,
      cartCount,
      cartTotals,
      isCartOpen,
      isSearchOpen,
      isHydrated,
      toastMessage,
      showToast,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      addProduct,
      updateProduct,
      deleteProduct,
      addOrder,
      updateOrderStatus,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
