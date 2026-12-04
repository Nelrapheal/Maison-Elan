'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Edit2,
  Eye,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatNaira } from '@/lib/currency';
import { OrderRecord, OrderStatus } from '@/types/order';
import { Product, ProductCategory } from '@/types/product';

const IMAGE_PRESETS = [
  {
    label: 'Sculpted Dress Studio Look',
    src: '/images/clothing_sculpted_dress_1796421698832.jpg',
  },
  {
    label: 'Editorial Archways Campaign',
    src: '/images/editorial_campaign_1796421698468.jpg',
  },
  {
    label: 'Lagos Gallery Evening Gown',
    src: '/images/hero_campaign_1796421698243.jpg',
  },
  {
    label: 'Sculpted Calfskin Bag',
    src: '/images/bags_sculpted_arc_1796421699052.jpg',
  },
  {
    label: 'Travertine Leather Mules',
    src: '/images/shoes_leather_mules_1796421699210.jpg',
  },
  {
    label: 'Bronze Cuff & Silk Scarf',
    src: '/images/accessories_bronze_cuff_1796421699762.jpg',
  },
];

const ORDER_STATUSES: OrderStatus[] = [
  'Pending WhatsApp Confirmation',
  'Confirmed',
  'Processing',
  'Dispatched',
  'Delivered',
  'Cancelled',
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function AdminDashboardPage() {
  const {
    products,
    orders,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders'>(
    'overview'
  );
  const [productSearch, setProductSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);

  // Add/Edit Product Form State
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<ProductCategory>('Clothing');
  const [formPrice, setFormPrice] = useState('68000');
  const [formStock, setFormStock] = useState('10');
  const [formImage, setFormImage] = useState(IMAGE_PRESETS[0].src);
  const [formDescription, setFormDescription] = useState('');
  const [formSizes, setFormSizes] = useState('XS, S, M, L');
  const [formColorName, setFormColorName] = useState('Espresso');
  const [formColorHex, setFormColorHex] = useState('#3B2B23');
  const [formError, setFormError] = useState<string | null>(null);

  const stats = useMemo(() => {
    const totalProducts = products.length;
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(
      (o) =>
        o.status === 'Pending WhatsApp Confirmation' ||
        o.status === 'Processing'
    ).length;
    const revenue = orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + o.total, 0);

    return { totalProducts, totalOrders, pendingOrders, revenue };
  }, [products, orders]);

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, productSearch]);

  const openAddModal = () => {
    setEditingProduct(null);
    setFormName('');
    setFormCategory('Clothing');
    setFormPrice('68000');
    setFormStock('10');
    setFormImage(IMAGE_PRESETS[0].src);
    setFormDescription(
      'Contemporary tailored silhouette crafted for refined movement and quiet presence.'
    );
    setFormSizes('XS, S, M, L');
    setFormColorName('Espresso');
    setFormColorHex('#3B2B23');
    setFormError(null);
    setIsAddModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormCategory(product.category);
    setFormPrice(String(product.price));
    setFormStock(String(product.stockCount));
    setFormImage(product.images[0]?.src || IMAGE_PRESETS[0].src);
    setFormDescription(product.description);
    setFormSizes(product.sizes.join(', '));
    setFormColorName(product.colors[0]?.name || 'Espresso');
    setFormColorHex(product.colors[0]?.hex || '#3B2B23');
    setFormError(null);
    setIsAddModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(formPrice);
    const numericStock = Number(formStock);

    if (formName.trim().length < 2) {
      setFormError('Product name is required.');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setFormError('Enter a valid price in Naira.');
      return;
    }
    if (!Number.isFinite(numericStock) || numericStock < 0) {
      setFormError('Enter a valid stock count.');
      return;
    }

    const parsedSizes = formSizes
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        name: formName.trim(),
        category: formCategory,
        price: Math.round(numericPrice),
        stockCount: Math.floor(numericStock),
        inStock: Math.floor(numericStock) > 0,
        description: formDescription.trim() || editingProduct.description,
        sizes: parsedSizes.length > 0 ? parsedSizes : editingProduct.sizes,
        colors: [
          { name: formColorName.trim() || 'Signature', hex: formColorHex },
          ...editingProduct.colors.slice(1),
        ],
        images: [
          {
            src: formImage,
            alt: formName.trim(),
            objectPosition: editingProduct.images[0]?.objectPosition || '50% 35%',
          },
          ...editingProduct.images.slice(1),
        ],
      });
    } else {
      const id = `me-custom-${Date.now()}`;
      const newProduct: Product = {
        id,
        slug: `${slugify(formName)}-${Date.now().toString().slice(-4)}`,
        name: formName.trim(),
        category: formCategory,
        price: Math.round(numericPrice),
        description:
          formDescription.trim() ||
          'Contemporary atelier piece added via MAISON ÉLAN store management.',
        editorialNote: 'Added via Store Management Demo.',
        materials: 'Curated atelier composition',
        images: [
          {
            src: formImage,
            alt: formName.trim(),
            objectPosition: '50% 35%',
          },
        ],
        sizes: parsedSizes.length > 0 ? parsedSizes : ['One Size'],
        colors: [
          {
            name: formColorName.trim() || 'Espresso',
            hex: formColorHex || '#3B2B23',
          },
        ],
        inStock: Math.floor(numericStock) > 0,
        stockCount: Math.floor(numericStock),
        isNewArrival: true,
        isBestseller: false,
        createdAt: new Date().toISOString(),
      };
      addProduct(newProduct);
    }

    setIsAddModalOpen(false);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
      {/* Header */}
      <header className="flex flex-col justify-between gap-6 border-b border-[#D7CFC3] pb-7 sm:pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7655]">
            Store Management · Local Demo
          </p>
          <h1 className="font-serif-editorial mt-2 text-3xl font-normal text-[#171717] sm:text-5xl">
            ATELIER DASHBOARD.
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#A99D8D] sm:text-sm">
            Demonstration management console using browser persistence. Ready
            for Supabase Auth, row-level access policies, and live PostgreSQL
            inventory in production.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 border border-[#D7CFC3] bg-white px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-[#171717] hover:border-[#171717] sm:px-5"
          >
            <Eye className="h-3.5 w-3.5" />
            View Storefront
          </Link>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 bg-[#171717] px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655] sm:px-5"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Product
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto border-b border-[#D7CFC3] pb-4">
        {(
          [
            { id: 'overview', label: 'Overview' },
            { id: 'products', label: `Products (${products.length})` },
            { id: 'orders', label: `Orders (${orders.length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap shrink-0 px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors sm:px-5 ${
              activeTab === tab.id
                ? 'bg-[#171717] text-[#F7F5F0]'
                : 'border border-[#D7CFC3] bg-white text-[#171717] hover:bg-[#EEEAE2]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* KPI Overview Cards */}
      {activeTab === 'overview' && (
        <div className="mt-8 space-y-8 sm:space-y-10">
          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            <div className="border border-[#D7CFC3] bg-white p-4 sm:p-6">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#A99D8D] sm:text-[11px] sm:tracking-[0.18em]">
                Total Products
              </p>
              <p className="font-serif-editorial tabular-nums mt-2 text-3xl text-[#171717] sm:mt-3 sm:text-4xl">
                {stats.totalProducts}
              </p>
              <p className="mt-1.5 text-xs text-[#A99D8D] sm:mt-2">
                {products.filter((p) => p.inStock).length} in stock
              </p>
            </div>

            <div className="border border-[#D7CFC3] bg-white p-4 sm:p-6">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#A99D8D] sm:text-[11px] sm:tracking-[0.18em]">
                Total Orders
              </p>
              <p className="font-serif-editorial tabular-nums mt-2 text-3xl text-[#171717] sm:mt-3 sm:text-4xl">
                {stats.totalOrders}
              </p>
              <p className="mt-1.5 text-xs text-[#A99D8D] sm:mt-2">
                Local &amp; demo orders
              </p>
            </div>

            <div className="border border-[#D7CFC3] bg-white p-4 sm:p-6">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#A99D8D] sm:text-[11px] sm:tracking-[0.18em]">
                Pending Orders
              </p>
              <p className="font-serif-editorial tabular-nums mt-2 text-3xl text-[#9A7655] sm:mt-3 sm:text-4xl">
                {stats.pendingOrders}
              </p>
              <p className="mt-1.5 text-xs text-[#A99D8D] sm:mt-2">
                Awaiting action
              </p>
            </div>

            <div className="border border-[#D7CFC3] bg-white p-4 sm:p-6">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#A99D8D] sm:text-[11px] sm:tracking-[0.18em]">
                Revenue (Demo)
              </p>
              <p className="font-serif-editorial tabular-nums mt-2 break-words text-2xl text-[#171717] sm:mt-3 sm:text-3xl xl:text-4xl">
                {formatNaira(stats.revenue)}
              </p>
              <p className="mt-1.5 text-xs text-[#A99D8D] sm:mt-2">
                Excludes cancelled
              </p>
            </div>
          </div>

          {/* Quick Preview: Recent Orders */}
          <div className="border border-[#D7CFC3] bg-white p-6">
            <div className="flex items-center justify-between border-b border-[#D7CFC3] pb-4">
              <h2 className="font-serif-editorial text-2xl text-[#171717]">
                Recent Customer Orders
              </h2>
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className="text-xs uppercase tracking-[0.16em] text-[#9A7655] underline underline-offset-4"
              >
                Manage All Orders
              </button>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#D7CFC3] uppercase tracking-[0.14em] text-[#A99D8D]">
                    <th className="py-3 pr-4">Reference</th>
                    <th className="py-3 pr-4">Customer</th>
                    <th className="py-3 pr-4">Total</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3">Update</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D7CFC3]/60">
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order.id}>
                      <td className="tabular-nums py-3 pr-4 font-medium text-[#171717]">
                        {order.reference}
                      </td>
                      <td className="py-3 pr-4 text-[#171717]">
                        {order.customer.fullName}
                      </td>
                      <td className="tabular-nums py-3 pr-4 font-medium">
                        {formatNaira(order.total)}
                      </td>
                      <td className="py-3 pr-4 text-[#9A7655]">
                        {order.status}
                      </td>
                      <td className="py-3">
                        <select
                          aria-label={`Update status for ${order.reference}`}
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(
                              order.id,
                              e.target.value as OrderStatus
                            )
                          }
                          className="border border-[#D7CFC3] bg-[#F7F5F0] px-2.5 py-1.5 text-xs text-[#171717]"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Products Management */}
      {activeTab === 'products' && (
        <div className="mt-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <input
              type="search"
              value={productSearch}
              onChange={(e) => setProductSearch(e.target.value)}
              placeholder="Search products by name or category..."
              aria-label="Search admin products"
              className="w-full max-w-sm border border-[#D7CFC3] bg-white px-4 py-2.5 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
            />
          </div>

          <div className="overflow-x-auto border border-[#D7CFC3] bg-white">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#D7CFC3] bg-[#EEEAE2]/60 uppercase tracking-[0.14em] text-[#A99D8D]">
                  <th className="px-4 py-3.5">Piece</th>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5">Price</th>
                  <th className="px-4 py-3.5">Stock</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D7CFC3]/60">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-[#F7F5F0]/60">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.images[0]?.src}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="h-12 w-10 shrink-0 bg-[#EEEAE2] object-cover"
                        />
                        <span className="font-medium text-[#171717]">
                          {product.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[#A99D8D]">
                      {product.category}
                    </td>
                    <td className="tabular-nums px-4 py-3.5 font-medium text-[#171717]">
                      {formatNaira(product.price)}
                    </td>
                    <td className="tabular-nums px-4 py-3.5 text-[#171717]">
                      {product.stockCount}
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() =>
                          updateProduct({
                            ...product,
                            inStock: !product.inStock,
                            stockCount: !product.inStock
                              ? Math.max(1, product.stockCount || 5)
                              : 0,
                          })
                        }
                        className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] ${
                          product.inStock
                            ? 'bg-[#EEEAE2] text-[#171717]'
                            : 'bg-[#171717] text-[#F7F5F0]'
                        }`}
                      >
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                      </button>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          aria-label={`Edit ${product.name}`}
                          className="inline-flex items-center gap-1 border border-[#D7CFC3] px-2.5 py-1.5 text-[11px] text-[#171717] hover:border-[#171717]"
                        >
                          <Edit2 className="h-3 w-3" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(product.id)}
                          aria-label={`Delete ${product.name}`}
                          className="inline-flex items-center gap-1 border border-[#D7CFC3] px-2.5 py-1.5 text-[11px] text-[#9A7655] hover:border-[#171717] hover:text-[#171717]"
                        >
                          <Trash2 className="h-3 w-3" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Orders Management */}
      {activeTab === 'orders' && (
        <div className="mt-8 space-y-6">
          {orders.length === 0 ? (
            <div className="border border-[#D7CFC3] bg-white p-12 text-center">
              <ShoppingBag className="mx-auto h-8 w-8 text-[#A99D8D]" />
              <p className="mt-3 text-sm text-[#A99D8D]">
                No orders recorded yet. Complete the WhatsApp checkout flow to
                generate an order.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto border border-[#D7CFC3] bg-white">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#D7CFC3] bg-[#EEEAE2]/60 uppercase tracking-[0.14em] text-[#A99D8D]">
                    <th className="px-4 py-3.5">Ref</th>
                    <th className="px-4 py-3.5">Customer</th>
                    <th className="px-4 py-3.5">Destination</th>
                    <th className="px-4 py-3.5">Items</th>
                    <th className="px-4 py-3.5">Total</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D7CFC3]/60">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-[#F7F5F0]/60">
                      <td className="tabular-nums px-4 py-4 font-medium text-[#171717]">
                        {order.reference}
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-medium text-[#171717]">
                          {order.customer.fullName}
                        </p>
                        <p className="text-[#A99D8D]">{order.customer.phone}</p>
                      </td>
                      <td className="px-4 py-4 text-[#171717]">
                        {order.customer.city}, {order.customer.state}
                      </td>
                      <td className="tabular-nums px-4 py-4">
                        {order.items.reduce((s, i) => s + i.quantity, 0)} pcs
                      </td>
                      <td className="tabular-nums px-4 py-4 font-medium text-[#171717]">
                        {formatNaira(order.total)}
                      </td>
                      <td className="px-4 py-4">
                        <select
                          aria-label={`Order status for ${order.reference}`}
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(
                              order.id,
                              e.target.value as OrderStatus
                            )
                          }
                          className="border border-[#D7CFC3] bg-[#F7F5F0] px-2.5 py-1.5 text-xs text-[#171717]"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(order)}
                          className="border border-[#D7CFC3] px-3 py-1.5 text-[11px] text-[#171717] hover:border-[#171717]"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={editingProduct ? 'Edit Product' : 'Add Product'}
        >
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[#D7CFC3] bg-[#F7F5F0] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#D7CFC3] pb-4">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-[#9A7655]" />
                <h2 className="font-serif-editorial text-2xl text-[#171717]">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                aria-label="Close product modal"
                className="flex h-9 w-9 items-center justify-center text-[#171717]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-5 space-y-4 text-sm">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#A99D8D]">
                  Product Name *
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. The Victoria Silk Wrap Dress"
                  className="mt-1.5 w-full border border-[#D7CFC3] bg-white px-3.5 py-2.5 text-sm text-[#171717]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#A99D8D]">
                    Category
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) =>
                      setFormCategory(e.target.value as ProductCategory)
                    }
                    className="mt-1.5 w-full border border-[#D7CFC3] bg-white px-3 py-2.5 text-sm text-[#171717]"
                  >
                    <option value="Clothing">Clothing</option>
                    <option value="Bags">Bags</option>
                    <option value="Shoes">Shoes</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#A99D8D]">
                    Price (₦) *
                  </label>
                  <input
                    type="number"
                    min={1000}
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="tabular-nums mt-1.5 w-full border border-[#D7CFC3] bg-white px-3 py-2.5 text-sm text-[#171717]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#A99D8D]">
                    Stock Count *
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    className="tabular-nums mt-1.5 w-full border border-[#D7CFC3] bg-white px-3 py-2.5 text-sm text-[#171717]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#A99D8D]">
                    Sizes (comma separated)
                  </label>
                  <input
                    type="text"
                    value={formSizes}
                    onChange={(e) => setFormSizes(e.target.value)}
                    className="mt-1.5 w-full border border-[#D7CFC3] bg-white px-3.5 py-2.5 text-sm text-[#171717]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#A99D8D]">
                    Studio Image Asset
                  </label>
                  <select
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    className="mt-1.5 w-full border border-[#D7CFC3] bg-white px-3 py-2.5 text-sm text-[#171717]"
                  >
                    {IMAGE_PRESETS.map((preset) => (
                      <option key={preset.src} value={preset.src}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#A99D8D]">
                    Primary Colour Name
                  </label>
                  <input
                    type="text"
                    value={formColorName}
                    onChange={(e) => setFormColorName(e.target.value)}
                    className="mt-1.5 w-full border border-[#D7CFC3] bg-white px-3.5 py-2.5 text-sm text-[#171717]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#A99D8D]">
                    Swatch Hex
                  </label>
                  <input
                    type="text"
                    value={formColorHex}
                    onChange={(e) => setFormColorHex(e.target.value)}
                    className="mt-1.5 w-full border border-[#D7CFC3] bg-white px-3.5 py-2.5 text-sm text-[#171717]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#A99D8D]">
                  Editorial Description
                </label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="mt-1.5 w-full border border-[#D7CFC3] bg-white px-3.5 py-2.5 text-sm text-[#171717]"
                />
              </div>

              {formError && (
                <p className="text-xs text-[#9A7655]">{formError}</p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="border border-[#D7CFC3] px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-[#171717]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#171717] px-6 py-2.5 text-xs uppercase tracking-[0.16em] text-[#F7F5F0] hover:bg-[#9A7655]"
                >
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Inspect Order Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Order ${selectedOrder.reference}`}
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto border border-[#D7CFC3] bg-[#F7F5F0] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#D7CFC3] pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#9A7655]">
                  Order Reference
                </p>
                <h2 className="font-serif-editorial text-2xl text-[#171717]">
                  {selectedOrder.reference}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
                className="flex h-9 w-9 items-center justify-center text-[#171717]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-xs">
              <div>
                <p className="uppercase tracking-[0.14em] text-[#A99D8D]">
                  Customer
                </p>
                <p className="mt-1 text-sm font-medium text-[#171717]">
                  {selectedOrder.customer.fullName}
                </p>
                <p className="text-[#171717]/80">
                  {selectedOrder.customer.phone} · {selectedOrder.customer.email}
                </p>
              </div>

              <div>
                <p className="uppercase tracking-[0.14em] text-[#A99D8D]">
                  Delivery Address
                </p>
                <p className="mt-1 text-[#171717]">
                  {selectedOrder.customer.address}, {selectedOrder.customer.city}
                  , {selectedOrder.customer.state}
                </p>
              </div>

              <div className="border-t border-[#D7CFC3] pt-4">
                <p className="uppercase tracking-[0.14em] text-[#A99D8D]">
                  Items
                </p>
                <ul className="mt-2 space-y-2">
                  {selectedOrder.items.map((item, idx) => (
                    <li
                      key={`${item.productId}-${idx}`}
                      className="flex justify-between text-[#171717]"
                    >
                      <span>
                        {item.quantity}× {item.name} ({item.size}, {item.color})
                      </span>
                      <span className="tabular-nums font-medium">
                        {formatNaira(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-between border-t border-[#D7CFC3] pt-4 text-sm font-medium text-[#171717]">
                <span>Total</span>
                <span className="tabular-nums">
                  {formatNaira(selectedOrder.total)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
