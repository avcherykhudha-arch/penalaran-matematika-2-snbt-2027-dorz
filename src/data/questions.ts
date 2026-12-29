import type { Question, StimulusGroup } from '../types';

export const COVER_QUOTES = {
  header:
    'Matematika memang penuh variabel, tetapi masa depanmu jangan penuh ketidakpastian.',
  footer:
    'Lebih baik pusing latihan sekarang daripada pusing lihat pengumuman nanti.',
};

export const RESULTS_QUOTES = {
  header:
    'Skor hari ini bukan takdir permanen, cuma checkpoint sebelum kamu naik level lagi.',
  footer:
    'Salah di latihan itu investasi paling murah; salah di hari H itu yang bikin susah tidur.',
};

export const STIMULUS_GROUPS: StimulusGroup[] = [
  {
    id: 'teks-1',
    code: 'TEKS 1',
    title: 'Penukaran Valuta Asing & Perjalanan Lintas Negara',
    topic: 'Aljabar & Komposisi Fungsi',
    questionIds: [1, 2, 3, 4],
    stimulusType: 'Teks Bacaan',
    paragraphs: [
      'Nilai tukar pound sterling Inggris (GBP) ke euro (EUR) adalah $1\\text{ GBP} = 1{,}6\\text{ EUR}$ dengan biaya transaksi sebesar $5\\text{ GBP}$ untuk setiap kali transaksi penukaran. Sementara itu, nilai tukar euro (EUR) ke rupiah Indonesia (IDR) adalah $1\\text{ EUR} = \\text{Rp}16.000{,}00$ dengan biaya transaksi sebesar $4\\text{ EUR}$ untuk setiap kali transaksi penukaran.',
      'Seorang peneliti asal Inggris berkunjung ke Jerman untuk menghadiri konferensi ilmiah, kemudian melanjutkan perjalanan ke Indonesia sebagai wisatawan dengan membawa uang sebesar $1.200\\text{ GBP}$. (Catatan: biaya transaksi selalu dipotong langsung dari mata uang yang hendak ditukarkan sebelum dikalikan kurs.)',
    ],
    headerQuote:
      'Jangan takut angka, takutlah kalau waktu habis sebelum menemukan pola.',
    footerQuote:
      'Kurs bisa naik turun tiap detik, tapi fokusmu jangan ikut fluktuatif ya.',
  },
  {
    id: 'teks-2',
    code: 'TEKS 2',
    title: 'Proyeksi Bayangan Lampu & Kesebangunan Bidang',
    topic: 'Kesebangunan & Pythagoras',
    questionIds: [5, 6, 7, 8],
    stimulusType: 'Teks & Diagram Geometri',
    paragraphs: [
      'Titik $P$ dan $Q$ terletak pada dua ujung suatu sekat vertikal tetap yang sejajar dengan garis $g$ (dinding/tiang vertikal tempat lampu terpasang) dan tegak lurus dengan lantai. Panjang sekat $PQ$ adalah $3\\text{ meter}$. Lampu $S$ terletak pada garis $g$, sehingga bayangan titik $P$ dan $Q$, yaitu $P\'$ dan $Q\'$, jatuh tepat pada lantai.',
      'Berdasarkan gambar di bawah, diketahui $t = 2\\text{ meter}$, $x = 6\\text{ meter}$, dan jarak titik bayangan $P\'$ ke garis $g$ adalah $12\\text{ meter}$.',
    ],
    diagram: 'lamp-shadow',
    diagramCaption:
      'Ilustrasi posisi Lampu S pada garis g, sekat PQ (3 m), serta bayangan P\' dan Q\' di lantai.',
    headerQuote:
      'Bayangan aja punya aturan kesebangunan yang jelas, masa rencana belajarmu masih buram?',
    footerQuote:
      'Kalau segitiga bisa sebangun, kamu sama kampus impian juga pasti bisa sejalan.',
  },
  {
    id: 'teks-3',
    code: 'TEKS 3',
    title: 'Peta Jaringan Jalan & Jalan Tol Melingkar',
    topic: 'Geometri Koordinat & Busur',
    questionIds: [9, 10, 11, 12],
    stimulusType: 'Teks & Peta Grid',
    paragraphs: [
      'Gambar di bawah adalah peta suatu kawasan yang memuat kota $K$, kota $L$, kota $M$, kota $N$, kota $O$, dan kota $P$ yang terletak pada titik-titik sudut petak persegi berukuran sama. Jarak kota $M$ dan kota $P$ adalah $120\\text{ km}$.',
      'Jalur melingkar yang menghubungkan kota $K$ dan kota $L$, serta jalur melingkar yang menghubungkan kota $K$ dan kota $N$, masing-masing berbentuk setengah lingkaran dan merupakan jalan tol. Adapun jalur lainnya ($LM$, $MP$, $PO$, $NO$, dan $NP$) merupakan jalan raya lurus.',
    ],
    diagram: 'city-map',
    diagramCaption:
      'Peta petak 6 × 6 kawasan kota K–P. Garis biru solid menunjukkan jalan tol setengah lingkaran; garis gelap menunjukkan jalan raya lurus.',
    headerQuote:
      'Rute terpendek di peta sering bukan yang kelihatan keren, tapi yang paling rajin dihitung.',
    footerQuote:
      'Hidup mirip soal jarak di peta: jalan tol belum tentu lebih cepat kalau muternya kejauhan.',
  },
  {
    id: 'teks-4',
    code: 'TEKS 4',
    title: 'Sinkronisasi Putaran Roda Lokomotif',
    topic: 'Rasio, KPK & Rotasi Roda',
    questionIds: [13, 14, 15, 16],
    stimulusType: 'Teks & Diagram Lokomotif',
    paragraphs: [
      'Suatu lokomotif pengangkut bergerak ke arah kanan di atas rel lurus dan memiliki $4$ pasang roda. Dua pasang roda, yaitu pasangan roda I dan pasangan roda II, mempunyai radius yang sama, yaitu $R_1 = R_2$. Radius pasangan roda III adalah $R_3$ dan radius pasangan roda IV adalah $R_4$.',
      'Pada posisi awal, titik $P$ pada roda I, titik $Q$ pada roda III, dan titik $R$ pada roda IV tepat berada di posisi paling bawah menyentuh permukaan rel.',
    ],
    diagram: 'locomotive-wheels',
    diagramCaption:
      'Skema 4 pasang roda lokomotif bergerak ke kanan dengan titik kontak awal P, Q, dan R di bagian bawah.',
    headerQuote:
      'Roda kecil berputar lebih cepat dari roda besar; santai, konsistensi jauh lebih penting daripada ukuran.',
    footerQuote:
      'Bahkan titik P, Q, dan R aja bisa ketemu bareng lagi—tinggal kamu cari KPK-nya dengan sabar.',
  },
  {
    id: 'teks-5',
    code: 'TEKS 5',
    title: 'Pemasangan Ubin Lantai Gudang Penyimpanan',
    topic: 'Aritmetika Sosial & Pengukuran',
    questionIds: [17, 18, 19, 20],
    stimulusType: 'Teks Bacaan & Tabel Interaktif',
    paragraphs: [
      'Lantai suatu gudang penyimpanan yang berbentuk persegi panjang dengan ukuran $8{,}5\\text{ m} \\times 8\\text{ m}$ akan dipasang ubin berbentuk persegi berukuran $80\\text{ cm} \\times 80\\text{ cm}$ (pemotongan dan penyambungan sisa potongan ubin diperbolehkan).',
      'Satu dus ubin berisi $10$ buah ubin dan dijual dengan harga $\\text{Rp}480.000{,}00$ serta tidak dapat dibeli satuan. Diketahui pula bahwa rata-rata waktu yang dibutuhkan untuk menutupi $4\\text{ m}^2$ lantai dengan ubin adalah $15\\text{ menit}$.',
    ],
    headerQuote:
      'Ubin aja harus dipasang rapi tanpa sisa boros, apalagi jam belajar sebelum SNBT 2027.',
    footerQuote:
      'Yang penting bukan secepat kilat asal nebak, tapi tepat hitung sampai ke satuan terkecil.',
  },
];

export const QUESTIONS: Question[] = [
  // ===================== TEKS 1 (Soal 1–4) =====================
  {
    id: 1,
    groupId: 'teks-1',
    topic: 'Aljabar & Komposisi Fungsi',
    subtopic: 'Pemodelan Linear Satu Tahap',
    format: 'multiple-choice',
    prompt:
      'Jika $x\\text{ GBP}$ ditukar ke EUR oleh peneliti tersebut, uang EUR hasil penukaran adalah ...',
    options: [
      { key: 'A', label: '$1{,}6x - 8$' },
      { key: 'B', label: '$1{,}6x - 5$' },
      { key: 'C', label: '$1{,}6x$' },
      { key: 'D', label: '$1{,}6x - 4$' },
      { key: 'E', label: '$2{,}0x - 8$' },
    ],
    correctAnswer: 'A',
    formalExplanation: [
      {
        title: 'Identifikasi Variabel & Biaya',
        content:
          'Uang awal yang dibawa untuk ditukar adalah $x\\text{ GBP}$. Biaya transaksi sebesar $5\\text{ GBP}$ dipotong langsung dari jumlah awal sehingga uang GBP bersih yang dikonversi adalah $(x - 5)\\text{ GBP}$.',
      },
      {
        title: 'Konversi Menggunakan Kurs',
        content:
          'Karena $1\\text{ GBP} = 1{,}6\\text{ EUR}$, maka hasil penukaran dalam EUR adalah:\n$$f(x) = 1{,}6(x - 5) = 1{,}6x - 8$$',
      },
    ],
    formalConclusion: 'Jadi, uang EUR hasil penukaran adalah $1{,}6x - 8$.',
    quickExplanation: [
      'Ingat aturan baku penukaran: biaya admin selalu memotong uang SEBELUM dikalikan kurs.',
      'Potong $5\\text{ GBP}$ dulu $\\rightarrow (x - 5)$, baru kalikan $1{,}6$.',
      'Konstanta negatifnya pasti $5 \\times 1{,}6 = 8$, sehingga langsung terlihat opsi A ($1{,}6x - 8$) tanpa perlu ragu.',
    ],
    quickTrapNote:
      'Jebakan klasik adalah opsi B ($1{,}6x - 5$) karena lupa mengalikan biaya $5\\text{ GBP}$ dengan kurs $1{,}6$.',
    irtA: 1.05,
    irtB: -1.15,
  },
  {
    id: 2,
    groupId: 'teks-1',
    topic: 'Aljabar & Komposisi Fungsi',
    subtopic: 'Pemodelan Linear Tahap Kedua',
    format: 'multiple-choice',
    prompt:
      'Selama perjalanan konferensi di Jerman ternyata seluruh pengeluarannya ditanggung pihak penyelenggara, sehingga uang euro yang telah ditukarkannya tetap utuh. Jika $y\\text{ EUR}$ yang dimiliki peneliti tersebut ditukar ke IDR, uang IDR hasil penukarannya adalah ...',
    options: [
      { key: 'A', label: '$16.000y$' },
      { key: 'B', label: '$16.000y - 4$' },
      { key: 'C', label: '$16.000y - 64.000$' },
      { key: 'D', label: '$16.000y - 80.000$' },
      { key: 'E', label: '$16.000y - 16.000$' },
    ],
    correctAnswer: 'C',
    formalExplanation: [
      {
        title: 'Potong Biaya Transaksi EUR ke IDR',
        content:
          'Uang yang hendak ditukar sebesar $y\\text{ EUR}$. Setiap penukaran EUR ke IDR dikenai biaya $4\\text{ EUR}$, sehingga sisa euro yang benar-benar dikonversi adalah $(y - 4)\\text{ EUR}$.',
      },
      {
        title: 'Kalikan dengan Kurs Rupiah',
        content:
          'Dengan kurs $1\\text{ EUR} = \\text{Rp}16.000{,}00$, diperoleh fungsi:\n$$g(y) = 16.000(y - 4) = 16.000y - 64.000$$',
      },
    ],
    formalConclusion: 'Jadi, uang IDR hasil penukaran adalah $16.000y - 64.000$.',
    quickExplanation: [
      'Gunakan pola yang sama persis dengan nomor 1: kurangi biaya $4\\text{ EUR}$ terlebih dahulu.',
      'Kalikan biaya dengan kurs: $4 \\times 16.000 = 64.000$.',
      'Satu-satunya opsi dengan pengurang $64.000$ adalah C.',
    ],
    quickTrapNote:
      'Jangan tertukar biaya $5\\text{ GBP}$ (opsi D: $5 \\times 16.000 = 80.000$) dengan biaya $4\\text{ EUR}$.',
    irtA: 1.0,
    irtB: -1.0,
  },
  {
    id: 3,
    groupId: 'teks-1',
    topic: 'Aljabar & Komposisi Fungsi',
    subtopic: 'Komposisi Dua Fungsi Linear',
    format: 'multiple-choice',
    prompt:
      'Jika $x\\text{ GBP}$ ditukar ke EUR kemudian langsung ditukarkan ke IDR, uang rupiah yang dimiliki peneliti tersebut adalah ...',
    options: [
      { key: 'A', label: '$25.600x - 64.000$' },
      { key: 'B', label: '$25.600x - 128.000$' },
      { key: 'C', label: '$25.600x - 192.000$' },
      { key: 'D', label: '$25.600x - 144.000$' },
      { key: 'E', label: '$16.000x - 192.000$' },
    ],
    correctAnswer: 'C',
    formalExplanation: [
      {
        title: 'Gunakan Komposisi Fungsi',
        content:
          'Dari soal 1 dan 2, kita memiliki $f(x) = 1{,}6x - 8$ dan $g(y) = 16.000y - 64.000$. Penukaran berurutan dinyatakan oleh komposisi $(g \\circ f)(x) = g(f(x))$.',
      },
      {
        title: 'Substitusi & Sederhanakan',
        content:
          '$$g(f(x)) = 16.000(1{,}6x - 8) - 64.000$$\n$$= 25.600x - 128.000 - 64.000$$\n$$= 25.600x - 192.000$$',
      },
    ],
    formalConclusion: 'Jadi, uang rupiah yang diterima adalah $25.600x - 192.000$.',
    quickExplanation: [
      'Koefisien $x$: $1{,}6 \\times 16.000 = 25.600$ (eliminasi opsi E).',
      'Total potongan dalam bentuk EUR = $(5 \\times 1{,}6) + 4 = 8 + 4 = 12\\text{ EUR}$.',
      'Ubah $12\\text{ EUR}$ ke rupiah: $12 \\times 16.000 = 192.000$. Langsung pilih C!',
    ],
    quickTrapNote:
      'Kesalahan tersering adalah menjumlahkan $5 + 4 = 9$ tanpa mengalikan $5$ dengan kurs $1{,}6$ (opsi D).',
    irtA: 1.25,
    irtB: -0.2,
  },
  {
    id: 4,
    groupId: 'teks-1',
    topic: 'Aljabar & Komposisi Fungsi',
    subtopic: 'Evaluasi Transaksi Bertahap',
    format: 'multiple-choice',
    prompt:
      'Semua uang GBP yang dimiliki peneliti ditukar ke EUR, dan selama di Jerman ia menghabiskan $600\\text{ EUR}$. Jika ia menukarkan sisa uang EUR tersebut ke rupiah, uang yang dimiliki ketika tiba di Indonesia ada sebanyak ...',
    options: [
      { key: 'A', label: '$\\text{Rp}20.800.000{,}00$' },
      { key: 'B', label: '$\\text{Rp}20.928.000{,}00$' },
      { key: 'C', label: '$\\text{Rp}20.992.000{,}00$' },
      { key: 'D', label: '$\\text{Rp}21.056.000{,}00$' },
      { key: 'E', label: '$\\text{Rp}21.120.000{,}00$' },
    ],
    correctAnswer: 'B',
    formalExplanation: [
      {
        title: 'Tahap 1: Konversi 1.200 GBP ke EUR',
        content:
          '$$y_{\\text{awal}} = 1{,}6(1.200 - 5) = 1{,}6 \\times 1.195 = 1.912\\text{ EUR}$$',
      },
      {
        title: 'Tahap 2: Kurangi Pengeluaran di Jerman',
        content:
          '$$y_{\\text{sisa}} = 1.912 - 600 = 1.312\\text{ EUR}$$',
      },
      {
        title: 'Tahap 3: Konversi Sisa EUR ke Rupiah',
        content:
          '$$\\text{IDR} = 16.000(1.312 - 4) = 16.000 \\times 1.308 = \\text{Rp}20.928.000{,}00$$',
      },
    ],
    formalConclusion: 'Jadi, uang rupiah yang dimiliki peneliti adalah $\\text{Rp}20.928.000{,}00$.',
    quickExplanation: [
      'Pakai digit ribuan saja agar ringan: $1{,}6 \\times 1.195 = 1.920 - 8 = 1.912\\text{ EUR}$.',
      'Sisa bersih yang dikalikan $16.000$: $1.912 - 600 - 4 = 1.308$.',
      'Cek 2 digit sebelum nol: $8 \\times 6 = 48 \\rightarrow$ akhiran bukan nol adalah **8.000** $\\rightarrow$ Rp20.928.000,00 (B)!',
    ],
    quickTrapNote:
      'Jangan lupa biaya kedua ($4\\text{ EUR}$); jika terlewat, kamu akan terjebak di opsi C ($20.992.000$).',
    irtA: 1.35,
    irtB: 0.25,
  },

  // ===================== TEKS 2 (Soal 5–8) =====================
  {
    id: 5,
    groupId: 'teks-2',
    topic: 'Kesebangunan & Pythagoras',
    subtopic: 'Persamaan Kesebangunan Dua Sinar',
    format: 'multiple-choice',
    prompt: 'Jarak Lampu $S$ ke lantai (dinding alas) adalah ... meter.',
    options: [
      { key: 'A', label: '$6$' },
      { key: 'B', label: '$7{,}5$' },
      { key: 'C', label: '$9$' },
      { key: 'D', label: '$10{,}5$' },
      { key: 'E', label: '$12$' },
    ],
    correctAnswer: 'C',
    formalExplanation: [
      {
        title: 'Tetapkan Variabel Geometri',
        content:
          'Misalkan tinggi Lampu $S$ dari lantai adalah $h$ meter, tinggi titik $Q$ dari lantai adalah $a$ meter, sehingga tinggi titik $P$ adalah $(a + 3)$ meter. Jarak horizontal sekat $PQ$ ke garis $g$ adalah $x - t = 6 - 2 = 4\\text{ meter}$.',
      },
      {
        title: 'Terapkan Kesebangunan pada Sinar $SQQ\'$',
        content:
          '$$\\frac{h}{x} = \\frac{a}{t} \\implies \\frac{h}{6} = \\frac{a}{2} \\implies a = \\frac{h}{3}$$',
      },
      {
        title: 'Terapkan Kesebangunan pada Sinar $SPP\'$',
        content:
          'Jarak horizontal sekat ke bayangan $P\'$ adalah $12 - 4 = 8\\text{ meter}$, maka:\n$$\\frac{h}{12} = \\frac{a + 3}{8}$$',
      },
      {
        title: 'Substitusi & Selesaikan',
        content:
          '$$\\frac{h}{12} = \\frac{\\frac{h}{3} + 3}{8} \\implies 8h = 12\\left(\\frac{h}{3} + 3\\right) = 4h + 36$$\n$$4h = 36 \\implies h = 9\\text{ meter}$$',
      },
    ],
    formalConclusion: 'Jadi, jarak Lampu $S$ ke lantai adalah $9\\text{ meter}$.',
    quickExplanation: [
      'Cek rasio jarak horizontal $PQ$ terhadap $g$ dan $Q\'$: $4 : 2 = 2 : 1$, jadi $a = \\frac{1}{3}h$ (sepertiga tinggi lampu).',
      'Untuk sinar atas, jarak horizontal $P\'$ ke $PQ$ adalah $8$ dari total $12$ ($\\frac{2}{3}$ bagian).',
      'Berarti selisih tinggi $a + 3 = \\frac{2}{3}h$. Karena $a = \\frac{1}{3}h$, maka $\\frac{1}{3}h = 3 \\implies h = 9$ meter!',
    ],
    quickTrapNote:
      'Hati-hati: $12\\text{ m}$ (opsi E) adalah jarak horizontal ke $P\'$, bukan tinggi Lampu $S$.',
    irtA: 1.45,
    irtB: 0.7,
  },
  {
    id: 6,
    groupId: 'teks-2',
    topic: 'Kesebangunan & Pythagoras',
    subtopic: 'Panjang Segmen Bayangan',
    format: 'multiple-choice',
    prompt:
      'Panjang bayangan sekat $PQ$ dapat dihitung dengan menentukan jarak $P\'$ ke $Q\'$. Panjang $P\'Q\'$ adalah ... meter.',
    options: [
      { key: 'A', label: '$4$' },
      { key: 'B', label: '$5$' },
      { key: 'C', label: '$6$' },
      { key: 'D', label: '$8$' },
      { key: 'E', label: '$10$' },
    ],
    correctAnswer: 'C',
    formalExplanation: [
      {
        title: 'Baca Posisi Titik Bayangan pada Sumbu Horizontal',
        content:
          'Dari stimulus diketahui jarak titik $Q\'$ ke garis $g$ adalah $x = 6\\text{ meter}$, sedangkan jarak titik $P\'$ ke garis $g$ adalah $12\\text{ meter}$.',
      },
      {
        title: 'Hitung Selisih Jarak',
        content:
          'Karena garis $g$, titik $Q\'$, dan titik $P\'$ segaris pada lantai secara berurutan:\n$$P\'Q\' = 12 - 6 = 6\\text{ meter}$$',
      },
    ],
    formalConclusion: 'Jadi, panjang bayangan $P\'Q\'$ adalah $6\\text{ meter}$.',
    quickExplanation: [
      'Cukup kurangkan jarak terjauh dengan jarak terdekat ke garis $g$: $12 - 6 = 6$ meter.',
      'Tidak perlu memakai hasil nomor 5 sama sekali—soal ini adalah poin gratis kalau jeli membaca stimulus!',
    ],
    quickTrapNote:
      'Jangan keliru mengurangkan dengan $t = 2$ (jarak sekat ke $Q\'$), yang menghasilkan $10$ (opsi E).',
    irtA: 0.9,
    irtB: -1.35,
  },
  {
    id: 7,
    groupId: 'teks-2',
    topic: 'Kesebangunan & Pythagoras',
    subtopic: 'Transformasi Rotasi & Proyeksi',
    format: 'multiple-choice',
    prompt:
      'Jika orientasi sekat $PQ$ diputar $90^\\circ$ searah jarum jam sehingga sejajar lantai dengan posisi titik $Q$ tidak diubah, maka panjang bayangan sekat $PQ$ menjadi ... meter.',
    options: [
      { key: 'A', label: '$3$' },
      { key: 'B', label: '$4$' },
      { key: 'C', label: '$4{,}5$' },
      { key: 'D', label: '$5$' },
      { key: 'E', label: '$6$' },
    ],
    correctAnswer: 'C',
    formalExplanation: [
      {
        title: 'Tentukan Koordinat Baru Titik $P$',
        content:
          'Misalkan kaki garis $g$ adalah $(0,0)$. Dari soal 5, $S = (0, 9)$, $Q = (4, 3)$, dan $P_{\\text{awal}} = (4, 6)$. Saat $PQ$ diputar $90^\\circ$ searah jarum jam berporos di $Q$, titik $P$ berpindah sejauh $3\\text{ m}$ ke kanan menjadi $P_{\\text{baru}} = (7, 3)$.',
      },
      {
        title: 'Tentukan Bayangan Baru $P\'_{\\text{baru}}$',
        content:
          'Bayangan $Q\'$ tetap di $(6, 0)$. Dari kesebangunan sinar $S(0,9) \\rightarrow P_{\\text{baru}}(7,3) \\rightarrow P\'_{\\text{baru}}(x_P, 0)$:\n$$\\frac{9 - 3}{7} = \\frac{9 - 0}{x_P} \\implies \\frac{6}{7} = \\frac{9}{x_P} \\implies x_P = 10{,}5\\text{ meter}$$',
      },
      {
        title: 'Hitung Panjang Bayangan Baru',
        content:
          '$$P\'_{\\text{baru}}Q\' = 10{,}5 - 6 = 4{,}5\\text{ meter}$$',
      },
    ],
    formalConclusion: 'Jadi, panjang bayangan sekat $PQ$ yang baru adalah $4{,}5\\text{ meter}$.',
    quickExplanation: [
      'Pakai faktor dilatasi bayangan untuk benda horizontal sejajar lantai!',
      'Tinggi lampu $= 9\\text{ m}$, tinggi sekat baru $= 3\\text{ m}$, jadi jarak vertikal lampu ke sekat $= 9 - 3 = 6\\text{ m}$.',
      'Faktor perbesaran bayangan $= \\frac{9}{6} = 1{,}5$. Kalikan panjang sekat: $3 \\times 1{,}5 = 4{,}5$ meter!',
    ],
    quickTrapNote:
      'Karena sekat kini sejajar lantai, panjang bayangannya tidak lagi sama dengan panjang $6\\text{ m}$ saat vertikal.',
    irtA: 1.55,
    irtB: 1.25,
  },
  {
    id: 8,
    groupId: 'teks-2',
    topic: 'Kesebangunan & Pythagoras',
    subtopic: 'Jarak Sinar dengan Pythagoras',
    format: 'multiple-choice',
    prompt:
      'Jika posisi Lampu $S$ pada garis $g$ dinaikkan sehingga tingginya dari lantai menjadi $14\\text{ meter}$, maka jarak langsung dari Lampu $S$ ke titik bayangan $P\'$ yang baru adalah ... meter.',
    options: [
      { key: 'A', label: '$7\\sqrt{2}$' },
      { key: 'B', label: '$7\\sqrt{3}$' },
      { key: 'C', label: '$7\\sqrt{5}$' },
      { key: 'D', label: '$7\\sqrt{6}$' },
      { key: 'E', label: '$14\\sqrt{2}$' },
    ],
    correctAnswer: 'C',
    formalExplanation: [
      {
        title: 'Cari Posisi Bayangan $P\'$ yang Baru',
        content:
          'Sekat tetap berada di $x = 4\\text{ m}$ dengan tinggi puncak $P = 6\\text{ m}$ (dari soal 5). Lampu kini berada di $S_{\\text{baru}} = (0, 14)$. Dengan kesebangunan:\n$$\\frac{14 - 6}{4} = \\frac{14}{x_{P\'}} \\implies \\frac{8}{4} = \\frac{14}{x_{P\'}} \\implies x_{P\'} = 7\\text{ meter}$$',
      },
      {
        title: 'Hitung Jarak Langsung dengan Pythagoras',
        content:
          'Segitiga siku-siku dibentuk oleh tinggi $14\\text{ m}$ dan alas $7\\text{ m}$:\n$$SP\' = \\sqrt{14^2 + 7^2} = \\sqrt{(7 \\cdot 2)^2 + (7 \\cdot 1)^2} = 7\\sqrt{4 + 1} = 7\\sqrt{5}\\text{ meter}$$',
      },
    ],
    formalConclusion: 'Jadi, jarak langsung lampu ke titik $P\'$ yang baru adalah $7\\sqrt{5}\\text{ meter}$.',
    quickExplanation: [
      'Saat lampu naik dari $9\\text{ m}$ ke $14\\text{ m}$, penurunan vertikal dari lampu ke puncak $P$ adalah $14 - 6 = 8\\text{ m}$ sejauh $4\\text{ m}$ (rasio turun $2 : 1$).',
      'Dari $P$ (tinggi $6\\text{ m}$) ke lantai, butuh jarak horizontal $\\frac{6}{2} = 3\\text{ m}$, sehingga $x_{P\'} = 4 + 3 = 7\\text{ m}$.',
      'Trik Pythagoras faktor persekutuan: sisi $14$ dan $7$ adalah $7 \\times (2, 1) \\implies$ sisi miring pasti $7\\sqrt{2^2 + 1^2} = 7\\sqrt{5}$!',
    ],
    quickTrapNote:
      'Jebakan terbesar adalah langsung memakai $x_{P\'} = 12\\text{ m}$ yang lama tanpa menghitung ulang bayangan akibat lampu digeser.',
    irtA: 1.5,
    irtB: 1.05,
  },

  // ===================== TEKS 3 (Soal 9–12) =====================
  {
    id: 9,
    groupId: 'teks-3',
    topic: 'Geometri Koordinat & Busur',
    subtopic: 'Skala Peta & Jarak Pythagoras',
    format: 'multiple-choice',
    prompt: 'Jarak kota $L$ dan kota $M$ adalah ... km.',
    options: [
      { key: 'A', label: '$40\\sqrt{2}$' },
      { key: 'B', label: '$40\\sqrt{3}$' },
      { key: 'C', label: '$40\\sqrt{5}$' },
      { key: 'D', label: '$80\\sqrt{2}$' },
      { key: 'E', label: '$80\\sqrt{5}$' },
    ],
    correctAnswer: 'C',
    formalExplanation: [
      {
        title: 'Tentukan Skala Setiap Petak',
        content:
          'Pada peta, kota $M$ di $(2, 1)$ dan kota $P$ di $(5, 1)$ terpisah $3$ petak mendatar. Karena jarak sebenarnya $MP = 120\\text{ km}$, maka:\n$$1\\text{ petak} = \\frac{120}{3} = 40\\text{ km}$$',
      },
      {
        title: 'Hitung Jarak $L$ ke $M$',
        content:
          'Kota $L$ di $(1, 3)$ dan kota $M$ di $(2, 1)$ memiliki selisih $\\Delta x = 1$ petak dan $\\Delta y = 2$ petak:\n$$LM = \\sqrt{1^2 + 2^2} = \\sqrt{5}\\text{ petak} = 40\\sqrt{5}\\text{ km}$$',
      },
    ],
    formalConclusion: 'Jadi, jarak kota $L$ dan kota $M$ adalah $40\\sqrt{5}\\text{ km}$.',
    quickExplanation: [
      'Ukur skala dari informasi wajib: $MP = 3$ kotak $= 120\\text{ km} \\implies 1$ kotak $= 40\\text{ km}$.',
      'Langkah dari $L$ ke $M$: $1$ ke kanan, $2$ ke bawah $\\rightarrow \\sqrt{1^2 + 2^2} = \\sqrt{5}$.',
      'Kalikan skala $40$: langsung dapat $40\\sqrt{5}$ km (C)!',
    ],
    quickTrapNote:
      'Jangan salah menghitung jarak $LM$ sebagai diagonal persegi tunggal ($\\sqrt{2}$) — tinggi vertikalnya adalah $2$ petak, bukan $1$.',
    irtA: 1.05,
    irtB: -0.9,
  },
  {
    id: 10,
    groupId: 'teks-3',
    topic: 'Geometri Koordinat & Busur',
    subtopic: 'Panjang Busur Setengah Lingkaran',
    format: 'multiple-choice',
    prompt: 'Total panjang semua jalan tol pada peta tersebut adalah ... km.',
    options: [
      { key: 'A', label: '$40\\pi(\\sqrt{5} + \\sqrt{10})$' },
      { key: 'B', label: '$20\\pi(\\sqrt{5} + \\sqrt{10})$' },
      { key: 'C', label: '$20\\pi(\\sqrt{5} + 2\\sqrt{2})$' },
      { key: 'D', label: '$10\\pi(\\sqrt{5} + \\sqrt{10})$' },
      { key: 'E', label: '$40(\\sqrt{5} + \\sqrt{10})$' },
    ],
    correctAnswer: 'B',
    formalExplanation: [
      {
        title: 'Hitung Diameter Kedua Jalan Tol',
        content:
          'Kota $K = (2, 5)$, $L = (1, 3)$, dan $N = (3, 2)$.\n- Diameter tol $KL$: $d_{KL} = \\sqrt{1^2 + 2^2} = \\sqrt{5}$ petak $= 40\\sqrt{5}\\text{ km}$.\n- Diameter tol $KN$: $d_{KN} = \\sqrt{1^2 + 3^2} = \\sqrt{10}$ petak $= 40\\sqrt{10}\\text{ km}$.',
      },
      {
        title: 'Hitung Jumlah Panjang Dua Setengah Lingkaran',
        content:
          'Panjang busur setengah lingkaran adalah $\\frac{1}{2}\\pi d$:\n$$L_{\\text{tol}} = \\frac{1}{2}\\pi(40\\sqrt{5}) + \\frac{1}{2}\\pi(40\\sqrt{10}) = 20\\pi(\\sqrt{5} + \\sqrt{10})\\text{ km}$$',
      },
    ],
    formalConclusion: 'Jadi, total panjang semua jalan tol adalah $20\\pi(\\sqrt{5} + \\sqrt{10})\\text{ km}$.',
    quickExplanation: [
      'Rumus cepat setengah lingkaran dengan diameter $d$: langsung pakai $\\frac{1}{2} \\times 40 \\times \\pi = 20\\pi$ kali jumlah akar petaknya!',
      'Cek kotak $KL$: $(1, 2) \\rightarrow \\sqrt{5}$. Cek kotak $KN$: $(1, 3) \\rightarrow \\sqrt{10}$.',
      'Gabungkan: $20\\pi(\\sqrt{5} + \\sqrt{10})$ $\\rightarrow$ langsung opsi B.',
    ],
    quickTrapNote:
      'Opsi A adalah jebakan lupa membagi dua (mengira lingkaran penuh), sedangkan opsi E lupa faktor $\\pi$.',
    irtA: 1.3,
    irtB: 0.15,
  },
  {
    id: 11,
    groupId: 'teks-3',
    topic: 'Geometri Koordinat & Busur',
    subtopic: 'Luas Segitiga pada Peta Skala',
    format: 'multiple-choice',
    prompt:
      'Luas daerah yang dikelilingi oleh jalan yang menghubungkan kota $N$ dan kota $O$, kota $N$ dan kota $P$, serta kota $O$ dan kota $P$ adalah ... $\\text{km}^2$.',
    options: [
      { key: 'A', label: '$2.400$' },
      { key: 'B', label: '$3.600$' },
      { key: 'C', label: '$4.800$' },
      { key: 'D', label: '$6.400$' },
      { key: 'E', label: '$9.600$' },
    ],
    correctAnswer: 'C',
    formalExplanation: [
      {
        title: 'Tentukan Alas dan Tinggi Segitiga $NOP$',
        content:
          'Titik $O = (5, 4)$ dan $P = (5, 1)$ berada pada garis vertikal yang sama sehingga alas $OP = 3$ petak $= 3 \\times 40 = 120\\text{ km}$.',
      },
      {
        title: 'Tentukan Jarak Tegak Lurus Titik $N$ ke $OP$',
        content:
          'Titik $N = (3, 2)$ berjarak horizontal $5 - 3 = 2$ petak dari garis $OP$, sehingga tinggi segitiga $t = 2 \\times 40 = 80\\text{ km}$.',
      },
      {
        title: 'Hitung Luas Daerah',
        content:
          '$$L = \\frac{1}{2} \\times \\text{alas} \\times \\text{tinggi} = \\frac{1}{2} \\times 120 \\times 80 = 4.800\\text{ km}^2$$',
      },
    ],
    formalConclusion: 'Jadi, luas daerah segitiga $NOP$ adalah $4.800\\text{ km}^2$.',
    quickExplanation: [
      'Hitung dalam satuan kotak dulu: $\\frac{1}{2} \\times 3 \\times 2 = 3$ kotak satuan.',
      'Ingat! Skala **luas** adalah kuadrat dari skala panjang: $40^2 = 1.600\\text{ km}^2$/kotak.',
      'Kalikan: $3 \\times 1.600 = 4.800\\text{ km}^2$ (C)!',
    ],
    quickTrapNote:
      'Jebakan klasik: mengalikan luas kotak ($3$) dengan $40$ saja, atau lupa faktor $\\frac{1}{2}$ sehingga memilih $9.600$ (E).',
    irtA: 1.2,
    irtB: -0.25,
  },
  {
    id: 12,
    groupId: 'teks-3',
    topic: 'Geometri Koordinat & Busur',
    subtopic: 'Optimasi Rute Terpendek Graf',
    format: 'multiple-choice',
    prompt:
      'Jika Dina berangkat dari kota $L$ menuju kota $O$ melalui jaringan jalan yang tersedia pada peta, jarak terpendek yang ditempuh Dina adalah ... km.',
    options: [
      { key: 'A', label: '$40(6 + \\sqrt{5})$' },
      { key: 'B', label: '$40(\\sqrt{5} + \\sqrt{10} + 2\\sqrt{2})$' },
      { key: 'C', label: '$20(\\pi\\sqrt{5} + \\pi\\sqrt{10} + 4\\sqrt{2})$' },
      { key: 'D', label: '$40(3 + 2\\sqrt{5} + 2\\sqrt{2})$' },
      { key: 'E', label: '$20\\pi(\\sqrt{5} + \\sqrt{10})$' },
    ],
    correctAnswer: 'A',
    formalExplanation: [
      {
        title: 'Bandingkan Seluruh Rute Legal dari $L$ ke $O$',
        content:
          'Perhatikan pada peta tidak terdapat jalan langsung antara $L$ dan $N$. Rute yang tersedia dari $L$ ke $O$ adalah:\n1. **Rute bawah ($L \\rightarrow M \\rightarrow P \\rightarrow O$):** $40\\sqrt{5} + 120 + 120 = 40(6 + \\sqrt{5}) \\approx 329{,}4\\text{ km}$.\n2. **Rute tol atas ($L \\rightarrow K \\rightarrow N \\rightarrow O$):** $20\\pi\\sqrt{5} + 20\\pi\\sqrt{10} + 80\\sqrt{2} = 20(\\pi\\sqrt{5} + \\pi\\sqrt{10} + 4\\sqrt{2}) \\approx 452{,}3\\text{ km}$.\n3. **Rute memutar ($L \\rightarrow M \\rightarrow P \\rightarrow N \\rightarrow O$):** $40\\sqrt{5} + 120 + 40\\sqrt{5} + 80\\sqrt{2} = 40(3 + 2\\sqrt{5} + 2\\sqrt{2}) \\approx 412{,}0\\text{ km}$.',
      },
      {
        title: 'Pilih Nilai Minimum',
        content:
          'Karena $329{,}4 < 412{,}0 < 452{,}3$, maka rute terpendek adalah melalui $L \\rightarrow M \\rightarrow P \\rightarrow O$ sejauh $40(6 + \\sqrt{5})\\text{ km}$.',
      },
    ],
    formalConclusion: 'Jadi, jarak terpendek yang ditempuh Dina adalah $40(6 + \\sqrt{5})\\text{ km}$.',
    quickExplanation: [
      'Aproksimasi cepat: $\\sqrt{5} \\approx 2{,}24$, $\\sqrt{10} \\approx 3{,}16$, $\\sqrt{2} \\approx 1{,}41$, $\\pi \\approx 3{,}14$.',
      'Jalan tol melengkung selalu $\\frac{\\pi}{2} \\approx 1{,}57$ kali lebih panjang dari garis lurusnya! Jadi rute tol ($L\\text{-}K\\text{-}N\\text{-}O$) pasti membengkak sekitar $452$ km.',
      'Rute $L\\text{-}M\\text{-}P\\text{-}O$ sangat efisien: $40(6 + 2{,}24) \\approx 329$ km. Opsi B terlihat mirip ($329{,}1$), tapi itu **ilegal** karena garis lurus memotong di luar jalan tol setengah lingkaran!',
    ],
    quickTrapNote:
      'Awas opsi B ($40(\\sqrt{5} + \\sqrt{10} + 2\\sqrt{2})$): banyak peserta tertipu karena menarik garis lurus dari $L$ ke $K$ ke $N$, padahal ruas itu berupa busur setengah lingkaran.',
    irtA: 1.65,
    irtB: 1.45,
  },

  // ===================== TEKS 4 (Soal 13–16) =====================
  {
    id: 13,
    groupId: 'teks-4',
    topic: 'Rasio, KPK & Rotasi Roda',
    subtopic: 'Perbandingan Berbalik Nilai',
    format: 'multiple-choice',
    prompt:
      'Jika $R_1 : R_3 = 5 : 3$, perbandingan banyak putaran roda I dan roda III dalam menempuh jarak yang sama adalah ...',
    options: [
      { key: 'A', label: '$5 : 3$' },
      { key: 'B', label: '$3 : 5$' },
      { key: 'C', label: '$25 : 9$' },
      { key: 'D', label: '$9 : 25$' },
      { key: 'E', label: '$3 : 2$' },
    ],
    correctAnswer: 'B',
    formalExplanation: [
      {
        title: 'Gunakan Kesamaan Jarak Tempuh',
        content:
          'Saat lokomotif melaju sejauh $s$, kedua roda menempuh lintasan yang sama:\n$$s = n_1 \\cdot 2\\pi R_1 = n_3 \\cdot 2\\pi R_3$$',
      },
      {
        title: 'Bandingkan Banyak Putaran',
        content:
          '$$\\frac{n_1}{n_3} = \\frac{R_3}{R_1} = \\frac{3}{5}$$',
      },
    ],
    formalConclusion: 'Jadi, perbandingan banyak putaran roda I dan roda III adalah $3 : 5$.',
    quickExplanation: [
      'Pakai logika instan: roda lebih **besar** pasti berputar lebih **sedikit**.',
      'Rasio jari-jari $5 : 3 \\implies$ cukup dibalik menjadi rasio putaran $3 : 5$ (B)!',
    ],
    quickTrapNote:
      'Jangan terkecoh opsi A ($5 : 3$) atau mengkuadratkan rasio (opsi C dan D) karena yang dibandingkan adalah keliling, bukan luas.',
    irtA: 1.1,
    irtB: -1.1,
  },
  {
    id: 14,
    groupId: 'teks-4',
    topic: 'Rasio, KPK & Rotasi Roda',
    subtopic: 'Sinkronisasi Dua Roda (KPK)',
    format: 'multiple-choice',
    prompt:
      'Jika $R_1 : R_3 = 9 : 4$, titik $P$ dan titik $Q$ akan kembali bersama-sama berada pada titik terbawah hanya ketika ...',
    options: [
      { key: 'A', label: 'Roda I berputar $9$ kali atau kelipatannya' },
      { key: 'B', label: 'Roda III berputar $4$ kali atau kelipatannya' },
      { key: 'C', label: 'Roda I berputar $4$ kali atau kelipatannya' },
      { key: 'D', label: 'Roda III berputar $13$ kali atau kelipatannya' },
      { key: 'E', label: 'Roda I berputar $13$ kali atau kelipatannya' },
    ],
    correctAnswer: 'C',
    formalExplanation: [
      {
        title: 'Tulis Rasio Putaran Kedua Roda',
        content:
          'Karena banyak putaran berbanding terbalik dengan radius:\n$$n_1 : n_3 = R_3 : R_1 = 4 : 9$$',
      },
      {
        title: 'Syarat Kembali Bersamaan di Bawah',
        content:
          'Kedua titik kembali di posisi awal jika $n_1$ dan $n_3$ keduanya merupakan bilangan bulat positif. Karena $\\gcd(4, 9) = 1$, solusi bulat terkecilnya adalah $n_1 = 4$ putaran dan $n_3 = 9$ putaran (atau kelipatan bulatnya: $n_1 = 4k$, $n_3 = 9k$).',
      },
    ],
    formalConclusion: 'Jadi, titik $P$ dan $Q$ kembali bersama di bawah hanya ketika roda I berputar $4$ kali atau kelipatannya.',
    quickExplanation: [
      'Langsung balik rasio: $R_1 : R_3 = 9 : 4 \\implies$ **Roda I = 4 putaran**, **Roda III = 9 putaran**.',
      'Cek pasangan pernyataan: opsi A dan B terbalik! Opsi C tepat sasaran (Roda I berputar $4$ kali atau kelipatannya).',
    ],
    quickTrapNote:
      'Jebakan terbesar adalah mencocokkan angka $9$ ke roda I (opsi A) tanpa membalik rasio terlebih dahulu.',
    irtA: 1.3,
    irtB: 0.05,
  },
  {
    id: 15,
    groupId: 'teks-4',
    topic: 'Rasio, KPK & Rotasi Roda',
    subtopic: 'Sinkronisasi Tiga Roda (KPK)',
    format: 'multiple-choice',
    prompt:
      'Jika $R_1 : R_3 : R_4 = 10 : 6 : 5$, titik $P$, $Q$, dan $R$ kembali bersama-sama pada titik terbawah hanya ketika ...',
    options: [
      { key: 'A', label: 'Roda I berputar $5$ kali atau kelipatannya' },
      { key: 'B', label: 'Roda I berputar $4$ kali atau kelipatannya' },
      { key: 'C', label: 'Roda III berputar $6$ kali atau kelipatannya' },
      { key: 'D', label: 'Roda IV berputar $6$ kali atau kelipatannya' },
      { key: 'E', label: 'Roda IV berputar $10$ kali atau kelipatannya' },
    ],
    correctAnswer: 'D',
    formalExplanation: [
      {
        title: 'Cari KPK dari Perbandingan Jari-Jari',
        content:
          'Agar ketiga roda sama-sama menyelesaikan putaran bulat pada jarak $s$ yang sama:\n$$s = n_1 \\cdot 10k = n_3 \\cdot 6k = n_4 \\cdot 5k$$\nNilai terkecil $s/k$ adalah $\\text{KPK}(10, 6, 5) = 30$.',
      },
      {
        title: 'Tentukan Banyak Putaran Masing-Masing Roda',
        content:
          '- $n_1 = \\frac{30}{10} = 3$ putaran (atau kelipatan $3$)\n- $n_3 = \\frac{30}{6} = 5$ putaran (atau kelipatan $5$)\n- $n_4 = \\frac{30}{5} = 6$ putaran (atau kelipatan $6$)',
      },
    ],
    formalConclusion: 'Jadi, titik $P$, $Q$, dan $R$ kembali bersama di bawah hanya ketika roda IV berputar $6$ kali atau kelipatannya.',
    quickExplanation: [
      'KPK dari $10, 6, 5$ adalah $30$.',
      'Bagi $30$ dengan masing-masing rasio: Roda I $= 3$, Roda III $= 5$, Roda IV $= 6$.',
      'Cari opsi yang cocok persis dengan pasangan $(I:3, III:5, IV:6) \\rightarrow$ hanya opsi D (Roda IV berputar $6$ kali atau kelipatannya)!',
    ],
    quickTrapNote:
      'Jangan asal membalik urutan angka $(10, 6, 5)$ menjadi $(5, 6, 10)$ — itu hanya berlaku untuk dua bilangan, bukan tiga!',
    irtA: 1.5,
    irtB: 0.85,
  },
  {
    id: 16,
    groupId: 'teks-4',
    topic: 'Rasio, KPK & Rotasi Roda',
    subtopic: 'Posisi Sudut Pecahan Putaran',
    format: 'multiple-choice',
    prompt:
      'Jika perbandingan $R_1$ dan $R_3$ adalah $5 : 3$ dan roda I berputar sebanyak $4$ kali (searah jarum jam), maka posisi titik $Q$ pada roda III (yang awalnya berada tepat di bagian bawah) berakhir di titik ...',
    promptDiagram: 'wheel-sector',
    options: [
      { key: 'A', label: 'Titik $1$' },
      { key: 'B', label: 'Titik $2$' },
      { key: 'C', label: 'Titik $3$' },
      { key: 'D', label: 'Titik $4$' },
      { key: 'E', label: 'Titik $5$' },
    ],
    correctAnswer: 'D',
    formalExplanation: [
      {
        title: 'Hitung Total Putaran Roda III',
        content:
          '$$n_3 = n_1 \\times \\frac{R_1}{R_3} = 4 \\times \\frac{5}{3} = \\frac{20}{3} = 6\\frac{2}{3}\\text{ putaran}$$',
      },
      {
        title: 'Konversi Sisa Putaran ke Sektor Lingkaran',
        content:
          'Setelah $6$ putaran penuh, titik $Q$ kembali ke posisi awal (bawah / arah jam 6). Roda dibagi menjadi $12$ sektor sama besar, sehingga sisa $\\frac{2}{3}$ putaran searah jarum jam setara dengan:\n$$\\frac{2}{3} \\times 12 = 8\\text{ sektor searah jarum jam}$$',
      },
      {
        title: 'Tentukan Titik Akhir',
        content:
          'Melangkah $8$ sektor searah jarum jam dari arah jam 6: jam 6 $\\rightarrow$ 7 (1), 8 (2), 9 (3), 10 (4), 11 (5), 12 (6), 1 (7), **2 (8)**. Posisi jam 2 tepat ditandai oleh **Titik 4**.',
      },
    ],
    formalConclusion: 'Jadi, posisi titik $Q$ pada roda III berakhir di **Titik 4**.',
    quickExplanation: [
      'Abaikan putaran bulat! Fokus ke sisa pecahan: $\\frac{20}{3} \\rightarrow$ sisa $\\frac{2}{3}$ putaran.',
      'Lokomotif jalan ke kanan $\\implies$ roda berputar **searah jarum jam**.',
      'Dari bawah (jam 6), putar $\\frac{2}{3}$ lingkaran (8 dari 12 sektor): setengah putaran mendarat di atas (jam 12), tambah $\\frac{1}{6}$ putaran (2 sektor ke kanan) mendarat tepat di **Titik 4** (jam 2)!',
    ],
    quickTrapNote:
      'Kesalahan paling umum adalah memutar berlawanan arah jarum jam (mendarat di dekat jam 10/jam 9) atau tidak membuang $6$ putaran penuh.',
    irtA: 1.55,
    irtB: 1.15,
  },

  // ===================== TEKS 5 (Soal 17–20) =====================
  {
    id: 17,
    groupId: 'teks-5',
    topic: 'Aritmetika Sosial & Pengukuran',
    subtopic: 'Sisa Luas Ubin Tidak Utuh',
    format: 'multiple-choice',
    prompt:
      'Luas minimal daerah lantai yang tidak terpasang ubin utuh adalah ... $\\text{m}^2$.',
    options: [
      { key: 'A', label: '$2$' },
      { key: 'B', label: '$3$' },
      { key: 'C', label: '$4$' },
      { key: 'D', label: '$5$' },
      { key: 'E', label: '$6$' },
    ],
    correctAnswer: 'C',
    formalExplanation: [
      {
        title: 'Ubah Dimensi Lantai ke Sentimeter',
        content:
          'Ukuran lantai: $8{,}5\\text{ m} \\times 8\\text{ m} = 850\\text{ cm} \\times 800\\text{ cm}$. Luas total lantai $= 8{,}5 \\times 8 = 68\\text{ m}^2$.',
      },
      {
        title: 'Hitung Jumlah Ubin Utuh Maksimal',
        content:
          '- Sisi $850\\text{ cm}$: $\\lfloor 850 / 80 \\rfloor = 10$ ubin utuh ($800\\text{ cm}$, tersisa $50\\text{ cm}$).\n- Sisi $800\\text{ cm}$: $\\lfloor 800 / 80 \\rfloor = 10$ ubin utuh (pas tanpa sisa).\nTotal ubin utuh $= 10 \\times 10 = 100$ ubin.',
      },
      {
        title: 'Hitung Luas Daerah Tanpa Ubin Utuh',
        content:
          'Luas yang tertutup ubin utuh $= 100 \\times (0{,}8 \\times 0{,}8) = 64\\text{ m}^2$.\n$$L_{\\text{sisa}} = 68 - 64 = 4\\text{ m}^2$$',
      },
    ],
    formalConclusion: 'Jadi, luas minimal daerah yang tidak terpasang ubin utuh adalah $4\\text{ m}^2$.',
    quickExplanation: [
      'Cek sisi yang habis dibagi $80$: sisi $800\\text{ cm}$ pas ($10$ ubin)!',
      'Sisi $850\\text{ cm}$ hanya menyisakan jalur tipis selebar $50\\text{ cm} = 0{,}5\\text{ m}$ sepanjang $8\\text{ m}$.',
      'Luas jalur sisa: $0{,}5 \\times 8 = 4\\text{ m}^2$ (C)!',
    ],
    quickTrapNote:
      'Jangan membagi luas langsung ($68 / 0{,}64$) tanpa mengecek bentuk persegi panjang lantai; metode pembagian luas tidak memperhitungkan orientasi ubin utuh.',
    irtA: 1.2,
    irtB: -0.35,
  },
  {
    id: 18,
    groupId: 'teks-5',
    topic: 'Aritmetika Sosial & Pengukuran',
    subtopic: 'Optimasi Pembelian Dus Ubin',
    format: 'multiple-choice',
    prompt:
      'Biaya minimal yang diperlukan untuk membeli ubin agar dapat menutupi seluruh lantai gudang adalah ...',
    options: [
      { key: 'A', label: '$\\text{Rp}4.800.000{,}00$' },
      { key: 'B', label: '$\\text{Rp}5.280.000{,}00$' },
      { key: 'C', label: '$\\text{Rp}5.760.000{,}00$' },
      { key: 'D', label: '$\\text{Rp}6.240.000{,}00$' },
      { key: 'E', label: '$\\text{Rp}6.720.000{,}00$' },
    ],
    correctAnswer: 'B',
    formalExplanation: [
      {
        title: 'Hitung Kebutuhan Minimal Ubin',
        content:
          'Luas total lantai $= 68\\text{ m}^2$, luas satu ubin $= 0{,}8 \\times 0{,}8 = 0{,}64\\text{ m}^2$. Karena pemotongan & penyambungan sisa diperbolehkan:\n$$N_{\\text{min}} = \\left\\lceil \\frac{68}{0{,}64} \\right\\rceil = \\lceil 106{,}25 \\rceil = 107\\text{ ubin}$$',
      },
      {
        title: 'Konstruksi Pemotongan Nyata (Validasi)',
        content:
          'Diperlukan $100$ ubin utuh + jalur sisa $800\\text{ cm} \\times 50\\text{ cm}$ ($10$ potong ukuran $80\\times 50$). Dari $6$ ubin ($80\\times 80$) diperoleh $6$ potong ($80\\times 50$) dan $6$ sisa ($80\\times 30$) yang dapat disambung menjadi $3$ potong ($80\\times 60$). Tambah $1$ ubin untuk potongan ke-10 $\\rightarrow$ tepat $7$ ubin tambahan ($107$ ubin total).',
      },
      {
        title: 'Hitung Dus dan Biaya Minimum',
        content:
          'Karena $1$ dus berisi $10$ ubin dan tidak bisa beli eceran:\n$$\\text{Jumlah dus} = \\left\\lceil \\frac{107}{10} \\right\\rceil = 11\\text{ dus}$$\n$$\\text{Biaya} = 11 \\times \\text{Rp}480.000{,}00 = \\text{Rp}5.280.000{,}00$$',
      },
    ],
    formalConclusion: 'Jadi, biaya minimal yang diperlukan adalah $\\text{Rp}5.280.000{,}00$.',
    quickExplanation: [
      'Ubin utuh sudah $100$ buah ($= 10$ dus tepat).',
      'Jalur sisa $4\\text{ m}^2$ jelas membutuhkan ubin tambahan (lebih dari $0$ buah, kurang dari $10$ buah $\\rightarrow$ cukup **1 dus tambahan**!).',
      'Total dus $= 10 + 1 = 11$ dus $\\implies 11 \\times 480.000 = 4.800.000 + 480.000 = \\text{Rp}5.280.000{,}00$ (B)!',
    ],
    quickTrapNote:
      'Opsi A ($4.800.000$) hanya cukup untuk $100$ ubin utuh sehingga jalur tepi $4\\text{ m}^2$ bakal tetap terbuka!',
    irtA: 1.35,
    irtB: 0.4,
  },
  {
    id: 19,
    groupId: 'teks-5',
    topic: 'Aritmetika Sosial & Pengukuran',
    subtopic: 'Laju Kerja & Total Waktu',
    format: 'multiple-choice',
    prompt:
      'Total waktu yang dibutuhkan untuk memasang ubin pada seluruh bagian lantai gudang adalah ... menit.',
    options: [
      { key: 'A', label: '$210$' },
      { key: 'B', label: '$225$' },
      { key: 'C', label: '$240$' },
      { key: 'D', label: '$255$' },
      { key: 'E', label: '$270$' },
    ],
    correctAnswer: 'D',
    formalExplanation: [
      {
        title: 'Hitung Jumlah Paket Luas 4 m²',
        content:
          'Total luas seluruh lantai adalah $68\\text{ m}^2$. Dengan laju $4\\text{ m}^2$ per $15\\text{ menit}$:\n$$\\text{Banyak interval} = \\frac{68}{4} = 17\\text{ interval}$$',
      },
      {
        title: 'Kalikan dengan Waktu per Interval',
        content:
          '$$\\text{Total waktu} = 17 \\times 15 = 255\\text{ menit}$$',
      },
    ],
    formalConclusion: 'Jadi, total waktu pemasangan ubin adalah $255\\text{ menit}$.',
    quickExplanation: [
      'Ingat trik $17 \\times 15$: anggap $(16 + 1) \\times 15 = 240 + 15 = 255$ menit!',
      'Atau gunakan luas ubin utuh ($64\\text{ m}^2 \\rightarrow 240$ menit) ditambah sisa ($4\\text{ m}^2 \\rightarrow 15$ menit) $= 255$ menit (D).',
    ],
    quickTrapNote:
      'Opsi C ($240$) hanya menghitung waktu pemasangan $64\\text{ m}^2$ ubin utuh dan melupakan jalur sisa $4\\text{ m}^2$.',
    irtA: 1.0,
    irtB: -0.75,
  },
  {
    id: 20,
    groupId: 'teks-5',
    topic: 'Aritmetika Sosial & Pengukuran',
    subtopic: 'Keterbagian & FPB Ukuran Ubin',
    format: 'matrix-choice',
    prompt:
      'Jika ukuran ubin diganti, manakah ukuran berikut yang dapat menutupi seluruh lantai ($8{,}5\\text{ m} \\times 8\\text{ m}$) **tanpa melakukan pemotongan ubin**? Klik pada kolom yang sesuai untuk tiap pernyataan berikut.',
    matrixHeader: ['Mungkin', 'Tidak Mungkin'],
    matrixRows: [
      {
        id: 'row-25',
        statement: 'Ukuran ubin yang digunakan adalah $25\\text{ cm} \\times 25\\text{ cm}$',
        correct: 'Mungkin',
      },
      {
        id: 'row-40',
        statement: 'Ukuran ubin yang digunakan adalah $40\\text{ cm} \\times 40\\text{ cm}$',
        correct: 'Tidak Mungkin',
      },
      {
        id: 'row-50',
        statement: 'Ukuran ubin yang digunakan adalah $50\\text{ cm} \\times 50\\text{ cm}$',
        correct: 'Mungkin',
      },
    ],
    matrixMappings: [
      { key: 'A', values: ['Mungkin', 'Tidak Mungkin', 'Mungkin'] },
      { key: 'B', values: ['Mungkin', 'Tidak Mungkin', 'Tidak Mungkin'] },
      { key: 'C', values: ['Tidak Mungkin', 'Mungkin', 'Mungkin'] },
      { key: 'D', values: ['Tidak Mungkin', 'Mungkin', 'Tidak Mungkin'] },
      { key: 'E', values: ['Mungkin', 'Mungkin', 'Tidak Mungkin'] },
    ],
    options: [
      { key: 'A', label: 'Mungkin - Tidak mungkin - Mungkin' },
      { key: 'B', label: 'Mungkin - Tidak mungkin - Tidak mungkin' },
      { key: 'C', label: 'Tidak mungkin - Mungkin - Mungkin' },
      { key: 'D', label: 'Tidak mungkin - Mungkin - Tidak mungkin' },
      { key: 'E', label: 'Mungkin - Mungkin - Tidak mungkin' },
    ],
    correctAnswer: 'A',
    formalExplanation: [
      {
        title: 'Syarat Pemasangan Tanpa Pemotongan',
        content:
          'Panjang sisi ubin $s$ (dalam cm) harus habis membagi **keduanya**, yakni $850\\text{ cm}$ dan $800\\text{ cm}$. Artinya, $s$ wajib merupakan faktor dari $\\text{FPB}(850, 800) = 50\\text{ cm}$.',
      },
      {
        title: 'Uji Tiap Ukuran Ubin',
        content:
          '- **$25\\text{ cm} \\times 25\\text{ cm}$:** $850 \\div 25 = 34$ (bulat) dan $800 \\div 25 = 32$ (bulat) $\\rightarrow$ **Mungkin**.\n- **$40\\text{ cm} \\times 40\\text{ cm}$:** $850 \\div 40 = 21{,}25$ (tidak bulat!) $\\rightarrow$ **Tidak Mungkin**.\n- **$50\\text{ cm} \\times 50\\text{ cm}$:** $850 \\div 50 = 17$ (bulat) dan $800 \\div 50 = 16$ (bulat) $\\rightarrow$ **Mungkin**.',
      },
    ],
    formalConclusion: 'Jadi, urutan yang benar adalah **Mungkin – Tidak mungkin – Mungkin** (opsi A).',
    quickExplanation: [
      'Cari FPB cepat dari $850$ dan $800$: selisihnya $50$, dan keduanya habis dibagi $50$! Jadi $\\text{FPB} = 50$.',
      'Ukuran yang **Mungkin** hanyalah pembagi dari $50$ (yaitu $25$ dan $50$).',
      'Angka $40$ bukan pembagi $50$ $\\implies$ langsung **Tidak Mungkin**. Pola: Mungkin – Tidak mungkin – Mungkin (A)!',
    ],
    quickTrapNote:
      'Jangan hanya mengecek luas ($680.000\\text{ cm}^2 \\div 1.600 = 425$, bulat!) — meski luasnya habis dibagi, ubin $40\\times 40$ tetap **tidak mungkin** dipasang tanpa dipotong karena $850$ tidak habis dibagi $40$!',
    irtA: 1.45,
    irtB: 0.75,
  },
];

export const TOTAL_QUESTIONS = QUESTIONS.length;
export const QUESTION_BY_ID: Record<number, Question> = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, q]),
);
