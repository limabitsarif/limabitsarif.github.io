/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export -> menghasilkan folder `out/` berisi HTML statis.
  // Tim backend tinggal upload isi `out/` ke web server yang sekarang. Tanpa Node runtime.
  output: 'export',

  // Setiap route jadi folder + index.html (mis. /scasy/index.html).
  // Aman untuk Apache/Nginx tanpa konfigurasi rewrite tambahan.
  trailingSlash: true,

  // next/image butuh server optimizer; di static export kita matikan.
  images: { unoptimized: true },

  reactStrictMode: true,
};

export default nextConfig;
