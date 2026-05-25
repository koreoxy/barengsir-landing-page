import { motion } from 'framer-motion';
import { Zap, Package, BarChart3, ShieldCheck, Moon, RefreshCw } from 'lucide-react';
import { fadeIn, staggerContainer } from '../utils/motion';

export default function Features() {
  const featuresList = [
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: 'Transaksi Kasir Kilat',
      description: 'Lakukan pencatatan transaksi dalam hitungan detik. Desain ramah pengguna menjamin tim kasir Anda langsung jago tanpa perlu pelatihan lama.',
    },
    {
      icon: <Package className="h-6 w-6 text-secondary-blue" />,
      title: 'Manajemen Stok Otomatis',
      description: 'Pantau stok produk Anda secara real-time. Dapatkan alarm otomatis ketika bahan baku atau persediaan produk mulai menipis.',
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-secondary-purple" />,
      title: 'Laporan Keuangan Instan',
      description: 'Pantau laba rugi, omzet harian, hingga produk terlaris secara otomatis. Tidak perlu lagi merekap nota kertas di akhir bulan.',
    },
    {
      icon: <RefreshCw className="h-6 w-6 text-primary" />,
      title: 'Dual-Sync Mode (Offline)',
      description: 'Internet padam? Tidak masalah! Aplikasi kasir Anda terus menyala normal dan akan menyelaraskan data secara otomatis saat online kembali.',
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-secondary-pink" />,
      title: 'Keamanan Data Berbasis Cloud',
      description: 'Seluruh riwayat transaksi dienkripsi dengan standar tinggi dan dicadangkan otomatis di server cloud yang aman.',
    },
    {
      icon: <Moon className="h-6 w-6 text-secondary-yellow" />,
      title: 'Ringan & Responsif',
      description: 'Jalankan lancar di laptop, tablet, PC kasir, maupun HP kentang tanpa perlu membeli spesifikasi perangkat kasir yang mahal.',
    },
  ];

  return (
    <section id="features" className="py-20 px-6 md:px-12 bg-canvas max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full inline-block mb-4">
          FITUR UNGGULAN
        </h2>
        <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
          Segala Kebutuhan Kasir & Toko dalam Satu Aplikasi Pintar
        </h3>
        <p className="font-sans text-muted text-base sm:text-lg mt-4">
          BarengSir menyatukan teknologi kasir modern dengan kemudahan penggunaan sehari-hari untuk melejitkan operasional usaha UMKM Anda.
        </p>
      </div>

      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {featuresList.map((feature, index) => (
          <motion.div
            key={feature.title}
            variants={fadeIn('up', 'spring', index * 0.1, 0.75)}
            className="bg-surface-card border border-hairline p-6 rounded-lg ring-primary-hover flex flex-col items-start text-left group"
          >
            <div className="bg-canvas border border-hairline p-3 rounded-md mb-5 group-hover:scale-105 transition-transform duration-200">
              {feature.icon}
            </div>
            <h4 className="font-sans text-lg font-bold text-ink mb-2">
              {feature.title}
            </h4>
            <p className="font-sans text-sm text-body leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
