import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle2, TrendingUp, AlertTriangle } from 'lucide-react';
import { fadeIn, zoomIn } from '../utils/motion';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-canvas pt-12 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Background Decorative Pattern */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-blue/5 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Copywriting & CTAs */}
        <div className="lg:col-span-6 text-left flex flex-col justify-center">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeIn('down', 'tween', 0.1, 0.6)}
            className="inline-flex items-center gap-2 bg-surface-soft border border-hairline px-3 py-1.5 rounded-full mb-6 max-w-max"
          >
            <span className="bg-primary text-on-primary text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
              NEW
            </span>
            <span className="text-xs font-medium text-muted font-sans flex items-center gap-1">
              BarengSir POS v2.0 Telah Rilis! <TrendingUp className="h-3 w-3 text-primary" />
            </span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={fadeIn('up', 'tween', 0.2, 0.6)}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-tight"
          >
            Kasir UMKM Pintar, Kelola Bisnis Jadi <span className="text-primary relative inline-block">Lancar<span className="absolute bottom-1 left-0 w-full h-[6px] bg-primary/20 rounded-full" /></span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeIn('up', 'tween', 0.3, 0.6)}
            className="font-sans text-base sm:text-lg text-body mt-6 leading-relaxed max-w-[576px] w-full text-left"
          >
            Aplikasi Point of Sale (POS) paling modern dan ringkas di Indonesia. Tingkatkan penjualan, atur stok produk otomatis, dan kelola laporan keuangan dari HP maupun laptop, bahkan saat offline!
          </motion.p>

          {/* Core CTAs */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeIn('up', 'tween', 0.4, 0.6)}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8"
          >
            <a
              href="#demo"
              className="bg-primary text-on-primary font-sans text-base font-bold h-12 px-6 rounded-md hover:bg-primary-active active:scale-98 transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              Coba Gratis 14 Hari <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#demo"
              className="bg-canvas border border-hairline text-ink font-sans text-base font-semibold h-12 px-6 rounded-md hover:bg-surface-soft hover:border-border-strong active:scale-98 transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="h-4 w-4 fill-ink" /> Tonton Demo POS
            </a>
          </motion.div>

          {/* Quick Value Propositions */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeIn('up', 'tween', 0.5, 0.6)}
            className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-hairline"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
              <span className="text-xs font-semibold text-body font-sans">Tanpa Biaya Admin Bulanan</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
              <span className="text-xs font-semibold text-body font-sans">Dual-Sync Mode (Offline)</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Premium Animated Mockup Interface */}
        <div className="lg:col-span-6 relative flex justify-center lg:justify-end py-12 lg:py-0">
          <motion.div
            initial="hidden"
            animate="show"
            variants={zoomIn(0.2, 0.8)}
            className="relative w-full max-w-[480px] aspect-4/3 bg-surface-soft rounded-lg border border-hairline flex flex-col overflow-hidden"
          >
            {/* Mockup Header Bar */}
            <div className="bg-canvas border-b border-hairline px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                <span className="text-xs font-semibold text-muted font-sans ml-2">BarengSir POS - Dashboard Kasir</span>
              </div>
              <div className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full">
                ONLINE
              </div>
            </div>

            {/* Mockup POS Grid Body */}
            <div className="flex-1 p-4 grid grid-cols-3 gap-2 bg-canvas">
              {/* Left catalog panel */}
              <div className="col-span-2 space-y-2">
                <div className="h-8 bg-surface-soft border border-hairline rounded-sm flex items-center px-2 text-[10px] text-muted-soft">Pencarian menu...</div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-surface-soft border border-hairline p-2 rounded-sm space-y-1">
                    <div className="w-full h-12 bg-canvas border border-hairline rounded-xs" />
                    <p className="text-[10px] font-bold text-ink">Kopi Susu</p>
                    <p className="text-[8px] text-muted">Rp 18.000</p>
                  </div>
                  <div className="bg-surface-soft border border-hairline p-2 rounded-sm space-y-1">
                    <div className="w-full h-12 bg-canvas border border-hairline rounded-xs" />
                    <p className="text-[10px] font-bold text-ink">Roti Cokelat</p>
                    <p className="text-[8px] text-muted">Rp 15.000</p>
                  </div>
                </div>
              </div>
 
              {/* Right cart panel */}
              <div className="bg-surface-soft border border-hairline p-2 rounded-sm flex flex-col justify-between">
                <div className="space-y-1.5">
                  <p className="text-[8px] font-bold text-ink border-b border-hairline pb-1">Keranjang</p>
                  <div className="flex justify-between text-[7px] text-body">
                    <span>Kopi Susu x1</span>
                    <span className="font-semibold">18k</span>
                  </div>
                  <div className="flex justify-between text-[7px] text-body">
                    <span>Roti x2</span>
                    <span className="font-semibold">30k</span>
                  </div>
                </div>
                <div className="border-t border-hairline pt-1.5 space-y-1">
                  <div className="flex justify-between text-[8px] font-bold text-ink">
                    <span>Total:</span>
                    <span>48k</span>
                  </div>
                  <div className="w-full bg-primary text-on-primary text-[8px] text-center font-bold py-1 rounded-xs">
                    Bayar
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
 
          {/* Floating Element 1: Revenue Analytics Widget */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ 
              opacity: 1,
              y: [0, -8, 0]
            }}
            transition={{
              opacity: { delay: 0.6, duration: 0.6 },
              y: { repeat: Infinity, duration: 5, ease: 'easeInOut' }
            }}
            whileHover={{ scale: 1.05 }}
            className="absolute -top-4 -left-4 md:-left-8 bg-canvas border border-hairline p-3 rounded-md shadow-lg flex items-center gap-3 cursor-pointer select-none"
          >
            <div className="bg-primary/20 text-primary p-2 rounded-full">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-muted font-sans">Omzet Hari Ini</p>
              <p className="text-sm font-bold text-ink font-sans">Rp 2.450.000</p>
              <span className="text-[8px] font-bold text-green-500 bg-green-500/10 px-1 py-0.5 rounded-full">
                +25.4%
              </span>
            </div>
          </motion.div>
 
          {/* Floating Element 2: Alert Notification Widget */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ 
              opacity: 1,
              y: [0, 8, 0]
            }}
            transition={{
              opacity: { delay: 0.8, duration: 0.6 },
              y: { repeat: Infinity, duration: 4.5, ease: 'easeInOut' }
            }}
            whileHover={{ scale: 1.05 }}
            className="absolute bottom-4 -right-4 bg-canvas border border-hairline p-3 rounded-md shadow-lg flex items-center gap-3 cursor-pointer select-none"
          >
            <div className="bg-secondary-pink/20 text-secondary-pink p-2 rounded-full">
              <AlertTriangle className="h-5 w-5 text-secondary-orange" />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-muted font-sans">Peringatan Stok</p>
              <p className="text-xs font-bold text-ink font-sans">Susu UHT Tersisa 2 Pcs</p>
              <span className="text-[8px] font-bold text-secondary-orange bg-secondary-orange/10 px-1 py-0.5 rounded-full">
                Restok Segera
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
