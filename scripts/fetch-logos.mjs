#!/usr/bin/env node
// Mengunduh logo klien dari cdn.builder.io ke public/assets/clients/ lalu mengganti
// alamat di src/content/client-logos.ts menjadi path lokal.
// Pemakaian: npm run logos:fetch  (butuh internet; aman dijalankan ulang).
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataFile = path.join(root, 'src/content/client-logos.ts');
const outDir = path.join(root, 'public/assets/clients');
const EXT = { 'image/webp': 'webp', 'image/png': 'png', 'image/jpeg': 'jpg', 'image/svg+xml': 'svg', 'image/avif': 'avif', 'image/gif': 'gif' };

let src = await readFile(dataFile, 'utf8');
const urls = [...src.matchAll(/src: '(https:\/\/cdn\.builder\.io[^']+)'/g)].map((m) => m[1]);
if (!urls.length) { console.log('Tidak ada URL cdn.builder.io. Tidak ada yang diunduh.'); process.exit(0); }
await mkdir(outDir, { recursive: true });

let ok = 0;
for (let i = 0; i < urls.length; i++) {
  const url = urls[i];
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const type = (res.headers.get('content-type') || '').split(';')[0].trim();
    const ext = EXT[type];
    if (!ext) throw new Error('tipe tidak dikenal: ' + type);
    const name = `logo-${String(i + 1).padStart(2, '0')}.${ext}`;
    await writeFile(path.join(outDir, name), Buffer.from(await res.arrayBuffer()));
    src = src.split(url).join(`/assets/clients/${name}`);
    ok++;
    console.log(`OK   ${name}`);
  } catch (e) {
    console.error(`GAGAL logo ${i + 1}: ${e.message}`);
  }
}
await writeFile(dataFile, src);
console.log(`\nSelesai: ${ok}/${urls.length} logo tersimpan di public/assets/clients/`);
process.exit(ok === urls.length ? 0 : 1);
