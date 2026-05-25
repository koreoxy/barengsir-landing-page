import { Store, Globe, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b0b0c] text-white pt-16 pb-8 px-6 md:px-12 border-t border-border-strong">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12 text-left">
        {/* Brand block (2 columns equivalent on desktop) */}
        <div className="lg:col-span-2 space-y-4">
          <a href="#" className="flex items-center gap-2 max-w-max">
            <div className="bg-primary text-on-primary p-2 rounded-sm">
              <Store className="h-5 w-5" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-white">
              Bareng<span className="text-primary">Sir</span>
            </span>
          </a>
          <p className="font-sans text-xs sm:text-sm text-muted-soft leading-relaxed max-w-[448px] w-full text-left">
            Solusi kasir modern paling sederhana, cepat, dan aman untuk membantu pengusaha UMKM di Indonesia menumbuhkan penjualan dan mendigitalkan transaksi harian.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <a href="#" className="text-muted-soft hover:text-primary transition-colors duration-200" aria-label="Instagram">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" className="text-muted-soft hover:text-primary transition-colors duration-200" aria-label="Twitter">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            </a>
            <a href="#" className="text-muted-soft hover:text-primary transition-colors duration-200" aria-label="Github">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>
          </div>
        </div>

        {/* Column 1: Produk */}
        <div className="space-y-3">
          <h4 className="font-sans text-sm font-bold text-white uppercase tracking-wider">Produk</h4>
          <ul className="space-y-2 text-xs sm:text-sm font-sans text-muted-soft">
            <li><a href="#features" className="hover:text-primary transition-colors duration-200 flex items-center gap-1">Aplikasi Kasir <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100" /></a></li>
            <li><a href="#" className="hover:text-primary transition-colors duration-200">Manajemen Stok</a></li>
            <li><a href="#" className="hover:text-primary transition-colors duration-200">Analisis Laporan</a></li>
            <li><a href="#" className="hover:text-primary transition-colors duration-200">Paket Harga</a></li>
          </ul>
        </div>

        {/* Column 2: Solusi Bisnis */}
        <div className="space-y-3">
          <h4 className="font-sans text-sm font-bold text-white uppercase tracking-wider">Solusi Bisnis</h4>
          <ul className="space-y-2 text-xs sm:text-sm font-sans text-muted-soft">
            <li><a href="#" className="hover:text-primary transition-colors duration-200">Kafe & Coffee Shop</a></li>
            <li><a href="#" className="hover:text-primary transition-colors duration-200">Toko Kelontong</a></li>
            <li><a href="#" className="hover:text-primary transition-colors duration-200">Restoran & Rumah Makan</a></li>
            <li><a href="#" className="hover:text-primary transition-colors duration-200">Usaha Retail / Butik</a></li>
          </ul>
        </div>

        {/* Column 3: Perusahaan */}
        <div className="space-y-3">
          <h4 className="font-sans text-sm font-bold text-white uppercase tracking-wider">Perusahaan</h4>
          <ul className="space-y-2 text-xs sm:text-sm font-sans text-muted-soft">
            <li><a href="#" className="hover:text-primary transition-colors duration-200">Tentang Kami</a></li>
            <li><a href="#" className="hover:text-primary transition-colors duration-200">Blog Komunitas</a></li>
            <li><a href="#" className="hover:text-primary transition-colors duration-200">Karir</a></li>
            <li><a href="#" className="hover:text-primary transition-colors duration-200">Hubungi Kami</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Band */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-hairline/10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-xs text-muted-soft font-sans font-normal">
        <p>© {currentYear} BarengSir, Inc. Hak Cipta Dilindungi.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-primary transition-colors">Kebijakan Privasi</a>
          <a href="#" className="hover:text-primary transition-colors">Syarat & Ketentuan</a>
          <div className="flex items-center gap-1.5 cursor-pointer hover:text-primary transition-colors">
            <Globe className="h-4 w-4" />
            <span>Bahasa Indonesia (ID)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
