'use client';

import React, { useState, useEffect, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldAlert,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Milk,
  Sparkles,
  Lock,
  Unlock,
  ArrowLeft,
  RefreshCw,
  Search,
  Check,
  AlertCircle,
  Eye,
  Sliders,
  User,
  KeyRound,
  LogOut,
  Save,
  Store,
  Package,
  Loader2
} from 'lucide-react';
import { Product, ProductCategory, DAIRY_CATEGORIES, SiteConfig } from '@/types';

type ProfileForm = {
  farmNameEn: string;
  farmNameMr: string;
  sloganEn: string;
  sloganMr: string;
  ownerNameEn: string;
  ownerNameMr: string;
  phone: string;
  whatsapp: string;
  email: string;
  addressEn: string;
  addressMr: string;
  businessHoursEn: string;
  businessHoursMr: string;
  googleMapsUrl: string;
  instagram: string;
  facebook: string;
  youtube: string;
  fssaiLicenseNumber: string;
};

interface AdminPageProps {
  params: Promise<{ locale: 'mr' | 'en' }>;
}

export default function AdminPage(props: AdminPageProps) {
  const params = use(props.params);

  const {
    locale
  } = params;

  const isMr = locale === 'mr';

  // Auth state (server-verified via HTTP-only session cookie)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authChecking, setAuthChecking] = useState<boolean>(true);
  const [loginId, setLoginId] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');
  const [loginLoading, setLoginLoading] = useState<boolean>(false);

  // Which management area is active: products or farm profile
  const [activeTab, setActiveTab] = useState<'products' | 'profile'>('products');

  // Profile management state
  const [profileForm, setProfileForm] = useState<ProfileForm | null>(null);
  const [profileLoading, setProfileLoading] = useState<boolean>(false);
  const [profileSaving, setProfileSaving] = useState<boolean>(false);

  // Products state
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    nameEn: '',
    nameMr: '',
    shortDescriptionEn: '',
    shortDescriptionMr: '',
    descriptionEn: '',
    descriptionMr: '',
    category: 'milk' as ProductCategory,
    price: '',
    priceUnit: 'per Litre',
    packSizes: '500 ml, 1 Litre',
    images: '/images/products/fresh-cow-milk.jpg',
    available: true,
    featured: false,
    storageInformationEn: 'Keep refrigerated below 4°C.',
    storageInformationMr: '४ अंश सेल्सिअस किंवा त्याहून कमी तापमानात फ्रिजमध्ये ठेवावे.',
  });

  // Check existing server session on mount
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/admin/session', { cache: 'no-store' });
        const data = await res.json();
        if (active) setIsAuthenticated(Boolean(data.authenticated));
      } catch {
        if (active) setIsAuthenticated(false);
      } finally {
        if (active) setAuthChecking(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/products', { cache: 'no-store' });
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (data.success) {
        setProducts(data.products);
      }
    } catch (err) {
      console.error('Failed to load products:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch farm profile
  const fetchProfile = async () => {
    try {
      setProfileLoading(true);
      const res = await fetch('/api/admin/profile', { cache: 'no-store' });
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (data.success) {
        const p: SiteConfig = data.profile;
        setProfileForm({
          farmNameEn: p.farmNameEn || '',
          farmNameMr: p.farmNameMr || '',
          sloganEn: p.sloganEn || '',
          sloganMr: p.sloganMr || '',
          ownerNameEn: p.ownerNameEn || '',
          ownerNameMr: p.ownerNameMr || '',
          phone: p.phone || '',
          whatsapp: p.whatsapp || '',
          email: p.email || '',
          addressEn: p.addressEn || '',
          addressMr: p.addressMr || '',
          businessHoursEn: p.businessHoursEn || '',
          businessHoursMr: p.businessHoursMr || '',
          googleMapsUrl: p.googleMapsUrl || '',
          instagram: p.social?.instagram || '',
          facebook: p.social?.facebook || '',
          youtube: p.social?.youtube || '',
          fssaiLicenseNumber: p.registration?.fssaiLicenseNumber || '',
        });
      }
    } catch (err) {
      console.error('Failed to load profile:', err);
    } finally {
      setProfileLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchProducts();
      fetchProfile();
    }
  }, [isAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: loginId, password: loginPassword }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        setLoginPassword('');
        setLoginError('');
      } else {
        setLoginError(
          data.error ||
            (isMr ? 'चुकीचा ॲडमिन आयडी किंवा पासवर्ड.' : 'Invalid admin ID or password.')
        );
      }
    } catch (err: any) {
      setLoginError(err.message || (isMr ? 'लॉगिन अयशस्वी.' : 'Login failed.'));
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } catch {
      // ignore network errors on logout
    }
    setIsAuthenticated(false);
    setLoginId('');
    setLoginPassword('');
    setActiveTab('products');
  };

  // Save farm profile
  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileForm) return;

    if (!profileForm.farmNameEn.trim() || !profileForm.farmNameMr.trim()) {
      showStatus('error', isMr ? 'कृपया इंग्रजी व मराठी दोन्ही फार्म नावे भरा.' : 'Please provide both English and Marathi farm names.');
      return;
    }

    const payload = {
      farmNameEn: profileForm.farmNameEn,
      farmNameMr: profileForm.farmNameMr,
      sloganEn: profileForm.sloganEn,
      sloganMr: profileForm.sloganMr,
      ownerNameEn: profileForm.ownerNameEn,
      ownerNameMr: profileForm.ownerNameMr,
      phone: profileForm.phone,
      whatsapp: profileForm.whatsapp,
      email: profileForm.email,
      addressEn: profileForm.addressEn,
      addressMr: profileForm.addressMr,
      businessHoursEn: profileForm.businessHoursEn,
      businessHoursMr: profileForm.businessHoursMr,
      googleMapsUrl: profileForm.googleMapsUrl,
      social: {
        instagram: profileForm.instagram,
        facebook: profileForm.facebook,
        youtube: profileForm.youtube,
      },
      registration: {
        fssaiLicenseNumber: profileForm.fssaiLicenseNumber,
      },
    };

    try {
      setProfileSaving(true);
      const res = await fetch('/api/admin/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (data.success) {
        showStatus('success', isMr ? 'फार्म प्रोफाइल जतन झाली. बदल वेबसाइटवर दिसतील.' : 'Farm profile saved. Changes now reflect across the site.');
      } else {
        showStatus('error', data.error);
      }
    } catch (err: any) {
      showStatus('error', err.message);
    } finally {
      setProfileSaving(false);
    }
  };

  // Toggle availability
  const handleToggleAvailability = async (id: string) => {
    try {
      setActionLoading(id);
      const res = await fetch('/api/admin/products', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action: 'toggle-availability' }),
      });
      const data = await res.json();
      if (data.success) {
        setProducts(products.map((p) => (p.id === id ? data.product : p)));
        showStatus('success', isMr ? 'उपलब्धता स्थिती अद्यतनित झाली.' : 'Availability status updated.');
      } else {
        showStatus('error', data.error);
      }
    } catch (err: any) {
      showStatus('error', err.message);
    } finally {
      setActionLoading(null);
    }
  };

  // Delete product
  const handleDeleteProduct = async (id: string, name: string) => {
    const confirmMsg = isMr
      ? `तुम्हाला खात्री आहे का की "${name}" हे उत्पादन काढून टाकायचे आहे?`
      : `Are you sure you want to remove "${name}" from the product list?`;
    if (!window.confirm(confirmMsg)) return;

    try {
      setActionLoading(id);
      const res = await fetch(`/api/admin/products?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setProducts(products.filter((p) => p.id !== id));
        showStatus('success', isMr ? 'उत्पादन यशस्वीरित्या काढून टाकले.' : 'Product removed successfully.');
      } else {
        showStatus('error', data.error);
      }
    } catch (err: any) {
      showStatus('error', err.message);
    } finally {
      setActionLoading(null);
    }
  };

  // Open modal for new product
  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormData({
      nameEn: '',
      nameMr: '',
      shortDescriptionEn: '',
      shortDescriptionMr: '',
      descriptionEn: '',
      descriptionMr: '',
      category: 'milk',
      price: '',
      priceUnit: 'per Litre',
      packSizes: '500 ml, 1 Litre',
      images: '/images/products/fresh-cow-milk.jpg',
      available: true,
      featured: false,
      storageInformationEn: 'Keep refrigerated below 4°C.',
      storageInformationMr: '४ अंश सेल्सिअस किंवा त्याहून कमी तापमानात फ्रिजमध्ये ठेवावे.',
    });
    setIsModalOpen(true);
  };

  // Open modal for editing
  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      nameEn: product.nameEn,
      nameMr: product.nameMr,
      shortDescriptionEn: product.shortDescriptionEn,
      shortDescriptionMr: product.shortDescriptionMr,
      descriptionEn: product.descriptionEn,
      descriptionMr: product.descriptionMr,
      category: product.category,
      price: product.price !== null && product.price !== undefined ? String(product.price) : '',
      priceUnit: product.priceUnit || 'per pack',
      packSizes: product.packSizes.join(', '),
      images: product.images[0] || '',
      available: product.available,
      featured: product.featured,
      storageInformationEn: product.storageInformationEn || '',
      storageInformationMr: product.storageInformationMr || '',
    });
    setIsModalOpen(true);
  };

  // Submit modal form
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nameEn.trim() || !formData.nameMr.trim()) {
      alert(isMr ? 'कृपया इंग्रजी आणि मराठी दोन्ही नावे प्रविष्ट करा.' : 'Please enter names in both English and Marathi.');
      return;
    }

    const packSizesArray = formData.packSizes
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      nameEn: formData.nameEn,
      nameMr: formData.nameMr,
      shortDescriptionEn: formData.shortDescriptionEn || formData.nameEn,
      shortDescriptionMr: formData.shortDescriptionMr || formData.nameMr,
      descriptionEn: formData.descriptionEn || formData.shortDescriptionEn || formData.nameEn,
      descriptionMr: formData.descriptionMr || formData.shortDescriptionMr || formData.nameMr,
      category: formData.category,
      price: formData.price.trim() !== '' ? Number(formData.price) : null,
      priceUnit: formData.priceUnit,
      packSizes: packSizesArray.length > 0 ? packSizesArray : ['Standard Pack'],
      images: [formData.images.trim()],
      available: formData.available,
      featured: formData.featured,
      storageInformationEn: formData.storageInformationEn,
      storageInformationMr: formData.storageInformationMr,
    };

    try {
      setActionLoading('form');
      if (editingProduct) {
        // Update
        const res = await fetch('/api/admin/products', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingProduct.id, ...payload }),
        });
        const data = await res.json();
        if (data.success) {
          setProducts(products.map((p) => (p.id === editingProduct.id ? data.product : p)));
          setIsModalOpen(false);
          showStatus('success', isMr ? 'उत्पादन यशस्वीरित्या अद्यतनित झाले.' : 'Product updated successfully.');
        } else {
          alert(data.error);
        }
      } else {
        // Add
        const res = await fetch('/api/admin/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (data.success) {
          setProducts([data.product, ...products]);
          setIsModalOpen(false);
          showStatus('success', isMr ? 'नवीन दुग्ध उत्पादन जोडले गेले!' : 'New dairy product added successfully!');
        } else {
          alert(data.error);
        }
      }
    } catch (err: any) {
      alert(err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const showStatus = (type: 'success' | 'error', text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => setStatusMessage(null), 4000);
  };

  // Filter products by search and category
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.nameMr.includes(searchTerm) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  // While verifying the server session, show a lightweight loader
  if (authChecking) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="flex items-center gap-3 text-farmGreen-800 font-medium">
          <Loader2 className="w-6 h-6 animate-spin text-farmGreen-700" />
          <span>{isMr ? 'सत्र तपासत आहे...' : 'Checking session...'}</span>
        </div>
      </div>
    );
  }

  // Credential Login Screen (Admin ID + Password)
  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-cream-50 rounded-3xl border-2 border-gheeGold-400 p-8 shadow-elevated">
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-farmGreen-100 border border-farmGreen-300 flex items-center justify-center mx-auto text-farmGreen-800 mb-3 shadow-inner">
              <Lock className="w-7 h-7 text-farmGreen-800" />
            </div>
            <h1 className="font-heading text-2xl font-bold text-farmGreen-950">
              {isMr ? 'डेअरी ॲडमिन नियंत्रण कक्ष' : 'Dairy Farm Admin Portal'}
            </h1>
            <p className="text-xs text-farmGreen-800 mt-1 font-sans">
              {isMr
                ? 'केवळ फार्म प्रोफाइल व दुग्ध उत्पादने व्यवस्थापित करण्यासाठी.'
                : 'Restricted panel to manage the farm profile & dairy products only.'}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1.5">
                {isMr ? 'ॲडमिन आयडी' : 'Admin ID'}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-farmGreen-700/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder={isMr ? 'आयडी टाका' : 'Enter admin ID'}
                  autoComplete="username"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-cream-100 border border-cream-300 focus:outline-none focus:ring-2 focus:ring-farmGreen-700 text-farmGreen-950"
                  autoFocus
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1.5">
                {isMr ? 'पासवर्ड' : 'Password'}
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-farmGreen-700/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder={isMr ? 'पासवर्ड टाका' : 'Enter password'}
                  autoComplete="current-password"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-cream-100 border border-cream-300 focus:outline-none focus:ring-2 focus:ring-farmGreen-700 text-farmGreen-950"
                />
              </div>
            </div>

            {loginError && (
              <p className="text-xs text-red-600 font-medium text-center bg-red-50 border border-red-200 rounded-lg py-2 px-3">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3.5 rounded-xl bg-farmGreen-800 hover:bg-farmGreen-900 disabled:opacity-60 text-cream-50 font-bold text-sm shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              {loginLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{isMr ? 'ॲडमिन पॅनलमध्ये प्रवेश करा' : 'Sign In to Admin Panel'}</span>
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-cream-200 text-center">
            <Link
              href={`/${locale}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-earthBrown-700 hover:text-earthBrown-900"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isMr ? 'मुख्य वेबसाइटवर परत जा' : 'Back to Main Website'}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 lg:py-12 bg-cream-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-cream-50 p-6 rounded-3xl border border-cream-300 shadow-soft">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-gheeGold-500 text-farmGreen-950 uppercase">
                {isMr ? 'डेअरी व्यवस्थापन' : 'Dairy Management'}
              </span>
              <span className="text-xs text-farmGreen-800 font-medium">
                {isMr ? 'केवळ अस्सल दुग्ध उत्पादने' : 'Strictly Authentic Dairy Products'}
              </span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-farmGreen-950">
              {activeTab === 'products'
                ? (isMr ? 'दुग्ध उत्पादने ॲडमिन पॅनल' : 'Dairy Products Admin Dashboard')
                : (isMr ? 'फार्म प्रोफाइल व्यवस्थापन' : 'Farm Profile Management')}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {activeTab === 'products' && (
              <button
                onClick={handleOpenAddModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-farmGreen-800 hover:bg-farmGreen-900 text-cream-50 font-bold text-sm shadow-md transition-all active:scale-95"
              >
                <Plus className="w-4 h-4 text-gheeGold-400" />
                <span>{isMr ? 'नवीन दुग्ध उत्पादन जोडा' : 'Add Dairy Product'}</span>
              </button>
            )}

            <Link
              href={`/${locale}`}
              target="_blank"
              className="p-2.5 rounded-xl bg-cream-200 text-farmGreen-900 hover:bg-cream-300 transition-colors"
              title={isMr ? 'लाइव्ह वेबसाइट पहा' : 'View Live Website'}
            >
              <Eye className="w-5 h-5" />
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-earthBrown-100 text-earthBrown-800 hover:bg-earthBrown-200 transition-colors font-bold text-sm"
              title={isMr ? 'लॉग आऊट' : 'Sign Out'}
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">{isMr ? 'लॉग आऊट' : 'Sign Out'}</span>
            </button>
          </div>
        </div>

        {/* Tab Switcher: Profile vs Products (the only two admin capabilities) */}
        <div className="flex items-center gap-2 bg-cream-50 p-2 rounded-2xl border border-cream-300 shadow-soft w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('products')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'products'
                ? 'bg-farmGreen-800 text-cream-50 shadow-sm'
                : 'text-farmGreen-900 hover:bg-cream-200'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>{isMr ? 'उत्पादने' : 'Products'}</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'profile'
                ? 'bg-farmGreen-800 text-cream-50 shadow-sm'
                : 'text-farmGreen-900 hover:bg-cream-200'
            }`}
          >
            <Store className="w-4 h-4" />
            <span>{isMr ? 'फार्म प्रोफाइल' : 'Farm Profile'}</span>
          </button>
        </div>

        {/* Status Notification Alert */}
        {statusMessage && (
          <div
            className={`p-4 rounded-2xl flex items-center gap-3 text-sm font-semibold transition-all ${
              statusMessage.type === 'success'
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                : 'bg-red-100 text-red-900 border border-red-300'
            }`}
          >
            {statusMessage.type === 'success' ? (
              <Check className="w-5 h-5 text-emerald-700 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-700 flex-shrink-0" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}

        {activeTab === 'products' && (
        <div className="space-y-8">
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-cream-50 border border-cream-300 shadow-soft">
            <span className="text-xs font-bold text-earthBrown-700 uppercase">
              {isMr ? 'एकूण उत्पादने' : 'Total Dairy Items'}
            </span>
            <div className="font-heading text-2xl sm:text-3xl font-extrabold text-farmGreen-950 mt-1">
              {products.length}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cream-50 border border-cream-300 shadow-soft">
            <span className="text-xs font-bold text-emerald-800 uppercase">
              {isMr ? 'उपलब्ध (In Stock)' : 'In Stock'}
            </span>
            <div className="font-heading text-2xl sm:text-3xl font-extrabold text-emerald-700 mt-1">
              {products.filter((p) => p.available).length}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cream-50 border border-cream-300 shadow-soft">
            <span className="text-xs font-bold text-earthBrown-800 uppercase">
              {isMr ? 'संपलेले (Out of Stock)' : 'Out of Stock'}
            </span>
            <div className="font-heading text-2xl sm:text-3xl font-extrabold text-earthBrown-700 mt-1">
              {products.filter((p) => !p.available).length}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cream-50 border border-cream-300 shadow-soft">
            <span className="text-xs font-bold text-farmGreen-800 uppercase">
              {isMr ? 'दुग्ध श्रेणी' : 'Dairy Categories'}
            </span>
            <div className="font-heading text-2xl sm:text-3xl font-extrabold text-farmGreen-950 mt-1">
              {DAIRY_CATEGORIES.length}
            </div>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-cream-50 p-4 rounded-2xl border border-cream-300">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isMr ? 'उत्पादन शोधा...' : 'Search dairy products...'}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-cream-100 border border-cream-300 text-sm text-farmGreen-950 focus:outline-none focus:ring-2 focus:ring-farmGreen-700"
            />
            <Search className="w-4 h-4 text-farmGreen-700/60 absolute left-3.5 top-3 pointer-events-none" />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-farmGreen-700 text-cream-50'
                  : 'bg-cream-200 text-farmGreen-900 hover:bg-cream-300'
              }`}
            >
              {isMr ? 'सर्व' : 'All'}
            </button>
            {DAIRY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-farmGreen-700 text-cream-50'
                    : 'bg-cream-200 text-farmGreen-900 hover:bg-cream-300'
                }`}
              >
                {isMr ? cat.labelMr : cat.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Products Table / Cards */}
        {loading ? (
          <div className="p-12 text-center text-farmGreen-800 font-medium">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-farmGreen-700" />
            <span>{isMr ? 'उत्पादने लोड होत आहेत...' : 'Loading dairy products...'}</span>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="p-12 text-center bg-cream-50 rounded-3xl border border-cream-300">
            <p className="text-sm text-farmGreen-800 font-medium">
              {isMr ? 'कोणतीही उत्पादने सापडली नाहीत.' : 'No dairy products found.'}
            </p>
          </div>
        ) : (
          <div className="bg-cream-50 rounded-3xl border border-cream-300 shadow-soft overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-cream-200/80 border-b border-cream-300 text-xs font-bold text-farmGreen-950 uppercase tracking-wider">
                  <tr>
                    <th className="py-4 px-6">{isMr ? 'उत्पादन' : 'Product'}</th>
                    <th className="py-4 px-4">{isMr ? 'श्रेणी' : 'Category'}</th>
                    <th className="py-4 px-4">{isMr ? 'पॅकिंग पर्याय' : 'Pack Sizes'}</th>
                    <th className="py-4 px-4">{isMr ? 'किंमत / दर' : 'Price'}</th>
                    <th className="py-4 px-4 text-center">{isMr ? 'उपलब्धता' : 'Stock Status'}</th>
                    <th className="py-4 px-6 text-right">{isMr ? 'कृती' : 'Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-200 font-sans">
                  {filteredProducts.map((product) => {
                    const isUpdating = actionLoading === product.id;

                    return (
                      <tr key={product.id} className="hover:bg-cream-100/60 transition-colors">
                        
                        {/* Image & Names */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-cream-200 border border-cream-300 flex-shrink-0">
                              <Image
                                src={product.images[0]}
                                alt={product.nameEn}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <div className="font-heading font-bold text-farmGreen-950 text-base">
                                {isMr ? product.nameMr : product.nameEn}
                              </div>
                              <div className="text-xs text-earthBrown-700">
                                {isMr ? product.nameEn : product.nameMr}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="py-4 px-4">
                          <span className="inline-block px-2.5 py-1 rounded-full text-xs font-bold bg-cream-200 text-farmGreen-900 border border-cream-300 uppercase">
                            {product.category}
                          </span>
                        </td>

                        {/* Pack sizes */}
                        <td className="py-4 px-4">
                          <div className="text-xs text-farmGreen-900 max-w-xs line-clamp-2">
                            {product.packSizes.join(', ')}
                          </div>
                        </td>

                        {/* Price */}
                        <td className="py-4 px-4 font-semibold text-farmGreen-950">
                          {product.price ? `₹${product.price} / ${product.priceUnit || 'pack'}` : (
                            <span className="text-xs text-earthBrown-600 font-normal italic">
                              {isMr ? 'दरासाठी संपर्क' : 'Contact for Price'}
                            </span>
                          )}
                        </td>

                        {/* Stock toggle */}
                        <td className="py-4 px-4 text-center">
                          <button
                            type="button"
                            onClick={() => handleToggleAvailability(product.id)}
                            disabled={isUpdating}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95 ${
                              product.available
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-emerald-200'
                                : 'bg-red-100 text-red-800 border border-red-300 hover:bg-red-200'
                            }`}
                          >
                            {product.available ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                <span>{isMr ? 'उपलब्ध (In Stock)' : 'In Stock'}</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="w-3.5 h-3.5 text-red-600" />
                                <span>{isMr ? 'संपले (Out of Stock)' : 'Out of Stock'}</span>
                              </>
                            )}
                          </button>
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-6 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleOpenEditModal(product)}
                              className="p-2 rounded-lg bg-cream-200 text-farmGreen-900 hover:bg-cream-300 transition-colors"
                              title={isMr ? 'संपादित करा' : 'Edit Product'}
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(product.id, isMr ? product.nameMr : product.nameEn)}
                              className="p-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
                              title={isMr ? 'काढून टाका' : 'Delete Product'}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
        </div>
        )}

        {/* ===================== FARM PROFILE PANEL ===================== */}
        {activeTab === 'profile' && (
          <div className="bg-cream-50 rounded-3xl border border-cream-300 shadow-soft p-6 sm:p-8">
            {profileLoading || !profileForm ? (
              <div className="p-12 text-center text-farmGreen-800 font-medium">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-farmGreen-700" />
                <span>{isMr ? 'प्रोफाइल लोड होत आहे...' : 'Loading farm profile...'}</span>
              </div>
            ) : (
              <form onSubmit={handleProfileSubmit} className="space-y-8 font-sans text-sm">

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-gheeGold-50 border border-gheeGold-200">
                  <Store className="w-5 h-5 text-earthBrown-700 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-farmGreen-900 font-medium">
                    {isMr
                      ? 'येथे केलेले बदल संपूर्ण वेबसाइटवर (हेडर, फूटर, संपर्क व मुख्यपृष्ठ) लगेच दिसतील.'
                      : 'Changes saved here update the farm details shown across the whole website (header, footer, contact & home).'}
                  </p>
                </div>

                {/* Farm Identity */}
                <div className="space-y-4">
                  <h3 className="font-heading text-lg font-bold text-farmGreen-950 flex items-center gap-2">
                    <Milk className="w-5 h-5 text-gheeGold-600" />
                    {isMr ? 'फार्म ओळख' : 'Farm Identity'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <ProfileField
                      label={isMr ? 'फार्म नाव (मराठी) *' : 'Farm Name (Marathi) *'}
                      value={profileForm.farmNameMr}
                      onChange={(v) => setProfileForm({ ...profileForm, farmNameMr: v })}
                    />
                    <ProfileField
                      label={isMr ? 'फार्म नाव (इंग्रजी) *' : 'Farm Name (English) *'}
                      value={profileForm.farmNameEn}
                      onChange={(v) => setProfileForm({ ...profileForm, farmNameEn: v })}
                    />
                    <ProfileField
                      label={isMr ? 'घोषवाक्य (मराठी)' : 'Slogan (Marathi)'}
                      value={profileForm.sloganMr}
                      onChange={(v) => setProfileForm({ ...profileForm, sloganMr: v })}
                    />
                    <ProfileField
                      label={isMr ? 'घोषवाक्य (इंग्रजी)' : 'Slogan (English)'}
                      value={profileForm.sloganEn}
                      onChange={(v) => setProfileForm({ ...profileForm, sloganEn: v })}
                    />
                    <ProfileField
                      label={isMr ? 'मालक नाव (मराठी)' : 'Owner Name (Marathi)'}
                      value={profileForm.ownerNameMr}
                      onChange={(v) => setProfileForm({ ...profileForm, ownerNameMr: v })}
                    />
                    <ProfileField
                      label={isMr ? 'मालक नाव (इंग्रजी)' : 'Owner Name (English)'}
                      value={profileForm.ownerNameEn}
                      onChange={(v) => setProfileForm({ ...profileForm, ownerNameEn: v })}
                    />
                  </div>
                </div>

                {/* Contact */}
                <div className="space-y-4">
                  <h3 className="font-heading text-lg font-bold text-farmGreen-950 flex items-center gap-2">
                    <KeyRound className="w-5 h-5 text-gheeGold-600" />
                    {isMr ? 'संपर्क माहिती' : 'Contact Information'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <ProfileField
                      label={isMr ? 'फोन' : 'Phone'}
                      value={profileForm.phone}
                      onChange={(v) => setProfileForm({ ...profileForm, phone: v })}
                      placeholder="+91 9XXXXXXXXX"
                    />
                    <ProfileField
                      label="WhatsApp"
                      value={profileForm.whatsapp}
                      onChange={(v) => setProfileForm({ ...profileForm, whatsapp: v })}
                      placeholder="+91 9XXXXXXXXX"
                    />
                    <ProfileField
                      label={isMr ? 'ईमेल' : 'Email'}
                      value={profileForm.email}
                      onChange={(v) => setProfileForm({ ...profileForm, email: v })}
                      placeholder="farm@example.com"
                    />
                  </div>
                </div>

                {/* Location & Hours */}
                <div className="space-y-4">
                  <h3 className="font-heading text-lg font-bold text-farmGreen-950 flex items-center gap-2">
                    <Store className="w-5 h-5 text-gheeGold-600" />
                    {isMr ? 'पत्ता व वेळ' : 'Location & Hours'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <ProfileField
                      label={isMr ? 'पत्ता (मराठी)' : 'Address (Marathi)'}
                      value={profileForm.addressMr}
                      onChange={(v) => setProfileForm({ ...profileForm, addressMr: v })}
                      textarea
                    />
                    <ProfileField
                      label={isMr ? 'पत्ता (इंग्रजी)' : 'Address (English)'}
                      value={profileForm.addressEn}
                      onChange={(v) => setProfileForm({ ...profileForm, addressEn: v })}
                      textarea
                    />
                    <ProfileField
                      label={isMr ? 'व्यवसाय वेळ (मराठी)' : 'Business Hours (Marathi)'}
                      value={profileForm.businessHoursMr}
                      onChange={(v) => setProfileForm({ ...profileForm, businessHoursMr: v })}
                    />
                    <ProfileField
                      label={isMr ? 'व्यवसाय वेळ (इंग्रजी)' : 'Business Hours (English)'}
                      value={profileForm.businessHoursEn}
                      onChange={(v) => setProfileForm({ ...profileForm, businessHoursEn: v })}
                    />
                    <ProfileField
                      label={isMr ? 'गूगल मॅप्स लिंक' : 'Google Maps URL'}
                      value={profileForm.googleMapsUrl}
                      onChange={(v) => setProfileForm({ ...profileForm, googleMapsUrl: v })}
                      placeholder="https://maps.google.com/?q=..."
                    />
                    <ProfileField
                      label={isMr ? 'एफएसएसएआय परवाना क्र.' : 'FSSAI License No.'}
                      value={profileForm.fssaiLicenseNumber}
                      onChange={(v) => setProfileForm({ ...profileForm, fssaiLicenseNumber: v })}
                    />
                  </div>
                </div>

                {/* Social */}
                <div className="space-y-4">
                  <h3 className="font-heading text-lg font-bold text-farmGreen-950 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-gheeGold-600" />
                    {isMr ? 'सोशल मीडिया' : 'Social Media'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <ProfileField
                      label="Instagram"
                      value={profileForm.instagram}
                      onChange={(v) => setProfileForm({ ...profileForm, instagram: v })}
                      placeholder="https://instagram.com/..."
                    />
                    <ProfileField
                      label="Facebook"
                      value={profileForm.facebook}
                      onChange={(v) => setProfileForm({ ...profileForm, facebook: v })}
                      placeholder="https://facebook.com/..."
                    />
                    <ProfileField
                      label="YouTube"
                      value={profileForm.youtube}
                      onChange={(v) => setProfileForm({ ...profileForm, youtube: v })}
                      placeholder="https://youtube.com/..."
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-cream-300">
                  <button
                    type="button"
                    onClick={fetchProfile}
                    className="px-5 py-2.5 rounded-xl bg-cream-200 text-farmGreen-950 font-semibold hover:bg-cream-300 transition-colors"
                  >
                    {isMr ? 'रीसेट करा' : 'Reset'}
                  </button>
                  <button
                    type="submit"
                    disabled={profileSaving}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-farmGreen-800 text-cream-50 font-bold hover:bg-farmGreen-900 disabled:opacity-60 transition-all shadow-md"
                  >
                    {profileSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 text-gheeGold-400" />}
                    <span>{profileSaving ? (isMr ? 'जतन करत आहे...' : 'Saving...') : (isMr ? 'प्रोफाइल जतन करा' : 'Save Profile')}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className="relative w-full max-w-2xl bg-cream-50 border-2 border-gheeGold-400 rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between pb-4 border-b border-cream-300 mb-6">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-farmGreen-950">
                {editingProduct
                  ? (isMr ? 'दुग्ध उत्पादन संपादित करा' : 'Edit Dairy Product')
                  : (isMr ? 'नवीन दुग्ध उत्पादन जोडा' : 'Add New Dairy Product')}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-cream-200 text-farmGreen-900"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4 font-sans text-sm">
              
              {/* Category (Strictly Dairy) */}
              <div>
                <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1">
                  {isMr ? 'दुग्ध श्रेणी (Strictly Dairy Only) *' : 'Dairy Category (Strictly Dairy Only) *'}
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as ProductCategory })}
                  className="w-full px-4 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-farmGreen-950 font-medium"
                >
                  {DAIRY_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Names in MR & EN */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1">
                    {isMr ? 'मराठी नाव *' : 'Marathi Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nameMr}
                    onChange={(e) => setFormData({ ...formData, nameMr: e.target.value })}
                    placeholder="उदा. अस्सल देशी गायीचे तूप"
                    className="w-full px-4 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-farmGreen-950"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1">
                    {isMr ? 'इंग्रजी नाव *' : 'English Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nameEn}
                    onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                    placeholder="e.g. Pure Desi Cow Ghee"
                    className="w-full px-4 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-farmGreen-950"
                  />
                </div>
              </div>

              {/* Short Descriptions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1">
                    {isMr ? 'संक्षिप्त वर्णन (मराठी)' : 'Short Description (Marathi)'}
                  </label>
                  <textarea
                    rows={2}
                    value={formData.shortDescriptionMr}
                    onChange={(e) => setFormData({ ...formData, shortDescriptionMr: e.target.value })}
                    placeholder="पारंपरिक बिलोना पद्धतीने बनवलेले..."
                    className="w-full px-4 py-2 rounded-xl bg-cream-100 border border-cream-300 text-farmGreen-950 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1">
                    {isMr ? 'संक्षिप्त वर्णन (इंग्रजी)' : 'Short Description (English)'}
                  </label>
                  <textarea
                    rows={2}
                    value={formData.shortDescriptionEn}
                    onChange={(e) => setFormData({ ...formData, shortDescriptionEn: e.target.value })}
                    placeholder="Traditional Bilona churned ghee..."
                    className="w-full px-4 py-2 rounded-xl bg-cream-100 border border-cream-300 text-farmGreen-950 text-xs"
                  />
                </div>
              </div>

              {/* Pack Sizes & Pricing */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1">
                    {isMr ? 'उपलब्ध पॅकिंग (कॉमा देऊन वेगळे करा)' : 'Available Pack Sizes (comma separated)'}
                  </label>
                  <input
                    type="text"
                    value={formData.packSizes}
                    onChange={(e) => setFormData({ ...formData, packSizes: e.target.value })}
                    placeholder="500 ml, 1 Litre, 5 Litres"
                    className="w-full px-4 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-farmGreen-950"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1">
                    {isMr ? 'किंमत (₹) [पर्यायी]' : 'Price (₹) [Optional]'}
                  </label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder={isMr ? 'रिक्त = संपर्क करा' : 'Leave empty for quote'}
                    className="w-full px-4 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-farmGreen-950"
                  />
                </div>
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1">
                  {isMr ? 'छायाचित्र URL (Image URL)' : 'Photo URL'}
                </label>
                <input
                  type="text"
                  value={formData.images}
                  onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-farmGreen-950 text-xs font-mono"
                />
              </div>

              {/* Toggles */}
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.available}
                    onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
                    className="w-4 h-4 text-farmGreen-700 rounded border-cream-300"
                  />
                  <span className="text-xs font-bold text-farmGreen-950">
                    {isMr ? 'उपलब्ध (In Stock)' : 'In Stock / Available'}
                  </span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-4 h-4 text-gheeGold-600 rounded border-cream-300"
                  />
                  <span className="text-xs font-bold text-farmGreen-950">
                    {isMr ? 'वैशिष्ट्यपूर्ण उत्पादन (Featured on Home)' : 'Featured on Home'}
                  </span>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex justify-end gap-3 border-t border-cream-300">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-cream-200 text-farmGreen-950 font-semibold hover:bg-cream-300 transition-colors"
                >
                  {isMr ? 'रद्द करा' : 'Cancel'}
                </button>

                <button
                  type="submit"
                  disabled={actionLoading === 'form'}
                  className="px-6 py-2.5 rounded-xl bg-farmGreen-800 text-cream-50 font-bold hover:bg-farmGreen-900 transition-all shadow-md"
                >
                  {actionLoading === 'form'
                    ? (isMr ? 'जतन करत आहे...' : 'Saving...')
                    : (isMr ? 'जतन करा' : 'Save Product')}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

interface ProfileFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  textarea?: boolean;
}

function ProfileField({ label, value, onChange, placeholder, textarea }: ProfileFieldProps) {
  return (
    <div>
      <label className="block text-xs font-bold text-farmGreen-900 uppercase tracking-wider mb-1">
        {label}
      </label>
      {textarea ? (
        <textarea
          rows={2}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-farmGreen-950 focus:outline-none focus:ring-2 focus:ring-farmGreen-700"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-farmGreen-950 focus:outline-none focus:ring-2 focus:ring-farmGreen-700"
        />
      )}
    </div>
  );
}
