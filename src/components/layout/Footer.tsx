import Link from 'next/link';
import { SITE, CONTACT, FOOTER_LINKS } from '@/content/site';

/**
 * Footer.
 *
 * Angka mengikuti Figma pada 1440px:
 *   latar     #080C2E, padding 72px 100px 72px 64px
 *   kiri      lebar 491px, jarak antar blok 32px; logo 200x40 (dibalik putih)
 *   deskripsi 20px/400 line-height 130% #8C8CB3
 *   lokasi    20px/500 #B78BFF
 *   kanan     tiga kolom, jarak 64px; judul 18px/500 putih, tautan 18px/400 #8C8CB3
 *   bawah     padding 40px 64px 64px, garis atas 1px #1E2669, teks 16px/400 #5D5D7C
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer data-nav-theme="dark" className="bg-ink text-white">
      <div className="lb-container flex flex-col gap-12 py-[clamp(3rem,5vw,4.5rem)] lg:flex-row lg:justify-between lg:gap-8">
        <div className="flex w-full flex-col gap-8 lg:w-[30.7rem]">
          <Link href="/" aria-label={`${SITE.name} home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SITE.logo}
              alt={SITE.name}
              width={445}
              height={89}
              className="h-10 w-auto brightness-0 invert"
            />
          </Link>

          <p className="text-[clamp(1rem,1.4vw,1.25rem)] leading-[1.3] text-muted-soft">
            {SITE.description}
          </p>

          {/* Tautan ke Google Maps kantor. rel noopener wajib karena target _blank. */}
          <a
            href={CONTACT.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-fit text-[clamp(1rem,1.4vw,1.25rem)] font-medium leading-[1.3] text-purple-soft underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            {SITE.addressLocality}
          </a>
        </div>

        <div className="flex flex-wrap gap-x-[clamp(2.5rem,4.4vw,4rem)] gap-y-10">
          {FOOTER_LINKS.map((col) => (
            <div key={col.title} className="flex flex-col gap-6">
              <h2 className="text-[1.125rem] font-medium uppercase text-white">{col.title}</h2>
              <ul className="flex flex-col gap-3 sm:gap-[18px]">
                {col.items.map((item) => (
                  <li key={item.href}>
                    {/* Tautan ke luar (WhatsApp) dibuka di tab baru; tautan internal
                        tetap lewat <Link> supaya navigasinya tanpa reload. */}
                    {/^(https?:|mailto:|tel:)/.test(item.href) ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block py-1.5 text-[1.125rem] leading-[1.3] text-muted-soft transition-colors hover:text-purple-soft"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="inline-block py-1.5 text-[1.125rem] leading-[1.3] text-muted-soft transition-colors hover:text-purple-soft"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="lb-container">
        <div className="flex flex-col gap-3 border-t border-ink-soft pb-[clamp(2.5rem,4.4vw,4rem)] pt-10 sm:flex-row sm:justify-between">
          <p className="text-[1rem] leading-[1.3] text-muted">
            &copy; {year} {SITE.legalName} &ndash; LIMABIT. All rights reserved.
          </p>
          <p className="text-[1rem] leading-[1.3] text-muted">{SITE.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
}
