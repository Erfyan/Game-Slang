# Product Requirements Document (PRD): Kamus Dua Generasi

**Versi Dokumen:** 1.0  
**Nama Produk:** Kamus Dua Generasi — Game Tebak Slang Keluarga  
**Tagline:** *"Beda zaman, tetap nyambung"*  
**Platform:** Web Mobile Portrait (`390×844`), *Pass-and-Play* (2 Pemain, 1 Perangkat)  
**Stack Teknologi:** React 19, TypeScript 5.7, Vite 8, Tailwind CSS v4

---

## 1. Ringkasan Produk (Product Overview)

**Kamus Dua Generasi** adalah game kuis tebak bahasa gaul (*slang*) bertema keluarga yang dirancang untuk dimainkan berdua secara bergantian (*pass-and-play*) pada satu ponsel. Produk ini menjembatani kesenjangan bahasa antar-generasi—antara istilah populer era 90-an (generasi orang tua/Milenial) dan istilah kekinian Gen Z & Alpha—melalui mekanisme tebak kata berwaktu 10 detik serta cerita singkat di balik setiap kata.

Selain mode lintas generasi, aplikasi ini juga menyediakan mode **Anak Muda Versus** untuk duel sesama teman atau saudara menggunakan kosakata slang kekinian.

---

## 2. Latar Belakang, Tujuan & Target Pengguna

### 2.1 Masalah yang Diselesaikan
- Perbedaan kosakata sehari-hari antara orang tua dan anak sering membuat obrolan terasa kurang nyambung.
- Dibutuhkan aktivitas keluarga yang ringan, cepat dimainkan tanpa login/registrasi, dan memicu tawa serta percakapan bersama.

### 2.2 Tujuan Produk
- Menghadirkan permainan tebak slang dua pemain dalam satu HP yang langsung dapat dimainkan (*zero setup friction*).
- Memberikan edukasi ringan melalui arti kata, contoh kalimat, dan *"Cerita di Balik Kata"* setelah setiap jawaban.
- Menyediakan prototipe interaktif sekaligus galeri layar (`AllScreensGallery`) dan lembar design system (`DesignSystemSheet`) untuk kebutuhan UI/UX review.

### 2.3 Target Pengguna
1. **Keluarga (Anak & Orang Tua):** Bermain santai bersama di rumah atau saat berkumpul (Mode *Gen Z vs Milenial*).
2. **Teman / Saudara Sebaya (Gen Z & Alpha):** Adu wawasan bahasa gaul kekinian (Mode *Anak Muda Versus*).

---

## 3. Mode Permainan & Aturan Main (Game Mechanics)

### 3.1 Dua Mode Permainan (`GameMode`)
1. **Gen Z vs Milenial (`genz-vs-milenial`)**
   - **Pemain 1 (Anak):** Menebak slang zaman orang tua (era 90-an). Default nama: `Bima`, default avatar: `cap`.
   - **Pemain 2 (Orang Tua):** Menebak slang anak muda (Gen Z & Alpha). Default nama: `Mama`, default avatar: `glasses`.
   - **Total Soal:** 10 soal (`SLANG_QUESTIONS`), bergantian P1 dan P2 (masing-masing 5 soal).
2. **Anak Muda Versus (`anak-muda-versus`)**
   - **Pemain 1 & Pemain 2:** Sama-sama menebak slang kekinian (Gen Z & Alpha). Default nama: `Raka` (`headphones`) dan `Dinda` (`sunglasses`).
   - **Total Soal:** 10 soal (`ANAK_MUDA_QUESTIONS`), bergantian P1 dan P2 (masing-masing 5 soal).

### 3.2 Aturan Skor & Timer
- **Durasi Per Soal:** `10` detik (`CircularTimer`).
- **Status Kritis:** Pada `≤ 3` detik terakhir, timer berubah warna menjadi merah `#C0362C`, menampilkan ikon peringatan (`ClockAlertIcon`), teks `"Cepat!"`, dan animasi denyut (`animate-timer-urgent`).
- **Penilaian:**
  - Jawaban **Benar (`correct`)**: `+100` poin untuk pemain yang sedang mendapat giliran.
  - Jawaban **Salah (`wrong`)**: `0` poin (tidak ada pengurangan skor).
  - **Waktu Habis (`timeout`)**: `0` poin ketika `secondsLeft <= 0` sebelum opsi dipilih.
- **Jeda Transisi:** Saat pemain menekan salah satu opsi jawaban (A–D), tombol masuk ke state `dipilih` selama `240ms` sebelum berpindah ke layar hasil (`ResultScreen`).
- **Timer Pause:** Timer otomatis berhenti sementara apabila `ExitConfirmDialog` sedang terbuka atau opsi sudah dipilih.

---

## 4. Alur Pengguna & Spesifikasi Layar (User Flow & Screen Specs)

### 4.1 Alur Utama Permainan
```mermaid
flowchart LR
    A["Beranda (HomeScreen)"] -->|Pilih Mode| B["Isi Nama (SetupNamesScreen)"]
    B -->|Klik Lanjut| C["Serahkan HP (PassPhoneScreen)"]
    C -->|Klik Siap| D["Soal 10 dtk (QuestionScreen)"]
    D -->|Pilih Opsi / Timeout| E["Hasil Jawaban (ResultScreen)"]
    E -->|Soal < 10| C
    E -->|Soal ke-10 Selesai| F["Pemenang (WinnerScreen)"]
    F -->|Main Lagi| C
    F -->|Kembali ke Menu| A
```

### 4.2 Tampilan Utama Fullscreen (`src/App.tsx`)
Aplikasi langsung merender permainan secara **fullscreen** (`min-h-dvh w-full`) tanpa bingkai/header studio luar sehingga optimal untuk perangkat mobile dan APK Android (dengan lebar konten terpusat maksimal `480px` pada layar lebar). Komponen galeri layar (`AllScreensGallery.tsx`) dan lembar design system (`DesignSystemSheet.tsx`) tetap tersimpan di `src/components/` sebagai referensi UI/UX.

### 4.3 Spesifikasi 6 Layar Inti (`src/components/Screens.tsx`)

| No | Layar | Komponen | Elemen & Perilaku Utama |
| :--- | :--- | :--- | :--- |
| 1 | **Beranda** | `HomeScreen` | Judul *Kamus Dua Generasi*, tagline *"Beda zaman, tetap nyambung"*, tombol toggle suara (`soundEnabled`), 2 kartu mode (*Gen Z vs Milenial* & *Anak Muda Versus* dengan lencana `BARU!`), tombol *Cara Main* & *Kamus Slang*. |
| 1a | **Bottom Sheet: Cara Main** | `HomeScreen` (`activeSheet === 'how-to'`) | Dialog modal 3 langkah: (1) Pilih Mode & Isi Nama, (2) Oper HP Bergantian, (3) Tebak dalam 10 Detik. |
| 1b | **Bottom Sheet: Kamus Slang** | `HomeScreen` (`activeSheet === 'dictionary'`) | Daftar seluruh 100 kata slang dengan filter kategori: `Semua`, `90-an`, dan `Kekinian`, pencarian kata/arti, serta indikator jumlah kata yang sudah dipelajari. |
| 2 | **Isi Nama** | `SetupNamesScreen` | Input nama P1 & P2 (maksimal `16` karakter), pemilih avatar, tombol kembali ke beranda, dan tombol `Lanjut` (aktif hanya jika kedua nama terisi non-spasi). |
| 3 | **Serahkan HP** | `PassPhoneScreen` | Layar privasi penuh warna pemain aktif (`#6C3BD1` untuk P1, `#F28C28` untuk P2) agar soal tidak terlihat pemain lain. Menampilkan nomor soal (`Soal X/10`), avatar, nama pemain, dan tombol `Siap`. |
| 4 | **Soal** | `QuestionScreen` | `QuestionIndicator` (10 titik), tombol keluar, `ScoreBoard`, `CircularTimer`, kartu kata slang (`40px` Fredoka Bold + label era), dan 4 `AnswerButton` (A, B, C, D). |
| 5 | **Hasil Jawaban** | `ResultScreen` | Banner status (`Mantap!`, `Hampir!`, atau `Yah, waktunya habis`), `ScoreBoard` dengan animasi `animate-score-pop` saat benar, kartu *Arti Kata* & *Contoh Kalimat*, kartu *Cerita di Balik Kata*, dan tombol `Lanjut` / `Lihat Pemenang`. |
| 6 | **Pemenang** | `WinnerScreen` | Animasi `ConfettiBurst`, ikon piala (`TrophyIcon`) atau jabat tangan (`TieHandshakeIcon` jika seri), judul khusus mode (`Raja/Ratu Slang!` untuk *Anak Muda Versus*), kartu skor akhir P1 & P2, tombol `Main Lagi` & `Kembali ke Menu`. |
| — | **Dialog Keluar** | `ExitConfirmDialog` | Modal konfirmasi pada layar *Serahkan HP*, *Soal*, dan *Hasil Jawaban* dengan pesan *"Yakin berhenti? Skor akan hilang."* serta pilihan `Lanjut Main` atau `Ya, Keluar`. |

---

## 5. Model Data & Konten (`src/data/slangData.ts`)

### 5.1 Struktur Data
- **`PlayerId`:** `'p1' | 'p2'`
- **`GameMode`:** `'genz-vs-milenial' | 'anak-muda-versus'`
- **`SlangQuestion`:**
  - `id: number`
  - `targetPlayer: PlayerId`
  - `eraLabel: string`
  - `word: string`
  - `options: [string, string, string, string]`
  - `correctIndex: number`
  - `meaning: string`
  - `example: string`
  - `story: string`
- **`AvatarOption`:** `{ id: string; label: string; player?: PlayerId }`

### 5.2 Bank Kata Slang (Total 100 Kata)
- **`SLANG_QUESTIONS` (50 kata — Gen Z vs Milenial; 10 soal acak diambil per sesi):**
  - *Slang Zaman Orang Tua (90-an) untuk P1 (25 kata):* `Garing`, `Madesu`, `Caper`, `Kicep`, `Gokil`, `Jayus`, `Jaim`, `Kuper`, `Bete`, `Gombal`, `Lebay`, `Alay`, `Jadul`, `Cupu`, `Cui`, `Bokek`, `Tajir`, `Tengsin`, `Basi`, `Katro`, `Geer`, `Ngebet`, `Cie`, `Rempong`, `Sotoy`.
  - *Slang Anak Muda (Gen Z & Alpha) untuk P2 (25 kata):* `Salty`, `FOMO`, `Slay`, `Rizz`, `No Cap`, `Gabut`, `Mager`, `Baper`, `Salfok`, `Kepo`, `Bestie`, `Cuan`, `Chill`, `Hype`, `Savage`, `Mood`, `Lowkey`, `Highkey`, `Toxic`, `Relate`, `YOLO`, `Wibu`, `Nolep`, `Skuy`, `Santuy`.
- **`ANAK_MUDA_QUESTIONS` (50 kata — Anak Muda Versus; 10 soal acak diambil per sesi):**
  - *Slang Kekinian (bergantian P1 & P2):* `Delulu`, `Sus`, `Flexing`, `Ghosting`, `Cringe`, `Spill`, `Healing`, `Red Flag`, `Glow Up`, `Vibes`, `Gamon`, `Pansos`, `Overthinking`, `Valid`, `Pick Me`, `Sigma`, `FYP`, `Aura`, `POV`, `Spill the Tea`, `Green Flag`, `Gaslight`, `Gatekeep`, `Simp`, `Stan`, `Ship`, `Cancel`, `Bucin`, `Halu`, `Mabar`, `Clutch`, `GG`, `AFK`, `Noob`, `OP`, `Carry`, `Nerf`, `Buff`, `Lag`, `Spam`, `Main Character`, `Core`, `Aesthetic`, `Cozy`, `Banger`, `Iconic`, `Plot Twist`, `Spoiler`, `Binge`, `Touch Grass`.

### 5.3 Pilihan Avatar (9 Ikon SVG Kustom)
- **`P1_AVATARS` (3):** `cap` (Topi Terbalik), `headphones` (Headphone Retro), `star` (Stiker Bintang).
- **`P2_AVATARS` (3):** `glasses` (Kacamata Bulat), `coffee` (Kopi Santai), `cassette` (Kaset 90-an).
- **`YOUTH_AVATARS` (6):** `cap`, `headphones`, `star`, `beanie` (Kupluk Keren), `sunglasses` (Kacamata Hitam), `lightning` (Stiker Petir).

---

## 6. Design System & Aksesibilitas (`src/index.css`, `GameUI.tsx`, `DesignSystemSheet.tsx`)

### 6.1 Estetika & Token Warna
Mengusung gaya **Retro 90-an (kaset & stiker) × Modern membulat** dengan garis tepi tegas (`border-2 border-[#1F1B2E]`) dan bayangan padat (*hard shadow* `0_3px_0_#1F1B2E` / `0_4px_0_#1F1B2E`):

| Peran | Hex | Kontras WCAG |
| :--- | :--- | :--- |
| Ungu P1 (Anak) | `#6C3BD1` | 7.1:1 vs Putih (AAA) |
| Oranye P2 (Orang Tua) | `#F28C28` | 6.4:1 vs `#1F1B2E` (AA+) |
| Latar Krem Utama | `#FFF6E5` | 15.2:1 vs `#1F1B2E` (AAA) |
| Teks Utama & Border | `#1F1B2E` | 16.5:1 vs Putih (AAA) |
| Status Benar | `#1E7F4F` | 5.1:1 vs Putih (AA) |
| Status Salah / Kritis | `#C0362C` | 5.6:1 vs Putih (AA) |

### 6.2 Tipografi & Layout
- **Display Font:** `Fredoka` (`--font-display`) untuk judul layar (`32px`), kata slang (`40px`), dan tombol utama.
- **Body Font:** `Nunito` (`--font-sans`) untuk opsi jawaban, arti kata, dan cerita (`15–17px`).
- **Grid & Ukuran:** Kelipatan `8px`, radius kartu `20px`, radius tombol `16px`, margin layar `24px` (`p-6`), kanvas mobile `390×844`.

### 6.3 Standar Aksesibilitas
- **Touch Target:** Seluruh tombol interaktif memiliki tinggi/lebar minimal `48px` (`min-h-[48px]` / `min-w-[48px]`, `PrimaryButton` `52px`, `AnswerButton` `54px`).
- **Dual-Coding Status:** State `AnswerButton` (`normal`, `ditekan`, `dipilih`, `benar`, `salah`, `nonaktif`) selalu memadukan warna, ikon (`CheckIcon` / `CrossIcon`), dan label teks (`Benar` / `Salah`).
- **Reduced Motion:** Dukungan `@media (prefers-reduced-motion: reduce)` di `src/index.css` untuk menonaktifkan animasi bagi pengguna yang sensitif terhadap gerakan.
- **Semantik & ARIA:** Menggunakan `role="dialog"`, `aria-modal="true"`, `role="timer"`, `aria-pressed`, dan `aria-label` pada tombol ikon.

---

## 7. Roadmap Pengembangan Per Fase (Implementation Phases)

### Fase 1: Fondasi Prototipe, 2 Mode Game & Efek Suara Retro *(Selesai)*
- 6 layar inti *pass-and-play* (`HomeScreen`, `SetupNamesScreen`, `PassPhoneScreen`, `QuestionScreen`, `ResultScreen`, `WinnerScreen`) + `ExitConfirmDialog`.
- Studio wrapper 3 tab (`Prototipe Interaktif`, `Semua Layar (390×844)`, `Design System & State`).
- 20 kata slang (`SLANG_QUESTIONS` & `ANAK_MUDA_QUESTIONS`) dan 9 avatar SVG kustom.
- **Efek Suara Retro 90-an (`src/utils/sound.ts`):** Web Audio API untuk suara klik (`playClick`), detak timer kritis ≤ 3 detik (`playTickUrgent`), jawaban benar (`playCorrect`), salah (`playWrong`), waktu habis (`playTimeout`), dan fanfare pemenang (`playWinner`), dikontrol oleh `soundEnabled`.

### Fase 2: Pengacakan Soal & Opsi Jawaban *(Selesai)*
- **`buildShuffledMatchQuestions` (`src/data/slangData.ts`):** Mengacak urutan soal menggunakan Fisher-Yates di setiap sesi baru (`handleSelectMode` & `startFreshMatch`) sambil menjaga giliran bergantian P1 dan P2 serta konsistensi era pada mode *Gen Z vs Milenial*.
- **Pengacakan Opsi A–D:** Mengacak posisi 4 pilihan jawaban per soal beserta pembaruan `correctIndex` agar pemain tidak menghafal letak jawaban.

### Fase 3: Persistensi `localStorage` & Riwayat Skor *(Selesai)*
- **`src/utils/storage.ts`:** Menyimpan preferensi suara (`soundEnabled`), profil pemain per mode (`p1Name`, `p2Name`, `p1Avatar`, `p2Avatar`), rekor skor tertinggi (`highScore`), jumlah permainan (`totalMatches`), serta daftar ID kata slang yang sudah dipelajari (`learnedWordIds`) ke `localStorage`.
- **Integrasi UI:** `HomeScreen` (Kamus Slang) menampilkan jumlah kata yang sudah dipelajari, dan `WinnerScreen` menampilkan lencana `Rekor: <highScore>`.

### Fase 4: Ekspansi Konten *(Selesai)*
- **Bank Kata 100 Istilah (`src/data/slangData.ts`):** Memperluas `SLANG_QUESTIONS` menjadi 50 kata (25 era 90-an + 25 Gen Z/Alpha) dan `ANAK_MUDA_QUESTIONS` menjadi 50 kata kekinian (total **100 kosakata unik**), dengan pengambilan 10 soal acak per pertandingan agar setiap sesi terasa baru.

### Fase 5: Bagikan Skor & Pilihan Durasi Timer *(Selesai)*
- **Pilihan Durasi Timer (`SetupNamesScreen`, `QuestionScreen`, `storage.ts`):** Pemain dapat memilih durasi `10 dtk`, `15 dtk`, atau mode `Santai` (tanpa timer) yang tersimpan di `localStorage`.
- **Bagikan Hasil (`WinnerScreen`):** Menambahkan tombol `Bagikan Hasil` menggunakan Web Share API dengan fallback salin ringkasan skor ke clipboard (`Tersalin!`).

### Fase 6: Pencarian & Status Kata Dipelajari di Kamus Slang *(Selesai)*
- **Pencarian Kamus (`HomeScreen`):** Menambahkan kolom pencarian kata slang atau artinya yang bekerja bersama filter era (`Semua`, `90-an`, `Kekinian`) serta tampilan kosong saat kata tidak ditemukan.
- **Lencana Dipelajari:** Menampilkan badge hijau `Dipelajari` pada setiap kata di *Kamus Slang* yang sudah pernah dijawab/dilihat oleh pemain.

### Fase 7: Share Foto Skor, Mode Kesulitan Sulit & Babak Penentu *(Selesai)*
- **Share Foto Skor (`src/utils/shareScoreImage.ts`, `WinnerScreen`):** Merender kartu skor retro PNG (`1080×1350`) via Canvas 2D dan membagikannya langsung lewat Web Share API (`navigator.share({ files })`) di HP, dengan fallback unduh PNG otomatis + salin ringkasan teks.
- **Tingkat Kesulitan `Normal` / `Sulit` (`SetupNamesScreen`, `slangData.ts`, `storage.ts`):** Pada mode `Sulit`, 3 opsi pengecoh diambil dari arti slang asli kata lain di era yang sama sehingga keempat pilihan terdengar meyakinkan dan lebih menantang.
- **Babak Penentu / Tiebreaker (`App.tsx`, `slangData.ts`, `PassPhoneScreen`, `QuestionIndicator`):** Jika skor P1 dan P2 masih sama kuat setelah soal ke-10 (atau setelah pasangan penentu), permainan otomatis berlanjut ke *Babak Penentu* (2 soal bergantian P1 & P2) hingga muncul satu pemenang yang jelas.
