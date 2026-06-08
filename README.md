# 🚀 Portfolio — Martin Hattarajasa

Portfolio interaktif 3D dibangun dengan Next.js 14, Framer Motion, dan Tailwind CSS.

## ✨ Fitur
- 3D Parallax Hero (mouse tracking)
- Card Tilt 3D + Shine Effect
- Custom Cursor dengan lag smooth
- 150+ bintang berkelip di background
- Scroll Reveal dengan IntersectionObserver
- Animasi Framer Motion
- Dark Space Theme
- Fully Responsive

## 🛠️ Cara Menjalankan

### 1. Install dependencies
```bash
npm install
```

### 2. Jalankan development server
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### 3. Build untuk production
```bash
npm run build
npm start
```

## 📁 Struktur Folder
```
src/
├── app/
│   ├── layout.tsx       # Root layout + metadata
│   └── page.tsx         # Main page
├── components/
│   ├── Navbar.tsx       # Fixed navbar
│   ├── Hero.tsx         # Hero section 3D parallax
│   ├── Projects.tsx     # Portfolio grid + card tilt
│   ├── About.tsx        # About + profile card 3D
│   ├── Contact.tsx      # Contact buttons
│   ├── Stars.tsx        # Animated star background
│   └── CustomCursor.tsx # Custom cursor
└── styles/
    └── globals.css      # Global styles + animations
```

## 🎨 Kustomisasi

### Ganti nama & info pribadi:
- `src/components/Hero.tsx` — nama, role, bio
- `src/components/About.tsx` — statistik, skills, deskripsi
- `src/components/Contact.tsx` — link email, LinkedIn, GitHub, Instagram
- `src/components/Projects.tsx` — data proyek

### Ganti warna tema:
Edit variabel CSS di `src/styles/globals.css`:
```css
--purple: #7b5ea7;
--teal: #4ecdc4;
--coral: #ff6b6b;
```

## 🚀 Deploy ke Vercel
```bash
npx vercel
```
Atau push ke GitHub dan connect ke [vercel.com](https://vercel.com).
