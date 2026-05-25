import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import { Plus, Minus, Trash2, ShoppingCart, CheckCircle2, Store, Sparkles, Receipt } from 'lucide-react';

interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: string;
  color: string;
}

const MENU_ITEMS: MenuItem[] = [
  { id: 1, name: 'Kopi Susu Aren Sir', price: 18000, category: 'Minuman', color: 'bg-orange-500/10 border-orange-500/25 text-orange-600 dark:text-orange-400' },
  { id: 2, name: 'Es Taro Latte', price: 20000, category: 'Minuman', color: 'bg-purple-500/10 border-purple-500/25 text-purple-600 dark:text-purple-400' },
  { id: 3, name: 'Matcha Creamy', price: 21000, category: 'Minuman', color: 'bg-green-500/10 border-green-500/25 text-green-600 dark:text-green-400' },
  { id: 4, name: 'Roti Bakar Cokelat', price: 15000, category: 'Makanan', color: 'bg-amber-500/10 border-amber-500/25 text-amber-600 dark:text-amber-400' },
  { id: 5, name: 'Croissant Butter', price: 22000, category: 'Makanan', color: 'bg-yellow-500/10 border-yellow-500/25 text-yellow-600 dark:text-yellow-400' },
  { id: 6, name: 'Kentang Goreng Keju', price: 17000, category: 'Makanan', color: 'bg-red-500/10 border-red-500/25 text-red-600 dark:text-red-400' },
];

export default function PosDemo() {
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState('');

  const categories = ['Semua', 'Makanan', 'Minuman'];

  const filteredItems = activeCategory === 'Semua' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.item.id === item.id);
      if (existing) {
        return prev.map(i => i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: number) => {
    setCart(prev => {
      const existing = prev.find(i => i.item.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(i => i.item.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i.item.id !== itemId);
    });
  };

  const deleteItem = (itemId: number) => {
    setCart(prev => prev.filter(i => i.item.id !== itemId));
  };

  const clearCart = () => setCart([]);

  const totalPrice = cart.reduce((acc, current) => acc + (current.item.price * current.quantity), 0);
  const tax = totalPrice * 0.1; // 10% tax
  const grandTotal = totalPrice + tax;

  const handleCheckout = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setInvoiceNumber(`BS-INV-${randomNum}`);
    setIsSuccessOpen(true);
  };

  const resetAfterSuccess = () => {
    setIsSuccessOpen(false);
    clearCart();
  };

  return (
    <section id="demo" className="py-20 px-6 md:px-12 bg-surface-soft border-y border-hairline">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full inline-block mb-4">
            DEMO INTERAKTIF
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Coba Langsung Simulasi Aplikasi Kasir BarengSir
          </h3>
          <p className="font-sans text-muted text-base sm:text-lg mt-4">
            Klik menu makanan & minuman di panel kiri untuk menambahkannya ke struk belanja di panel kanan secara instan!
          </p>
        </div>

        {/* Cashier Mockup Grid Container */}
        <div className="bg-canvas border border-hairline p-6 rounded-lg max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 shadow-xs font-sans relative">
          {/* Decorative Sparkle Tag */}
          <div className="absolute -top-3 -right-3 bg-secondary-blue text-white p-2 rounded-full shadow-md animate-bounce">
            <Sparkles className="h-4 w-4" />
          </div>

          {/* Left Panel: Catalog Menu (7/12 width) */}
          <div className="lg:col-span-7 flex flex-col gap-4 text-left">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-lg font-bold text-ink flex items-center gap-2">
                <Store className="h-5 w-5 text-primary" /> Katalog Menu Toko
              </h4>

              {/* Category tabs */}
              <div className="flex bg-surface-soft p-1 rounded-sm border border-hairline">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1 text-xs font-semibold rounded-sm transition-all duration-200 cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-canvas text-ink shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Menu item grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => addToCart(item)}
                  className="bg-surface-card border border-hairline p-4 rounded-md cursor-pointer hover:ring-2 hover:ring-primary transition-all duration-200 flex flex-col justify-between h-36 group relative select-none"
                >
                  <div className="space-y-1">
                    <span className={`text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full border ${item.color.split(' ')[0]} ${item.color.split(' ')[1]} ${item.color.split(' ')[2]}`}>
                      {item.category}
                    </span>
                    <p className="text-sm font-semibold text-ink group-hover:text-primary transition-colors mt-2">{item.name}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-hairline pt-3 mt-2">
                    <p className="text-xs font-bold text-ink">Rp {item.price.toLocaleString('id-ID')}</p>
                    <div className="bg-surface-soft text-ink group-hover:bg-primary group-hover:text-on-primary p-1.5 rounded-full transition-colors">
                      <Plus className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel: Receipt Checkout (5/12 width) */}
          <div className="lg:col-span-5 bg-surface-soft border border-hairline p-4 rounded-md flex flex-col justify-between min-h-[400px]">
            <div>
              <div className="flex items-center justify-between border-b border-hairline pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4 text-primary" />
                  <span className="text-sm font-bold text-ink">Struk Belanja</span>
                </div>
                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-[10px] font-semibold text-red-500 hover:text-red-700 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" /> Bersihkan
                  </button>
                )}
              </div>

              {/* Receipt Cart Items List */}
              <div className="overflow-y-auto max-h-[220px] space-y-2 pr-1 min-h-[160px] flex flex-col justify-start">
                <AnimatePresence initial={false}>
                  {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 text-center gap-2 my-auto">
                      <div className="bg-canvas p-3 rounded-full border border-hairline text-muted-soft">
                        <Receipt className="h-6 w-6" />
                      </div>
                      <p className="text-xs text-muted max-w-[200px]">Belum ada produk dipilih. Klik menu di kiri untuk menambah.</p>
                    </div>
                  ) : (
                    cart.map(({ item, quantity }) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        layout
                        className="flex justify-between items-center text-xs bg-canvas border border-hairline p-2 rounded-sm"
                      >
                        <div className="flex-1 min-w-0 pr-2">
                          <p className="font-semibold text-ink truncate">{item.name}</p>
                          <p className="text-[10px] text-muted">Rp {item.price.toLocaleString('id-ID')}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="bg-surface-soft hover:bg-surface-strong p-1 rounded-full text-ink cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-bold text-ink min-w-[16px] text-center">{quantity}</span>
                          <button
                            onClick={() => addToCart(item)}
                            className="bg-surface-soft hover:bg-surface-strong p-1 rounded-full text-ink cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => deleteItem(item.id)}
                            className="text-red-400 hover:text-red-600 p-1 rounded-sm ml-1 cursor-pointer"
                            aria-label="Delete item"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Calculations and Actions */}
            <div className="border-t border-hairline pt-4 mt-4 space-y-2">
              <div className="flex justify-between text-xs text-body">
                <span>Subtotal</span>
                <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-xs text-body border-b border-hairline-soft pb-2">
                <span>Pajak (10%)</span>
                <span>Rp {tax.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-ink">
                <span>Total Belanja:</span>
                <span className="text-primary font-display text-base">Rp {grandTotal.toLocaleString('id-ID')}</span>
              </div>

              {/* Checkout Radix UI Dialog trigger */}
              <Dialog.Root open={isSuccessOpen} onOpenChange={setIsSuccessOpen}>
                <Dialog.Trigger asChild>
                  <button
                    disabled={cart.length === 0}
                    onClick={handleCheckout}
                    className="w-full bg-primary text-on-primary hover:bg-primary-active py-3 rounded-md text-sm font-bold transition-all duration-200 disabled:bg-primary-disabled disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 active:scale-98 shadow-xs"
                  >
                    Bayar Sekarang
                  </button>
                </Dialog.Trigger>

                <Dialog.Portal>
                  <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs transition-opacity duration-200" />
                  <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-[380px] bg-canvas border border-hairline p-6 rounded-lg shadow-xl focus:outline-none transition-all duration-200 text-center font-sans">
                    <div className="flex flex-col items-center justify-center gap-4">
                      {/* Animated check circle */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                        className="bg-primary/20 text-primary p-4 rounded-full"
                      >
                        <CheckCircle2 className="h-12 w-12" />
                      </motion.div>

                      <Dialog.Title className="font-display text-xl font-bold text-ink">
                        Transaksi Berhasil!
                      </Dialog.Title>
                      
                      <div className="w-full bg-surface-soft border border-hairline p-4 rounded-md text-left text-xs space-y-2 mt-2">
                        <div className="flex justify-between text-muted border-b border-hairline pb-2 mb-2 font-mono">
                          <span>Invoice:</span>
                          <span className="font-semibold text-ink">{invoiceNumber}</span>
                        </div>
                        <div className="space-y-1 max-h-[100px] overflow-y-auto pr-1">
                          {cart.map(({ item, quantity }) => (
                            <div key={item.id} className="flex justify-between text-body">
                              <span>{item.name} x{quantity}</span>
                              <span>Rp {(item.price * quantity).toLocaleString('id-ID')}</span>
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-between font-bold text-ink border-t border-hairline pt-2 mt-2">
                          <span>Total + Pajak:</span>
                          <span>Rp {grandTotal.toLocaleString('id-ID')}</span>
                        </div>
                      </div>

                      <p className="text-xs text-muted leading-relaxed">
                        Sistem kasir BarengSir otomatis mencetak struk digital, menyinkronkan stok, dan merekap transaksi di cloud secara real-time!
                      </p>

                      <button
                        onClick={resetAfterSuccess}
                        className="w-full bg-ink text-canvas hover:bg-body py-2.5 rounded-sm text-xs font-bold transition-colors cursor-pointer mt-4"
                      >
                        Selesai & Transaksi Baru
                      </button>
                    </div>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
