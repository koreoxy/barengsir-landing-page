import { useState } from 'react';
import { Menu, X, ArrowRight, Store } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Fitur', href: '#features' },
    { label: 'Demo POS', href: '#demo' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-hairline bg-canvas/80 backdrop-blur-md px-6 md:px-12 flex items-center justify-between transition-all duration-200">
      {/* Brand Logo */}
      <a href="#" className="flex items-center gap-2 group">
        <div className="bg-primary text-on-primary p-2 rounded-sm transition-transform duration-200 group-hover:scale-105">
          <Store className="h-5 w-5" />
        </div>
        <span className="font-display text-xl font-bold tracking-tight text-ink">
          Bareng<span className="text-primary">Sir</span>
        </span>
      </a>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-8 font-sans text-sm font-medium text-muted">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="hover:text-primary transition-colors duration-200 relative py-1"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Desktop Actions */}
      <div className="hidden md:flex items-center gap-4">
        <ThemeToggle />
        <a
          href="#"
          className="font-sans text-sm font-medium text-ink hover:text-primary transition-colors py-2 px-4"
        >
          Masuk
        </a>
        <a
          href="#demo"
          className="btn-primary inline-flex items-center justify-center bg-primary text-on-primary font-sans text-sm font-semibold h-10 px-5 rounded-sm cursor-pointer hover:bg-primary-active transition-all duration-200"
        >
          Coba Gratis
        </a>
      </div>

      {/* Mobile Drawer Trigger (using Radix Dialog) */}
      <div className="flex md:hidden items-center gap-2">
        <ThemeToggle />
        <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
          <Dialog.Trigger asChild>
            <button
              className="p-2 text-ink hover:text-primary transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs transition-opacity duration-200" />
            <Dialog.Content className="fixed top-0 right-0 z-50 h-full w-[280px] bg-canvas border-l border-hairline p-6 flex flex-col justify-between shadow-xl focus:outline-none transition-transform duration-300">
              <div>
                <div className="flex items-center justify-between border-b border-hairline pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="bg-primary text-on-primary p-2 rounded-sm">
                      <Store className="h-4 w-4" />
                    </div>
                    <span className="font-display text-lg font-bold text-ink">
                      Bareng<span className="text-primary">Sir</span>
                    </span>
                  </div>
                  <Dialog.Close asChild>
                    <button className="p-2 text-ink hover:text-primary transition-colors cursor-pointer">
                      <X className="h-5 w-5" />
                    </button>
                  </Dialog.Close>
                </div>

                <nav className="flex flex-col gap-4 font-sans text-base font-semibold text-ink">
                  {navLinks.map((link) => (
                    <Dialog.Close asChild key={link.label}>
                      <a
                        href={link.href}
                        className="py-2 hover:text-primary border-b border-hairline-soft transition-colors"
                      >
                        {link.label}
                      </a>
                    </Dialog.Close>
                  ))}
                </nav>
              </div>

              <div className="flex flex-col gap-3 mt-auto pt-6 border-t border-hairline">
                <Dialog.Close asChild>
                  <a
                    href="#"
                    className="w-full text-center py-2 px-4 text-sm font-semibold text-ink border border-hairline rounded-sm hover:bg-surface-soft transition-colors"
                  >
                    Masuk
                  </a>
                </Dialog.Close>
                <Dialog.Close asChild>
                  <a
                    href="#demo"
                    className="w-full text-center bg-primary text-on-primary py-3 px-4 text-sm font-bold rounded-sm hover:bg-primary-active transition-colors flex items-center justify-center gap-2"
                  >
                    Coba Gratis <ArrowRight className="h-4 w-4" />
                  </a>
                </Dialog.Close>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
