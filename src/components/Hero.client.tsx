'use client';

import { motion, type Variants } from 'framer-motion';
import { useSafeReducedMotion } from '@/hooks/useSafeReducedMotion';
import { ArrowRight, Mail, Download, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';

import { configFor } from '@/lib/config-i18n';
import type { Locale } from '@/lib/i18n';

interface CTAButton {
  label: string;
  href: string;
  variant: 'primary' | 'secondary';
  icon?: React.ReactNode;
}

interface HeroProps {
  lang?: Locale;
  title?: string;
  subtitle?: string;
  typingPhrases?: string[];
  ctaButtons?: CTAButton[];
}

export function HeroClient({
  lang = 'en',
  title,
  subtitle,
  typingPhrases,
  ctaButtons,
}: HeroProps) {
  const { personalInfo, uiStrings } = configFor(lang);
  const resolvedTitle = title ?? personalInfo.name;
  const resolvedSubtitle = subtitle ?? personalInfo.bio;
  const resolvedTypingPhrases = typingPhrases ?? personalInfo.typingPhrases;
  const resolvedCtaButtons = ctaButtons ?? [
    {
      label: uiStrings.hero.cta.projects,
      href: '#projects',
      variant: 'primary' as const,
      icon: <ArrowRight className="h-4 w-4" />,
    },
    {
      label: uiStrings.hero.cta.cv,
      href: personalInfo.resumeUrl,
      variant: 'secondary' as const,
      icon: <Download className="h-4 w-4" />,
    },
    {
      label: uiStrings.hero.cta.contact,
      href: '#contact',
      variant: 'secondary' as const,
      icon: <Mail className="h-4 w-4" />,
    },
  ];
  const [typingText, setTypingText] = useState(resolvedTypingPhrases[0] ?? '');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const shouldReduceMotion = useSafeReducedMotion();

  // Typing animation effect
  useEffect(() => {
    const currentPhrase = resolvedTypingPhrases[phraseIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseTime = isDeleting ? 500 : 2000;

    const timer = setTimeout(
      () => {
        if (!isDeleting && typingText === currentPhrase) {
          // Pause at end of phrase
          setTimeout(() => setIsDeleting(true), pauseTime);
        } else if (isDeleting && typingText === '') {
          // Move to next phrase
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % resolvedTypingPhrases.length);
        } else if (isDeleting) {
          // Delete character
          setTypingText(currentPhrase.substring(0, typingText.length - 1));
        } else {
          // Add character
          setTypingText(currentPhrase.substring(0, typingText.length + 1));
        }
      },
      isDeleting ? typingSpeed : typingSpeed
    );

    return () => clearTimeout(timer);
  }, [typingText, isDeleting, phraseIndex, resolvedTypingPhrases]);

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative min-h-screen flex items-center overflow-hidden px-4 sm:px-6 lg:px-8 pb-24 pt-28 sm:pt-32"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>DOC.REF // DQT-PORTFOLIO</span>
          <span>LOC // {personalInfo.location}</span>
          <span className="inline-flex items-center gap-2 text-foreground">
            <span className="h-1.5 w-1.5 bg-primary" aria-hidden="true" />
            STATUS // READY
          </span>
        </div>

        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)]">
          <motion.div
            className="max-w-3xl text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              className="inline-flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-[0.2em] text-muted-foreground"
              variants={itemVariants}
            >
              <span className="bg-primary text-primary-foreground px-2 py-0.5 text-[11px] font-mono font-bold uppercase tracking-[0.2em]">
                SPEC.00
              </span>
              {uiStrings.hero.eyebrow}
            </motion.div>

            <motion.h1
              id="hero-title"
              className="mt-6 text-5xl font-bold tracking-[-0.06em] text-foreground sm:text-6xl lg:text-8xl"
              variants={itemVariants}
            >
              {resolvedTitle}
            </motion.h1>

            <motion.p
              className="mt-5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
              variants={itemVariants}
            >
              {personalInfo.role}
            </motion.p>

            <motion.p
              className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg"
              variants={itemVariants}
            >
              {resolvedSubtitle}
            </motion.p>

            <motion.ul
              aria-label={uiStrings.hero.focusLabel}
              className="mt-8 grid sm:grid-cols-2 border-t border-l border-border"
              variants={itemVariants}
            >
              {personalInfo.focusAreas.map((area, index) => (
                <li
                  key={area}
                  className="border-r border-b border-border bg-card/60 px-4 py-3 flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-foreground"
                >
                  <span className="text-primary font-bold" aria-hidden="true">
                    [{String(index + 1).padStart(2, '0')}]
                  </span>
                  <span>{area}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap"
              variants={itemVariants}
            >
              {resolvedCtaButtons.map((button, index) => (
                <motion.a
                  key={index}
                  href={button.href}
                  className={`group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-none px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] font-bold transition-colors duration-200 sm:w-auto ${button.variant === 'primary'
                    ? 'bg-primary text-primary-foreground border border-primary hover:bg-primary/90'
                    : 'border border-border bg-card text-foreground hover:border-primary/60'
                    }`}
                  whileHover={shouldReduceMotion ? {} : { y: -2 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                >
                  {button.label}
                  {button.icon && (
                    <span className="transition-transform group-hover:translate-x-1">
                      {button.icon}
                    </span>
                  )}
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-xs text-muted-foreground"
              variants={itemVariants}
            >
              <a className="inline-flex items-center gap-2 hover:text-primary transition-colors" href={`mailto:${personalInfo.email}`}>
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                {personalInfo.email}
              </a>
              <span className="hidden text-border sm:inline" aria-hidden="true">/</span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                {personalInfo.location}
              </span>
              <span className="hidden text-border sm:inline" aria-hidden="true">/</span>
              <div className="flex items-center gap-4">
                {personalInfo.socials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground transition-colors hover:text-primary"
                    aria-label={social.platform}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.aside
            aria-label={uiStrings.hero.snapshotLabel}
            className="relative overflow-hidden rounded-none border border-border bg-card p-0 shadow-none"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="border-b border-border bg-secondary/60 px-6 py-3 flex items-center justify-between gap-3">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-foreground">
                {uiStrings.hero.snapshotLabel}
              </p>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                [TELEMETRY // LIVE]
              </span>
            </div>

            <dl className="grid grid-cols-2 border-b border-border [&>div:nth-child(odd)]:border-r [&>div:nth-child(-n+2)]:border-b [&>div]:border-border">
              {personalInfo.stats.map((stat, index) => (
                <div key={stat.label} className="p-6">
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                    M.{String(index + 1).padStart(2, '0')}
                  </span>
                  <dd className="mt-2 font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {stat.value}
                  </dd>
                  <dt className="mt-2 font-mono text-[11px] uppercase tracking-wider leading-5 text-muted-foreground">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>

            <div className="p-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                {uiStrings.hero.currentFocusLabel}
              </p>
              <p className="mt-3 text-sm leading-7 text-foreground">
                Building reliable full-stack applications, reporting workflows, and cross-platform products.
              </p>
              <a
                href="#experience"
                className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-primary hover:underline"
              >
                Review professional experience
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.aside>
        </div>

        <motion.div
          className="mt-12 border border-border bg-card px-4 py-3 font-mono text-xs flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          data-testid="typing-animation"
        >
          <span className="uppercase tracking-[0.2em] text-muted-foreground">
            Current technical lens
          </span>
          <span className="text-foreground" aria-live="polite">
            {typingText}
            <span className="ml-1.5 inline-block h-4 w-2 animate-pulse bg-primary align-middle" aria-hidden="true" />
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:block"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.4 }}
      >
        <a
          href="#skills"
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors"
        >
          [SCROLL // ↓]
        </a>
      </motion.div>
    </section>
  );
}
