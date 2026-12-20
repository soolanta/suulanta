'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Re-mounts on route transitions inside `[locale]` so every page navigation
 * gets a calm fade-and-rise entrance while Header and Footer remain mounted.
 */
export default function LocaleTemplate({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="animate-page-enter">
      {children}
    </div>
  );
}
