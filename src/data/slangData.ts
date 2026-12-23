export type PlayerId = 'p1' | 'p2';
export type GameMode = 'genz-vs-milenial' | 'anak-muda-versus';
export type DifficultyLevel = 'normal' | 'hard';

export interface SlangQuestion {
  id: number;
  /** Player who answers this question: p1 (Anak) guesses 90s slang, p2 (Orang Tua) guesses Gen Z/Alpha slang */
  targetPlayer: PlayerId;
  eraLabel: string;
  word: string;
  options: [string, string, string, string];
  correctIndex: number;
  meaning: string;
  example: string;
  story: string;
}

export interface AvatarOption {
  id: string;
  label: string;
  player?: PlayerId;
}

export const P1_AVATARS: AvatarOption[] = [
  { id: 'cap', label: 'Topi Terbalik', player: 'p1' },
  { id: 'headphones', label: 'Headphone Retro', player: 'p1' },
  { id: 'star', label: 'Stiker Bintang', player: 'p1' },
];

export const P2_AVATARS: AvatarOption[] = [
  { id: 'glasses', label: 'Kacamata Bulat', player: 'p2' },
  { id: 'coffee', label: 'Kopi Santai', player: 'p2' },
  { id: 'cassette', label: 'Kaset 90-an', player: 'p2' },
];

export const YOUTH_AVATARS: AvatarOption[] = [
  { id: 'cap', label: 'Topi Terbalik' },
  { id: 'headphones', label: 'Headphone Retro' },
  { id: 'star', label: 'Stiker Bintang' },
  { id: 'beanie', label: 'Kupluk Keren' },
  { id: 'sunglasses', label: 'Kacamata Hitam' },
  { id: 'lightning', label: 'Stiker Petir' },
];

/**
 * 10 questions total, alternating P1 (Anak) and P2 (Orang Tua): 5 per player.
 */
export const SLANG_QUESTIONS: SlangQuestion[] = [
  {
    id: 1,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Garing',
    options: [
      'Lagu yang nadanya terlalu tinggi',
      'Lawakan atau candaan yang nggak lucu',
      'Makanan ringan yang paling pedas',
      'Cuaca panas di tengah hari',
    ],
    correctIndex: 1,
    meaning: 'Lawakan, gombalan, atau candaan yang nggak kena dan bikin suasana jadi sepi.',
    example: '"Wah, tebak-tebakan Papa barusan garing banget nih!"',
    story:
      'Di tahun 90-an, anak nongkrong pakai kata "garing" karena kerupuk yang terlalu kering itu nggak ada rasanya—sama kayak lawakan yang bikin krik-krik.',
  },
  {
    id: 2,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Salty',
    options: [
      'Masakan yang kebanyakan garam',
      'Merasa kesal atau ngambek karena kalah',
      'Gaya berpakaian serba putih',
      'Lagi semangat banget olahraga',
    ],
    correctIndex: 1,
    meaning: 'Perasaan kesal, bete, atau ngambek karena tersinggung atau kalah main.',
    example: '"Jangan salty dong, kan tadi cuma main tebak-tebakan!"',
    story:
      'Dari bahasa Inggris yang berarti asin—seperti rasa air mata orang yang lagi kesal. Awalnya ramai di kalangan gamer lalu dipakai di obrolan sehari-hari.',
  },
  {
    id: 3,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Madesu',
    options: [
      'Makan dengan susu di pagi hari',
      'Main di sudut lapangan',
      'Masa depan suram saat lagi apes',
      'Malam minggu seru bareng teman',
    ],
    correctIndex: 2,
    meaning: 'Singkatan dari "Masa Depan Suram", dipakai buat bercanda saat lagi kena sial.',
    example: '"Dompet ketinggalan pas mau bayar bakso, madesu deh!"',
    story:
      'Anak SMA 90-an hobi banget bikin akronim unik. "Madesu" sering dipakai buat ngeledek teman yang lagi sial atau lupa ngerjain PR.',
  },
  {
    id: 4,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'FOMO',
    options: [
      'Foto bersama keluarga besar',
      'Takut ketinggalan tren yang lagi ramai',
      'Fokus menabung untuk masa depan',
      'Format musik paling jadul',
    ],
    correctIndex: 1,
    meaning: 'Singkatan dari "Fear of Missing Out", rasa takut ketinggalan tren atau acara seru.',
    example: '"Beli es krim viral biar nggak FOMO sama teman-teman."',
    story:
      'Karena media sosial serba cepat, generasi sekarang sering merasa perlu ikut mencoba hal yang lagi ramai supaya obrolannya tetap nyambung.',
  },
  {
    id: 5,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Caper',
    options: [
      'Cari perhatian biar dilirik orang',
      'Catatan harian pribadi',
      'Capek pergi jalan jauh',
      'Cara cepat belajar matematika',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "cari perhatian", biasanya dilakukan di depan gebetan atau teman.',
    example: '"Tuh kan, dia lewat depan kelas melulu, caper banget!"',
    story:
      'Jauh sebelum ada istilah "flexing" di media sosial, generasi 90-an sudah punya kata "caper" untuk menggoda teman yang lagi tebar pesona.',
  },
  {
    id: 6,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Slay',
    options: [
      'Tidur siang terlalu lama',
      'Tampil keren maksimal atau sukses besar',
      'Menyapa orang dengan suara pelan',
      'Lupa membawa kunci rumah',
    ],
    correctIndex: 1,
    meaning: 'Tampil memukau, penuh percaya diri, atau berhasil melakukan sesuatu dengan hebat.',
    example: '"Mama pakai kebaya merah hari ini kelihatan slay banget!"',
    story:
      'Aslinya berarti menaklukkan, tapi di tangan Gen Z kata ini berubah jadi pujian paling hangat saat seseorang tampil keren atau hebat.',
  },
  {
    id: 7,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Kicep',
    options: [
      'Ketawa ngakak sampai sakit perut',
      'Diam seribu bahasa karena kaget atau malu',
      'Lari kencang mengejar angkot',
      'Kertas ujian yang nilainya bagus',
    ],
    correctIndex: 1,
    meaning: 'Tertegun diam tanpa bisa menjawab karena kaget, malu, atau ketahuan salah.',
    example: '"Ditanya kenapa pulang telat, adik langsung kicep."',
    story:
      'Populer di tongkrongan dan komik 90-an. Bunyinya yang pendek menggambarkan mata yang berkedip-kedip bingung tanpa bisa berkutik.',
  },
  {
    id: 8,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Rizz',
    options: [
      'Nasi goreng spesial tengah malam',
      'Karisma atau pesona alami seseorang',
      'Suara notifikasi HP yang berisik',
      'Olahraga lari keliling kompleks',
    ],
    correctIndex: 1,
    meaning: 'Pesona atau karisma alami yang bikin seseorang gampang disukai atau nyambung diajak ngobrol.',
    example: '"Gaya senyum Papa di foto nikah dulu penuh rizz nih."',
    story:
      'Dipendekkan dari kata "charisma". Pertama kali ramai di internet tahun 2022 dan langsung dipakai anak muda di seluruh dunia.',
  },
  {
    id: 9,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Gokil',
    options: [
      'Keren banget atau tingkahnya di luar dugaan',
      'Gosip kecil di warung sebelah',
      'Sepeda yang bannya kempes',
      'Pulang ke rumah lebih awal',
    ],
    correctIndex: 0,
    meaning: 'Keren luar biasa, seru, atau aksi yang bikin orang lain takjub dan ketawa.',
    example: '"Aksi sulapnya gokil, semua orang sampai tepuk tangan!"',
    story:
      'Berasal dari permainan kata "gila" yang dipelesetkan di era 90-an. Awalnya berarti aneh, tapi lama-lama jadi pujian buat hal yang super seru.',
  },
  {
    id: 10,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'No Cap',
    options: [
      'Nggak boleh pakai topi di kelas',
      'Beneran jujur, serius tanpa bohong',
      'Baterai HP sudah tinggal sedikit',
      'Minuman dingin tanpa es batu',
    ],
    correctIndex: 1,
    meaning: 'Ungkapan untuk menegaskan bahwa sesuatu itu jujur, serius, dan tidak dilebih-lebihkan.',
    example: '"Masakan Ibu malam ini paling enak sedunia, no cap!"',
    story:
      'Dalam bahasa gaul, "cap" berarti membual atau bohong. Jadi "no cap" artinya "serius, nggak bohong nih!"',
  },
  {
    id: 11,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Jayus',
    options: [
      'Lawakan yang saking nggak lucunya malah bikin ketawa',
      'Jajanan pasar yang paling laris',
      'Jalan pintas menuju sekolah',
      'Jam tangan digital keluaran terbaru',
    ],
    correctIndex: 0,
    meaning: 'Candaan yang sebenarnya garing atau receh banget, tapi justru bikin orang ketawa karena saking anehnya.',
    example: '"Tebak-tebakan Om Budi jayus banget, tapi kok aku ikutan ngakak ya!"',
    story:
      'Populer di kalangan anak sekolah 90-an hingga 2000-an awal. Konon berasal dari nama panggilan seorang teman yang lawakannya selalu garing.',
  },
  {
    id: 12,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Gabut',
    options: [
      'Gaji bulanan yang langsung habis',
      'Nggak ada kerjaan atau bingung mau ngapain',
      'Gabung ke grup belajar malam',
      'Gaya rambut belah tengah',
    ],
    correctIndex: 1,
    meaning: 'Singkatan dari "gaji buta", sekarang dipakai saat lagi bosan karena tidak ada aktivitas.',
    example: '"Minggu sore di rumah aja nih, gabut banget!"',
    story:
      'Awalnya istilah kantor untuk orang yang digaji tanpa kerja, lalu berubah makna di tangan anak muda menjadi kondisi lagi santai tanpa kegiatan.',
  },
  {
    id: 13,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Jaim',
    options: [
      'Jaga jarak saat mengantre',
      'Jaga image biar kelihatan kalem atau keren',
      'Janji main bareng sepulang sekolah',
      'Jarang ikut rapat keluarga',
    ],
    correctIndex: 1,
    meaning: 'Singkatan dari "jaga image", sikap menahan diri atau berpura-pura kalem demi menjaga citra di depan orang lain.',
    example: '"Nggak usah jaim gitu ah, makan baksonya tambah sambal aja!"',
    story:
      'Anak 90-an sering menggoda temannya yang mendadak pendiam saat ada gebetan lewat dengan sebutan "jaim".',
  },
  {
    id: 14,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Mager',
    options: [
      'Makan gorengan di pinggir jalan',
      'Malas gerak atau enggan beranjak dari tempat',
      'Main game bareng semalaman',
      'Masuk gerbang sekolah tepat waktu',
    ],
    correctIndex: 1,
    meaning: 'Singkatan dari "malas gerak", kondisi ketika seseorang lebih memilih rebahan daripada beraktivitas.',
    example: '"Hujan deras gini bikin mager banget keluar kamar."',
    story:
      'Salah satu akronim paling bertahan lama dari milenial akhir ke Gen Z karena menggambarkan suasana hati saat hari libur.',
  },
  {
    id: 15,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Kuper',
    options: [
      'Kurang pergaulan atau jarang ikut tren',
      'Kunci perpustakaan yang hilang',
      'Kumpul bareng di akhir pekan',
      'Kursi paling depan di kelas',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "kurang pergaulan", dipakai untuk orang yang jarang bersosialisasi atau tidak tahu info terbaru.',
    example: '"Masa nggak tahu lagu itu? Jangan kuper dong!"',
    story:
      'Sebelum era internet, anak 90-an mengandalkan majalah remaja dan tongkrongan agar tidak dicap "kuper" oleh teman-temannya.',
  },
  {
    id: 16,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Baper',
    options: [
      'Bawa peralatan lengkap saat kemah',
      'Bawa perasaan atau terlalu mudah tersentuh',
      'Beli jajanan di pasar malam',
      'Berlari cepat menuju garis finis',
    ],
    correctIndex: 1,
    meaning: 'Singkatan dari "bawa perasaan", saat seseorang menanggapi candaan atau kejadian dengan terlalu emosional.',
    example: '"Cuma bercanda kok, jangan baper ya!"',
    story:
      'Istilah ini muncul di era media sosial untuk mengingatkan teman agar tidak mengambil hati komentar santai di grup chat.',
  },
  {
    id: 17,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Bete',
    options: [
      'Bosan, kesal, atau suasana hati lagi jelek',
      'Belajar terus sampai tengah malam',
      'Berangkat ke sekolah naik sepeda',
      'Berita terbaru di televisi',
    ],
    correctIndex: 0,
    meaning: 'Perasaan kesal, bosan, atau mood yang sedang turun karena sesuatu tidak berjalan sesuai keinginan.',
    example: '"Antrean panjang banget, jadi bete nunggunya."',
    story:
      'Berasal dari bahasa Inggris "bad mood" yang disingkat jadi "BM" atau "BT" (bete) di kalangan remaja Indonesia tahun 90-an.',
  },
  {
    id: 18,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Salfok',
    options: [
      'Salah fokus memperhatikan hal lain di luar topik utama',
      'Salam kompak untuk seluruh keluarga',
      'Saluran televisi favorit anak muda',
      'Selesai foto langsung pulang',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "salah fokus", ketika mata justru tertuju pada detail kecil yang unik di latar foto atau video.',
    example: '"Lagi lihat foto wisuda, eh malah salfok sama kucing yang ikutan pose!"',
    story:
      'Sangat sering muncul di kolom komentar media sosial ketika ada objek lucu atau tak terduga di sudut sebuah unggahan.',
  },
  {
    id: 19,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Gombal',
    options: [
      'Rayuan manis yang kedengaran berlebihan tapi lucu',
      'Bola sepak yang kempes',
      'Lagu daerah yang dinyanyikan bersama',
      'Tas sekolah berukuran besar',
    ],
    correctIndex: 0,
    meaning: 'Kalimat pujian atau rayuan yang manis dan agak lebay untuk membuat orang lain tersenyum atau tersipu.',
    example: '"Papa bisa aja gombalnya tiap muji masakan Mama!"',
    story:
      'Aslinya berarti kain lap usang, tapi di era 90-an dipakai untuk menyebut rayuan klise yang tetap bikin ketawa.',
  },
  {
    id: 20,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Kepo',
    options: [
      'Serba ingin tahu urusan atau cerita orang lain',
      'Keperluan pokok di rumah tangga',
      'Sepatu olahraga berwarna putih',
      'Kebiasaan tidur terlalu larut',
    ],
    correctIndex: 0,
    meaning: 'Rasa ingin tahu yang sangat tinggi terhadap detail atau rahasia sesuatu, kadang sampai berlebihan.',
    example: '"Duh, kepo banget sih pengin tahu isi kado ulang tahunnya!"',
    story:
      'Sering dikaitkan dengan singkatan "Knowing Every Particular Object" dan sangat populer di obrolan anak muda sejak era Twitter.',
  },
  {
    id: 21,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Lebay',
    options: [
      'Berlebihan atau terlalu mendramatisir sesuatu',
      'Lagu daerah yang temponya lambat',
      'Liburan sekolah ke rumah nenek',
      'Lari santai di pagi hari',
    ],
    correctIndex: 0,
    meaning: 'Sikap, reaksi, atau gaya bicara yang terlalu berlebihan dibanding kejadian aslinya.',
    example: '"Cuma kesandung kecil kok teriaknya heboh banget, lebay deh!"',
    story:
      'Berasal dari plesetan kata "lebih" di era 90-an dan 2000-an awal untuk menggoda teman yang reaksinya terlalu dramatis.',
  },
  {
    id: 22,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Bestie',
    options: [
      'Sahabat karib atau teman paling akrab',
      'Sepatu olahraga warna putih',
      'Pelajaran paling sulit di sekolah',
      'Makanan penutup rasa cokelat',
    ],
    correctIndex: 0,
    meaning: 'Panggilan akrab untuk sahabat terdekat, berasal dari kata "best friend".',
    example: '"Mama sama Tante Rina itu memang bestie sejak zaman kuliah!"',
    story:
      'Gen Z memopulerkan panggilan "bestie" bukan hanya untuk sahabat, tapi juga sapaan ramah ke siapa saja di media sosial.',
  },
  {
    id: 23,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Alay',
    options: [
      'Gaya yang dianggap norak atau terlalu heboh',
      'Anak paling rajin di perpustakaan',
      'Alat musik tiup tradisional',
      'Alamat rumah yang mudah dicari',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "anak layangan", dipakai buat menyebut gaya berpakaian atau tulisan yang terlalu heboh.',
    example: '"Dulu pas SMP, tulisan SMS-nya pakai huruf besar-kecil, alay banget!"',
    story:
      'Ramai di akhir 90-an hingga era SMS/Friendster, terutama untuk gaya tulisan campur angka seperti "4L4Y".',
  },
  {
    id: 24,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Cuan',
    options: [
      'Untung, rezeki, atau pemasukan uang',
      'Cuaca mendung di sore hari',
      'Catatan belanja bulanan',
      'Camilan renyah rasa keju',
    ],
    correctIndex: 0,
    meaning: 'Keuntungan finansial, penghasilan, atau rezeki dari usaha dan kerja.',
    example: '"Jualan kue lebaran tahun ini lumayan banget cuannya!"',
    story:
      'Berasal dari bahasa Hokkien yang artinya untung, lalu jadi kata gaul favorit anak muda saat membahas bisnis atau kerjaan.',
  },
  {
    id: 25,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Jadul',
    options: [
      'Jaman dulu, kuno, atau ketinggalan zaman',
      'Jadwal piket kelas harian',
      'Jajanan pasar manis',
      'Jaket kulit berwarna cokelat',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "jaman dulu", merujuk pada barang, lagu, atau gaya dari masa lampau.',
    example: '"Kaset pita di lemari Papa itu koleksi jadul yang keren!"',
    story:
      'Dipakai sejak era 90-an untuk menyebut sesuatu yang klasik atau berasal dari dekade sebelumnya.',
  },
  {
    id: 26,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Chill',
    options: [
      'Santai, tenang, dan nggak usah panik',
      'Minuman dingin pakai es batu banyak',
      'Lari cepat keliling kompleks',
      'Suasana kelas saat ujian',
    ],
    correctIndex: 0,
    meaning: 'Sikap santai, rileks, atau mengajak orang lain menikmati waktu tanpa stres.',
    example: '"Weekend ini kita chill aja di rumah sambil nonton film keluarga."',
    story:
      'Dari bahasa Inggris yang berarti sejuk/tenang, kini dipakai anak muda untuk suasana hati yang damai dan anti-ribet.',
  },
  {
    id: 27,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Cupu',
    options: [
      'Culun, kurang jago, atau penakut',
      'Cangkir teh berukuran kecil',
      'Cuci piring setelah makan malam',
      'Cerita lucu sebelum tidur',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "culun punya", julukan bercanda untuk orang yang masih pemula atau kurang lihai.',
    example: '"Main catur baru sekali sudah kalah, masih cupu nih!"',
    story:
      'Populer di rental PS dan tongkrongan 90-an untuk meledek teman yang kalah main game.',
  },
  {
    id: 28,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Hype',
    options: [
      'Antusiasme tinggi atau lagi ramai dibicarakan',
      'Harga barang yang turun drastis',
      'Halaman belakang rumah yang luas',
      'Hobi berkebun di pagi hari',
    ],
    correctIndex: 0,
    meaning: 'Suasana heboh, semangat, atau tren yang sedang naik daun dan bikin banyak orang penasaran.',
    example: '"Konser band itu lagi hype banget, tiketnya habis dalam lima menit!"',
    story:
      'Singkatan dari "hyperbole", sering dipakai di dunia musik, sneakers, hingga film yang ditunggu-tunggu.',
  },
  {
    id: 29,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Cui',
    options: [
      'Sapaan akrab ke teman seperti "bro" atau "kawan"',
      'Suara hujan deras di atap',
      'Cucian baju yang belum disetrika',
      'Cuti kerja di akhir tahun',
    ],
    correctIndex: 0,
    meaning: 'Panggilan santai dan akrab antar teman sebaya, mirip "sob" atau "bro".',
    example: '"Ayo buruan berangkat, cui, nanti keburu macet!"',
    story:
      'Sering terdengar di film remaja dan majalah 90-an sebagai sapaan khas anak tongkrongan.',
  },
  {
    id: 30,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Savage',
    options: [
      'Keren, berani, atau jawaban telak yang menohok',
      'Sayuran segar dari kebun',
      'Sepeda lipat warna hitam',
      'Suara bel rumah yang nyaring',
    ],
    correctIndex: 0,
    meaning: 'Pujian untuk aksi atau balasan kata-kata yang sangat tajam, berani, dan bikin kagum.',
    example: '"Jawaban Adik barusan savage banget, langsung bikin kakak terdiam!"',
    story:
      'Dipopulerkan lewat meme internet dan game mobile saat seorang pemain mencetak aksi luar biasa.',
  },
  {
    id: 31,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Bokek',
    options: [
      'Lagi nggak punya uang atau dompet kosong',
      'Buku catatan sekolah yang tebal',
      'Bola basket yang memantul tinggi',
      'Boneka beruang kesayangan',
    ],
    correctIndex: 0,
    meaning: 'Kondisi keuangan lagi tipis di akhir bulan atau kehabisan uang jajan.',
    example: '"Akhir bulan nih, lagi bokek, makan mi instan dulu ya!"',
    story:
      'Kata klasik dari bahasa Betawi/Jakarta era 90-an yang masih dipahami lintas generasi sampai sekarang.',
  },
  {
    id: 32,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Mood',
    options: [
      'Perasaan atau ekspresi yang mewakili diri kita banget',
      'Mode gelap di layar ponsel',
      'Motor matic keluaran terbaru',
      'Menu sarapan pagi yang sehat',
    ],
    correctIndex: 0,
    meaning: 'Selain berarti suasana hati, dipakai untuk bilang "itu aku banget" saat melihat foto atau meme lucu.',
    example: '"Kucing yang tidur telentang di sofa itu mood banget!"',
    story:
      'Gen Z sering menulis "big mood" atau "mood" di kolom komentar sebagai tanda merasa sangat cocok dengan ekspresi di gambar.',
  },
  {
    id: 33,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Tajir',
    options: [
      'Kaya raya atau banyak uang',
      'Taman bermain di tengah kota',
      'Tas ransel berwarna merah',
      'Tarian tradisional daerah',
    ],
    correctIndex: 0,
    meaning: 'Sebutan untuk orang yang kaya raya atau lagi berlimpah rezeki.',
    example: '"Wah, habis dapat bonus langsung nraktir bakso, tajir melintir!"',
    story:
      'Berasal dari kata bahasa Arab "tajir" (pedagang kaya), lalu populer di pergaulan 90-an dengan tambahan "tajir melintir".',
  },
  {
    id: 34,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Lowkey',
    options: [
      'Diam-diam, santai, atau nggak terlalu mencolok',
      'Kunci rumah yang tertinggal di meja',
      'Lagu dengan nada sangat rendah',
      'Lokasi parkir paling ujung',
    ],
    correctIndex: 0,
    meaning: 'Melakukan atau menyukai sesuatu secara diam-diam, sederhana, atau tidak ingin diumbar.',
    example: '"Sebenarnya aku lowkey suka banget dengerin lagu-lagu 90-an."',
    story:
      'Kebalikan dari "highkey". Dipakai saat seseorang mengakui sesuatu dengan nada santai dan agak malu-malu.',
  },
  {
    id: 35,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Tengsin',
    options: [
      'Malu atau gengsi karena ketahuan salah',
      'Tenis meja di balai warga',
      'Tenda kemah di puncak gunung',
      'Teh manis hangat di pagi hari',
    ],
    correctIndex: 0,
    meaning: 'Perasaan malu, canggung, atau gengsi saat melakukan sesuatu yang memalukan di depan umum.',
    example: '"Salah nyapa orang di mal, aduh tengsin banget rasanya!"',
    story:
      'Serapan dari dialek Hokkien yang sangat sering dipakai anak muda 80-an dan 90-an.',
  },
  {
    id: 36,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Highkey',
    options: [
      'Terang-terangan dan jelas banget',
      'Kunci gitar dengan nada tinggi',
      'Gedung bertingkat paling tinggi',
      'Sepatu hak tinggi untuk pesta',
    ],
    correctIndex: 0,
    meaning: 'Menunjukkan perasaan atau pendapat secara terbuka, jujur, dan sangat jelas.',
    example: '"Jujur, aku highkey kangen liburan bareng keluarga besar!"',
    story:
      'Pasangan dari kata "lowkey". Kalau sudah bilang "highkey", artinya perasaannya memang kuat dan tidak disembunyikan.',
  },
  {
    id: 37,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Basi',
    options: [
      'Sudah ketinggalan, membosankan, atau nggak lucu lagi',
      'Bakso urat pakai bihun',
      'Bangku taman dari kayu jati',
      'Baterai jam dinding habis',
    ],
    correctIndex: 0,
    meaning: 'Candaan, alasan, atau topik yang sudah terlalu sering diulang sehingga tidak menarik lagi.',
    example: '"Alasannya telat bangun terus, ah basi!"',
    story:
      'Mengibaratkan obrolan atau alasan klise seperti makanan yang sudah lewat masanya.',
  },
  {
    id: 38,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Toxic',
    options: [
      'Sikap atau lingkungan yang membawa pengaruh buruk',
      'Minuman herbal rasa jahe',
      'Toko buku di sudut jalan',
      'Topi rajut untuk musim hujan',
    ],
    correctIndex: 0,
    meaning: 'Perilaku, ucapan, atau lingkungan yang merugikan kesehatan mental dan bikin tidak nyaman.',
    example: '"Kalau main game cuma saling ejek, itu jadi toxic banget."',
    story:
      'Awalnya berarti beracun, lalu dipopulerkan anak muda untuk menandai hubungan atau komentar yang tidak sehat.',
  },
  {
    id: 39,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Katro',
    options: [
      'Ketinggalan zaman atau kurang paham gaya kota',
      'Kartu pos bergambar pemandangan',
      'Kantor pos cabang kecamatan',
      'Kaos kaki panjang warna biru',
    ],
    correctIndex: 0,
    meaning: 'Sebutan bercanda untuk orang atau gaya yang dianggap kuno dan belum terbiasa dengan hal modern.',
    example: '"Masa pakai HP baru masih bingung nyalain kameranya, katro nih!"',
    story:
      'Populer di komedi dan sinetron 90-an sebagai candaan ringan soal gaya yang dianggap kuno.',
  },
  {
    id: 40,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Relate',
    options: [
      'Merasa nyambung atau pernah mengalami hal yang sama',
      'Rel kereta api lintas kota',
      'Rencana liburan akhir tahun',
      'Resep masakan turun-temurun',
    ],
    correctIndex: 0,
    meaning: 'Merasa cocok, paham, dan terhubung dengan cerita atau pengalaman orang lain.',
    example: '"Cerita lupa bawa dompet pas mau bayar itu relate banget sih!"',
    story:
      'Singkatan dari "relatable". Sering dipakai Gen Z saat menonton video curhat atau komedi sehari-hari.',
  },
  {
    id: 41,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Geer',
    options: [
      'Gede rasa alias terlalu percaya diri disukai orang',
      'Gerobak bakso keliling kompleks',
      'Gelas kaca berisi es teh',
      'Gerakan senam pagi bersama',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "gede rasa", merasa seseorang suka atau memuji padahal sebenarnya biasa saja.',
    example: '"Dia cuma nanya jam, jangan geer dulu dong!"',
    story:
      'Salah satu akronim paling ikonik di kalangan remaja 90-an, sering muncul di majalah Gadis dan Hai.',
  },
  {
    id: 42,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'YOLO',
    options: [
      'Hidup cuma sekali, ayo berani coba hal seru',
      'Yogurt rasa stroberi segar',
      'Yoyo kayu mainan tradisional',
      'Jadwal olahraga setiap pagi',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "You Only Live Once", dipakai untuk menyemangati diri mencoba pengalaman baru.',
    example: '"Ikut lomba nyanyi keluarga ah, YOLO!"',
    story:
      'Populer sejak awal 2010-an lewat musik pop dan media sosial sebagai pengingat untuk menikmati momen.',
  },
  {
    id: 43,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Ngebet',
    options: [
      'Pengin banget atau nggak sabaran ingin sesuatu',
      'Menempel stiker di buku tulis',
      'Mengayuh sepeda menanjak',
      'Membaca koran di teras rumah',
    ],
    correctIndex: 0,
    meaning: 'Keinginan yang sangat kuat dan mendesak untuk segera mendapatkan atau melakukan sesuatu.',
    example: '"Adik ngebet banget pengin beli es krim sebelum pulang."',
    story:
      'Kata khas pergaulan 90-an yang masih sering dipakai orang tua saat melihat anaknya ngotot menginginkan sesuatu.',
  },
  {
    id: 44,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Wibu',
    options: [
      'Penggemar berat anime dan budaya pop Jepang',
      'Waktu istirahat makan siang',
      'Wisata budaya ke museum kota',
      'Warna biru laut yang cerah',
    ],
    correctIndex: 0,
    meaning: 'Sebutan akrab untuk orang yang sangat menggemari anime, manga, atau budaya Jepang.',
    example: '"Kamarnya penuh poster anime, wibu sejati nih!"',
    story:
      'Berasal dari kata "weeaboo" di forum internet, lalu diadopsi anak muda Indonesia jadi panggilan santai sesama pecinta anime.',
  },
  {
    id: 45,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Cie',
    options: [
      'Seruan menggoda teman yang lagi salting atau dipuji',
      'Camilan manis dari tepung beras',
      'Cerita misteri di majalah',
      'Celana jeans model lama',
    ],
    correctIndex: 0,
    meaning: 'Kata godaan bernada jenaka saat ada teman yang salah tingkah, berprestasi, atau dekat dengan gebetan.',
    example: '"Cie, yang baru menang juara satu lomba tebak kata!"',
    story:
      'Dari tahun 90-an sampai sekarang, kata "cie" tetap jadi senjata ampuh buat menggoda anggota keluarga di ruang tamu.',
  },
  {
    id: 46,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Nolep',
    options: [
      'Jarang keluar rumah karena sibuk di depan layar',
      'Nomor telepon darurat keluarga',
      'Nasi goreng spesial tanpa cabai',
      'Notebook baru untuk mencatat',
    ],
    correctIndex: 0,
    meaning: 'Plesetan dari "no life", candaan untuk orang yang betah seharian di kamar main game atau nonton.',
    example: '"Libur tiga hari nggak keluar rumah sama sekali, jadi anak nolep nih!"',
    story:
      'Sering dipakai anak muda sebagai candaan diri sendiri saat sedang maraton film atau game di akhir pekan.',
  },
  {
    id: 47,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Rempong',
    options: [
      'Ribet, banyak maunya, atau bikin repot',
      'Kereta api cepat antar kota',
      'Remaja masjid yang aktif',
      'Resep kue bolu panggang',
    ],
    correctIndex: 0,
    meaning: 'Sikap atau situasi yang terlalu rumit, penuh drama, dan merepotkan orang sekitar.',
    example: '"Mau piknik sebentar aja bawaannya rempong banget!"',
    story:
      'Dipopulerkan di era 90-an lewat bahasa gaul perkotaan dan komedi televisi.',
  },
  {
    id: 48,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Skuy',
    options: [
      'Ajakan "yuk!" yang dibalik supaya kedengaran santai',
      'Sepatu roda warna kuning',
      'Skor tertinggi di permainan',
      'Susu kedelai hangat',
    ],
    correctIndex: 0,
    meaning: 'Bentuk bahasa walikan dari kata "yuk", dipakai untuk mengajak teman berangkat atau mulai sesuatu.',
    example: '"Baksonya sudah datang nih, skuy makan!"',
    story:
      'Salah satu contoh tren membalik suku kata ("walikan") yang populer di kalangan anak muda Indonesia.',
  },
  {
    id: 49,
    targetPlayer: 'p1',
    eraLabel: 'Slang Zaman Orang Tua (90-an)',
    word: 'Sotoy',
    options: [
      'Sok tahu padahal sebenarnya nggak paham',
      'Soto ayam khas lamongan',
      'Sofa empuk di ruang tamu',
      'Sorak-sorai penonton bola',
    ],
    correctIndex: 0,
    meaning: 'Plesetan dari "sok tahu", sebutan untuk orang yang berkomentar yakin padahal tebakannya meleset.',
    example: '"Katanya belok kiri, eh malah buntu—sotoy banget sih!"',
    story:
      'Permainan bunyi dari frasa "sok tahu" yang sudah melekat di obrolan keluarga sejak akhir 90-an.',
  },
  {
    id: 50,
    targetPlayer: 'p2',
    eraLabel: 'Slang Anak Muda (Gen Z & Alpha)',
    word: 'Santuy',
    options: [
      'Santai banget, tenang, tanpa terburu-buru',
      'Sandal jepit untuk di rumah',
      'Santan kelapa untuk gulai',
      'Satuan waktu dalam lomba lari',
    ],
    correctIndex: 0,
    meaning: 'Variasi gaul dari kata "santai", menggambarkan suasana rileks dan tidak panik.',
    example: '"Masih ada waktu 10 detik buat jawab, santuy aja!"',
    story:
      'Populer di media sosial Indonesia sebagai mantra anti-stres saat menghadapi situasi mendesak.',
  },
];

/**
 * 10 new Gen Z & Alpha slang questions for "Anak Muda Versus" (5 per player, alternating P1 & P2).
 */
export const ANAK_MUDA_QUESTIONS: SlangQuestion[] = [
  {
    id: 101,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Delulu',
    options: [
      'Terlalu berkhayal atau berharap kejauhan',
      'Lupa menaruh kunci motor',
      'Tidur siang sampai sore banget',
      'Makanan pedas yang bikin nangis',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "delusional", dipakai buat bercanda saat seseorang berkhayal terlalu tinggi.',
    example: '"Katanya mau jadi penyanyi terkenal besok pagi, delulu banget sih!"',
    story:
      'Awalnya populer di komunitas penggemar K-Pop untuk bercanda soal khayalan fans, lalu menyebar luas di TikTok dengan slogan "delulu is the solulu".',
  },
  {
    id: 102,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Sus',
    options: [
      'Susu kocok rasa stroberi',
      'Mencurigakan atau terasa janggal',
      'Suasana tenang di perpustakaan',
      'Sukses besar dalam ujian',
    ],
    correctIndex: 1,
    meaning: 'Kependekan dari "suspicious", artinya mencurigakan, aneh, atau patut dipertanyakan.',
    example: '"Kok tiba-tiba baik nawarin jajan? Agak sus nih!"',
    story:
      'Meledak berkat game Among Us di tahun 2020. Pemain sering menuduh teman yang mencurigakan dengan kalimat singkat: "Red is sus!"',
  },
  {
    id: 103,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Flexing',
    options: [
      'Pemanasan sebelum olahraga lari',
      'Pamer barang, pencapaian, atau gaya hidup',
      'Memperbaiki layar HP yang retak',
      'Mengubah jadwal piket kelas',
    ],
    correctIndex: 1,
    meaning: 'Memamerkan sesuatu—seperti barang baru, nilai bagus, atau pencapaian—secara mencolok.',
    example: '"Baru beli sepatu baru langsung flexing di story nih!"',
    story:
      'Berasal dari bahasa Inggris "flex" (melenturkan otot untuk pamer kekuatan), lalu dipakai anak muda untuk menyebut aksi pamer secara umum.',
  },
  {
    id: 104,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Ghosting',
    options: [
      'Nonton film horor bareng di bioskop',
      'Menghilang tiba-tiba tanpa kabar',
      'Berdandan serba putih saat pesta',
      'Main petak umpet di malam hari',
    ],
    correctIndex: 1,
    meaning: 'Memutus komunikasi dan menghilang begitu saja tanpa penjelasan apa pun.',
    example: '"Sudah janjian mau kerja kelompok, eh dia malah ghosting!"',
    story:
      'Disebut "ghosting" karena orangnya tiba-tiba lenyap seperti hantu—chat nggak dibalas dan telepon nggak diangkat tanpa pamit.',
  },
  {
    id: 105,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Cringe',
    options: [
      'Makanan ringan yang renyah banget',
      'Rasa malu atau geli lihat sesuatu yang norak',
      'Senyum lebar saat difoto',
      'Lari cepat mengejar bus sekolah',
    ],
    correctIndex: 1,
    meaning: 'Perasaan geli, risih, atau ikut malu melihat tingkah atau ucapan yang terasa terlalu dibuat-buat.',
    example: '"Lihat video jogetku waktu SD dulu, sumpah cringe banget!"',
    story:
      'Kata ini menggambarkan ekspresi wajah mengernyit secara spontan saat melihat momen canggung atau terlalu lebay.',
  },
  {
    id: 106,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Spill',
    options: [
      'Menumpahkan air minum di meja',
      'Membocorkan cerita seru atau rahasia',
      'Mengulang lagu favorit berkali-kali',
      'Berjalan santai di taman kota',
    ],
    correctIndex: 1,
    meaning: 'Membuka rahasia, gosip, atau cerita di balik layar yang bikin orang penasaran.',
    example: '"Eh, spill dong gimana ceritanya bisa menang lomba tadi!"',
    story:
      'Berasal dari ungkapan "spill the tea" (menumpahkan teh). Di internet, "teh" berarti cerita seru yang siap dibagikan ke teman-teman.',
  },
  {
    id: 107,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Healing',
    options: [
      'Minum obat vitamin setiap pagi',
      'Jalan-jalan atau santai biar pikiran segar lagi',
      'Menghafal rumus fisika semalaman',
      'Membersihkan kamar tidur sampai rapi',
    ],
    correctIndex: 1,
    meaning: 'Meluangkan waktu untuk liburan, jajan, atau istirahat demi menenangkan pikiran dari penat.',
    example: '"Habis ujian seminggu penuh, waktunya healing ke pantai!"',
    story:
      'Aslinya berarti penyembuhan luka, tapi anak muda memakainya untuk segala aktivitas santai penghilang stres—bahkan sekadar beli es kopi.',
  },
  {
    id: 108,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Red Flag',
    options: [
      'Bendera start di lintasan balap',
      'Tanda bahaya atau sifat buruk yang perlu diwaspadai',
      'Diskon besar-besaran di toko baju',
      'Lampu merah di perempatan jalan',
    ],
    correctIndex: 1,
    meaning: 'Sinyal peringatan dini bahwa sikap atau kebiasaan seseorang kurang baik atau berisiko.',
    example: '"Kalau main game terus marah-marah, itu red flag banget sih."',
    story:
      'Diambil dari bendera merah tanda bahaya di pantai atau balapan, lalu jadi istilah populer Gen Z buat menilai sikap orang lain.',
  },
  {
    id: 109,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Glow Up',
    options: [
      'Lampu belajar yang terlalu terang',
      'Perubahan diri jadi makin keren dan percaya diri',
      'Bangun kesiangan di hari Minggu',
      'Memakai jaket warna neon',
    ],
    correctIndex: 1,
    meaning: 'Transformasi positif seseorang—baik penampilan, gaya, maupun sikap—menjadi jauh lebih baik.',
    example: '"Wah, setelah rajin olahraga kamu kelihatan glow up banget!"',
    story:
      'Sering dipakai di tantangan foto "dulu vs sekarang" di media sosial untuk merayakan perkembangan diri yang membanggakan.',
  },
  {
    id: 110,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Vibes',
    options: [
      'Getaran notifikasi di saku celana',
      'Suasana atau aura yang terasa dari suatu tempat/orang',
      'Jenis musik akustik paling pelan',
      'Daftar belanjaan bulanan keluarga',
    ],
    correctIndex: 1,
    meaning: 'Nuansa, suasana hati, atau kesan yang langsung terasa saat berada di suatu tempat atau bersama seseorang.',
    example: '"Kafe ini vibes-nya hangat dan cozy banget buat ngobrol!"',
    story:
      'Kependekan dari "vibrations". Anak muda sering bilang "good vibes" untuk menggambarkan suasana atau orang yang bikin nyaman.',
  },
  {
    id: 111,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Gamon',
    options: [
      'Gagal move on dari kenangan atau kejadian lama',
      'Gaya menonton film di ruang tamu',
      'Ganti monitor komputer baru',
      'Gabung komunitas sepeda pagi',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "gagal move on", kondisi masih terus teringat pada masa lalu atau hal yang sudah lewat.',
    example: '"Sudah seminggu pulang liburan tapi masih gamon sama suasana pantainya!"',
    story:
      'Awalnya sering dipakai untuk cerita percintaan, tapi kini juga dipakai untuk hal seru seperti konser atau liburan yang bikin susah lupa.',
  },
  {
    id: 112,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Pansos',
    options: [
      'Panci khusus masak sup keluarga',
      'Panjat sosial demi mencari popularitas',
      'Panduan bermain sosial media',
      'Pantai selatan yang ombaknya besar',
    ],
    correctIndex: 1,
    meaning: 'Singkatan dari "panjat sosial", sikap menempel atau ikut tren orang terkenal demi menaikkan pamor pribadi.',
    example: '"Dia tiba-tiba ngaku sahabat dekat pas temannya viral, pansos banget!"',
    story:
      'Istilah ini muncul di era media sosial saat orang berlomba-lomba mencari perhatian dan jumlah pengikut secara instan.',
  },
  {
    id: 113,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Overthinking',
    options: [
      'Terlalu banyak memikirkan hal kecil sampai cemas',
      'Belajar terlalu cepat sebelum ujian',
      'Membeli barang melebihi anggaran',
      'Berlari mengelilingi stadion dua kali',
    ],
    correctIndex: 0,
    meaning: 'Kebiasaan memikirkan suatu masalah atau kemungkinan buruk secara berlebihan dan berulang-ulang.',
    example: '"Sudah malam waktunya tidur, jangan overthinking soal hasil lomba besok."',
    story:
      'Menjadi kata wajib Gen Z untuk menggambarkan isi kepala yang ramai menjelang tidur, sering dijadikan bahan meme yang relatable.',
  },
  {
    id: 114,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Valid',
    options: [
      'Masuk akal, benar, dan disetujui banyak orang',
      'Liburan panjang di akhir semester',
      'Warna baju yang paling cerah',
      'Jadwal piket yang sering berubah',
    ],
    correctIndex: 0,
    meaning: 'Ungkapan untuk membenarkan pendapat, perasaan, atau fakta bahwa sesuatu itu memang tepat dan layak.',
    example: '"Pendapatmu soal es krim cokelat paling enak itu valid banget!"',
    story:
      'Diambil dari istilah logika dan data, lalu dipakai anak muda sebagai tanda setuju yang singkat dan mantap.',
  },
  {
    id: 115,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Pick Me',
    options: [
      'Orang yang berusaha tampil beda demi mencari pujian',
      'Permainan memilih kartu secara acak',
      'Lagu pembuka di acara musik',
      'Jemputan sekolah yang datang lebih awal',
    ],
    correctIndex: 0,
    meaning: 'Julukan untuk seseorang yang merendahkan pilihan orang lain atau berlagak paling unik supaya dipilih dan dipuji.',
    example: '"Bilang nggak suka hal populer biar kelihatan unik itu agak pick me ya."',
    story:
      'Ramai di TikTok untuk menyindir sikap berpura-pura sederhana atau berbeda demi menarik perhatian lawan bicara.',
  },
  {
    id: 116,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Sigma',
    options: [
      'Sosok keren, mandiri, dan percaya diri tanpa banyak bicara',
      'Simbol matematika untuk penjumlahan saja',
      'Sistem alarm otomatis di rumah',
      'Sepatu lari edisi terbatas',
    ],
    correctIndex: 0,
    meaning: 'Istilah bercanda di internet untuk menyebut seseorang yang tenang, keren, mandiri, dan tidak ikut-ikutan arus.',
    example: '"Adik diam-diam juara kelas tanpa pamer, sigma banget!"',
    story:
      'Diambil dari huruf Yunani dan populer lewat meme Gen Z serta Gen Alpha sebagai pujian jenaka untuk aksi yang kalem tapi hebat.',
  },
  {
    id: 117,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'FYP',
    options: [
      'Halaman utama video yang lagi ramai dan direkomendasikan',
      'Formulir pendaftaran anggota baru',
      'Festival kuliner akhir pekan',
      'Format foto ukuran paspor',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "For You Page", beranda berisi video pilihan algoritma yang sering jadi tanda sebuah konten sedang viral.',
    example: '"Video kucing joget itu masuk FYP terus dari kemarin!"',
    story:
      'Berasal dari TikTok. Banyak kreator menyertakan tagar #FYP agar videonya muncul di halaman utama pengguna lain.',
  },
  {
    id: 118,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Aura',
    options: [
      'Karisma atau wibawa keren yang terpancar dari seseorang',
      'Angin sepoi-sepoi di sore hari',
      'Lampu hias berwarna ungu',
      'Nama buah tropis yang manis',
    ],
    correctIndex: 0,
    meaning: 'Kesan karismatik atau "poin keren" yang naik atau turun tergantung tingkah laku seseorang di suatu momen.',
    example: '"Berhasil nangkap gelas yang hampir jatuh tanpa tumpah, +1000 aura!"',
    story:
      'Gen Alpha dan Gen Z sering bercanda menghitung "poin aura" (+1000 atau -1000 aura) untuk momen keren atau memalukan.',
  },
  {
    id: 119,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'POV',
    options: [
      'Sudut pandang cerita atau situasi tertentu',
      'Posisi duduk paling nyaman di bioskop',
      'Paket oleh-oleh khas daerah',
      'Program olahraga pagi di sekolah',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "Point of View", dipakai di awal teks video atau cerita untuk mengajak penonton membayangkan suatu situasi.',
    example: '"POV: Kamu lagi diam-diam ngambil kerupuk di dapur tengah malam."',
    story:
      'Awalnya istilah kamera dan sastra, lalu jadi format storytelling paling populer di video pendek TikTok dan Reels.',
  },
  {
    id: 120,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Spill the Tea',
    options: [
      'Membagikan gosip atau cerita hangat yang ditunggu-tunggu',
      'Menyeduh teh hangat di sore hari',
      'Membersihkan meja makan setelah sarapan',
      'Menyimpan rahasia rapat-rapat',
    ],
    correctIndex: 0,
    meaning: 'Mengajak atau melakukan aksi membocorkan cerita seru, fakta tersembunyi, atau kabar terbaru.',
    example: '"Ayo spill the tea soal kejutan ulang tahun Nenek besok!"',
    story:
      'Versi lengkap dari kata "spill", berasal dari budaya pop internet di mana "tea" melambangkan kabar atau cerita menarik.',
  },
  {
    id: 121,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Green Flag',
    options: [
      'Tanda sikap positif dan bikin nyaman',
      'Bendera hijau di lapangan golf',
      'Lampu lalu lintas yang menyala',
      'Diskon khusus produk organik',
    ],
    correctIndex: 0,
    meaning: 'Kebalikan dari red flag: ciri-ciri sifat baik, jujur, dan sehat dari seseorang.',
    example: '"Selalu dengerin cerita keluarga tanpa main HP itu green flag banget!"',
    story:
      'Dipakai Gen Z untuk memuji kebiasaan positif seseorang dalam pertemanan maupun keluarga.',
  },
  {
    id: 122,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Gaslight',
    options: [
      'Memutarbalikkan fakta biar orang lain ragu sama dirinya',
      'Menyalakan kompor gas di dapur',
      'Lampu jalan yang warnanya terang',
      'Mengisi bahan bakar sebelum mudik',
    ],
    correctIndex: 0,
    meaning: 'Tindakan memanipulasi cerita atau fakta sehingga orang lain merasa dirinya yang salah atau lupa.',
    example: '"Jelas-jelas dia yang habisin kue, malah bilang aku yang makan—gaslight nih!"',
    story:
      'Berasal dari judul drama/film klasik "Gaslight" (1944) dan kini sering dipakai di diskusi psikologi populer.',
  },
  {
    id: 123,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Gatekeep',
    options: [
      'Menyembunyikan info bagus biar nggak banyak yang tahu',
      'Menjaga pintu gerbang kompleks malam hari',
      'Mengunci lemari es sebelum tidur',
      'Menyimpan kunci motor di saku jaket',
    ],
    correctIndex: 0,
    meaning: 'Sikap pelit berbagi informasi—seperti tempat makan enak atau merek baju—supaya hanya dirinya yang tahu.',
    example: '"Resep es teh enak itu jangan di-gatekeep dong, bagi ke keluarga!"',
    story:
      'Di TikTok, pengguna sering bercanda "no gatekeeping!" saat menanyakan nama tempat atau produk di video.',
  },
  {
    id: 124,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Simp',
    options: [
      'Terlalu mengagumi dan rela melakukan apa saja demi idola/gebetan',
      'Simpanan uang koin di celengan',
      'Simpul tali pramuka yang kuat',
      'Sistem pembayaran non-tunai',
    ],
    correctIndex: 0,
    meaning: 'Sebutan bercanda untuk orang yang terlalu memuja atau berusaha keras menarik perhatian seseorang.',
    example: '"Semua poster konsernya dikoleksi di kamar, simp banget nih!"',
    story:
      'Ramai di komunitas gaming dan media sosial sebagai candaan untuk penggemar yang sangat loyal.',
  },
  {
    id: 125,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Stan',
    options: [
      'Penggemar berat yang sangat mendukung idolanya',
      'Meja pameran di bazar sekolah',
      'Standar sepeda motor matic',
      'Stasiun kereta api utama',
    ],
    correctIndex: 0,
    meaning: 'Penggemar garis keras terhadap musisi, aktor, atau grup tertentu—juga dipakai sebagai kata kerja ("aku stan dia").',
    example: '"Satu rumah kompak stan penyanyi cilik yang menang lomba tadi!"',
    story:
      'Terinspirasi dari lagu Eminem tahun 2000 berjudul "Stan", lalu berkembang di komunitas K-Pop menjadi istilah positif untuk dukungan penuh.',
  },
  {
    id: 126,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Ship',
    options: [
      'Menjodohkan atau mendukung dua karakter agar bersama',
      'Kapal pesiar di pelabuhan besar',
      'Paket kiriman barang lewat kurir',
      'Sepatu bot untuk mendaki gunung',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "relationship", dipakai penggemar saat berharap dua tokoh film atau komik berpasangan.',
    example: '"Penonton film itu pada ship dua tokoh utamanya sejak episode pertama."',
    story:
      'Istilah klasik dari komunitas fandom internet yang masih sangat populer di kalangan pembaca webtoon dan penonton drama.',
  },
  {
    id: 127,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Cancel',
    options: [
      'Memboikot atau berhenti mendukung tokoh karena berbuat salah',
      'Membatalkan pesanan makanan di aplikasi',
      'Menghapus catatan pensil di buku',
      'Menunda jadwal piket mingguan',
    ],
    correctIndex: 0,
    meaning: 'Gerakan ramai-ramai di internet untuk berhenti mengikuti atau mendukung seseorang akibat kontroversi.',
    example: '"Gara-gara komentarnya nggak sopan, kreator itu langsung kena cancel netizen."',
    story:
      'Dikenal juga dengan istilah "cancel culture" di era media sosial modern.',
  },
  {
    id: 128,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Bucin',
    options: [
      'Budak cinta alias tergila-gila sama pasangan',
      'Buku catatan pelajaran IPA',
      'Bubur kacang hijau hangat',
      'Bunga mawar di halaman depan',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "budak cinta", julukan lucu untuk orang yang rela melakukan apa saja demi orang tersayang.',
    example: '"Baru seminggu kenalan sudah bela-belain antar makanan tiap hari, bucin!"',
    story:
      'Salah satu akronim gaul asli Indonesia yang sangat populer di kalangan remaja dan mahasiswa.',
  },
  {
    id: 129,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Halu',
    options: [
      'Berkhayal ketinggian sampai lupa kenyataan',
      'Haluan kapal saat berlayar',
      'Halaman buku yang terlipat',
      'Halo-halo sapaan di telepon',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "halusinasi", dipakai untuk bercanda saat teman berkhayal hal yang mustahil.',
    example: '"Katanya mau punya pulau pribadi minggu depan, halu banget!"',
    story:
      'Sebelum kata "delulu" masuk dari luar negeri, anak muda Indonesia sudah lebih dulu memakai kata "halu".',
  },
  {
    id: 130,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Mabar',
    options: [
      'Main bareng game atau permainan bersama teman',
      'Makan bubur di pagi hari',
      'Masak besar untuk acara keluarga',
      'Malam minggu di taman kota',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "main bareng", ajakan berkumpul untuk bermain game online maupun board game bersama.',
    example: '"Selesai makan malam, ayo kita mabar tebak slang keluarga!"',
    story:
      'Dipopulerkan komunitas game mobile di Indonesia dan kini dipakai untuk segala ajakan bermain bersama.',
  },
  {
    id: 131,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Clutch',
    options: [
      'Menang atau menyelamatkan situasi di detik-detik terakhir',
      'Tas kecil untuk acara pesta',
      'Kopling pada sepeda motor',
      'Kunci pas untuk bengkel',
    ],
    correctIndex: 0,
    meaning: 'Aksi heroik yang berhasil membalikkan keadaan tepat sebelum waktu habis atau hampir kalah.',
    example: '"Jawab benar di sisa 1 detik terakhir, clutch banget!"',
    story:
      'Berasal dari istilah olahraga basket dan esports saat pemain mencetak angka penentu di detik akhir.',
  },
  {
    id: 132,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'GG',
    options: [
      'Good Game — pujian keren setelah pertandingan seru',
      'Gigi geraham yang sehat',
      'Gula aren untuk minuman',
      'Garis ganda di jalan raya',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "Good Game", ucapan sportif untuk memuji permainan hebat atau hasil yang memuaskan.',
    example: '"Skor kita kejar-kejaran sampai soal terakhir, GG banget!"',
    story:
      'Tradisi lama di kalangan gamer untuk saling menghormati setelah pertandingan selesai, sering ditambah "GGWP" (Good Game Well Played).',
  },
  {
    id: 133,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'AFK',
    options: [
      'Menjauh sebentar dari layar atau tidak aktif sementara',
      'Aplikasi foto keluarga',
      'Aturan formal kelas',
      'Alamat fakultas kedokteran',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "Away From Keyboard", tanda seseorang sedang meninggalkan HP atau komputernya sebentar.',
    example: '"Sebentar ya aku AFK dulu, mau ambil minum di dapur."',
    story:
      'Lahir di ruang obrolan dan game PC tahun 2000-an, kini tetap dipakai untuk bilang izin pergi sebentar.',
  },
  {
    id: 134,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Noob',
    options: [
      'Pemula yang masih belajar atau sering salah langkah',
      'Buku catatan baru warna biru',
      'Menu makan siang spesial',
      'Nomor urut antrean bank',
    ],
    correctIndex: 0,
    meaning: 'Berasal dari kata "newbie", julukan bercanda untuk pemain yang masih baru atau belum terbiasa.',
    example: '"Jangan ketawain dong, aku masih noob di game tebak kata ini!"',
    story:
      'Salah satu istilah internet tertua yang masih hidup di kalangan Gen Z dan Alpha.',
  },
  {
    id: 135,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'OP',
    options: [
      'Terlalu kuat atau jago banget sampai susah dikalahkan',
      'Operasi pasar menjelang lebaran',
      'Obat penurun panas anak',
      'Ornamen pesta ulang tahun',
    ],
    correctIndex: 0,
    meaning: 'Singkatan dari "Overpowered", dipakai memuji karakter, barang, atau pemain yang kemampuannya di atas rata-rata.',
    example: '"Pengetahuan slang Mama ternyata OP banget, semua soal dijawab benar!"',
    story:
      'Dari dunia video game, lalu merambah ke pujian sehari-hari untuk makanan enak, gadget canggih, hingga bakat orang.',
  },
  {
    id: 136,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Carry',
    options: [
      'Menggendong tim atau jadi penentu kemenangan kelompok',
      'Membawa keranjang belanjaan',
      'Lagu daerah bernada riang',
      'Kursi santai di beranda',
    ],
    correctIndex: 0,
    meaning: 'Menjadi anggota tim paling andal yang membantu teman-teman satu tim meraih kemenangan.',
    example: '"Waktu lomba cerdas cermat keluarga, Kakak yang carry tim kita!"',
    story:
      'Istilah populer dari game tim seperti Mobile Legends dan Valorant.',
  },
  {
    id: 137,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Nerf',
    options: [
      'Melemahkan atau mengurangi kekuatan sesuatu',
      'Mainan pistol busa warna cerah',
      'Saraf tegang sebelum ujian',
      'Nama jenis kopi kekinian',
    ],
    correctIndex: 0,
    meaning: 'Penurunan kemampuan atau efektivitas sesuatu—misalnya aturan baru yang bikin sesuatu jadi lebih sulit.',
    example: '"Timer-nya dikurangi jadi 10 detik, wah kita kena nerf nih!"',
    story:
      'Diambil dari merek mainan busa Nerf karena senjata di game diubah jadi selembut mainan busa agar permainan adil.',
  },
  {
    id: 138,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Buff',
    options: [
      'Peningkatan kekuatan atau bonus kemampuan',
      'Kue bolu lembut rasa keju',
      'Buffer video yang lambat',
      'Bunga kertas di pagar rumah',
    ],
    correctIndex: 0,
    meaning: 'Kebalikan dari nerf: tambahan kekuatan, semangat, atau keuntungan yang bikin performa meningkat.',
    example: '"Minum es kopi pagi ini langsung kasih buff semangat kerja!"',
    story:
      'Istilah RPG dan game online yang sering dipakai anak muda untuk menyebut dorongan energi.',
  },
  {
    id: 139,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Lag',
    options: [
      'Lemot, tersendat, atau telat merespons',
      'Lagu hits di tangga nada',
      'Lantai keramik yang licin',
      'Lampu taman bertenaga surya',
    ],
    correctIndex: 0,
    meaning: 'Keterlambatan respons jaringan atau dipakai bercanda saat otak seseorang lagi telat mikir.',
    example: '"Baru bangun tidur, otakku masih agak lag pas ditanya soal!"',
    story:
      'Berawal dari koneksi internet lambat, kini jadi metafora lucu saat seseorang butuh waktu beberapa detik untuk mencerna obrolan.',
  },
  {
    id: 140,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Spam',
    options: [
      'Mengirim pesan atau melakukan hal yang sama berulang-ulang',
      'Sup ayam hangat untuk makan malam',
      'Sepatu kanvas warna hitam',
      'Spanduk acara perpisahan',
    ],
    correctIndex: 0,
    meaning: 'Mengirim chat, stiker, atau menekan tombol berkali-kali secara bertubi-tubi tanpa jeda.',
    example: '"Jangan spam stiker di grup keluarga dong, nanti pesan pentingnya tenggelam!"',
    story:
      'Awalnya istilah email sampah, lalu jadi kata sehari-hari untuk aksi berulang yang terlalu sering.',
  },
  {
    id: 141,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Main Character',
    options: [
      'Merasa jadi tokoh utama dalam cerita hidupnya sendiri',
      'Pemain cadangan di bangku lapangan',
      'Toko mainan terbesar di kota',
      'Menu utama di aplikasi kasir',
    ],
    correctIndex: 0,
    meaning: 'Energi percaya diri seperti tokoh utama film, atau sindiran kalau seseorang bersikap dunia berputar di sekitarnya.',
    example: '"Jalan santai sambil dengerin musik di sore hari berasa punya main character energy!"',
    story:
      'Tren TikTok "Main Character Energy" mengajak orang menikmati momen hidupnya bak adegan film.',
  },
  {
    id: 142,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Core',
    options: [
      'Ciri khas tema atau estetika tertentu',
      'Kue kering isi selai nanas',
      'Kursi lipat untuk memancing',
      'Koran pagi di meja makan',
    ],
    correctIndex: 0,
    meaning: 'Akhiran populer untuk menamai gaya, suasana, atau kumpulan momen lucu (mis. "cottagecore" atau "bapak-bapak core").',
    example: '"Foto Papa pakai kaus oblong dan sandal jepit itu bapak-bapak core banget!"',
    story:
      'Akhiran "-core" meledak di internet untuk mengelompokkan segala gaya visual dan kompilasi video unik.',
  },
  {
    id: 143,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Aesthetic',
    options: [
      'Tampak indah, rapi, dan enak dipandang mata',
      'Olahraga atletik di lintasan',
      'Aturan etiket di meja makan',
      'Alat tulis warna-warni',
    ],
    correctIndex: 0,
    meaning: 'Penataan foto, ruangan, atau gaya berpakaian yang artistik, serasi, dan sedap dipandang.',
    example: '"Sudut ruang tamu yang dikasih tanaman hias itu aesthetic banget buat foto!"',
    story:
      'Kata serapan dari estetika yang menjadi standar anak muda saat memotret makanan, kafe, atau kamar.',
  },
  {
    id: 144,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Cozy',
    options: [
      'Hangat, nyaman, dan bikin betah berlama-lama',
      'Kosong melompong tanpa perabot',
      'Cepat selesai dalam lima menit',
      'Cuaca terik di pantai',
    ],
    correctIndex: 0,
    meaning: 'Suasana tempat atau pakaian yang terasa sangat nyaman, akrab, dan menenangkan.',
    example: '"Pakai selimut sambil hujan-hujan di luar itu rasanya cozy sekali."',
    story:
      'Sering muncul bersama kata "vibes" untuk menggambarkan tempat nongkrong atau rumah yang bikin betah.',
  },
  {
    id: 145,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Banger',
    options: [
      'Lagu, karya, atau ide yang super keren dan asyik',
      'Bangku panjang di kantin',
      'Bunga matahari di pot tanah',
      'Baterai remote televisi',
    ],
    correctIndex: 0,
    meaning: 'Pujian untuk lagu yang enak banget didengar, atau karya/candaan yang kualitasnya jempolan.',
    example: '"Lagu 90-an favorit Mama itu beneran banger, sampai sekarang masih enak!"',
    story:
      'Awalnya dipakai untuk musik upbeat di radio dan klub, lalu meluas menjadi pujian untuk karya apa pun.',
  },
  {
    id: 146,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Iconic',
    options: [
      'Sangat berkesan, legendaris, dan gampang diingat',
      'Ikon aplikasi di layar HP',
      'Ikan bakar bumbu kecap',
      'Ikatan tali sepatu yang rapi',
    ],
    correctIndex: 0,
    meaning: 'Momen, gaya, atau ucapan yang sangat khas dan membekas di ingatan banyak orang.',
    example: '"Pose foto liburan kita tahun lalu di depan air terjun itu iconic banget!"',
    story:
      'Gen Z memakai kata "iconic" untuk memuji momen kocak maupun keren yang layak dikenang.',
  },
  {
    id: 147,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Plot Twist',
    options: [
      'Kejutan tak terduga yang membalikkan jalan cerita',
      'Peta lokasi gedung pertemuan',
      'Plastik pembungkus kado',
      'Polisi tidur di jalan komplek',
    ],
    correctIndex: 0,
    meaning: 'Peristiwa mengejutkan di kehidupan nyata atau film yang hasilnya jauh berbeda dari dugaan awal.',
    example: '"Plot twist: ternyata yang paling hafal slang Gen Z di rumah malah Nenek!"',
    story:
      'Istilah naskah film yang kini sering dipakai untuk menceritakan kejadian tak terduga sehari-hari.',
  },
  {
    id: 148,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Spoiler',
    options: [
      'Bocoran cerita yang merusak kejutan sebelum ditonton',
      'Spons cuci piring berwarna kuning',
      'Sepatu roda anak-anak',
      'Spion kanan sepeda motor',
    ],
    correctIndex: 0,
    meaning: 'Informasi penting tentang akhir cerita film atau buku yang dibocorkan kepada orang yang belum selesai menonton.',
    example: '"Ssst, jangan kasih spoiler filmnya dulu, aku baru mau nonton malam ini!"',
    story:
      'Di era serial TV dan film bioskop, memberi "spoiler alert" jadi etika wajib di grup chat.',
  },
  {
    id: 149,
    targetPlayer: 'p1',
    eraLabel: 'Slang Kekinian',
    word: 'Binge',
    options: [
      'Menonton atau melakukan sesuatu maraton tanpa henti',
      'Bingkai foto kayu di dinding',
      'Bintang jatuh di malam hari',
      'Biskuit renyah rasa susu',
    ],
    correctIndex: 0,
    meaning: 'Kebiasaan menonton banyak episode serial sekaligus dalam satu waktu ("binge-watching").',
    example: '"Hari Minggu kemarin kita sekeluarga binge-watch serial komedi sampai tamat!"',
    story:
      'Meledak sejak platform streaming merilis seluruh episode sekaligus dalam satu hari.',
  },
  {
    id: 150,
    targetPlayer: 'p2',
    eraLabel: 'Slang Kekinian',
    word: 'Touch Grass',
    options: [
      'Ajakan keluar rumah dan istirahat sejenak dari layar HP',
      'Menanam rumput hias di taman',
      'Olahraga sepak bola di lapangan',
      'Membersihkan halaman belakang',
    ],
    correctIndex: 0,
    meaning: 'Candaan internet untuk mengingatkan orang yang terlalu lama online agar keluar menghirup udara segar.',
    example: '"Sudah tiga jam scroll medsos terus, waktunya touch grass jalan sore!"',
    story:
      'Ungkapan jenaka Gen Z agar seimbang antara dunia maya dan aktivitas nyata di luar rumah.',
  },
];

function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function prepareQuestion(
  q: SlangQuestion,
  targetPlayer: PlayerId,
  difficulty: DifficultyLevel,
  distractorPool: readonly SlangQuestion[],
): SlangQuestion {
  const correctText = q.options[q.correctIndex];
  let rawOptions: { text: string; isCorrect: boolean }[];

  if (difficulty === 'hard') {
    const candidateMeanings = shuffleArray(
      distractorPool
        .filter((other) => other.id !== q.id)
        .map((other) => other.options[other.correctIndex])
        .filter((text) => text !== correctText),
    );
    const uniqueDistractors: string[] = [];
    for (const text of candidateMeanings) {
      if (!uniqueDistractors.includes(text)) {
        uniqueDistractors.push(text);
        if (uniqueDistractors.length === 3) break;
      }
    }

    if (uniqueDistractors.length === 3) {
      rawOptions = [
        { text: correctText, isCorrect: true },
        ...uniqueDistractors.map((text) => ({ text, isCorrect: false })),
      ];
    } else {
      rawOptions = q.options.map((text, idx) => ({
        text,
        isCorrect: idx === q.correctIndex,
      }));
    }
  } else {
    rawOptions = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
  }

  const shuffled = shuffleArray(rawOptions);
  return {
    ...q,
    targetPlayer,
    options: [
      shuffled[0].text,
      shuffled[1].text,
      shuffled[2].text,
      shuffled[3].text,
    ],
    correctIndex: shuffled.findIndex((item) => item.isCorrect),
  };
}

/**
 * Builds a freshly shuffled 10-question match list while preserving alternating P1/P2 turns
 * and era assignments (90s for P1, Gen Z for P2 in genz-vs-milenial).
 */
export function buildShuffledMatchQuestions(
  mode: GameMode,
  difficulty: DifficultyLevel = 'normal',
): SlangQuestion[] {
  if (mode === 'anak-muda-versus') {
    return shuffleArray(ANAK_MUDA_QUESTIONS)
      .slice(0, 10)
      .map((q, idx) =>
        prepareQuestion(q, idx % 2 === 0 ? 'p1' : 'p2', difficulty, ANAK_MUDA_QUESTIONS),
      );
  }

  const p1All = SLANG_QUESTIONS.filter((q) => q.targetPlayer === 'p1');
  const p2All = SLANG_QUESTIONS.filter((q) => q.targetPlayer === 'p2');
  const p1Pool = shuffleArray(p1All).slice(0, 5);
  const p2Pool = shuffleArray(p2All).slice(0, 5);
  const result: SlangQuestion[] = [];

  for (let i = 0; i < 5; i++) {
    if (p1Pool[i]) result.push(prepareQuestion(p1Pool[i], 'p1', difficulty, p1All));
    if (p2Pool[i]) result.push(prepareQuestion(p2Pool[i], 'p2', difficulty, p2All));
  }

  return result;
}

/**
 * Draws a 2-question Sudden Death pair (1 for P1, 1 for P2) avoiding already-used question IDs
 * whenever possible, so tied matches always resolve with a clear winner.
 */
export function drawTiebreakerPair(
  mode: GameMode,
  difficulty: DifficultyLevel,
  usedIds: readonly number[],
): [SlangQuestion, SlangQuestion] {
  const usedSet = new Set(usedIds);

  if (mode === 'anak-muda-versus') {
    const unused = ANAK_MUDA_QUESTIONS.filter((q) => !usedSet.has(q.id));
    const pool = unused.length >= 2 ? unused : ANAK_MUDA_QUESTIONS;
    const [q1, q2] = shuffleArray(pool).slice(0, 2);
    return [
      prepareQuestion(q1, 'p1', difficulty, ANAK_MUDA_QUESTIONS),
      prepareQuestion(q2, 'p2', difficulty, ANAK_MUDA_QUESTIONS),
    ];
  }

  const p1All = SLANG_QUESTIONS.filter((q) => q.targetPlayer === 'p1');
  const p2All = SLANG_QUESTIONS.filter((q) => q.targetPlayer === 'p2');
  const p1Unused = p1All.filter((q) => !usedSet.has(q.id));
  const p2Unused = p2All.filter((q) => !usedSet.has(q.id));

  const q1 = shuffleArray(p1Unused.length > 0 ? p1Unused : p1All)[0];
  const q2 = shuffleArray(p2Unused.length > 0 ? p2Unused : p2All)[0];

  return [
    prepareQuestion(q1, 'p1', difficulty, p1All),
    prepareQuestion(q2, 'p2', difficulty, p2All),
  ];
}
