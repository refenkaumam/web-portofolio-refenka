# Model 3D (.glb)

Taruh aset `.glb` di folder ini, lalu isi path-nya di `MODEL_URL` pada
`src/components/canvas/ScrollObjects.tsx`, contoh: `'/models/chair.glb'`.

## Alur dari Poly Pizza

1. Unduh model gratis dari https://poly.pizza (lisensi CC0 / CC-BY, cek per model).
2. Buka https://gltf.report, muat file `.glb`.
3. Opsional: *Inspect* untuk membuang mesh/tekstur yang tidak dipakai.
4. Klik *Export* dan aktifkan **Draco compression**, jalankan *Optimize*.
5. Simpan hasilnya di folder ini.

`useGLTF(url, true)` sudah mengaktifkan Draco, dan aset dipreload lewat
`useGLTF.preload`. Loading dibungkus `<Suspense>` dengan error boundary, jadi
jika model gagal dimuat, adegan tetap berjalan tanpa model tersebut.

Jika model butuh decoder pendamping, salin `draco_decoder.wasm` dan
`draco_wasm_wrapper.js` ke `public/draco/` lalu panggil
`useGLTF.setDecoderPath('/draco/')` sekali saat startup.
