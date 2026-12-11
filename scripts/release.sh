#!/usr/bin/env bash
# Membuat paket rilis siap upload: release/limabit-web-YYYYMMDD-HHMM.zip
#
# Isi zip = seluruh isi out/ (HTML statis) + .htaccess (redirect 301 dan cache untuk Apache).
# Untuk Nginx, gabungkan deploy/nginx.conf.example ke server block, lalu abaikan .htaccess.
#
# Pemakaian:  npm run release
# Syarat: akses internet (next/font mengunduh Inter saat build) dan perintah `zip`.

set -euo pipefail
cd "$(dirname "$0")/.."

echo "1/4  Typecheck"
npm run --silent typecheck

echo "2/4  Lint"
npm run --silent lint

echo "3/4  Build (out/)"
rm -rf out
npm run --silent build

# Pastikan redirect Apache ikut terbawa ke root web.
cp deploy/.htaccess out/.htaccess

echo "4/4  Zip"
mkdir -p release
STAMP="$(date +%Y%m%d-%H%M)"
ZIP="release/limabit-web-${STAMP}.zip"
(cd out && zip -qr "../${ZIP}" . -x "*.DS_Store")

echo
echo "Selesai: ${ZIP} ($(du -h "${ZIP}" | cut -f1))"
echo "Upload isi zip ke document root server (ekstrak langsung di root web)."
