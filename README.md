# ArtStyle Studio 🎨✨

> **Procedural Generative Video & Art Engine with Multi-Style Aesthetics**  
> 100% Pure Procedural (HTML5 Canvas 2D + Web Audio API). Zero external image or audio assets.

[![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Pure Procedural](https://img.shields.io/badge/engine-100%25%20pure%20procedural-orange.svg)]()
[![Anthropic Brand Art](https://img.shields.io/badge/style-anthropic%20brand%20art-purple.svg)]()

![ArtStyle Studio Screenshot](assets/screenshot_studio.jpg)

---

## 🌟 Fitur Utama

1. **Prompt-to-Scene Synthesizer**: Ketik prompt bebas (misal: *"Komodo dragon stalking on beach"*, *"Orangutan mother on branch"*, *"Bromo sunrise with volcanic steam"*), engine akan mendeteksi subjek, gaya visual, dan palet warna secara otomatis.
2. **Peningkatan Kejelasan Objek (High-Definition Silhouette & Anatomy)**: Menghilangkan keambiguan bentuk dengan menggambar kontur primer yang tajam, penanda anatomi presisi (cakar 5 jari, lidah bercabang, lekuk pipi flensa, detail stupa relief, 7 layar sekunar).
3. **6 Pilihan Gaya Visual Unik**:
   - **Anthropic Algorithmic Art**: Sistem resmi 3-layer Anthropic (warna aksen solid, carrier gading `#FAF9F5`, tinta tebal `#141413`).
   - **19th Century Natural History Lithograph**: Etsa tembaga Franz Junghuhn / Ernst Haeckel di atas kertas gading kuno (`#FAF6EE`), arsir halus *cross-hatching*, dan anotasi ilmiah Latin.
   - **Cute Storybook & TikTok Manuscript**: Karakter hidup menggemaskan dengan mata bulat berbinar, pipi merona pastel, dan layout *safe-zone* vertikal.
   - **Japanese Ukiyo-e Woodblock**: Gradasi *Bokashi* Prussian blue dan vermilion, garis kaligrafi sumi-e, ombak meliuk, dan stempel cap merah (*Hanko*).
   - **Technical Blueprint CAD & Cyanotype**: Latar biru Prussian navy (`#081C36`), kisi grid milimeter cyan (`#00E5FF`), dimensi pengukuran, dan tampilan ortografis teknis.
   - **Monochrome Linocut & Woodcut**: Cukil kayu/linoleum relief kontras tinggi, tinta minyak hitam pekat (`#121212`), dan tekstur serat kertas alami.
4. **Multi-Aspect Switcher**:
   - **9:16 (TikTok / Reels / Shorts)** — 1080x1920
   - **16:9 (Cinematic Widescreen)** — 1920x1080
   - **1:1 (Square Feed)** — 1200x1200
5. **Procedural Web Audio Synthesizer**: Iringan musik Gamelan Jawa (Gong Ageng 55Hz, Kenong/Kempul, Bonang Kotekan Slendro, dan Kendang) yang disintesis secara langsung secara real-time via Web Audio API tanpa sampel eksternal.
6. **Built-in Exporter**:
   - 📸 **Snapshot PNG**: Tangkap gambar frame resolusi tinggi dengan 1-klik.
   - ⏺️ **Record Video**: Rekam animasi canvas langsung ke file WebM/MP4 di browser.

---

## 🚀 Cara Menjalankan

### Opsi 1: Static (Langsung di Browser)
Cukup buka file `index.html` menggunakan browser modern (Chrome, Edge, Safari, Firefox). Atau jalankan dengan ekstensi *Live Server* di VSCode.

### Opsi 2: Python Local Server
```bash
python app.py
# Buka di browser: http://localhost:8080
```

### Opsi 3: Node.js
```bash
npm install
node -e "import('http').then(h => h.createServer((req,res) => import('fs').then(f => f.createReadStream('.'+req.url).pipe(res))).then(s => s.listen(8080, () => console.log('Running on http://localhost:8080'))))"
```

---

## 📁 Struktur Proyek

```
artstyle/
├── index.html                   # Antarmuka studio lengkap (Prompt bar, style cards, canvas player)
├── style.css                    # Titanium dark glassmorphism styling
├── app.js                       # Controller interaksi pengguna & playback
├── app.py                       # Server lokal Python / Flask opsional
├── engine/
│   ├── renderer.js              # Pipeline render Canvas 2D prosedural
│   ├── styles.js                # Definisi 6 gaya seni (palet, carrier, stroke, shaders)
│   ├── subjects.js              # Generator vektor objek definisi tinggi
│   ├── prompt_parser.js         # Semantic keyword matcher & scene composer
│   ├── audio.js                 # Web Audio API procedural synthesizer
│   └── recorder.js              # Perekam video in-browser & frame grabber
└── assets/
    ├── screenshot_studio.jpg    # Screenshot tampilan aplikasi
    └── thumbnails/              # Thumbnail pratinjau untuk setiap gaya & preset
```

---

## 📜 Lisensi
MIT License © 2026. Bebas digunakan, dimodifikasi, dan didistribusikan.
