# Presentasi WordPress & Elementor

Presentasi interaktif berbasis web tentang dasar pengembangan website menggunakan WordPress dan Elementor. Slide ditampilkan dalam format layar penuh dengan elemen 3D yang dibuat menggunakan Three.js.

## Menjalankan secara lokal

Gunakan Node.js dan npm, lalu jalankan dari folder proyek:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal.

## Kontrol presentasi

- `←` / `→`: pindah ke slide sebelumnya atau berikutnya.
- `Home` / `End`: ke slide pertama atau terakhir.
- Swipe kiri/kanan: pindah slide pada layar sentuh.
- Arahkan pointer ke tepi bawah layar: buka deretan kartu navigasi slide.
- Gulir mouse ke atas/bawah pada deretan kartu untuk menggesernya ke kanan/kiri.
- Pilih kartu untuk langsung menuju slide tersebut. Tekan `Escape` untuk menutup navigasi.
- Gunakan tombol **Jeda gerak** untuk menjeda koin 3D yang bergerak di latar.

Animasi dekoratif mengikuti pengaturan `prefers-reduced-motion` perangkat.

## Perintah proyek

```bash
npm run dev      # Jalankan server pengembangan
npm run build    # Buat hasil production di folder dist/
npm run preview  # Pratinjau hasil production secara lokal
```

## Teknologi

- [Vite](https://vite.dev/) untuk server pengembangan dan proses build.
- [Three.js](https://threejs.org/) untuk visual pita dan koin 3D.
- JavaScript, HTML, dan CSS tanpa framework UI tambahan.

## Struktur folder

```text
.
├── public/images/   # Gambar yang digunakan pada slide
├── src/
│   ├── main.js       # Konten slide, navigasi, dan scene Three.js
│   └── style.css     # Tata letak, tema, dan animasi
├── CONTENT.md       # Materi sumber presentasi
├── DESIGN.md        # Referensi arah visual
├── index.html       # Dokumen utama
└── package.json     # Dependensi dan perintah proyek
```

Folder `dist/` dihasilkan oleh `npm run build` dan tidak perlu diedit langsung.
