'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Languages } from 'lucide-react';
import { navigate } from 'astro:transitions/client';
import { configFor } from '@/lib/config-i18n';
import { getNavLinks, localeNames, otherLocale, stripLocaleFromPathname, localizePath, type Locale } from '@/lib/i18n';

function LanguageSwitch({ lang }: { lang: Locale }) {
  const target = otherLocale(lang);
  const fallbackHref = lang === 'vi' ? '/' : '/vi/';

  return (
    <a
      href={fallbackHref}
      onClick={(e) => {
        e.preventDefault();
        const current = stripLocaleFromPathname(window.location.pathname);
        navigate(localizePath(current, target));
      }}
      className="flex items-center gap-1.5 border border-border bg-card px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
      aria-label={`Switch language to ${localeNames[target]}`}
    >
      <Languages className="h-3 w-3" />
      <span className={lang === 'en' ? 'text-primary' : ''}>EN</span>
      <span className="text-muted-foreground/40">/</span>
      <span className={lang === 'vi' ? 'text-primary' : ''}>VI</span>
    </a>
  );
}

export default function Navigation({ lang = 'en' }: { lang?: Locale }) {
  const [isOpen, setIsOpen] = useState(false);
  const { personalInfo, uiStrings } = configFor(lang);
  const links = getNavLinks(lang);
  const homeHref = localizePath('/', lang);

  // Close menu on resize if screen becomes large
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] border-b border-border bg-background/90 backdrop-blur-md shadow-none">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <a href={homeHref} className="text-xl font-bold font-mono tracking-tighter text-foreground hover:text-primary transition-colors duration-200">
              {uiStrings.common.logo}
            </a>
            <div className="hidden sm:flex items-center gap-1.5 border border-border bg-card px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <span className="h-2 w-2 bg-primary animate-pulse" aria-hidden="true" />
              <span>[SYS.01]</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {links.map(({ label, href }, index) => (
              <a
                key={label}
                href={href}
                className="relative flex items-center text-xs font-mono font-medium uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors group"
              >
                <span className="text-[10px] text-primary/80 mr-1.5">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{label}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
            <LanguageSwitch lang={lang} />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <LanguageSwitch lang={lang} />
            <button
              onClick={toggleMenu}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 top-16 z-[90] bg-background md:hidden overflow-hidden"
          >
            <div className="flex flex-col items-center justify-center h-[calc(100vh-64px)] px-4">
              <div className="flex flex-col items-start gap-8 min-w-[200px]">
                {links.map(({ label, href }, index) => (
                  <motion.a
                    key={label}
                    href={href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setIsOpen(false)}
                    className="text-2xl font-mono font-bold uppercase tracking-widest text-foreground hover:text-primary transition-all duration-300 text-left flex items-baseline group"
                  >
                    <span className="text-muted-foreground/20 mr-4 text-sm font-medium">0{index + 1} //</span>
                    <span className="relative">
                      {label}
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
                    </span>
                  </motion.a>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-12 left-0 right-0 text-center"
              >
                <p className="text-xs font-mono text-muted-foreground/50 uppercase tracking-[0.2em]">
                  {personalInfo.email}
                </p>
              </motion.div>


            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
