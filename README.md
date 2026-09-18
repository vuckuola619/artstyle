# ArtStyle Studio 🎬✨

> **Social Media Video Content Generator (TikTok, Instagram Reels, YouTube Shorts)**  
> 100% Pure Procedural (HTML5 Canvas 2D + Web Audio API). Zero external image or audio assets.

[![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Pure Procedural](https://img.shields.io/badge/engine-100%25%20pure%20procedural-orange.svg)]()
[![Anthropic Brand Art](https://img.shields.io/badge/style-anthropic%20brand%20art-purple.svg)]()
[![TikTok Safe Zone](https://img.shields.io/badge/format-tiktok%20safe%20zone-success.svg)]()

![ArtStyle Studio Interface](assets/screenshot_studio.jpg)

---

## 🌟 Fitur Utama Creator Studio

1. **Prompt-to-Video Storyboard**:
   - Ketik prompt/ide konten bebas (atau pilih template viral), sistem otomatis menyusun **4 adegan terstruktur**:
     - **Scene 1 (Hook / 0-4s)**: Pertanyaan provokatif / fakta mengejutkan + camera zoom-in.
     - **Scene 2 (Context & Lore / 4-12s)**: Penjelasan cerita mendalam dengan camera pan.
     - **Scene 3 (Climax / 12-22s)**: Fitur unik objek (lidah naga bercabang, 32 alur Batok, 7 layar Bugis).
     - **Scene 4 (CTA Outro / 22-30s)**: Ajakan komentar, like, dan follow akun.
2. **Kinetic Captions Engine (TikTok Safe-Zone Compliant)**:
   - Takarir dinamis kata-per-kata bergaya *karaoke highlight* (kuning neon `#FFE600` / putih).
   - Penempatan presisi di dalam zona aman vertikal 9:16 (terbebas dari tombol Like/Comment di kanan dan caption akun di bawah).
   - Dilengkapi garis panduan batas aman (*Safe Zone Overlay Guide*) yang bisa dinyalakan/dimatikan.
3. **Pilihan Durasi & Format Media Sosial**:
   - ⚡ **15 Detik**: Quick Hook / Viral Bite (3 adegan cepat)
   - 🔥 **30 Detik**: Standard Explainer / Story (4 adegan lengkap)
   - 📖 **60 Detik**: Deep-Dive Mini Documentary (6 adegan mendalam)
   - **Rasio Layar**: 📱 9:16 (TikTok/Reels/Shorts), 📸 1:1 (Instagram Feed), 📺 16:9 (YouTube).
4. **6 Pilihan Gaya Seni Visual Unik**:
   - **Anthropic Algorithmic**: Sistem resmi 3-layer Anthropic (warna aksen solid, carrier gading `#FAF9F5`, tinta tebal `#141413`).
   - **19th C. Natural History Lithograph**: Etsa tembaga Franz Junghuhn di atas kertas gading (`#FAF6EE`), fine cross-hatching, dan klasifikasi binomial Latin.
   - **Cute Storybook & TikTok**: Karakter ceria menggemaskan (*cute lively personality*), pipi merona, dan awan gading.
   - **Japanese Ukiyo-e Woodblock**: Gradasi *Bokashi* Prussian blue dan vermilion, kontur sumi-e, ombak meliuk, dan cap stempel merah (*Hanko*).
   - **Technical Blueprint CAD**: Latar Prussian navy (`#081C36`), kisi grid milimeter cyan (`#00E5FF`), dan dimensi teknis.
   - **Monochrome Linocut**: Cukil kayu relief kontras tinggi, tinta minyak hitam pekat (`#121212`), dan tekstur serat alami.
5. **Auto-Generated Caption & Hashtags**:
   - Otomatis membuatkan teks caption postingan dan rekomendasi hashtag viral siap salin (1-klik copy).
6. **Dual Export Pipeline**:
   - 🌐 **In-Browser Web Render**: Render video langsung di browser dengan animasi progress bar modal (0% - 100%).
   - 💻 **High-Speed CLI Render**: Render video MP4 60fps berdefinisi tertinggi lewat terminal menggunakan FFmpeg.

---

## 🚀 Cara Menjalankan

### 1. Langsung di Browser (Client-Side SPA)
Buka file `index.html` dengan browser modern (Chrome, Edge, Safari, Firefox).

### 2. Jalankan Python Local Server
```bash
cd artstyle
python app.py
# Buka http://localhost:8080
```

### 3. Render Video via Terminal (CLI)
```bash
# Render video 15 detik rasio 9:16 untuk TikTok:
node render_cli.mjs --template komodo --style anthropic --dur 15 --ar 9:16 --out out/komodo_tiktok.mp4

# Render video 30 detik tema Bromo gaya Lithograph:
node render_cli.mjs --template bromo --style lithograph --dur 30 --ar 9:16 --out out/bromo_tiktok.mp4
```

---

## 📁 Struktur Proyek

```
artstyle/
├── index.html                   # Antarmuka Content Creator Studio lengkap
├── style.css                    # Desain Titanium Glassmorphism & TikTok safe-zone overlays
├── app.js                       # Controller: Story sequencing, preset loading, render modal
├── app.py                       # Server lokal Python / Flask
├── render_cli.mjs               # Script render MP4 headless via Chrome & FFmpeg
├── engine/
│   ├── story_engine.js          # Multi-scene story composer & auto-scripting
│   ├── captions.js              # Kinetic captions & TikTok safe-zone validator
│   ├── renderer.js              # Canvas 2D engine dengan camera zoom/pan interpolation
│   ├── recorder.js              # Exact-frame canvas recorder & progress modal
│   ├── styles.js                # Definisi 6 gaya seni visual
│   ├── subjects.js              # Generator vektor objek definisi tinggi
│   └── audio.js                 # Web Audio API procedural synthesizer
└── assets/
    ├── screenshot_studio.jpg    # Screenshot tampilan aplikasi
    └── thumbnails/              # 12 Thumbnail pratinjau resolusi tinggi
```

---

## 📜 Lisensi
MIT License © 2026. Bebas digunakan untuk pembuatan konten edukasi, sejarah, budaya, dan hiburan.
