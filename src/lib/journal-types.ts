import { Clock, Target, Zap, BarChart3, Milestone, Infinity as InfinityIcon, type LucideIcon } from 'lucide-react';
import type { Locale } from './i18n';

export type JournalType = 'day' | 'week' | 'month' | 'quarter' | 'year' | 'cycle';

interface TypeStyle {
  icon: LucideIcon;
  color: string;
  bg: string;
  border: string;
}

const STYLES: Record<JournalType, TypeStyle> = {
  day: { icon: Clock, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  week: { icon: Target, color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  month: { icon: Zap, color: 'text-purple-500', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
  quarter: { icon: BarChart3, color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/20' },
  year: { icon: Milestone, color: 'text-pink-500', bg: 'bg-pink-500/10', border: 'border-pink-500/20' },
  cycle: { icon: InfinityIcon, color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
};

const LABELS: Record<Locale, Record<JournalType, string>> = {
  en: {
    day: 'Daily',
    week: 'Weekly',
    month: 'Monthly',
    quarter: 'Quarterly',
    year: 'Yearly',
    cycle: '5-Year Cycle',
  },
  vi: {
    day: 'Ngày',
    week: 'Tuần',
    month: 'Tháng',
    quarter: 'Quý',
    year: 'Năm',
    cycle: 'Chu kỳ 5 năm',
  },
};

export function getJournalTypeConfig(locale: Locale): Record<JournalType, TypeStyle & { label: string }> {
  const out = {} as Record<JournalType, TypeStyle & { label: string }>;
  for (const key of Object.keys(STYLES) as JournalType[]) {
    out[key] = { ...STYLES[key], label: LABELS[locale][key] };
  }
  return out;
}
