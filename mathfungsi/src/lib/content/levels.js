export const LEVELS = [
  {
    id: 1, slug: 'pasar', title: 'Pasar Mathfungsi', character: 'Pak Damar',
    emoji: '🏪', accent: 'from-softblue-400 to-softblue-600',
    topic: 'Konsep Fungsi Linear dan Tingkat Perubahan',
    goal: 'Siswa mampu mengenali hubungan antarvariabel, memahami konsep fungsi linear, serta menentukan nilai dan tingkat perubahan fungsi linear dalam konteks jual beli.',
    story: 'Pagi itu Kota Mathfungsi ramai. Kamu berjalan menyusuri Pasar Mathfungsi yang penuh warna. Di salah satu kios, Pak Damar tampak kebingungan menghadapi tumpukan buku tulis. "Ah, kamu datang tepat waktu!" katanya. "Aku harus menghitung total harga untuk banyak pembeli, tapi aku butuh cara cepat. Maukah kamu membantuku?"',
    sublevels: [
      {
        id: '1.1', title: 'Mengenal Hubungan Antarvariabel',
        objective: 'Mengenali variabel, menyajikan hubungan dua variabel dalam tabel, dan menemukan pola perubahan.',
        story: 'Pak Damar menunjuk satu buku tulis. "Satu buku harganya Rp5.000," katanya. "Kalau pembeli mengambil 2 buku, 3 buku, atau 5 buku, berapa yang harus dibayar? Ayo kita cari polanya bersama."',
        exploration: {
          prompt: 'Amati tabel harga buku di kios Pak Damar. Lengkapilah kolom yang kosong, lalu jawab pertanyaannya.',
          table: { head: ['Jumlah Buku (b)', 'Total Harga (H)'], rows: [[1,'Rp5.000'],[2,'Rp10.000'],[3,'?'],[4,'?'],[5,'?']] },
          questions: [
            'Berapa total harga jika pembeli mengambil 3 buku?',
            'Setiap kali jumlah buku bertambah 1, berapa rupiah total harga bertambah?',
            'Jika jumlah buku kita sebut b, bagaimana kamu menuliskan total harganya?'
          ]
        },
        material: [
          { t:'h', v:'1. Variabel dalam Kehidupan Sehari-hari' },
          { t:'p', v:'Variabel adalah lambang (biasanya huruf) yang mewakili suatu nilai yang dapat berubah. Pada cerita Pak Damar, ada dua hal yang berubah: banyaknya buku yang dibeli dan total harga yang harus dibayar.' },
          { t:'ul', v:['Jumlah buku → variabel bebas (b), karena kita yang menentukan.', 'Total harga → variabel terikat (H), karena nilainya bergantung pada jumlah buku.'] },
          { t:'note', v:'Variabel bebas adalah variabel yang nilainya kita tentukan lebih dahulu. Variabel terikat adalah variabel yang nilainya mengikuti variabel bebas.' },
          { t:'h', v:'2. Menyajikan Hubungan dalam Tabel' },
          { t:'table', v:{ head:['b (jumlah buku)','1','2','3','4','5'], rows:[['H (total harga)','5.000','10.000','15.000','20.000','25.000']] } },
          { t:'h', v:'3. Mengenali Pola Perubahan' },
          { t:'p', v:'Perhatikan baris H. Dari 5.000 ke 10.000 bertambah 5.000. Dari 10.000 ke 15.000 juga bertambah 5.000. Pola perubahan yang tetap inilah yang nanti disebut tingkat perubahan (laju perubahan).' },
          { t:'formula', v:'Perubahan H = H₂ − H₁  →  10.000 − 5.000 = 5.000' }
        ],
        examples: [
          {
            known: 'Harga 1 buku Rp5.000. Banyak buku = b.',
            asked: 'Total harga H untuk b = 7 buku.',
            steps: ['Hubungan: H = 5.000 × b', 'Substitusi b = 7', 'H = 5.000 × 7 = 35.000'],
            answer: 'Rp35.000',
            interpret: 'Pembeli yang mengambil 7 buku harus membayar Rp35.000, yaitu 7 kali harga satu buku.'
          }
        ]
      },
      {
        id: '1.2', title: 'Memahami Konsep Fungsi Linear',
        objective: 'Mengenali bentuk umum fungsi linear serta membedakan hubungan linear dan bukan linear.',
        story: '"Sekarang aku ingin cara yang lebih ringkas," kata Pak Damar sambil menulis sesuatu di papan kecil. "Kalau hubungan tadi kutulis H = 5.000b, apakah itu sudah benar?" Bantulah Pak Damar memastikan bentuk matematikanya.',
        exploration: {
          prompt: 'Perhatikan tiga hubungan berikut. Manakah yang menurutmu paling "teratur" perubahannya?',
          table: { head:['Hubungan','b = 1','b = 2','b = 3'], rows:[['H = 5.000b','5.000','10.000','15.000'],['H = b²','1','4','9'],['H = 5.000b + 2.000','7.000','12.000','17.000']] },
          questions: [
            'Hubungan mana yang perubahannya selalu tetap?',
            'Hubungan mana yang perubahannya makin besar?',
            'Apa persamaan bentuk hubungan pertama dan ketiga?'
          ]
        },
        material: [
          { t:'h', v:'1. Pengertian Fungsi Linear' },
          { t:'p', v:'Fungsi linear adalah fungsi yang grafiknya berupa garis lurus dan bentuknya dapat ditulis sebagai berikut.' },
          { t:'formula', v:'f(x) = ax + b   atau   y = mx + c' },
          { t:'ul', v:['x = variabel bebas', 'a atau m = koefisien (kemiringan/tingkat perubahan)', 'b atau c = konstanta (nilai f(x) saat x = 0)'] },
          { t:'h', v:'2. Membedakan Linear dan Bukan Linear' },
          { t:'p', v:'Suatu hubungan disebut fungsi linear jika variabel bebasnya berpangkat satu dan tidak ada perkalian antarvariabel, tidak ada pembagian oleh variabel, serta perubahannya tetap.' },
          { t:'table', v:{ head:['Fungsi','Linear?','Alasan'], rows:[
            ['y = 3x − 2','Ya','x berpangkat 1, perubahan tetap'],
            ['y = x² + 1','Tidak','x berpangkat 2 (kuadrat)'],
            ['y = 2/x','Tidak','variabel di penyebut'],
            ['y = 7','Ya','garis horizontal, a = 0']
          ] } },
          { t:'note', v:'Konstanta b pada y = ax + b sering disebut titik potong sumbu-Y, karena saat x = 0 maka y = b.' }
        ],
        examples: [
          {
            known: 'y = 4x − 3',
            asked: 'Tentukan koefisien, konstanta, dan nilai y saat x = 2.',
            steps: ['Koefisien x = 4', 'Konstanta = −3', 'y = 4(2) − 3 = 8 − 3 = 5'],
            answer: 'Koefisien 4, konstanta −3, y = 5',
            interpret: 'Setiap x bertambah 1, y bertambah 4. Saat x = 0, y = −3.'
          }
        ]
      },
      {
        id: '1.3', title: 'Menentukan Nilai dan Tingkat Perubahan',
        objective: 'Menghitung nilai fungsi dan tingkat perubahan serta menafsirkannya dalam konteks nyata.',
        story: '"Terima kasih! Tapi tolong satu hal lagi," pinta Pak Damar. "Aku ingin tahu, kalau pembeli menambah 1 buku, berapa tambahan uang yang masuk ke kasirku? Angka itu penting untuk laporanku."',
        exploration: {
          prompt: 'Perhatikan data penjualan Pak Damar berikut. Hitung selisih total harga antarbaris.',
          table: { head:['b','H = 5.000b','Selisih H'], rows:[['1','5.000','—'],['2','10.000','?'],['3','15.000','?'],['4','20.000','?']] },
          questions: ['Berapa selisih H setiap kali b bertambah 1?', 'Apakah selisihnya selalu sama?', 'Apa arti angka selisih itu dalam cerita Pak Damar?']
        },
        material: [
          { t:'h', v:'1. Menentukan Nilai Fungsi' },
          { t:'p', v:'Untuk menentukan nilai fungsi, substitusikan nilai x ke dalam rumus fungsi.' },
          { t:'formula', v:'f(x) = ax + b  →  f(3) = a(3) + b' },
          { t:'h', v:'2. Menghitung Perubahan Nilai' },
          { t:'p', v:'Perubahan nilai fungsi dihitung dari selisih dua nilai fungsi.' },
          { t:'formula', v:'Δy = f(x₂) − f(x₁)' },
          { t:'h', v:'3. Tingkat Perubahan' },
          { t:'formula', v:'Tingkat perubahan = Δy / Δx = (f(x₂) − f(x₁)) / (x₂ − x₁)' },
          { t:'p', v:'Pada fungsi linear, tingkat perubahan selalu tetap dan nilainya sama dengan koefisien a.' },
          { t:'note', v:'Contoh tafsir: tingkat perubahan 5.000 berarti setiap penambahan 1 buku, total harga bertambah Rp5.000. Inilah harga satuan buku.' }
        ],
        examples: [
          {
            known: 'f(x) = 5.000x + 2.000 (biaya = harga buku + biaya kemasan)',
            asked: 'Nilai f(4) dan tingkat perubahan dari x = 2 ke x = 6.',
            steps: ['f(4) = 5.000(4) + 2.000 = 22.000',
                   'f(2) = 12.000 ; f(6) = 32.000',
                   'Tingkat perubahan = (32.000 − 12.000) / (6 − 2) = 20.000 / 4 = 5.000'],
            answer: 'f(4) = Rp22.000 ; tingkat perubahan = Rp5.000 per buku',
            interpret: 'Setiap tambahan 1 buku menambah biaya Rp5.000. Biaya kemasan Rp2.000 tidak berubah.'
          }
        ]
      }
    ]
  },
  {
    id: 2, slug: 'taman', title: 'Taman Mathfungsi', character: 'Bu Rani',
    emoji: '🌳', accent: 'from-emerald-400 to-teal-500',
    topic: 'Grafik Fungsi Linear dan Gradien',
    goal: 'Siswa mampu membaca dan menggambar grafik fungsi linear pada bidang koordinat serta menentukan dan menafsirkan gradien.',
    story: 'Dari Pasar Mathfungsi, kamu menuju taman kota. Bu Rani, perencana taman, sedang menancapkan patok-patok kayu di atas papan rancangan. "Aku perlu menggambar jalur setapak di taman ini," katanya. "Tapi aku harus tahu dulu bagaimana membaca posisi titik dan kemiringan jalur. Bisa kamu bantu?"',
    sublevels: [
      {
        id: '2.1', title: 'Mengenal Bidang Koordinat dan Titik Koordinat',
        objective: 'Menentukan pasangan koordinat dan meletakkan titik pada bidang Kartesius.',
        story: '"Setiap patok punya posisi," jelas Bu Rani. "Aku menuliskan posisinya sebagai dua angka dalam tanda kurung. Tapi aku lupa mana yang dulu: mendatar atau tegak?"',
        exploration: {
          prompt: 'Perhatikan bidang koordinat berikut. Amati posisi titik A, B, dan C.',
          graph: { points: [[3,2],[-2,3],[0,-3]] },
          questions: ['Titik mana yang berada paling kanan?', 'Apa arti angka pertama dan angka kedua pada (3, 2)?', 'Di mana letak titik (0, 0)?']
        },
        material: [
          { t:'h', v:'1. Sumbu X dan Sumbu Y' },
          { t:'p', v:'Bidang koordinat Kartesius dibentuk oleh dua garis bilangan yang saling tegak lurus. Garis mendatar disebut sumbu X, garis tegak disebut sumbu Y. Keduanya berpotongan di titik pusat O(0, 0).' },
          { t:'h', v:'2. Pasangan Koordinat' },
          { t:'p', v:'Posisi sebuah titik ditulis sebagai pasangan berurutan (x, y). Nilai x menunjukkan jarak mendatar dari sumbu Y, nilai y menunjukkan jarak tegak dari sumbu X.' },
          { t:'note', v:'Ingat urutannya: X dulu, baru Y. "Jalan dulu ke kanan/kiri, baru naik/turun."' },
          { t:'h', v:'3. Kuadran' },
          { t:'table', v:{ head:['Kuadran','x','y'], rows:[['I','+','+'],['II','−','+'],['III','−','−'],['IV','+','−']] } }
        ],
        examples: [
          { known:'Titik P(−3, 4)', asked:'Tentukan kuadran dan posisi P.',
            steps:['x = −3 (ke kiri 3 satuan)', 'y = 4 (ke atas 4 satuan)', 'x negatif, y positif → kuadran II'],
            answer:'Kuadran II', interpret:'P berada di kiri atas titik pusat.' }
        ]
      },
      {
        id: '2.2', title: 'Menggambar Grafik Fungsi Linear',
        objective: 'Menyusun tabel nilai, menentukan titik koordinat, dan menggambar grafik fungsi linear.',
        story: '"Sekarang aku ingin melihat bentuk jalurnya," kata Bu Rani. "Kalau aku punya persamaan y = 2x + 1, bagaimana cara mengubahnya menjadi gambar di papan ini?"',
        exploration: {
          prompt: 'Isi tabel nilai untuk y = 2x + 1, lalu amati titik-titiknya.',
          table: { head:['x','0','1','2','3'], rows:[['y = 2x + 1','?','?','?','?']] },
          questions: ['Berapa nilai y saat x = 0, 1, 2, 3?', 'Jika titik-titik itu dihubungkan, bentuk apa yang muncul?', 'Apakah semua titik terletak pada satu garis lurus?']
        },
        material: [
          { t:'h', v:'1. Menyusun Tabel Nilai' },
          { t:'p', v:'Pilih beberapa nilai x, hitung nilai y, lalu susun sebagai pasangan (x, y). Minimal dua titik cukup untuk menggambar garis lurus, tetapi tiga titik atau lebih membuat gambar lebih akurat.' },
          { t:'h', v:'2. Menggambar Grafik' },
          { t:'ul', v:['Buat tabel nilai x dan y.', 'Tuliskan pasangan koordinat (x, y).', 'Letakkan titik-titik pada bidang koordinat.', 'Hubungkan titik-titik dengan garis lurus.', 'Tambahkan label persamaan pada garis.'] },
          { t:'h', v:'3. Hubungan Empat Representasi' },
          { t:'p', v:'Persamaan, tabel, titik koordinat, dan grafik hanyalah empat cara menampilkan hubungan yang sama. Jika satu berubah, yang lain ikut berubah.' },
          { t:'graph', v:{ equation:'y=2x+1' } }
        ],
        examples: [
          { known:'y = −x + 3', asked:'Gambarlah grafiknya.',
            steps:['x = 0 → y = 3 → (0, 3)','x = 1 → y = 2 → (1, 2)','x = 3 → y = 0 → (3, 0)','Letakkan titik lalu hubungkan'],
            answer:'Garis melalui (0, 3), (1, 2), dan (3, 0)',
            interpret:'Garis menurun dari kiri atas ke kanan bawah karena koefisien x negatif.' }
        ]
      },
      {
        id: '2.3', title: 'Menentukan dan Menafsirkan Gradien',
        objective: 'Menentukan gradien dari dua titik dan dari persamaan serta menafsirkan kemiringan garis.',
        story: '"Jalur setapak ini harus landai supaya aman untuk pengunjung," kata Bu Rani sambil menunjuk papan. "Bagaimana cara mengukur seberapa miring sebuah jalur?"',
        exploration: {
          prompt: 'Perhatikan dua jalur berikut. Jalur mana yang lebih curam?',
          graph: { points: [], lines: [ { a:1, b:0 }, { a:2, b:0 } ] },
          questions: ['Jalur mana yang naik lebih cepat?', 'Apa yang membuat jalur itu lebih curam?', 'Bagaimana cara menghitungnya dari dua titik?']
        },
        material: [
          { t:'h', v:'1. Pengertian Gradien' },
          { t:'p', v:'Gradien (m) adalah ukuran kemiringan garis, yaitu perbandingan perubahan vertikal terhadap perubahan horizontal.' },
          { t:'formula', v:'m = Δy / Δx = (y₂ − y₁) / (x₂ − x₁)' },
          { t:'h', v:'2. Gradien dari Persamaan' },
          { t:'p', v:'Pada bentuk y = mx + c, gradiennya adalah m. Jika persamaan berbentuk ax + by + c = 0, maka m = −a/b.' },
          { t:'h', v:'3. Jenis Gradien' },
          { t:'table', v:{ head:['Nilai m','Arah Garis'], rows:[
            ['m > 0','naik dari kiri ke kanan'],
            ['m < 0','turun dari kiri ke kanan'],
            ['m = 0','horizontal (datar)'],
            ['tidak terdefinisi','vertikal (tegak)']
          ] } },
          { t:'note', v:'Tafsir kontekstual: pada grafik biaya, gradien = biaya per satuan barang. Pada grafik jarak-waktu, gradien = kecepatan.' },
          { t:'graph', v:{ equation:'y=-1.5x+4' } }
        ],
        examples: [
          { known:'Garis melalui A(1, 2) dan B(4, 8)', asked:'Tentukan gradien dan tafsirkan.',
            steps:['m = (8 − 2) / (4 − 1)','m = 6 / 3 = 2'],
            answer:'m = 2', interpret:'Setiap 1 satuan ke kanan, garis naik 2 satuan. Jika x adalah jam dan y adalah km, maka kecepatannya 2 km/jam.' }
        ]
      }
    ]
  },
  {
    id: 3, slug: 'festival', title: 'Festival Mathfungsi', character: 'Kak Arga',
    emoji: '🎪', accent: 'from-purple-400 to-fuchsia-500',
    topic: 'Persamaan Garis Lurus dan Sistem Persamaan Linear',
    goal: 'Siswa mampu menentukan persamaan garis lurus dan menyelesaikan sistem persamaan linear dua variabel serta menafsirkan titik potongnya.',
    story: 'Lampu-lampu hias mulai dipasang di sepanjang jalan menuju alun-alun. Kak Arga, anggota panitia Festival Kota Mathfungsi, menghampirimu dengan membawa dua lembar penawaran. "Kami harus memilih penyedia tenda. Tapi aku bingung membandingkan biayanya. Bisa kamu bantu menghitung?"',
    sublevels: [
      {
        id: '3.1', title: 'Memahami Persamaan Garis Lurus',
        objective: 'Mengenali bentuk umum persamaan garis lurus dan hubungannya dengan grafik.',
        story: '"Setiap penawaran dari penyedia tenda bisa ditulis sebagai satu persamaan," kata Kak Arga. "Tapi aku ingin tahu, apa arti angka-angka di dalamnya?"',
        exploration: {
          prompt: 'Amati tiga penawaran tenda berikut.',
          table: { head:['Penyedia','Biaya tetap','Biaya per hari','Model'], rows:[
            ['A','Rp500.000','Rp150.000','y = 150.000x + 500.000'],
            ['B','Rp800.000','Rp100.000','y = 100.000x + 800.000'],
            ['C','Rp1.000.000','Rp0','y = 1.000.000']
          ] },
          questions: ['Manakah yang biayanya tidak bertambah per hari?', 'Pada penawaran A, angka mana yang menunjukkan biaya per hari?', 'Mengapa model ini disebut persamaan garis lurus?']
        },
        material: [
          { t:'h', v:'1. Pengertian Persamaan Garis Lurus' },
          { t:'p', v:'Persamaan garis lurus adalah persamaan yang grafiknya berupa garis lurus. Variabel bebasnya berpangkat satu.' },
          { t:'formula', v:'y = mx + c   atau   ax + by + c = 0' },
          { t:'h', v:'2. Unsur-unsur Persamaan Garis' },
          { t:'ul', v:['m = gradien (kemiringan)', 'c = titik potong terhadap sumbu Y (nilai y saat x = 0)', 'Titik potong sumbu X diperoleh saat y = 0'] },
          { t:'h', v:'3. Hubungan Persamaan dan Grafik' },
          { t:'p', v:'Mengubah persamaan menjadi grafik berarti mencari pasangan titik yang memenuhi persamaan, lalu menghubungkannya. Semua titik pada garis adalah penyelesaian persamaan tersebut.' }
        ],
        examples: [
          { known:'2x + 3y = 12', asked:'Tentukan titik potong sumbu X dan sumbu Y.',
            steps:['Sumbu X → y = 0 → 2x = 12 → x = 6 → (6, 0)','Sumbu Y → x = 0 → 3y = 12 → y = 4 → (0, 4)'],
            answer:'(6, 0) dan (0, 4)', interpret:'Garis memotong sumbu X di 6 dan sumbu Y di 4.' }
        ]
      },
      {
        id: '3.2', title: 'Menentukan Persamaan Garis',
        objective: 'Menentukan persamaan garis dari gradien dan satu titik, dari dua titik, atau dari grafik.',
        story: '"Aku punya data dua titik dari pengukuran panitia," kata Kak Arga sambil menunjukkan catatan. "Dari data ini, bisakah kamu membuat persamaannya supaya kami bisa memprediksi biaya hari lain?"',
        exploration: {
          prompt: 'Diketahui dua titik (2, 700.000) dan (4, 1.000.000) pada grafik biaya.',
          table: { head:['x (hari)','y (biaya)'], rows:[['2','700.000'],['4','1.000.000']] },
          questions: ['Berapa perubahan y dan perubahan x?', 'Berapa gradiennya?', 'Berapa biaya tetapnya (saat x = 0)?']
        },
        material: [
          { t:'h', v:'1. Dari Gradien dan Satu Titik' },
          { t:'formula', v:'y − y₁ = m(x − x₁)' },
          { t:'h', v:'2. Dari Dua Titik' },
          { t:'formula', v:'(y − y₁)/(y₂ − y₁) = (x − x₁)/(x₂ − x₁)' },
          { t:'p', v:'Langkah: hitung gradien lebih dahulu, lalu gunakan rumus satu titik.' },
          { t:'h', v:'3. Dari Grafik' },
          { t:'p', v:'Baca dua titik yang jelas dari grafik, hitung gradien, lalu tentukan titik potong sumbu Y (c). Persamaannya y = mx + c.' },
          { t:'note', v:'Dua garis sejajar memiliki gradien sama. Dua garis tegak lurus memiliki m₁ × m₂ = −1.' }
        ],
        examples: [
          { known:'Melalui (2, 700.000) dan (4, 1.000.000)', asked:'Tentukan persamaannya.',
            steps:['m = (1.000.000 − 700.000)/(4 − 2) = 300.000/2 = 150.000',
                   'y − 700.000 = 150.000(x − 2)',
                   'y = 150.000x − 300.000 + 700.000',
                   'y = 150.000x + 400.000'],
            answer:'y = 150.000x + 400.000',
            interpret:'Biaya tetap Rp400.000 dan biaya per hari Rp150.000.' }
        ]
      },
      {
        id: '3.3', title: 'Menyelesaikan Sistem Persamaan Linear',
        objective: 'Menyelesaikan SPLDV dengan grafik, substitusi, dan eliminasi serta menafsirkan titik potong.',
        story: '"Dua penyedia tenda memberi penawaran berbeda. Kapan biayanya sama?" tanya Kak Arga. "Kalau kami tahu titik pertemuannya, kami bisa memilih dengan lebih bijak."',
        exploration: {
          prompt: 'Penawaran A: y = 150.000x + 500.000. Penawaran B: y = 250.000x.',
          table: { head:['x (hari)','A','B'], rows:[['1','650.000','250.000'],['3','950.000','750.000'],['5','1.250.000','1.250.000']] },
          questions: ['Pada hari ke berapa biaya keduanya sama?', 'Sebelum hari itu, mana yang lebih murah?', 'Setelah hari itu, mana yang lebih murah?']
        },
        material: [
          { t:'h', v:'1. Pengertian SPLDV' },
          { t:'p', v:'Sistem persamaan linear dua variabel adalah dua persamaan linear dengan dua variabel yang harus dipenuhi sekaligus. Penyelesaiannya adalah pasangan (x, y) yang memenuhi keduanya, secara grafik berupa titik potong dua garis.' },
          { t:'h', v:'2. Metode Grafik' },
          { t:'p', v:'Gambar kedua garis. Titik potongnya adalah penyelesaian. Jika garis sejajar, tidak ada penyelesaian. Jika berimpit, penyelesaiannya tak hingga.' },
          { t:'h', v:'3. Metode Substitusi' },
          { t:'p', v:'Nyatakan satu variabel dari satu persamaan, lalu substitusikan ke persamaan lain.' },
          { t:'h', v:'4. Metode Eliminasi' },
          { t:'p', v:'Samakan koefisien salah satu variabel, lalu jumlahkan atau kurangkan kedua persamaan agar variabel itu hilang.' },
          { t:'note', v:'Tafsir titik potong: titik potong = keadaan ketika kedua pilihan bernilai sama (misalnya biaya dua penyedia identik).' }
        ],
        examples: [
          { known:'y = 150.000x + 500.000 dan y = 250.000x',
            asked:'Tentukan titik potongnya dan tafsirkan.',
            steps:['150.000x + 500.000 = 250.000x','500.000 = 100.000x','x = 5','y = 250.000(5) = 1.250.000'],
            answer:'(5, 1.250.000)',
            interpret:'Pada 5 hari, biaya kedua penyedia sama, yaitu Rp1.250.000. Kurang dari 5 hari pilih B, lebih dari 5 hari pilih A.' }
        ]
      }
    ]
  },
  {
    id: 4, slug: 'misi-akhir', title: 'Misi Akhir Mathfungsi', character: 'Panitia Festival',
    emoji: '🏆', accent: 'from-amber-400 to-orange-500',
    topic: 'Penerapan Fungsi Linear dalam Kehidupan Sehari-hari',
    goal: 'Siswa mampu membuat model matematika dari masalah kontekstual, menyelesaikannya, dan menarik kesimpulan berbasis data.',
    story: 'Malam puncak Festival Kota Mathfungsi hampir tiba. Kak Arga menyerahkan sebuah papan berisi daftar keputusan yang harus diambil panitia. "Semua perhitungan ini kami serahkan padamu, Penjelajah. Kamu sudah melewati Pasar, Taman, dan Festival. Sekarang saatnya membuktikan bahwa kamu adalah Penyelamat Kota Mathfungsi."',
    sublevels: [
      {
        id: '4.1', title: 'Mengenal Penerapan Fungsi Linear',
        objective: 'Mengenali biaya tetap dan biaya variabel serta membaca informasi kontekstual dalam tabel dan grafik.',
        story: '"Pertama, soal konsumsi," kata Kak Arga. "Katering meminta biaya pemesanan tetap, ditambah biaya per porsi. Kami harus tahu mana yang tetap dan mana yang berubah."',
        exploration: {
          prompt: 'Perhatikan rincian biaya katering berikut.',
          table: { head:['Jumlah porsi','Total biaya'], rows:[['10','Rp650.000'],['20','Rp1.150.000'],['30','Rp1.650.000']] },
          questions: ['Berapa tambahan biaya setiap 10 porsi?', 'Berapa biaya tetapnya?', 'Tuliskan model biayanya.']
        },
        material: [
          { t:'h', v:'1. Biaya Tetap dan Biaya Variabel' },
          { t:'ul', v:['Biaya tetap: tidak berubah berapa pun jumlah barangnya (contoh: biaya pemesanan).', 'Biaya variabel: berubah sebanding dengan jumlah barang (contoh: harga per porsi).'] },
          { t:'formula', v:'Total biaya = (biaya per satuan × jumlah) + biaya tetap' },
          { t:'h', v:'2. Membaca Tabel dan Grafik Kontekstual' },
          { t:'p', v:'Pada tabel, biaya tetap terlihat sebagai nilai saat jumlah = 0. Pada grafik, biaya tetap adalah titik potong sumbu Y, dan biaya per satuan adalah gradien.' },
          { t:'graph', v:{ equation:'y=50x+150' } },
          { t:'note', v:'Satuan grafik contoh di atas dalam puluhan ribu rupiah.' }
        ],
        examples: [
          { known:'Total biaya 10 porsi Rp650.000, 20 porsi Rp1.150.000.',
            asked:'Tentukan biaya tetap dan biaya per porsi.',
            steps:['m = (1.150.000 − 650.000)/(20 − 10) = 500.000/10 = 50.000','650.000 = 50.000(10) + c → c = 150.000'],
            answer:'Biaya tetap Rp150.000 ; per porsi Rp50.000',
            interpret:'Model: y = 50.000x + 150.000.' }
        ]
      },
      {
        id: '4.2', title: 'Membuat Model Matematika',
        objective: 'Mengidentifikasi informasi, menentukan variabel, membuat model, dan menafsirkan hasil.',
        story: '"Kalau kamu bisa mengubah cerita menjadi persamaan, keputusan panitia jadi jauh lebih mudah," ujar Kak Arga. "Ayo coba dengan data transportasi tamu."',
        exploration: {
          prompt: 'Bus kecil memuat 20 orang, bus besar 45 orang. Panitia harus mengangkut 300 tamu.',
          questions: ['Apa variabel yang tepat?', 'Bagaimana menuliskan hubungan jumlah tamu?', 'Apakah ada lebih dari satu kemungkinan solusi?']
        },
        material: [
          { t:'h', v:'Langkah Membuat Model Matematika' },
          { t:'ul', v:['Tuliskan informasi yang diketahui.', 'Tentukan variabel (misal x = bus kecil, y = bus besar).', 'Susun persamaan/hubungan.', 'Selesaikan.', 'Tafsirkan hasil dalam konteks aslinya.'] },
          { t:'formula', v:'20x + 45y = 300' },
          { t:'h', v:'Contoh Model Biaya' },
          { t:'p', v:'Jika bus kecil Rp800.000/hari dan bus besar Rp1.500.000/hari, maka model biayanya:' },
          { t:'formula', v:'B = 800.000x + 1.500.000y' },
          { t:'note', v:'Model matematika bukan jawaban akhir. Jawaban akhir adalah keputusan yang masuk akal dalam konteks cerita.' }
        ],
        examples: [
          { known:'20x + 45y = 300', asked:'Tentukan dua kemungkinan (x, y) bilangan bulat tak negatif.',
            steps:['y = 0 → 20x = 300 → x = 15 → (15, 0)','y = 4 → 20x = 300 − 180 = 120 → x = 6 → (6, 4)'],
            answer:'(15, 0) dan (6, 4)',
            interpret:'Panitia bisa memakai 15 bus kecil saja, atau 6 bus kecil dan 4 bus besar.' }
        ]
      },
      {
        id: '4.3', title: 'Misi Proyek dan Pemecahan Masalah',
        objective: 'Menyelesaikan masalah kontekstual kompleks, membandingkan pilihan, dan menarik kesimpulan beralasan.',
        story: '"Ini keputusan terakhir," kata Kak Arga. "Dua penyedia panggung memberi penawaran. Kami punya anggaran terbatas dan waktu pemakaian 6 hari. Mana yang harus kami pilih?"',
        exploration: {
          prompt: 'Penawaran X: y = 400.000x + 2.000.000. Penawaran Y: y = 700.000x + 500.000.',
          table: { head:['Hari','X','Y'], rows:[['2','2.800.000','1.900.000'],['6','4.400.000','4.700.000'],['10','6.000.000','7.500.000']] },
          questions: ['Pada hari ke berapa biaya keduanya sama?', 'Untuk 6 hari, mana yang lebih murah?', 'Apa rekomendasimu beserta alasannya?']
        },
        material: [
          { t:'h', v:'Menyelesaikan Masalah Kontekstual' },
          { t:'ul', v:['Bandingkan dua model dengan menyamakan keduanya (mencari titik potong).', 'Tentukan interval waktu ketika masing-masing pilihan lebih murah.', 'Sajikan hasil dalam tabel, persamaan, atau grafik.', 'Tarik kesimpulan dengan alasan berbasis angka.'] },
          { t:'formula', v:'400.000x + 2.000.000 = 700.000x + 500.000  →  x = 5' },
          { t:'note', v:'Titik potong x = 5 berarti pada 5 hari biaya sama. Kurang dari 5 hari pilih Y, lebih dari 5 hari pilih X.' }
        ],
        examples: [
          { known:'X: 400.000x + 2.000.000 ; Y: 700.000x + 500.000 ; kebutuhan 6 hari',
            asked:'Pilihan mana yang lebih hemat?',
            steps:['X(6) = 400.000(6) + 2.000.000 = 4.400.000','Y(6) = 700.000(6) + 500.000 = 4.700.000','Selisih = 300.000'],
            answer:'Pilih X, lebih hemat Rp300.000',
            interpret:'Karena pemakaian 6 hari > 5 hari (titik potong), penawaran X lebih murah.' }
        ]
      }
    ]
  }
];

export const findSublevel = (subId) => {
  for (const l of LEVELS) {
    const s = l.sublevels.find(x => x.id === subId);
    if (s) return { level: l, sublevel: s };
  }
  return null;
};