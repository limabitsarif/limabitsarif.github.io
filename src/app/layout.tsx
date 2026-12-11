import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { JsonLd, organizationSchema } from '@/lib/seo';
import { SITE } from '@/content/site';

/**
 * Font utama desain adalah Helvetica Neue (lihat tokens.css).
 *
 * Helvetica Neue berlisensi dan hanya terpasang bawaan di macOS/iOS, jadi di
 * Windows, Android, dan Linux stack-nya akan jatuh ke font lain. Tanpa
 * penanganan, pengunjung di sana melihat Arial — metrik sama, tetapi karakternya
 * jelas berbeda dan desainnya kehilangan rasa.
 *
 * Inter di-self-host oleh next/font sebagai pengganti: grotesque open-source
 * yang karakternya paling dekat dengan Helvetica Neue dan memang dirancang
 * untuk layar. Urutannya: Helvetica Neue -> Helvetica -> Inter -> Arial.
 * Pengguna Mac melihat persis seperti Figma; sisanya melihat yang nyaris sama.
 */
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    // Setiap halaman mengisi %s — menjaga brand tetap muncul di hasil pencarian.
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.legalName, url: SITE.url }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  alternates: { canonical: SITE.url },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  // Favicon = lambang Limabit saja (bukan wordmark). File di public/ dan public/assets/logo/.
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/assets/logo/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/assets/logo/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/assets/logo/apple-touch-icon.png',
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#080C2E',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <JsonLd data={organizationSchema()} />
        {/* Tanpa JavaScript, seluruh elemen beranimasi harus tampil penuh —
            menjaga konten tetap terbaca crawler dan pengguna tanpa JS. */}
        <noscript>
          <style>{`[data-reveal],[data-reveal] *{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {/* Lompat ke konten: wajib untuk pengguna keyboard & screen reader. */}
        <a href="#main" className="lb-skip-link">
          Skip to content
        </a>
        {/* Tidak ada lapisan motion global. Situs rujukan tidak memakai smooth
            scroll maupun indikator progres; gerak dibatasi pada fade halus saat
            elemen masuk viewport (lihat components/motion/Reveal.tsx). */}

        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
