import type { ReactNode } from 'react';
import { KeepLtr } from '@/components/i18n/KeepLtr';

export default function Layout({ children }: { children: ReactNode }) {
  return <KeepLtr>{children}</KeepLtr>;
}
