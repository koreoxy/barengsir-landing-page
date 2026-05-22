import React from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown, HelpCircle } from 'lucide-react';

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
        <span className="flex items-center gap-3">
          <HelpCircle className="h-5 w-5 text-primary/75 group-hover:text-primary shrink-0 transition-colors" />
          {question}
        </span>
        <ChevronDown className="h-4 w-4 text-muted group-data-[state=open]:rotate-180 transition-transform duration-200 shrink-0" />
      </Accordion.Trigger>
    </Accordion.Header>
    <Accordion.Content className="data-[state=open]:animate-slide-down data-[state=closed]:animate-slide-up overflow-hidden">
      <div className="py-2 pl-8 text-sm text-body leading-relaxed font-sans font-normal">
        {answer}
      </div>
    </Accordion.Content>
  </Accordion.Item>
));

FaqItem.displayName = 'FaqItem';

export default function FaqSection() {
  return (
    <section id="faq" className="py-20 px-6 max-w-4xl mx-auto bg-canvas">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full inline-block mb-4">
          FAQ BARENGSIR
        </h2>
        <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
          Pertanyaan yang Sering Diajukan
        </h3>
        <p className="font-sans text-muted text-base sm:text-lg mt-4">
          Temukan jawaban atas pertanyaan paling umum terkait penggunaan aplikasi kasir pintar BarengSir.
        </p>
      </div>

      <Accordion.Root type="single" collapsible className="w-full border-t border-hairline">
        <FaqItem
          value="item-1"
          question="Apakah BarengSir POS bisa berjalan tanpa koneksi internet?"
          answer="Ya! BarengSir dilengkapi dengan fitur Dual-Sync Offline Mode. Anda tetap dapat melakukan transaksi kasir seperti biasa meskipun internet terputus, dan data penjualan akan otomatis tersinkronisasi ke cloud begitu perangkat kembali terhubung ke internet."
        />
        <FaqItem
          value="item-2"
          question="Apakah data penjualan saya aman di server cloud BarengSir?"
          answer="Sangat aman. Kami menggunakan enkripsi SSL/TLS 256-bit standar industri untuk melindungi transmisi data. Seluruh database cadangan juga disimpan di pusat data cloud yang tersertifikasi internasional dan dicadangkan secara berkala sehingga data penjualan Anda tidak akan pernah hilang."
        />
        <FaqItem
          value="item-3"
          question="Perangkat apa saja yang didukung oleh aplikasi kasir BarengSir?"
          answer="BarengSir dirancang sangat responsif dan ringan. Anda dapat menjalankannya langsung di browser melalui Laptop, PC Kasir, Tablet Android, Apple iPad, maupun HP Android/iOS tanpa perlu menginstal spesifikasi hardware yang mahal."
        />
        <FaqItem
          value="item-4"
          question="Apakah BarengSir mendukung pencetakan struk belanja?"
          answer="Ya, tentu saja. BarengSir terintegrasi penuh dengan berbagai jenis printer kasir thermal, baik printer bluetooth nirkabel (wireless), printer USB kabel, maupun printer ethernet/Wi-Fi di jaringan kasir Anda."
        />
        <FaqItem
          value="item-5"
          question="Apakah ada biaya tersembunyi setelah masa uji coba gratis berakhir?"
          answer="Tidak ada. BarengSir sangat transparan mengenai biaya berlangganan. Setelah masa uji coba gratis 14 hari berakhir, Anda dapat memilih paket berlangganan bulanan atau tahunan yang sangat terjangkau tanpa ada biaya administrasi tambahan lainnya."
        />
      </Accordion.Root>
    </section>
  );
}
