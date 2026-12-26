/* =========================================================
   DATA SOAL KELAS 4 SD
   Setiap objek: { id, name, icon, gradient, questions[] }
   Question: { q, options[], answer (index), explain }
   ========================================================= */
const subjects = [
  {
    id: 'mtk',
    name: 'Matematika',
    icon: '🔢',
    gradient: 'linear-gradient(135deg, #ff6b6b, #ee5a6f)',
    questions: [
      { q: 'Hasil dari 25 × 4 adalah...', options: ['80', '90', '100', '110'], answer: 2, explain: '25 × 4 = 100.' },
      { q: 'Hasil dari 144 ÷ 12 adalah...', options: ['10', '12', '14', '16'], answer: 1, explain: '12 × 12 = 144, jadi 144 ÷ 12 = 12.' },
      { q: 'Pecahan yang senilai dengan 1/2 adalah...', options: ['1/3', '2/4', '3/5', '4/5'], answer: 1, explain: '2/4 disederhanakan menjadi 1/2.' },
      { q: 'Keliling persegi dengan sisi 7 cm adalah...', options: ['14 cm', '21 cm', '28 cm', '49 cm'], answer: 2, explain: 'Keliling = 4 × sisi = 4 × 7 = 28 cm.' },
      { q: 'Hasil dari 3/4 + 1/4 adalah...', options: ['1/2', '3/4', '1', '2'], answer: 2, explain: '3/4 + 1/4 = 4/4 = 1.' },
      { q: 'Hasil dari 1.000 − 375 adalah...', options: ['525', '625', '675', '725'], answer: 1, explain: '1.000 − 375 = 625.' },
      { q: 'Luas persegi panjang dengan panjang 8 cm dan lebar 5 cm adalah...', options: ['13 cm²', '26 cm²', '40 cm²', '45 cm²'], answer: 2, explain: 'Luas = panjang × lebar = 8 × 5 = 40 cm².' },
      { q: 'Bilangan 0,5 sama dengan pecahan...', options: ['1/4', '1/3', '1/2', '2/3'], answer: 2, explain: '0,5 = 5/10 = 1/2.' },
      { q: 'Hasil dari 15 × 3 adalah...', options: ['30', '35', '45', '55'], answer: 2, explain: '15 × 3 = 45.' },
      { q: 'Faktor dari 12 adalah...', options: ['1, 2, 3, 4, 6, 12', '1, 2, 4, 6', '1, 3, 6, 12', '2, 4, 6, 12'], answer: 0, explain: 'Faktor 12 = bilangan yang membagi 12 tanpa sisa: 1, 2, 3, 4, 6, 12.' }
    ]
  },
  {
    id: 'ipa',
    name: 'IPA',
    icon: '🔬',
    gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)',
    questions: [
      { q: 'Bagian tumbuhan yang menyerap air dan mineral adalah...', options: ['Daun', 'Batang', 'Akar', 'Bunga'], answer: 2, explain: 'Akar menyerap air dan mineral dari tanah.' },
      { q: 'Proses fotosintesis membutuhkan...', options: ['Cahaya matahari', 'Kegelapan', 'Angin kencang', 'Suara'], answer: 0, explain: 'Tumbuhan butuh cahaya matahari untuk fotosintesis.' },
      { q: 'Alat pernapasan pada ikan adalah...', options: ['Paru-paru', 'Insang', 'Kulit', 'Trakea'], answer: 1, explain: 'Ikan bernapas menggunakan insang.' },
      { q: 'Sumber energi terbesar di bumi adalah...', options: ['Bulan', 'Matahari', 'Angin', 'Air'], answer: 1, explain: 'Matahari adalah sumber energi terbesar di bumi.' },
      { q: 'Benda yang tidak dapat menghantarkan listrik disebut...', options: ['Konduktor', 'Isolator', 'Semikonduktor', 'Superkonduktor'], answer: 1, explain: 'Isolator tidak dapat menghantarkan listrik, contohnya kayu dan plastik.' },
      { q: 'Fungsi rangka pada manusia adalah...', options: ['Mencerna makanan', 'Menopang tubuh', 'Memompa darah', 'Mengedarkan oksigen'], answer: 1, explain: 'Rangka berfungsi menopang tubuh, melindungi organ, dan tempat melekatnya otot.' },
      { q: 'Perubahan wujud dari padat menjadi cair disebut...', options: ['Membeku', 'Menguap', 'Mencair', 'Mengembun'], answer: 2, explain: 'Padat → cair = mencair (meleleh).' },
      { q: 'Hewan yang berkembang biak dengan bertelur disebut...', options: ['Vivipar', 'Ovipar', 'Ovovivipar', 'Mamalia'], answer: 1, explain: 'Ovipar = berkembang biak dengan bertelur, contohnya ayam dan burung.' },
      { q: 'Bagian bunga yang menghasilkan serbuk sari adalah...', options: ['Putik', 'Mahkota', 'Benang sari', 'Kelopak'], answer: 2, explain: 'Benang sari adalah alat kelamin jantan pada bunga yang menghasilkan serbuk sari.' },
      { q: 'Bunyi dapat merambat melalui...', options: ['Ruang hampa', 'Udara', 'Cahaya', 'Listrik'], answer: 1, explain: 'Bunyi merambat melalui zat padat, cair, dan gas (udara). Tidak bisa merambat di ruang hampa.' }
    ]
  },
  {
    id: 'ips',
    name: 'IPS',
    icon: '🌏',
    gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
    questions: [
      { q: 'Pahlawan yang membacakan teks proklamasi kemerdekaan adalah...', options: ['Soekarno', 'Hatta', 'Soeharto', 'Sudirman'], answer: 0, explain: 'Ir. Soekarno membacakan teks proklamasi pada 17 Agustus 1945.' },
      { q: 'Pulau terbesar di Indonesia adalah...', options: ['Jawa', 'Sumatera', 'Kalimantan', 'Papua'], answer: 2, explain: 'Kalimantan adalah pulau terbesar di Indonesia.' },
      { q: 'Candi Borobudur terletak di provinsi...', options: ['Jawa Timur', 'Jawa Tengah', 'Jawa Barat', 'DI Yogyakarta'], answer: 1, explain: 'Candi Borobudur terletak di Magelang, Jawa Tengah.' },
      { q: 'Rumah adat Gadang berasal dari...', options: ['Sumatera Barat', 'Sumatera Utara', 'Riau', 'Jambi'], answer: 0, explain: 'Rumah Gadang adalah rumah adat suku Minangkabau, Sumatera Barat.' },
      { q: 'Alat musik angklung berasal dari daerah...', options: ['Jawa Tengah', 'Jawa Barat', 'Jawa Timur', 'Bali'], answer: 1, explain: 'Angklung berasal dari Jawa Barat (suku Sunda).' },
      { q: 'Lagu Indonesia Raya diciptakan oleh...', options: ['W.R. Supratman', 'Ismail Marzuki', 'Kusbini', 'Ibu Sud'], answer: 0, explain: 'Wage Rudolf Supratman menciptakan lagu Indonesia Raya.' },
      { q: 'Tari Saman berasal dari daerah...', options: ['Aceh', 'Bali', 'Jawa Tengah', 'Papua'], answer: 0, explain: 'Tari Saman berasal dari Aceh.' },
      { q: 'Kerajaan Majapahit terletak di...', options: ['Jawa Barat', 'Jawa Tengah', 'Jawa Timur', 'Sumatera'], answer: 2, explain: 'Kerajaan Majapahit berpusat di Jawa Timur (Trowulan).' },
      { q: 'Gunung tertinggi di Indonesia adalah...', options: ['Gunung Merapi', 'Gunung Semeru', 'Puncak Jaya', 'Gunung Rinjani'], answer: 2, explain: 'Puncak Jaya (Carstensz) di Papua adalah gunung tertinggi di Indonesia.' },
      { q: 'Hari Kemerdekaan Indonesia diperingati pada tanggal...', options: ['17 Agustus', '1 Juni', '28 Oktober', '10 November'], answer: 0, explain: 'Indonesia merdeka pada 17 Agustus 1945.' }
    ]
  },
  {
    id: 'bindo',
    name: 'B. Indonesia',
    icon: '📖',
    gradient: 'linear-gradient(135deg, #fa709a, #fee140)',
    questions: [
      { q: 'Sinonim kata "pintar" adalah...', options: ['Bodoh', 'Cerdas', 'Malas', 'Rajin'], answer: 1, explain: 'Sinonim = persamaan kata. Pintar = cerdas.' },
      { q: 'Antonim kata "tinggi" adalah...', options: ['Besar', 'Panjang', 'Rendah', 'Kecil'], answer: 2, explain: 'Antonim = lawan kata. Tinggi ↔ rendah.' },
      { q: 'Kata tanya untuk menanyakan tempat adalah...', options: ['Siapa', 'Kapan', 'Di mana', 'Mengapa'], answer: 2, explain: '"Di mana" digunakan untuk menanyakan tempat.' },
      { q: 'Kalimat utama dalam sebuah paragraf biasanya terletak di...', options: ['Awal paragraf', 'Tengah paragraf', 'Akhir paragraf', 'Semua bagian'], answer: 0, explain: 'Kalimat utama umumnya berada di awal paragraf (paragraf deduktif).' },
      { q: 'Puisi lama yang terdiri dari 4 baris disebut...', options: ['Pantun', 'Syair', 'Gurindam', 'Karmina'], answer: 0, explain: 'Pantun memiliki 4 baris dengan rima a-b-a-b.' },
      { q: 'Tokoh utama dalam cerita disebut...', options: ['Antagonis', 'Protagonis', 'Tritagonis', 'Figuran'], answer: 1, explain: 'Protagonis adalah tokoh utama dalam cerita.' },
      { q: 'Kata "tebal" dalam kalimat "Buku itu tebal" termasuk...', options: ['Kata kerja', 'Kata sifat', 'Kata benda', 'Kata keterangan'], answer: 1, explain: '"Tebal" adalah kata sifat karena menjelaskan keadaan buku.' },
      { q: 'Kalimat perintah disebut juga kalimat...', options: ['Berita', 'Tanya', 'Imperatif', 'Seru'], answer: 2, explain: 'Kalimat perintah disebut kalimat imperatif.' },
      { q: 'Kata baku dari "nggak" adalah...', options: ['Enggak', 'Tidak', 'Tak', 'Bukan'], answer: 1, explain: 'Kata baku dari "nggak" adalah "tidak".' },
      { q: 'Kalimat "Adik makan nasi" memiliki pola...', options: ['S-P', 'S-P-O', 'P-O', 'S-O'], answer: 1, explain: 'Adik = Subjek, makan = Predikat, nasi = Objek. Jadi S-P-O.' }
    ]
  },
  {
    id: 'ppkn',
    name: 'PPKn',
    icon: '🇮🇩',
    gradient: 'linear-gradient(135deg, #f7971e, #ffd200)',
    questions: [
      { q: 'Lambang negara Indonesia adalah...', options: ['Garuda Pancasila', 'Bendera Merah Putih', 'Burung Elang', 'Pohon Beringin'], answer: 0, explain: 'Lambang negara Indonesia adalah Garuda Pancasila.' },
      { q: 'Jumlah sila dalam Pancasila adalah...', options: ['3', '4', '5', '6'], answer: 2, explain: 'Pancasila terdiri dari 5 sila.' },
      { q: 'Sila ketiga Pancasila berbunyi...', options: ['Ketuhanan Yang Maha Esa', 'Kemanusiaan yang Adil dan Beradab', 'Persatuan Indonesia', 'Keadilan Sosial bagi Seluruh Rakyat Indonesia'], answer: 2, explain: 'Sila ke-3: Persatuan Indonesia.' },
      { q: 'Semboyan bangsa Indonesia adalah...', options: ['Tut Wuri Handayani', 'Bhinneka Tunggal Ika', 'Garuda Pancasila', 'Merdeka'], answer: 1, explain: 'Bhinneka Tunggal Ika = berbeda-beda tetapi tetap satu.' },
      { q: 'Warna bendera Indonesia adalah...', options: ['Merah Putih', 'Putih Merah', 'Merah Biru', 'Biru Putih'], answer: 0, explain: 'Bendera Indonesia berwarna merah (atas) dan putih (bawah).' },
      { q: 'Hari Kemerdekaan Indonesia diperingati pada tanggal...', options: ['17 Agustus 1945', '1 Juni 1945', '28 Oktober 1928', '10 November 1945'], answer: 0, explain: 'Indonesia merdeka pada 17 Agustus 1945.' },
      { q: 'Kegiatan gotong royong mencerminkan sila ke...', options: ['1', '2', '3', '4'], answer: 2, explain: 'Gotong royong mencerminkan sila ke-3: Persatuan Indonesia.' },
      { q: 'Musyawarah untuk mufakat mencerminkan sila ke...', options: ['2', '3', '4', '5'], answer: 2, explain: 'Musyawarah mencerminkan sila ke-4: Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan.' },
      { q: 'Hak dan kewajiban harus dilaksanakan secara...', options: ['Sendiri-sendiri', 'Seimbang', 'Bergantian', 'Acak'], answer: 1, explain: 'Hak dan kewajiban harus dilaksanakan secara seimbang.' },
      { q: 'Anggota keluarga yang paling kecil disebut...', options: ['Ayah', 'Ibu', 'Anak', 'Kakek'], answer: 2, explain: 'Anak adalah anggota keluarga yang paling kecil.' }
    ]
  }
];