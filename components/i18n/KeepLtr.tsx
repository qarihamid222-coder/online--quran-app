import type { ReactNode } from 'react';

/**
 * Wraps pages whose content is English or already bilingual with its own
 * verified text direction (the Quran reader, Juz, bookmarks, the Learn pages
 * and the legal pages). They keep their original English, left-to-right layout
 * whichever site language is chosen, so Islamic content is never reflowed or
 * restyled by the language switcher. Only the shared navbar and footer around
 * them follow the chosen language.
 */
export function KeepLtr({ children }: { children: ReactNode }) {
  return (
    <div dir="ltr" lang="en" className="keep-ltr flex flex-1 flex-col">
      {children}
    </div>
  );
}
