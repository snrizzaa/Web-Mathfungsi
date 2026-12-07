// Tipe: mc | mcq | short | essay
// indicator: 1..4  (lihat INDICATORS di utils.js)
// eval: '1'..'4' | 'pretest' | 'posttest'   (kosong = soal latihan sublevel)
const q = (id, level, sublevel, indicator, type, difficulty, question, options, answer, explanation, extra = {}) => ({
  id, level, sublevel, indicator, type, difficulty, question, options, answer, explanation,
  weight: type === 'essay' ? 5 : type === 'mcq' ? 2 : 1, active: true, ...extra
});

export const QUESTIONS = [
  /* ================= LATIHAN 1.1 ================= */
  q('L1.1-1',1,'1.1',1,'mc','mudah','Pak Damar menjual buku Rp5.000 per buku. Jika b adalah banyak buku yang dibeli, variabel bebas pada situasi tersebut adalah ...',['Total harga','Banyak buku','Harga satu buku','Uang kembalian'],1,'Banyak buku menentukan besarnya total harga, sehingga b adalah variabel bebas.'),
  q('L1.1-2',1,'1.1',2,'mc','mudah','Jika satu buku Rp5.000, total harga 4 buku adalah ...',['Rp15.000','Rp20.000','Rp25.000','Rp10.000'],1,'5.000 × 4 = 20.000.'),
  q('L1.1-3',1,'1.1',2,'short','sedang','Lengkapi pola: 5.000, 10.000, 15.000, 20.000, ... (tuliskan angka tanpa titik)',null,['25000','25.000'],'Pola bertambah 5.000 sehingga suku berikutnya 25.000.'),
  q('L1.1-4',1,'1.1',3,'mc','sedang','Tabel menunjukkan jumlah buku 1,2,3,4 dan total harga 5.000, 10.000, 15.000, 20.000. Pola perubahan yang tampak adalah ...',['Bertambah 2.500 setiap buku','Bertambah 5.000 setiap buku','Bertambah 10.000 setiap buku','Tidak berpola'],1,'Selisih total harga selalu 5.000.'),
  q('L1.1-5',1,'1.1',4,'essay','sedang','Jelaskan mengapa total harga disebut variabel terikat pada situasi jual beli buku Pak Damar.',null,null,'Total harga bergantung pada jumlah buku yang dibeli, sehingga nilainya mengikuti variabel bebas.'),

  /* ================= LATIHAN 1.2 ================= */
  q('L1.2-1',1,'1.2',1,'mc','mudah','Bentuk umum fungsi linear adalah ...',['y = ax² + b','y = ax + b','y = a/x + b','y = aˣ'],1,'Fungsi linear berpangkat satu pada variabel bebasnya.'),
  q('L1.2-2',1,'1.2',2,'mc','mudah','Pada fungsi y = 7x − 4, konstanta nya adalah ...',['7','x','−4','4'],2,'Konstanta adalah suku tanpa variabel, yaitu −4.'),
  q('L1.2-3',1,'1.2',2,'mcq','sedang','Pilih SEMUA yang merupakan fungsi linear.',['y = 3x + 1','y = x² − 2','y = −5x','y = 2/x','y = 9'], [0,2,4],'y = 3x+1, y = −5x, dan y = 9 (garis horizontal) adalah linear.'),
  q('L1.2-4',1,'1.2',3,'mc','sedang','Fungsi y = 7x − 4. Nilai y saat x = 3 adalah ...',['17','21','25','−17'],0,'7(3) − 4 = 21 − 4 = 17.'),
  q('L1.2-5',1,'1.2',4,'essay','sedang','Mengapa y = x² + 1 bukan fungsi linear? Jelaskan.',null,null,'Karena variabel x berpangkat dua sehingga perubahannya tidak tetap dan grafiknya berbentuk parabola, bukan garis lurus.'),

  /* ================= LATIHAN 1.3 ================= */
  q('L1.3-1',1,'1.3',2,'mc','mudah','f(x) = 4x + 2. Nilai f(5) adalah ...',['20','22','24','18'],1,'4(5) + 2 = 22.'),
  q('L1.3-2',1,'1.3',2,'short','sedang','f(x) = 3x − 1. Nilai f(4) = ...',null,['11'],'3(4) − 1 = 11.'),
  q('L1.3-3',1,'1.3',3,'mc','sedang','f(x) = 5.000x + 2.000. Tingkat perubahan fungsi tersebut adalah ...',['2.000','5.000','7.000','3.000'],1,'Tingkat perubahan = koefisien x = 5.000.'),
  q('L1.3-4',1,'1.3',3,'mc','sedang','Garis melalui (2, 12.000) dan (6, 32.000). Tingkat perubahannya adalah ...',['2.500','5.000','10.000','20.000'],1,'(32.000 − 12.000)/(6 − 2) = 20.000/4 = 5.000.'),
  q('L1.3-5',1,'1.3',4,'essay','sedang','Pada konteks harga buku, apa makna tingkat perubahan Rp5.000?',null,null,'Setiap penambahan 1 buku membuat total harga bertambah Rp5.000, yang tidak lain adalah harga satu buku.'),

  /* ================= LATIHAN 2.1 ================= */
  q('L2.1-1',2,'2.1',1,'mc','mudah','Titik (3, −2) terletak pada kuadran ...',['I','II','III','IV'],3,'x positif, y negatif → kuadran IV.'),
  q('L2.1-2',2,'2.1',2,'mc','mudah','Pada pasangan koordinat (5, 7), angka 7 menunjukkan ...',['Jarak mendatar dari sumbu Y','Jarak tegak dari sumbu X','Nilai gradien','Titik pusat'],1,'Angka kedua adalah ordinat y, yaitu jarak tegak dari sumbu X.'),
  q('L2.1-3',2,'2.1',2,'short','sedang','Titik P(−4, 6) berada di kuadran ... (tulis angka romawi)',null,['II','2'],'x negatif dan y positif → kuadran II.'),
  q('L2.1-4',2,'2.1',3,'mc','sedang','Titik yang terletak tepat pada sumbu Y adalah ...',['(4, 0)','(0, 4)','(4, 4)','(−4, −4)'],1,'Titik pada sumbu Y memiliki x = 0.'),
  q('L2.1-5',2,'2.1',4,'essay','sedang','Jelaskan perbedaan letak titik (0, 3) dan (3, 0).',null,null,'(0, 3) berada pada sumbu Y (3 satuan ke atas), sedangkan (3, 0) berada pada sumbu X (3 satuan ke kanan).'),

  /* ================= LATIHAN 2.2 ================= */
  q('L2.2-1',2,'2.2',2,'mc','mudah','Untuk y = 2x + 1, nilai y saat x = 0 adalah ...',['0','1','2','3'],1,'2(0) + 1 = 1.'),
  q('L2.2-2',2,'2.2',2,'short','sedang','Untuk y = 2x + 1, nilai y saat x = 3 adalah ...',null,['7'],'2(3) + 1 = 7.'),
  q('L2.2-3',2,'2.2',3,'mc','sedang','Grafik y = −x + 3 memotong sumbu X di titik ...',['(0, 3)','(3, 0)','(−3, 0)','(0, −3)'],1,'Saat y = 0 → x = 3 → (3, 0).'),
  q('L2.2-4',2,'2.2',3,'mcq','sedang','Pilih SEMUA titik yang terletak pada garis y = 2x + 1.',['(0, 1)','(1, 3)','(2, 4)','(3, 7)','(4, 8)'],[0,1,3],'(0,1): 1=1 ✓ ; (1,3): 3=3 ✓ ; (3,7): 7=7 ✓ ; (2,4): 4≠5 ✗ ; (4,8): 8≠9 ✗.'),
  q('L2.2-5',2,'2.2',4,'essay','sedang','Mengapa hanya dengan dua titik kita sudah dapat menggambar grafik fungsi linear?',null,null,'Karena grafik fungsi linear selalu berupa garis lurus, dan dua titik menentukan tepat satu garis lurus.'),

  /* ================= LATIHAN 2.3 ================= */
  q('L2.3-1',2,'2.3',2,'mc','mudah','Gradien garis y = 4x − 7 adalah ...',['−7','4','7','−4'],1,'Pada y = mx + c, gradien = m = 4.'),
  q('L2.3-2',2,'2.3',2,'short','sedang','Gradien garis yang melalui (1, 2) dan (4, 8) adalah ...',null,['2'],'(8−2)/(4−1) = 6/3 = 2.'),
  q('L2.3-3',2,'2.3',3,'mc','sedang','Garis dengan gradien negatif akan ...',['naik dari kiri ke kanan','turun dari kiri ke kanan','mendatar','tegak'],1,'m < 0 berarti garis turun.'),
  q('L2.3-4',2,'2.3',3,'mc','sedang','Grafik jarak (km) terhadap waktu (jam) memiliki gradien 60. Artinya ...',['Setiap 1 jam menempuh 60 km','Setiap 60 jam menempuh 1 km','Jarak tetap 60 km','Waktu tetap 60 jam'],0,'Gradien pada grafik jarak-waktu menyatakan kecepatan.'),
  q('L2.3-5',2,'2.3',4,'essay','sedang','Jelaskan arti gradien 0 pada sebuah grafik kontekstual.',null,null,'Gradien 0 berarti garis mendatar; nilai y tidak berubah walaupun x bertambah, misalnya biaya tetap yang tidak bergantung pada jumlah barang.'),

  /* ================= LATIHAN 3.1 ================= */
  q('L3.1-1',3,'3.1',1,'mc','mudah','Persamaan berikut yang grafiknya garis lurus adalah ...',['y = x² + 1','y = 2x − 5','y = 2/x','y = x³'],1,'y = 2x − 5 linear.'),
  q('L3.1-2',3,'3.1',2,'mc','mudah','Garis 2x + 3y = 12 memotong sumbu Y di titik ...',['(6, 0)','(0, 4)','(0, 6)','(4, 0)'],1,'x = 0 → 3y = 12 → y = 4.'),
  q('L3.1-3',3,'3.1',2,'short','sedang','Garis 2x + 3y = 12 memotong sumbu X di x = ...',null,['6'],'y = 0 → 2x = 12 → x = 6.'),
  q('L3.1-4',3,'3.1',3,'mc','sedang','Pada persamaan y = 150.000x + 500.000 untuk biaya tenda, angka 500.000 menyatakan ...',['Biaya per hari','Biaya tetap','Jumlah hari','Total biaya'],1,'Nilai saat x = 0 adalah biaya tetap.'),
  q('L3.1-5',3,'3.1',4,'essay','sedang','Apa hubungan antara persamaan garis dan grafiknya?',null,null,'Grafik garis adalah himpunan semua titik (x, y) yang memenuhi persamaan tersebut; setiap titik pada garis adalah penyelesaian persamaan.'),

  /* ================= LATIHAN 3.2 ================= */
  q('L3.2-1',3,'3.2',2,'mc','mudah','Persamaan garis dengan gradien 3 dan melalui titik (0, 2) adalah ...',['y = 3x + 2','y = 2x + 3','y = 3x − 2','y = −3x + 2'],0,'y = mx + c dengan c = 2.'),
  q('L3.2-2',3,'3.2',2,'short','sedang','Garis melalui (2, 5) dengan gradien 2. Nilai c pada y = 2x + c adalah ...',null,['1'],'5 = 2(2) + c → c = 1.'),
  q('L3.2-3',3,'3.2',3,'mc','sedang','Garis melalui (1, 2) dan (3, 8). Persamaannya adalah ...',['y = 3x − 1','y = 3x + 1','y = 2x + 1','y = −3x + 5'],0,'m = 6/2 = 3 ; 2 = 3(1) + c → c = −1.'),
  q('L3.2-4',3,'3.2',3,'mc','sedang','Garis melalui (2, 700.000) dan (4, 1.000.000). Model biayanya adalah ...',['y = 150.000x + 400.000','y = 150.000x + 700.000','y = 300.000x + 100.000','y = 100.000x + 500.000'],0,'m = 150.000 ; 700.000 = 300.000 + c → c = 400.000.'),
  q('L3.2-5',3,'3.2',4,'essay','sedang','Dua garis sejajar memiliki gradien bagaimana? Jelaskan alasannya.',null,null,'Kedua garis memiliki gradien sama karena arah kemiringannya identik sehingga tidak akan pernah berpotongan.'),

  /* ================= LATIHAN 3.3 ================= */
  q('L3.3-1',3,'3.3',1,'mc','mudah','Penyelesaian SPLDV secara grafik adalah ...',['titik potong dua garis','titik asal','gradien garis','titik potong sumbu Y'],0,'Titik potong memenuhi kedua persamaan.'),
  q('L3.3-2',3,'3.3',2,'mc','mudah','Diketahui y = x + 1 dan y = 2x − 1. Nilai x yang memenuhi adalah ...',['1','2','3','0'],1,'x + 1 = 2x − 1 → x = 2.'),
  q('L3.3-3',3,'3.3',2,'short','sedang','Diketahui y = 150.000x + 500.000 dan y = 250.000x. Titik potong terjadi pada x = ...',null,['5'],'150.000x + 500.000 = 250.000x → x = 5.'),
  q('L3.3-4',3,'3.3',3,'mc','sedang','Dua garis sejajar pada SPLDV berarti ...',['punya satu penyelesaian','tidak punya penyelesaian','punya dua penyelesaian','punya tak hingga penyelesaian'],1,'Garis sejajar tidak pernah berpotongan.'),
  q('L3.3-5',3,'3.3',4,'essay','sedang','Dua penyedia tenda: A = 150.000x + 500.000 dan B = 250.000x. Jika festival berlangsung 3 hari, mana yang sebaiknya dipilih? Berikan alasan.',null,null,'A(3) = 950.000 dan B(3) = 750.000, sehingga B lebih murah Rp200.000. Karena 3 hari < 5 hari (titik potong), pilih penyedia B.'),

  /* ================= LATIHAN 4.1 ================= */
  q('L4.1-1',4,'4.1',1,'mc','mudah','Biaya yang tidak berubah berapa pun jumlah barangnya disebut ...',['biaya variabel','biaya tetap','biaya total','biaya rata-rata'],1,'Biaya tetap tidak bergantung pada jumlah barang.'),
  q('L4.1-2',4,'4.1',2,'mc','mudah','Total biaya = 50.000 × jumlah porsi + 150.000. Biaya per porsi adalah ...',['150.000','50.000','200.000','100.000'],1,'Koefisien jumlah porsi adalah 50.000.'),
  q('L4.1-3',4,'4.1',2,'short','sedang','Katering: 10 porsi Rp650.000 dan 20 porsi Rp1.150.000. Biaya tetapnya adalah ... (angka saja)',null,['150000'],'m = 500.000/10 = 50.000 ; 650.000 = 500.000 + c → c = 150.000.'),
  q('L4.1-4',4,'4.1',3,'mc','sedang','Pada grafik biaya total terhadap jumlah barang, biaya tetap ditunjukkan oleh ...',['gradien garis','titik potong sumbu Y','titik potong sumbu X','kemiringan negatif'],1,'Saat jumlah = 0, biaya total = biaya tetap.'),
  q('L4.1-5',4,'4.1',4,'essay','sedang','Mengapa penting membedakan biaya tetap dan biaya variabel sebelum mengambil keputusan?',null,null,'Karena biaya variabel menentukan tambahan biaya per unit, sedangkan biaya tetap harus ditanggung berapa pun jumlahnya; keduanya menentukan titik ketika dua pilihan menjadi setara.'),

  /* ================= LATIHAN 4.2 ================= */
  q('L4.2-1',4,'4.2',1,'mc','mudah','Langkah pertama membuat model matematika adalah ...',['menghitung','mengidentifikasi informasi yang diketahui','menebak jawaban','menggambar grafik'],1,'Informasi yang diketahui menjadi dasar penyusunan model.'),
  q('L4.2-2',4,'4.2',2,'mc','mudah','Bus kecil memuat 20 orang dan bus besar 45 orang. Model untuk 300 tamu adalah ...',['20x + 45y = 300','45x + 20y = 300','20x − 45y = 300','65xy = 300'],0,'Jumlah tamu = 20x + 45y = 300.'),
  q('L4.2-3',4,'4.2',2,'short','sedang','Model 20x + 45y = 300. Jika y = 4, maka x = ...',null,['6'],'300 − 180 = 120 ; 120/20 = 6.'),
  q('L4.2-4',4,'4.2',3,'mc','sedang','Model biaya B = 800.000x + 1.500.000y. Jika x = 3 dan y = 2, total biaya = ...',['Rp5.400.000','Rp4.600.000','Rp6.400.000','Rp5.000.000'],0,'2.400.000 + 3.000.000 = 5.400.000.'),
  q('L4.2-5',4,'4.2',4,'essay','sedang','Mengapa model matematika saja belum merupakan keputusan akhir?',null,null,'Karena keputusan harus mempertimbangkan konteks nyata seperti anggaran, kenyamanan, ketersediaan, dan batasan lain yang tidak selalu tertulis dalam model.'),

  /* ================= LATIHAN 4.3 ================= */
  q('L4.3-1',4,'4.3',1,'mc','mudah','Penawaran X = 400.000x + 2.000.000 dan Y = 700.000x + 500.000. Biaya keduanya sama saat x = ...',['3','4','5','6'],2,'400.000x + 2.000.000 = 700.000x + 500.000 → 1.500.000 = 300.000x → x = 5.'),
  q('L4.3-2',4,'4.3',2,'mc','sedang','Untuk 6 hari, biaya penawaran X adalah ...',['Rp4.400.000','Rp4.700.000','Rp4.000.000','Rp5.000.000'],0,'400.000(6) + 2.000.000 = 4.400.000.'),
  q('L4.3-3',4,'4.3',3,'mc','sedang','Berdasarkan soal sebelumnya, untuk pemakaian 6 hari sebaiknya memilih ...',['Penawaran X','Penawaran Y','Keduanya sama','Tidak keduanya'],0,'X = 4.400.000 < Y = 4.700.000.'),
  q('L4.3-4',4,'4.3',3,'mcq','sulit','Pilih SEMUA pernyataan yang benar tentang X = 400.000x + 2.000.000 dan Y = 700.000x + 500.000.',['Titik potong di x = 5','Untuk x < 5, Y lebih murah','Untuk x > 5, Y lebih murah','Gradien X lebih kecil dari gradien Y','Keduanya tidak pernah bertemu'],[0,1,3],'Titik potong x = 5; x < 5 → Y lebih murah; x > 5 → X lebih murah; gradien X (400.000) < gradien Y (700.000).'),
  q('L4.3-5',4,'4.3',4,'essay','sulit','Panitia memiliki anggaran Rp4.500.000 untuk 6 hari. Berdasarkan model X dan Y, keputusan apa yang kamu ambil? Sertakan alasan berbasis perhitungan.',null,null,'X(6) = Rp4.400.000 (masih dalam anggaran) sedangkan Y(6) = Rp4.700.000 (melebihi anggaran). Maka pilih X karena lebih murah dan sesuai anggaran.'),

  /* ================= EVALUASI LEVEL 1 ================= */
  q('E1-1',1,'1.1',1,'mc','mudah','Sebuah toko menjual pulpen Rp3.000 per buah. Variabel terikat pada situasi tersebut adalah ...',['Banyak pulpen','Harga satu pulpen','Total harga','Jenis pulpen'],2,'Total harga bergantung pada banyak pulpen.',{eval:'1'}),
  q('E1-2',1,'1.1',2,'mc','mudah','Total harga 6 pulpen Rp3.000 per buah adalah ...',['Rp15.000','Rp18.000','Rp21.000','Rp24.000'],1,'3.000 × 6 = 18.000.',{eval:'1'}),
  q('E1-3',1,'1.2',2,'mc','mudah','Fungsi berikut yang bukan fungsi linear adalah ...',['y = 2x + 5','y = −x + 1','y = x² − 3','y = 4'],2,'y = x² − 3 berpangkat dua.',{eval:'1'}),
  q('E1-4',1,'1.2',2,'mc','sedang','f(x) = 6x − 5. Nilai f(2) adalah ...',['7','5','12','−7'],0,'6(2) − 5 = 7.',{eval:'1'}),
  q('E1-5',1,'1.3',2,'mc','sedang','f(x) = 2.500x + 1.000. Tingkat perubahan fungsi tersebut adalah ...',['1.000','2.500','3.500','2.000'],1,'Tingkat perubahan = koefisien x = 2.500.',{eval:'1'}),
  q('E1-6',1,'1.3',3,'mc','sedang','Tabel: b = 1,2,3,4 dan H = 8.000, 16.000, 24.000, 32.000. Tingkat perubahannya adalah ...',['4.000','8.000','16.000','24.000'],1,'Selisih tetap 8.000.',{eval:'1'}),
  q('E1-7',1,'1.3',4,'mc','sulit','Pada grafik biaya terhadap jumlah barang, tingkat perubahan menunjukkan ...',['biaya tetap','biaya per satuan barang','total biaya','jumlah barang maksimum'],1,'Gradien = biaya per satuan.',{eval:'1'}),
  q('E1-8',1,'1.1',2,'mcq','sedang','Pilih SEMUA pernyataan yang benar tentang hubungan H = 5.000b.',['H bertambah 5.000 setiap b bertambah 1','H adalah variabel terikat','b adalah variabel bebas','Grafiknya melengkung','Tingkat perubahannya berubah-ubah'],[0,1,2],'Hubungan linear: perubahan tetap dan grafiknya garis lurus.',{eval:'1'}),
  q('E1-9',1,'1.2',3,'mcq','sedang','Pilih SEMUA fungsi linear.',['y = 3x + 2','y = 10','y = x/2 + 1','y = x²','y = 5 − 2x'],[0,1,2,4],'Semua kecuali y = x² adalah linear.',{eval:'1'}),
  q('E1-10',1,'1.3',2,'mcq','sulit','Diketahui f(x) = 4x + 1. Pilih SEMUA pernyataan yang benar.',['f(0) = 1','f(2) = 9','f(3) = 13','f(−1) = −3','Tingkat perubahan = 1'],[0,1,2,3],'f(0)=1, f(2)=9, f(3)=13, f(−1)=−3, tingkat perubahan = 4.',{eval:'1'}),
  q('E1-11',1,'1.2',2,'short','mudah','f(x) = 3x + 2. Nilai f(5) = ...',null,['17'],'15 + 2 = 17.',{eval:'1'}),
  q('E1-12',1,'1.3',3,'short','sedang','Garis melalui (1, 4) dan (3, 10). Gradiennya = ...',null,['3'],'(10−4)/(3−1) = 3.',{eval:'1'}),
  q('E1-13',1,'1.1',4,'short','sedang','Harga 1 buku Rp6.000. Total harga 9 buku = ... (angka saja)',null,['54000'],'6.000 × 9 = 54.000.',{eval:'1'}),
  q('E1-14',1,'1.3',4,'essay','sedang','Pak Damar menetapkan biaya H = 5.000b + 1.000 (biaya kemasan). Hitung total biaya 5 buku, lalu jelaskan makna angka 1.000.',null,null,'H(5) = 25.000 + 1.000 = Rp26.000. Angka 1.000 adalah biaya tetap (kemasan) yang tidak bergantung pada jumlah buku.',{eval:'1'}),
  q('E1-15',1,'1.2',4,'essay','sedang','Jelaskan perbedaan koefisien dan konstanta pada fungsi y = 7x − 2, serta pengaruhnya terhadap grafik.',null,null,'Koefisien 7 menentukan kemiringan (setiap x naik 1, y naik 7); konstanta −2 menentukan titik potong sumbu Y di (0, −2).',{eval:'1'}),

  /* ================= EVALUASI LEVEL 2 ================= */
  q('E2-1',2,'2.1',1,'mc','mudah','Titik (−5, 2) terletak di kuadran ...',['I','II','III','IV'],1,'x negatif, y positif → kuadran II.',{eval:'2'}),
  q('E2-2',2,'2.1',2,'mc','mudah','Titik yang terletak pada sumbu X adalah ...',['(0, 5)','(5, 0)','(5, 5)','(−5, −5)'],1,'Titik pada sumbu X memiliki y = 0.',{eval:'2'}),
  q('E2-3',2,'2.2',2,'mc','mudah','Untuk y = 3x − 2, nilai y saat x = 2 adalah ...',['4','6','8','2'],0,'3(2) − 2 = 4.',{eval:'2'}),
  q('E2-4',2,'2.2',3,'mc','sedang','Grafik y = 2x − 4 memotong sumbu X di titik ...',['(0, −4)','(2, 0)','(−2, 0)','(4, 0)'],1,'y = 0 → 2x = 4 → x = 2.',{eval:'2'}),
  q('E2-5',2,'2.3',2,'mc','mudah','Gradien garis y = −3x + 5 adalah ...',['5','3','−3','−5'],2,'m = −3.',{eval:'2'}),
  q('E2-6',2,'2.3',2,'mc','sedang','Gradien garis melalui (2, 3) dan (6, 11) adalah ...',['1','2','3','4'],1,'(11−3)/(6−2) = 8/4 = 2.',{eval:'2'}),
  q('E2-7',2,'2.3',4,'mc','sedang','Gradien garis horizontal adalah ...',['1','0','tidak terdefinisi','−1'],1,'Tidak ada perubahan vertikal → m = 0.',{eval:'2'}),
  q('E2-8',2,'2.2',2,'mcq','sedang','Pilih SEMUA titik yang terletak pada garis y = −x + 4.',['(0, 4)','(1, 3)','(2, 3)','(4, 0)','(5, −1)'],[0,1,3,4],'(2,3) tidak memenuhi karena −2+4 = 2.',{eval:'2'}),
  q('E2-9',2,'2.3',3,'mcq','sedang','Pilih SEMUA pernyataan yang benar tentang gradien.',['m > 0 → garis naik','m < 0 → garis turun','m = 0 → garis horizontal','garis vertikal memiliki m = 0','gradien = Δx/Δy'],[0,1,2],'Garis vertikal gradiennya tidak terdefinisi; gradien = Δy/Δx.',{eval:'2'}),
  q('E2-10',2,'2.1',3,'mcq','sulit','Pilih SEMUA titik yang berada di kuadran III.',['(−1, −2)','(−3, 5)','(2, −4)','(−6, −1)','(5, 6)'],[0,3],'Kuadran III memiliki x negatif dan y negatif.',{eval:'2'}),
  q('E2-11',2,'2.2',2,'short','mudah','Untuk y = 4x − 1, nilai y saat x = 3 adalah ...',null,['11'],'12 − 1 = 11.',{eval:'2'}),
  q('E2-12',2,'2.3',2,'short','sedang','Gradien garis melalui (0, 0) dan (4, 10) adalah ...',null,['2.5','5/2'],'10/4 = 2,5.',{eval:'2'}),
  q('E2-13',2,'2.2',3,'short','sedang','Garis y = 5x + 10 memotong sumbu Y di y = ...',null,['10'],'Saat x = 0 → y = 10.',{eval:'2'}),
  q('E2-14',2,'2.3',4,'essay','sedang','Grafik jarak terhadap waktu menunjukkan garis melalui (0,0) dan (2, 120). Tentukan gradien dan tafsirkan hasilnya.',null,null,'m = 120/2 = 60. Gradien menyatakan kecepatan 60 km/jam, artinya setiap 1 jam menempuh 60 km.',{eval:'2'}),
  q('E2-15',2,'2.2',4,'essay','sedang','Buatlah tabel nilai untuk y = 2x − 1 dengan x = 0, 1, 2, lalu jelaskan bagaimana tabel itu membantumu menggambar grafik.',null,null,'Tabel: (0,−1), (1,1), (2,3). Pasangan koordinat tersebut diletakkan pada bidang Kartesius lalu dihubungkan sehingga membentuk garis lurus.',{eval:'2'}),

  /* ================= EVALUASI LEVEL 3 ================= */
  q('E3-1',3,'3.1',1,'mc','mudah','Bentuk umum persamaan garis lurus adalah ...',['y = ax² + b','y = mx + c','y = a/x','y = aˣ'],1,'Bentuk umum garis lurus adalah y = mx + c.',{eval:'3'}),
  q('E3-2',3,'3.1',2,'mc','mudah','Garis 3x + 4y = 24 memotong sumbu Y di ...',['(8, 0)','(0, 6)','(0, 8)','(6, 0)'],1,'x = 0 → 4y = 24 → y = 6.',{eval:'3'}),
  q('E3-3',3,'3.2',2,'mc','sedang','Persamaan garis dengan gradien −2 melalui (1, 3) adalah ...',['y = −2x + 5','y = −2x − 5','y = 2x + 1','y = −2x + 1'],0,'3 = −2(1) + c → c = 5.',{eval:'3'}),
  q('E3-4',3,'3.2',2,'mc','sedang','Garis melalui (2, 4) dan (6, 12). Persamaannya adalah ...',['y = 2x','y = 2x + 1','y = x + 2','y = 4x − 4'],0,'m = 8/4 = 2 ; 4 = 2(2) + c → c = 0.',{eval:'3'}),
  q('E3-5',3,'3.3',2,'mc','sedang','Penyelesaian SPLDV y = x + 2 dan y = 3x − 4 adalah ...',['(3, 5)','(2, 4)','(4, 6)','(1, 3)'],0,'x + 2 = 3x − 4 → x = 3, y = 5.',{eval:'3'}),
  q('E3-6',3,'3.3',3,'mc','sulit','SPLDV dengan dua garis berimpit memiliki penyelesaian ...',['tidak ada','tepat satu','tak hingga','dua'],2,'Garis berimpit memiliki tak hingga titik persekutuan.',{eval:'3'}),
  q('E3-7',3,'3.3',4,'mc','sulit','A = 200.000x + 1.000.000 dan B = 400.000x. Titik potongnya terjadi pada x = ...',['3','4','5','6'],2,'200.000x + 1.000.000 = 400.000x → x = 5.',{eval:'3'}),
  q('E3-8',3,'3.2',2,'mcq','sedang','Pilih SEMUA persamaan yang memiliki gradien 3.',['y = 3x + 1','y = 3x − 7','y = x + 3','3x − y = 4','y = −3x'],[0,1,3],'3x − y = 4 → y = 3x − 4, gradien 3.',{eval:'3'}),
  q('E3-9',3,'3.3',3,'mcq','sulit','Pilih SEMUA pernyataan yang benar tentang SPLDV.',['Penyelesaian grafik berupa titik potong','Garis sejajar → tidak ada penyelesaian','Garis berimpit → tak hingga penyelesaian','Selalu punya satu penyelesaian','Metode eliminasi menghilangkan satu variabel'],[0,1,2,4],'SPLDV tidak selalu punya satu penyelesaian.',{eval:'3'}),
  q('E3-10',3,'3.1',3,'mcq','sedang','Pilih SEMUA ciri persamaan garis lurus.',['Variabel berpangkat satu','Grafiknya garis lurus','Tidak ada perkalian antarvariabel','Grafiknya selalu melalui (0,0)','Dapat ditulis y = mx + c'],[0,1,2,4],'Garis hanya melalui (0,0) jika c = 0.',{eval:'3'}),
  q('E3-11',3,'3.1',2,'short','mudah','Garis 2x + 5y = 20 memotong sumbu X di x = ...',null,['10'],'y = 0 → 2x = 20 → x = 10.',{eval:'3'}),
  q('E3-12',3,'3.2',2,'short','sedang','Garis melalui (4, 1) dengan gradien 3. Nilai c pada y = 3x + c adalah ...',null,['-11','−11'],'1 = 12 + c → c = −11.',{eval:'3'}),
  q('E3-13',3,'3.3',2,'short','sedang','y = 2x + 1 dan y = x + 4 berpotongan di x = ...',null,['3'],'2x + 1 = x + 4 → x = 3.',{eval:'3'}),
  q('E3-14',3,'3.3',4,'essay','sulit','Dua penyedia: A = 200.000x + 1.000.000 dan B = 400.000x. Festival berlangsung 4 hari. Tentukan pilihan terbaik beserta alasannya.',null,null,'A(4) = 1.800.000 dan B(4) = 1.600.000. Karena 4 hari < 5 hari (titik potong), penyedia B lebih murah Rp200.000 sehingga B sebaiknya dipilih.',{eval:'3'}),
  q('E3-15',3,'3.2',4,'essay','sedang','Jelaskan langkah-langkah menentukan persamaan garis jika diketahui dua titik.',null,null,'Hitung gradien m = (y₂−y₁)/(x₂−x₁), lalu gunakan y − y₁ = m(x − x₁), kemudian sederhanakan ke bentuk y = mx + c.',{eval:'3'}),

  /* ================= EVALUASI LEVEL 4 ================= */
  q('E4-1',4,'4.1',1,'mc','mudah','Biaya yang besarnya bergantung pada jumlah barang disebut ...',['biaya tetap','biaya variabel','biaya total','biaya administrasi'],1,'Biaya variabel berubah sesuai jumlah barang.',{eval:'4'}),
  q('E4-2',4,'4.1',2,'mc','mudah','Model biaya y = 40.000x + 200.000. Biaya tetapnya adalah ...',['40.000','200.000','240.000','160.000'],1,'Nilai saat x = 0 adalah 200.000.',{eval:'4'}),
  q('E4-3',4,'4.2',2,'mc','sedang','Bus kecil memuat 15 orang, bus besar 40 orang. Model untuk 240 tamu adalah ...',['15x + 40y = 240','40x + 15y = 240','55xy = 240','15x − 40y = 240'],0,'Jumlah tamu = 15x + 40y = 240.',{eval:'4'}),
  q('E4-4',4,'4.2',3,'mc','sedang','Model 15x + 40y = 240. Jika y = 3, maka x = ...',['6','8','10','12'],1,'240 − 120 = 120 ; 120/15 = 8.',{eval:'4'}),
  q('E4-5',4,'4.3',2,'mc','sedang','X = 300.000x + 1.500.000 dan Y = 600.000x + 300.000. Biaya sama saat x = ...',['3','4','5','6'],1,'1.200.000 = 300.000x → x = 4.',{eval:'4'}),
  q('E4-6',4,'4.3',3,'mc','sedang','Untuk pemakaian 6 hari, pilihan yang lebih murah pada soal sebelumnya adalah ...',['X','Y','sama','tidak dapat ditentukan'],0,'X(6) = 3.300.000 ; Y(6) = 3.900.000.',{eval:'4'}),
  q('E4-7',4,'4.3',4,'mc','sulit','Kesimpulan yang paling tepat jika anggaran Rp3.500.000 dan kebutuhan 6 hari adalah ...',['Pilih X karena sesuai anggaran','Pilih Y karena lebih murah','Tidak ada pilihan yang sesuai anggaran','Tunda festival'],0,'X(6) = 3.300.000 ≤ 3.500.000 ; Y(6) = 3.900.000 melebihi anggaran.',{eval:'4'}),
  q('E4-8',4,'4.1',2,'mcq','sedang','Pilih SEMUA yang termasuk biaya tetap pada penyelenggaraan festival.',['Sewa panggung','Biaya izin keramaian','Konsumsi per tamu','Honor artis tetap','Harga tiket masuk'],[0,1,3],'Konsumsi per tamu bergantung jumlah tamu; harga tiket adalah pemasukan.',{eval:'4'}),
  q('E4-9',4,'4.2',3,'mcq','sulit','Model 15x + 40y = 240. Pilih SEMUA pasangan yang memenuhi.',['(16, 0)','(8, 3)','(0, 6)','(4, 5)','(10, 2)'],[0,1,2],'(4,5): 60+200=260 ≠ 240 ; (10,2): 150+80=230 ≠ 240.',{eval:'4'}),
  q('E4-10',4,'4.3',4,'mcq','sulit','Pilih SEMUA pernyataan yang benar tentang X = 300.000x + 1.500.000 dan Y = 600.000x + 300.000.',['Titik potong x = 4','Gradien X lebih kecil','Untuk x < 4, Y lebih murah','Untuk x > 4, Y lebih murah','Keduanya sejajar'],[0,1,2],'Untuk x > 4, X lebih murah.',{eval:'4'}),
  q('E4-11',4,'4.1',2,'short','mudah','Total biaya = 25.000 × porsi + 100.000. Biaya 8 porsi = ... (angka saja)',null,['300000'],'25.000(8) + 100.000 = 300.000.',{eval:'4'}),
  q('E4-12',4,'4.2',2,'short','sedang','Model 15x + 40y = 240. Jika x = 8, maka y = ...',null,['3'],'240 − 120 = 120 ; 120/40 = 3.',{eval:'4'}),
  q('E4-13',4,'4.3',3,'short','sedang','X = 300.000x + 1.500.000. Biaya untuk 5 hari = ... (angka saja)',null,['3000000'],'1.500.000 + 1.500.000 = 3.000.000.',{eval:'4'}),
  q('E4-14',4,'4.2',4,'essay','sulit','Panitia harus mengangkut 240 tamu dengan bus kecil (15 orang) dan bus besar (40 orang). Tentukan dua kemungkinan komposisi bus dan jelaskan mana yang kamu rekomendasikan.',null,null,'Model: 15x + 40y = 240. Kemungkinan: (16, 0) → 16 bus kecil; (8, 3) → 8 bus kecil + 3 bus besar; (0, 6) → 6 bus besar. Rekomendasi dapat memilih (8, 3) karena jumlah kendaraan lebih sedikit (11 bus) sehingga lebih efisien, dengan alasan berbasis perhitungan.',{eval:'4'}),
  q('E4-15',4,'4.3',4,'essay','sulit','Jelaskan bagaimana kamu membandingkan dua penawaran biaya menggunakan model fungsi linear, dan mengapa titik potong penting dalam pengambilan keputusan.',null,null,'Setiap penawaran dimodelkan y = mx + c. Titik potong dicari dengan menyamakan kedua persamaan. Titik potong menandai jumlah pemakaian ketika kedua pilihan bernilai sama; sebelum titik itu pilihan dengan biaya tetap kecil lebih murah, setelahnya pilihan dengan gradien kecil lebih murah. Dengan begitu keputusan dapat diambil berdasarkan perhitungan, bukan perkiraan.',{eval:'4'}),

  /* ================= PRETEST ================= */
  q('PRE-1',0,'pretest',1,'mc','mudah','Sebuah taksi menetapkan tarif buka pintu Rp10.000 dan Rp5.000 per km. Jika x adalah jarak (km), model biayanya adalah ...',['y = 5.000x','y = 10.000x + 5.000','y = 5.000x + 10.000','y = 15.000x'],2,'Biaya tetap 10.000 dan biaya per km 5.000.',{eval:'pretest'}),
  q('PRE-2',0,'pretest',2,'mc','mudah','Nilai y pada y = 3x + 4 ketika x = 5 adalah ...',['15','18','19','23'],2,'15 + 4 = 19.',{eval:'pretest'}),
  q('PRE-3',0,'pretest',1,'mc','mudah','Titik (2, −5) berada di kuadran ...',['I','II','III','IV'],3,'x positif, y negatif.',{eval:'pretest'}),
  q('PRE-4',0,'pretest',2,'mc','sedang','Gradien garis melalui (1, 2) dan (5, 10) adalah ...',['1','2','3','4'],1,'8/4 = 2.',{eval:'pretest'}),
  q('PRE-5',0,'pretest',3,'mc','sedang','Grafik y = 2x − 6 memotong sumbu X di ...',['(3, 0)','(0, 3)','(6, 0)','(0, −6)'],0,'2x = 6 → x = 3.',{eval:'pretest'}),
  q('PRE-6',0,'pretest',2,'mc','sedang','Penyelesaian y = x + 1 dan y = 2x − 2 adalah ...',['(3, 4)','(2, 3)','(1, 2)','(4, 5)'],0,'x + 1 = 2x − 2 → x = 3, y = 4.',{eval:'pretest'}),
  q('PRE-7',0,'pretest',4,'mc','sulit','Pada grafik biaya terhadap jumlah barang, biaya tetap ditunjukkan oleh ...',['gradien','titik potong sumbu Y','titik potong sumbu X','luas daerah'],1,'Saat jumlah = 0, biaya = biaya tetap.',{eval:'pretest'}),
  q('PRE-8',0,'pretest',2,'mcq','sedang','Pilih SEMUA fungsi linear.',['y = 2x + 3','y = x²','y = 5','y = 1/x','y = −4x'],[0,2,4],'y = x² dan y = 1/x bukan linear.',{eval:'pretest'}),
  q('PRE-9',0,'pretest',3,'mcq','sedang','Pilih SEMUA titik pada garis y = 2x − 1.',['(0, −1)','(1, 1)','(2, 3)','(3, 4)','(4, 7)'],[0,1,2,4],'(3,4) tidak memenuhi karena 2(3)−1 = 5.',{eval:'pretest'}),
  q('PRE-10',0,'pretest',1,'mcq','sulit','Pilih SEMUA yang merupakan variabel pada situasi "total biaya sewa sepeda bergantung pada lama sewa".',['Lama sewa','Total biaya','Harga sepeda','Tarif per jam','Nama penyewa'],[0,1],'Variabel yang berubah: lama sewa dan total biaya.',{eval:'pretest'}),
  q('PRE-11',0,'pretest',2,'short','mudah','y = 4x + 3. Nilai y saat x = 2 adalah ...',null,['11'],'8 + 3 = 11.',{eval:'pretest'}),
  q('PRE-12',0,'pretest',2,'short','sedang','Gradien garis y = −5x + 2 adalah ...',null,['-5','−5'],'m = −5.',{eval:'pretest'}),
  q('PRE-13',0,'pretest',3,'short','sedang','Garis y = 3x + 9 memotong sumbu Y di y = ...',null,['9'],'x = 0 → y = 9.',{eval:'pretest'}),
  q('PRE-14',0,'pretest',4,'essay','sedang','Jelaskan dengan bahasamu sendiri apa itu fungsi linear dan berikan satu contoh penerapannya di kehidupan sehari-hari.',null,null,'Fungsi linear adalah hubungan dua variabel yang perubahannya tetap dan grafiknya garis lurus, berbentuk y = mx + c. Contoh: total biaya taksi = tarif per km × jarak + tarif buka pintu.',{eval:'pretest'}),
  q('PRE-15',0,'pretest',4,'essay','sulit','Dua paket internet: A = 50.000 + 10.000x dan B = 20.000x (x = GB). Tentukan titik potongnya dan jelaskan artinya.',null,null,'50.000 + 10.000x = 20.000x → x = 5. Artinya pada pemakaian 5 GB biaya kedua paket sama; di bawah 5 GB paket A lebih murah, di atas 5 GB paket B lebih murah.',{eval:'pretest'}),

  /* ================= POSTTEST ================= */
  q('POST-1',0,'posttest',1,'mc','mudah','Sebuah warnet menetapkan biaya tetap Rp8.000 dan Rp4.000 per jam. Model biayanya adalah ...',['y = 4.000x','y = 8.000x + 4.000','y = 4.000x + 8.000','y = 12.000x'],2,'Biaya tetap 8.000, per jam 4.000.',{eval:'posttest'}),
  q('POST-2',0,'posttest',2,'mc','mudah','Nilai y pada y = 5x − 2 ketika x = 4 adalah ...',['18','20','22','16'],0,'20 − 2 = 18.',{eval:'posttest'}),
  q('POST-3',0,'posttest',1,'mc','mudah','Titik (−3, −7) berada di kuadran ...',['I','II','III','IV'],2,'x dan y keduanya negatif.',{eval:'posttest'}),
  q('POST-4',0,'posttest',2,'mc','sedang','Gradien garis melalui (2, 1) dan (6, 9) adalah ...',['1','2','3','4'],1,'8/4 = 2.',{eval:'posttest'}),
  q('POST-5',0,'posttest',3,'mc','sedang','Grafik y = 3x − 9 memotong sumbu X di ...',['(3, 0)','(0, 3)','(9, 0)','(0, −9)'],0,'3x = 9 → x = 3.',{eval:'posttest'}),
  q('POST-6',0,'posttest',2,'mc','sedang','Penyelesaian y = 2x − 3 dan y = x + 2 adalah ...',['(5, 7)','(4, 6)','(3, 5)','(6, 8)'],0,'2x − 3 = x + 2 → x = 5, y = 7.',{eval:'posttest'}),
  q('POST-7',0,'posttest',4,'mc','sulit','Pada grafik biaya per satuan barang, gradien menunjukkan ...',['biaya tetap','biaya variabel per satuan','total biaya','laba bersih'],1,'Gradien = biaya per satuan.',{eval:'posttest'}),
  q('POST-8',0,'posttest',2,'mcq','sedang','Pilih SEMUA fungsi linear.',['y = 7x − 1','y = x³','y = 12','y = 2/x','y = −x + 6'],[0,2,4],'y = x³ dan y = 2/x bukan linear.',{eval:'posttest'}),
  q('POST-9',0,'posttest',3,'mcq','sedang','Pilih SEMUA titik pada garis y = −2x + 3.',['(0, 3)','(1, 1)','(2, −1)','(3, −3)','(4, −4)'],[0,1,2],'(3,−3) salah karena −6+3 = −3 ✓ ... periksa: −2(3)+3 = −3 sehingga (3,−3) juga benar; (4,−4): −8+3 = −5 ✗.','Periksa tiap titik dengan substitusi.',{eval:'posttest', answer:[0,1,2,3]}),
  q('POST-10',0,'posttest',1,'mcq','sulit','Pilih SEMUA yang merupakan variabel pada situasi "biaya katering bergantung pada jumlah porsi".',['Jumlah porsi','Total biaya','Nama katering','Biaya per porsi','Alamat katering'],[0,1],'Variabel: jumlah porsi dan total biaya.',{eval:'posttest'}),
  q('POST-11',0,'posttest',2,'short','mudah','y = 6x + 1. Nilai y saat x = 3 adalah ...',null,['19'],'18 + 1 = 19.',{eval:'posttest'}),
  q('POST-12',0,'posttest',2,'short','sedang','Gradien garis y = −4x + 7 adalah ...',null,['-4','−4'],'m = −4.',{eval:'posttest'}),
  q('POST-13',0,'posttest',3,'short','sedang','Garis y = 2x + 12 memotong sumbu Y di y = ...',null,['12'],'x = 0 → y = 12.',{eval:'posttest'}),
  q('POST-14',0,'posttest',4,'essay','sedang','Jelaskan dengan bahasamu sendiri apa itu fungsi linear dan berikan satu contoh penerapannya di kehidupan sehari-hari.',null,null,'Fungsi linear adalah hubungan dua variabel dengan perubahan tetap dan grafik garis lurus berbentuk y = mx + c. Contoh: biaya warnet = tarif per jam × lama pemakaian + biaya tetap.',{eval:'posttest'}),
  q('POST-15',0,'posttest',4,'essay','sulit','Dua penyedia katering: P = 30.000 + 15.000x dan Q = 25.000x (x = jumlah porsi dalam puluhan). Tentukan titik potongnya dan jelaskan artinya dalam pemilihan penyedia.',null,null,'30.000 + 15.000x = 25.000x → x = 3. Pada 30 porsi biaya keduanya sama; di bawah itu P lebih murah, di atas itu Q lebih murah.',{eval:'posttest'})
];