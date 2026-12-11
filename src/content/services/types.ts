/** Bentuk data yang sama untuk keempat halaman service — satu template, empat isi. */

export type Capability = {
  title: string;
  /** Satu kalimat. Maksimal ~18 kata supaya mudah di-scan. */
  description: string;
  /** Kata kunci pendek yang tampil sebagai chip. Bantu SEO & fast reading. */
  tags?: string[];
};

export type CapabilityGroup = {
  id: string;
  title: string;
  /** Kalimat pembuka kelompok, opsional. */
  intro?: string;
  items: Capability[];
};

/** Satu kolom pada section Toolchain. */
export type ToolCategory = {
  category: string;
  tools: string[];
};

/** Section "Toolchain" — opsional, tiap service punya stack sendiri. */
export type Toolchain = {
  title: string;
  lead: string;
  /** Paragraf penutup di bawah grid. */
  note: string;
  categories: ToolCategory[];
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type ServiceContent = {
  slug: string;
  /** Judul pendek untuk nav & kartu. */
  name: string;
  /** H1 halaman. */
  title: string;
  /** Kalimat pembuka di bawah H1. */
  lead: string;
  /** Ilustrasi hero — memakai aset yang sudah ada di server. */
  heroImage: string;
  heroImageAlt: string;
  /** Lebar ilustrasi hero (% dari kolom, default 100). Untuk menyamakan bobot visual antar halaman bila rasio gambar berbeda. */
  heroImageWidth?: number;
  /** 3–4 poin bukti kredibilitas, tampil sebagai strip di bawah hero. */
  proofPoints: string[];
  groups: CapabilityGroup[];
  /** Nama tool ditulis sebagai teks HTML, bukan gambar — kredibilitas sekaligus kata kunci SEO. */
  toolchain?: Toolchain;
  process?: ProcessStep[];
  /** Pertanyaan yang sering ditanya calon klien — juga dipakai untuk FAQ schema. */
  faq?: { question: string; answer: string }[];
  seo: { title: string; description: string; keywords: string[] };
};
