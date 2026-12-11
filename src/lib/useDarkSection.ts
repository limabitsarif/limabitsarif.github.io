'use client';

import { useEffect, useState } from 'react';

/**
 * Mendeteksi apakah header sedang melintasi seksi berlatar gelap.
 *
 * Tanpa ini, logo dan menu yang berwarna gelap jadi tidak terbaca begitu
 * halaman masuk ke seksi ink (showcase horizontal, CTA penutup).
 *
 * Caranya: tiap seksi bertanda `data-nav-theme="dark"` diperiksa apakah
 * melewati garis tengah header. Pemeriksaan dibungkus requestAnimationFrame
 * supaya tidak berjalan lebih sering daripada frame yang digambar.
 */
export function useDarkSection(): boolean {
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const headerMid = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--lb-header-h') || '76',
      10,
    ) / 2;

    let frame = 0;
    let queued = false;

    const measure = () => {
      queued = false;
      const sections = document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"]');
      let hit = false;
      sections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= headerMid && rect.bottom >= headerMid) hit = true;
      });
      setOnDark((prev) => (prev === hit ? prev : hit));
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return onDark;
}
