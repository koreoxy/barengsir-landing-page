# ISSUE: Implementasi Landing Page React + Tailwind v4 + Radix UI + Framer Motion (Aplikasi POS BarengSir)

## Deskripsi & Tujuan
Tugas ini adalah membangun antarmuka pengguna (UI) **Landing Page Aplikasi POS BarengSir** (aplikasi Point of Sale / Kasir Pintar modern untuk UMKM dan Bisnis Retail). Landing page ini harus dibangun menggunakan **React.js** di dalam folder kerja ini, dengan memanfaatkan **Radix UI** untuk komponen primitif aksesibel, **Tailwind CSS v4** untuk sistem penataan gaya (styling) modern, dan **Framer Motion** untuk menghidupkan elemen melalui mikro-animasi berkualitas tinggi.

Desain visual wajib merujuk secara ketat pada panduan sistem desain yang terdokumentasi di berkas [DESIGN.md](file:///c:/Users/ThinkPad/Documents/barengsir-landing-page/DESIGN.md) (LottieFiles-inspired: kanvas putih bersih, tipografi abu-arang gelap, aksen **Lottie Mint `#00DDB3`** sebagai daya tarik utama, struktur flat datar tanpa bayangan, dan indikator fokus hover menggunakan *mint ring outline*).

---

## Pembagian Kerja & Tanggung Jawab Pengembang

| Peran | Tanggung Jawab Utama | Fokus Utama Implementasi |
| :--- | :--- | :--- |
| **Senior Programmer** | Arsitektur Proyek, Setup Library & Bundler, Konfigurasi Tailwind v4 `@theme`, Wrapper Framer Motion, Konfigurasi Radix UI Primitives, Optimasi Responsivitas & Build. | File `index.css` (Tailwind v4 theme), Setup folder `src/components/ui/`, Konfigurasi Radix Primitives, Utilitas Framer Motion (`staggerContainer`, `fadeUp`), Pengujian Performa. |
| **Junior / AI Model** | Pembangunan Section Landing Page, Penulisan Copywriting & Konten, Penataan Layout CSS via Tailwind Utility Classes, Integrasi Animasi Framer Motion pada Komponen Individual, Penanganan Responsive breakpoints. | `Header` (Navigation Menu), `HeroSection` (Aksi Utama & Ilustrasi Animasi), `FeaturesSection` (Grid Manfaat POS), `InteractiveDemo` (Simulasi Kasir POS Statis), `FaqSection` (Accordion Radix), `Footer`, Mobile Responsive Toggle. |

---

## Spesifikasi Teknis & Konfigurasi Fondasi (Panduan Senior Programmer)

### 1. Instalasi Dependensi Utama
Senior Programmer harus memasang pustaka-pustaka pendukung berikut dengan perintah NPM:
```bash
npm install @radix-ui/react-accordion @radix-ui/react-dialog @radix-ui/react-dropdown-menu lucide-react framer-motion
```

Untuk Tailwind CSS v4, instalasi dev-dependency dilakukan melalui package v4 terbaru:
```bash
npm install tailwindcss@next @tailwindcss/vite@next --save-dev
```

### 2. Konfigurasi Tailwind CSS v4 (Tanpa `tailwind.config.js`)
Sesuai arsitektur Tailwind v4, seluruh konfigurasi token sistem dipetakan langsung pada berkas CSS utama (`src/index.css`) menggunakan anotasi `@theme`. Konfigurasikan file tersebut sebagai berikut:

```css
@import "tailwindcss";

@theme {
  /* Colors */
  --color-primary: #00DDB3;
  --color-primary-active: #00c49e;
  --color-primary-disabled: #b3f7eb;
  --color-primary-error-text: #ef4444;
  --color-primary-error-text-hover: #dc2626;
  
  --color-secondary-blue: #3a86ff;
  --color-secondary-pink: #ff8eed;
  --color-secondary-yellow: #ffbf00;
  --color-secondary-purple: #9962fe;
  
  --color-ink: #0f172a;
  --color-body: #3f3f46;
  --color-muted: #71717a;
  --color-muted-soft: #a1a1aa;
  
  --color-hairline: #e4e4e7;
  --color-hairline-soft: #f4f4f5;
  --color-border-strong: #71717a;
  --color-canvas: #ffffff;
  
  --color-surface-soft: #f4f4f5;
  --color-surface-card: #ffffff;
  --color-surface-strong: #e4e4e7;
  --color-on-primary: #0f172a;
  --color-on-dark: #ffffff;

  /* Typography Fonts */
  --font-display: "Arboria", "DM Sans", -apple-system, sans-serif;
  --font-sans: "DM Sans", -apple-system, sans-serif;

  /* Rounded Borders */
  --rounded-xs: 4px;
  --rounded-sm: 6px;
  --rounded-md: 12px;
  --rounded-lg: 16px;
  --rounded-xl: 24px;

  /* Spacing / Gaps */
  --spacing-xxs: 2px;
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 12px;
  --spacing-base: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-xxl: 48px;
  --spacing-section: 80px;
}

/* Base custom classes & transitions */
@layer utilities {
  .ring-primary-hover {
    transition: all 0.2s ease-in-out;
  }
  .ring-primary-hover:hover {
    outline: 2px solid var(--color-primary);
    border-color: transparent;
  }
}
```

---

## Tahapan Implementasi Landing Page (Step-by-Step)

### FASE 1: Setup Proyek & Integrasi CSS v4 (Tugas Senior Programmer)
1. **Konfigurasi Vite dengan Tailwind v4:** Konfigurasikan plugin `@tailwindcss/vite` di dalam `vite.config.ts`.
2. **Definisi Variabel CSS & Font:** Atur `@import "tailwindcss"` dan `@theme` di `src/index.css` seperti spesifikasi di atas. Sediakan impor Google Font "DM Sans" secara aman.
3. **Inisialisasi Animasi Global:** Buat berkas `src/utils/motion.ts` yang berisi objek konfigurasi varian Framer Motion standar (misal `fadeIn`, `slideIn`, `staggerContainer`) agar Junior/AI dapat menggunakannya secara seragam dan menghindari animasi yang terlalu berlebihan.

---

### FASE 2: Komponen Navigasi Atas & Footer (Tugas Junior / AI)
1. **Header Sticky yang Responsif (`Header.tsx`):**
   - Gunakan elemen `<header>` setinggi `h-16` (64px) yang berada di posisi `sticky top-0 z-50` dengan latar belakang semi-transparan `bg-white/80 backdrop-blur-md` dan garis batas bawah tipis `border-b border-hairline`.
   - Di sebelah kiri, letakkan logo **BarengSir POS** dengan teks tebal beraksen Mint.
   - Di tengah, buat menu navigasi desktop ("Fitur", "Harga", "Testimoni", "FAQ") menggunakan Radix Navigation Menu (atau link interaktif standar).
   - Di sebelah kanan, hadirkan tombol masuk ("Sign In") berlatar polos, serta tombol daftar kasir baru ("Coba Gratis") menggunakan utilitas tombol primer `bg-primary text-on-primary rounded-md font-medium`.
   - **Responsivitas Mobile:** Tambahkan tombol menu Hamburger di kanan menggunakan Radix Dropdown Menu atau Radix Dialog (Drawer) untuk menampilkan panel navigasi mobile yang meluncur halus dari sisi samping.
2. **Footer Gelap Modern (`Footer.tsx`):**
   - Buat penutup halaman statis menggunakan `bg-ink text-white py-16 px-6 md:px-12`.
   - Tampilkan 4 kolom tautan informatif (Produk, Solusi, Perusahaan, Hubungi Kami) yang memiliki efek hover transisi warna putih cerah. Tambahkan pita hukum (copyright) dan ikon sosial media di bagian paling bawah.

---

### FASE 3: Section Hero dengan Framer Motion (Tugas Junior / AI)
1. **Tata Letak Hero (`Hero.tsx`):**
   - Bagi kontainer Hero menjadi layout 2-kolom pada layar desktop (`lg:grid-cols-2`), berjarak lebar `gap-lg` (24px), dengan batas atas padding `pt-20 pb-16`.
   - **Kolom Kiri (Pesan Utama & CTA):**
     - Sediakan judul utama (H1) yang besar dan kuat: *"Kasir UMKM Pintar, Kelola Bisnis Jadi Lancar dengan BarengSir"*. Terapkan gaya font `--font-display`, ukuran teks `text-4xl lg:text-5xl font-bold text-ink`.
     - Tulis paragraf deskriptif sub-header dengan teks `text-muted text-lg mt-4`.
     - Susun sepasang tombol CTA sejajar (Row): Tombol utama kasir `"Coba Gratis 14 Hari"` (Mint Button) dan tombol sekunder `"Tonton Demo Aplikasi"` (Outline Button).
   - **Kolom Kanan (Ilustrasi Animasi / Mockup POS):**
     - Desain visual mockup antarmuka kasir BarengSir yang interaktif. Gunakan elemen kartu-kartu kecil bergaya flat (Daftar Menu Kasir, Total Belanjaan, Notifikasi Transaksi Berhasil).
     - Hidupkan ilustrasi mockup ini menggunakan **Framer Motion**: terapkan gerakan melayang lembut (`animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }}`) pada elemen-elemen kartu kasir statis tersebut agar halaman terasa hidup dan modern.

---

### FASE 4: Grid Fitur Utama & Demo Interaktif POS (Kolaborasi Senior & Junior/AI)
1. **Fitur Unggulan POS (`Features.tsx` - Junior/AI):**
   - Tampilkan grid 3-kolom responsif untuk 3 fitur pilar BarengSir:
     1. *Transaksi Kasir Kilat (Quick Cashier)* - Input penjualan < 3 detik.
     2. *Manajemen Stok Real-Time (Inventory)* - Notifikasi otomatis saat stok menipis.
     3. *Laporan Keuangan Otomatis (Analytics)* - Grafik omzet & laba langsung jadi.
   - Setiap fitur dibungkus dalam kartu flat `bg-surface-soft border border-hairline p-6 rounded-lg ring-primary-hover` (menggunakan utility hover ring Mint khas DESIGN.md).
   - Berikan efek animasi staggered fade-up saat scroll menggunakan Framer Motion `whileInView`.
2. **Demo Kasir Interaktif Mini (`PosDemo.tsx` - Kolaborasi):**
   - **Tampilan UI (Junior/AI):** Bangun tampilan simulasi aplikasi kasir sederhana. Ada menu makanan di sisi kiri (misal: "Nasi Goreng", "Es Teh") dalam bentuk kartu mini flat, dan daftar belanjaan (Keranjang Belanja) beserta tombol bayar di sisi kanan.
   - **Logika & State (Senior):** Implementasikan *React state* sederhana. Ketika Junior/AI mengeklik kartu menu makanan, makanan tersebut otomatis masuk ke dalam daftar keranjang belanja di sisi kanan, menaikkan jumlah kuantiti, dan menghitung total harga secara real-time dengan efek transisi angka yang mulus (Framer Motion `layoutId`).
   - Ketika tombol "Bayar" diklik, picu sebuah modal dialog Radix UI Dialog (`@radix-ui/react-dialog`) yang menampilkan struk digital kasir sukses dengan animasi tanda centang hijau Lottie Mint.

---

### FASE 5: FAQ Accordion Radix UI & Sentuhan Akhir (Tugas Junior / AI)
1. **FAQ Section (`Faq.tsx`):**
   - Implementasikan daftar pertanyaan umum menggunakan primitif **Radix UI Accordion** (`@radix-ui/react-accordion`) untuk menjamin aksesibilitas papan tombol (keyboard access) yang sempurna dan performa transisi yang stabil.
   - Contoh Pertanyaan: *"Apakah BarengSir bisa digunakan saat offline tanpa internet?", "Apakah data penjualan aman?", "Apakah bisa dicetak ke printer thermal?"*
   - Hias setiap item akordeon agar rata dengan latar belakang putih, ber-border bawah tipis `--color-hairline`, dan berikan ikon panah memutar (`rotate-180` transition) saat dibuka.
2. **Responsivitas & Kontras A11y:**
   - Lakukan pemeriksaan kontras teks `--color-on-primary` (warna gelap `#0f172a`) di atas warna background Mint `#00DDB3` agar lolos audit aksesibilitas AAA.
   - Pastikan seluruh elemen interaktif memiliki area sentuh (touch target) minimal setara `48px` pada tampilan mobile.

---

## Panduan Spesifikasi Implementasi Kode (Cetak Biru Komponen)

Berikut adalah contoh rancangan kode bagi Junior Programmer / AI Model untuk mempercepat implementasi komponen utama.

### 1. Komponen Akordeon FAQ (Radix UI + Framer Motion)
*   **React (`FaqSection.tsx`):**
    ```tsx
    import * as Accordion from '@radix-ui/react-accordion';
    import { ChevronDown } from 'lucide-react';
    import { motion, AnimatePresence } from 'framer-motion';
    import React from 'react';

    interface FaqItemProps {
      value: string;
      question: string;
      answer: string;
    }

    const FaqItem = React.forwardRef<HTMLDivElement, FaqItemProps>(({ value, question, answer }, forwardedRef) => (
      <Accordion.Item 
        value={value} 
        className="border-b border-hairline py-4 overflow-hidden"
        ref={forwardedRef}
      >
        <Accordion.Header className="flex">
          <Accordion.Trigger className="flex flex-1 items-center justify-between py-2 text-left font-sans text-base font-semibold text-ink hover:text-primary transition-colors group cursor-pointer">
            <span>{question}</span>
            <ChevronDown className="h-4 w-4 text-muted group-data-[state=open]:rotate-180 transition-transform duration-200" />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content className="data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp overflow-hidden">
          <div className="py-2 text-sm text-body leading-relaxed font-sans font-normal">
            {answer}
          </div>
        </Accordion.Content>
      </Accordion.Item>
    ));

    export default function FaqSection() {
      return (
        <section className="py-20 px-6 max-w-3xl mx-auto bg-canvas">
          <h2 className="text-display-lg text-center text-ink mb-12">Pertanyaan yang Sering Diajukan</h2>
          <Accordion.Root type="single" collapsible className="w-full">
            <FaqItem 
              value="item-1" 
              question="Apakah BarengSir POS bisa berjalan tanpa koneksi internet?" 
              answer="Ya! BarengSir dilengkapi dengan fitur Dual-Sync Offline Mode. Anda tetap dapat melakukan transaksi kasir seperti biasa meskipun internet terputus, dan data penjualan akan otomatis tersinkronisasi ke cloud begitu perangkat kembali terhubung ke internet."
            />
            <FaqItem 
              value="item-2" 
              question="Perangkat apa saja yang didukung oleh BarengSir?" 
              answer="BarengSir dirancang sangat responsif dan ringan. Anda dapat menjalankannya langsung di browser melalui Laptop, PC Kasir, Tablet Android, Apple iPad, maupun HP Android/iOS tanpa perlu menginstal spesifikasi hardware yang mahal."
            />
          </Accordion.Root>
        </section>
      );
    }
    ```

### 2. Komponen Simulasi Kasir POS (`PosDemo.tsx` - Gambaran Interface Card)
*   **React & Tailwind CSS v4:**
    ```tsx
    import React, { useState } from 'react';
    import { motion, AnimatePresence } from 'framer-motion';
    import { Plus, ShoppingCart, CheckCircle2 } from 'lucide-react';

    interface MenuItem {
      id: number;
      name: string;
      price: number;
      category: string;
    }

    const MENU_ITEMS: MenuItem[] = [
      { id: 1, name: 'Kopi Susu Gula Aren', price: 18000, category: 'Minuman' },
      { id: 2, name: 'Roti Bakar Cokelat', price: 15000, category: 'Makanan' },
      { id: 3, name: 'Croissant Butter', price: 22000, category: 'Makanan' },
    ];

    export default function PosDemo() {
      const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);

      const addToCart = (item: MenuItem) => {
        setCart(prev => {
          const existing = prev.find(i => i.item.id === item.id);
          if (existing) {
            return prev.map(i => i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
          }
          return [...prev, { item, quantity: 1 }];
        });
      };

      const totalPrice = cart.reduce((acc, current) => acc + (current.item.price * current.quantity), 0);

      return (
        <div className="bg-surface-soft border border-hairline p-6 rounded-lg max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-lg font-sans">
          {/* Kolom Kiri: Menu Makanan (3/5 width) */}
          <div className="md:col-span-3">
            <h3 className="text-display-sm text-ink mb-4">Simulasi Menu Kasir</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
              {MENU_ITEMS.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => addToCart(item)}
                  className="bg-canvas border border-hairline p-4 rounded-md cursor-pointer hover:ring-2 hover:ring-primary transition-all duration-200 flex justify-between items-center group"
                >
                  <div>
                    <span className="text-xs text-muted font-semibold tracking-wider uppercase">{item.category}</span>
                    <p className="text-sm font-semibold text-ink group-hover:text-primary transition-colors">{item.name}</p>
                    <p className="text-sm font-normal text-body">Rp {item.price.toLocaleString('id-ID')}</p>
                  </div>
                  <div className="bg-surface-soft text-ink group-hover:bg-primary group-hover:text-on-primary p-2 rounded-full transition-colors">
                    <Plus className="h-4 w-4" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Kolom Kanan: Keranjang Belanjaan (2/5 width) */}
          <div className="md:col-span-2 bg-canvas border border-hairline p-4 rounded-md flex flex-col justify-between h-[300px]">
            <div>
              <div className="flex items-center gap-2 border-b border-hairline pb-2 mb-2">
                <ShoppingCart className="h-4 w-4 text-primary" />
                <span className="text-sm font-bold text-ink">Struk Pembelian</span>
              </div>
              <div className="overflow-y-auto max-h-[160px] space-y-2 pr-1">
                {cart.length === 0 ? (
                  <p className="text-xs text-muted text-center py-8">Keranjang belanja kosong. Klik menu di kiri untuk mencoba.</p>
                ) : (
                  cart.map(({ item, quantity }) => (
                    <div key={item.id} className="flex justify-between text-xs text-body">
                      <span>{item.name} x{quantity}</span>
                      <span className="font-semibold">Rp {(item.price * quantity).toLocaleString('id-ID')}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
            
            <div className="border-t border-hairline pt-3">
              <div className="flex justify-between text-sm font-bold text-ink mb-3">
                <span>Total Belanja:</span>
                <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
              </div>
              <button 
                disabled={cart.length === 0}
                className="w-full bg-primary text-on-primary hover:bg-primary-active py-2 rounded-sm text-xs font-bold transition-colors disabled:bg-primary-disabled disabled:cursor-not-allowed cursor-pointer"
              >
                Bayar Sekarang
              </button>
            </div>
          </div>
        </div>
      );
    }
    ```

---

## Rencana Validasi & Pengujian Responsivitas

1.  **Pengujian Breakpoint Layar:**
    *   **Desktop Wide (> 1280px):** Layout grid 3-kolom pada Fitur Utama dan 5-kolom layout pada Demo POS harus terentang sejajar secara proporsional.
    *   **Tablet (768px - 1024px):** Layout grid menyusut menjadi 2-kolom. Menu utama header mulai berpindah ke menu navigasi mobile yang rapi.
    *   **Mobile Phone (< 768px):** Navigasi atas digantikan oleh ikon Hamburger Drawer Radix UI. Seluruh grid kartu Fitur dan Demo POS beralih menjadi 1-kolom tumpukan vertikal. Area sentuh tombol minimal berdiameter `48px`.
2.  **Audit Lighthouse / Aksesibilitas:**
    *   Gunakan alat bantu uji Google Lighthouse untuk memastikan skor **Aksesibilitas (A11y)** dan **Praktek Terbaik (Best Practices)** berada di atas angka **95**.
    *   Verifikasi bahwa teks berwarna gelap di atas latar belakang Mint (`bg-primary`) sepenuhnya terbaca jelas oleh pengguna dengan keterbatasan penglihatan warna (skor rasio kontras minimal 4.5:1).
