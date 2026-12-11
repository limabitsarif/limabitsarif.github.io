"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV, SITE, CONTACT } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";
import { cn } from "@/lib/cn";
import { useDarkSection } from "@/lib/useDarkSection";

/**
 * Header sticky.
 *
 * Item nav yang punya `children` tetapi tidak punya `href` — yaitu "Service" —
 * dirender sebagai <button> dan dropdown-nya dibuka dengan KLIK, bukan hover.
 * Ini permintaan eksplisit: tidak ada halaman indeks /services/ tersendiri,
 * jadi item itu tidak boleh membawa ke mana-mana, hanya membuka daftar.
 *
 * Klik di luar, tombol Esc, dan perpindahan rute menutup dropdown.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  // Saat header melintasi seksi gelap, logo & menu dibalik jadi terang.
  const onDark = useDarkSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tutup drawer & dropdown setiap kali rute berubah.
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  // Kunci scroll latar selagi drawer terbuka.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Esc menutup apa pun yang sedang terbuka.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMobileOpen(false);
      setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Klik di luar area nav menutup dropdown.
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node))
        setOpenMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openMenu]);

  const isActive = (href?: string) =>
    Boolean(href) &&
    (pathname === href || (href !== "/" && pathname.startsWith(href!)));

  /** Item "Service" dianggap aktif bila salah satu anaknya sedang dibuka. */
  const isGroupActive = (item: (typeof NAV)[number]) =>
    item.children?.some((c) => isActive(c.href)) ?? false;

  const linkTone = (active: boolean) =>
    onDark
      ? active
        ? "text-purple-soft"
        : "text-white/80 hover:text-purple-soft"
      : active
        ? "text-purple"
        : "text-ink hover:text-purple";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-[var(--lb-dur)] ease-brand",
          scrolled &&
            !onDark &&
            "border-b border-border bg-surface/90 backdrop-blur-xl",
          scrolled &&
            onDark &&
            "border-b border-white/10 bg-ink/80 backdrop-blur-xl",
          !scrolled && "bg-transparent",
        )}
        style={{ height: "var(--lb-header-h)" }}
      >
        <div className="lb-container flex h-full items-center justify-between gap-6">
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label={`${SITE.name} home`}
          >
            {/* Logo asli dipakai apa adanya. Figma: 148 x 29.6px. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SITE.logo}
              alt={SITE.name}
              width={445}
              height={89}
              className={cn(
                "h-[30px] w-auto transition-[filter] duration-[var(--lb-dur)]",
                onDark && "brightness-0 invert",
              )}
            />
          </Link>

          {/* --- Navigasi desktop --- */}
          <nav
            ref={navRef}
            className="hidden items-center gap-10 lg:flex"
            aria-label="Main"
          >
            {NAV.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const open = openMenu === item.label;
              const active = isActive(item.href) || isGroupActive(item);

              const label = (
                <span className="text-[1rem] font-medium uppercase">
                  {item.label}
                </span>
              );

              return (
                <div key={item.label} className="relative">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={cn("transition-colors", linkTone(active))}
                    >
                      {label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-haspopup="true"
                      onClick={() => setOpenMenu(open ? null : item.label)}
                      className={cn(
                        "flex items-center gap-1 transition-colors",
                        linkTone(active),
                      )}
                    >
                      {label}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 18 18"
                        className={cn(
                          "h-[18px] w-[18px] transition-transform duration-[var(--lb-dur-fast)]",
                          open && "rotate-180",
                        )}
                      >
                        <path
                          d="M4.5 7 9 11.5 13.5 7"
                          fill="none"
                          stroke={onDark ? "currentColor" : "var(--lb-purple)"}
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  )}

                  <AnimatePresence>
                    {hasChildren && open && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{
                          duration: 0.18,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute left-0 top-full w-[28rem] pt-4"
                      >
                        <div className="overflow-hidden rounded-md border border-border bg-card py-3 shadow-lg">
                          {item.children!.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href!}
                              onClick={() => setOpenMenu(null)}
                              className="block px-7 py-4 transition-colors hover:bg-surface-alt"
                            >
                              <span className="block text-[1.25rem] font-bold leading-tight text-ink">
                                {child.label}
                              </span>
                              {child.summary && (
                                <span className="mt-1.5 block text-[1rem] leading-snug text-muted">
                                  {child.summary}
                                </span>
                              )}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button
              href={CONTACT.whatsapp}
              variant={onDark ? "onDark" : "primary"}
              size="sm"
              icon={<WhatsappIcon className="h-5 w-5" />}
            >
              {CONTACT.whatsappLabel}
            </Button>
          </div>

          {/* --- Tombol drawer mobile --- */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={cn(
              "relative z-50 flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden",
              onDark && !mobileOpen
                ? "border-white/20 bg-white/10"
                : "border-border bg-card",
            )}
          >
            <span className="sr-only">
              {mobileOpen ? "Close menu" : "Open menu"}
            </span>
            <span className="flex w-5 flex-col gap-[5px]">
              <span
                className={cn(
                  "h-[2px] w-full origin-center transition-transform duration-[var(--lb-dur-fast)]",
                  onDark && !mobileOpen ? "bg-white" : "bg-ink",
                  mobileOpen && "translate-y-[7px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "h-[2px] w-full transition-opacity duration-[var(--lb-dur-fast)]",
                  onDark && !mobileOpen ? "bg-white" : "bg-ink",
                  mobileOpen && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "h-[2px] w-full origin-center transition-transform duration-[var(--lb-dur-fast)]",
                  onDark && !mobileOpen ? "bg-white" : "bg-ink",
                  mobileOpen && "-translate-y-[7px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Drawer ditaruh di luar <header>: header memakai backdrop-blur saat di-scroll,
          dan backdrop-filter membuat `fixed` anaknya terikat ke header (tinggi 101px),
          sehingga drawer tidak tampil bila halaman sedang tergulir. */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-0 z-40 overflow-y-auto bg-surface pt-[var(--lb-header-h)] lg:hidden"
          >
            <nav
              className="lb-container flex flex-col gap-1 py-8"
              aria-label="Mobile"
            >
              {NAV.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.3 }}
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="block border-b border-border py-4 font-display text-2xl font-bold uppercase text-ink"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    /* Tanpa halaman tujuan — hanya judul kelompok di drawer. */
                    <p className="block border-b border-border py-4 font-display text-2xl font-bold uppercase text-ink">
                      {item.label}
                    </p>
                  )}
                  {item.children && (
                    <div className="flex flex-col gap-0.5 py-2 pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href!}
                          className="py-3 text-lg font-medium text-ink/80"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}

              <div className="mt-6 flex flex-col gap-3">
                <Button href={CONTACT.whatsapp} icon={<WhatsappIcon />}>
                  {CONTACT.whatsappLabel}
                </Button>
                <Button href={`mailto:${CONTACT.email}`} variant="ghost">
                  {CONTACT.email}
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
