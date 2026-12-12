-- ============================================================================
-- GABUNGAN SEED DATA LENGKAP MATHFUNGSI (AMAN & ANTI-ERROR FOREIGN KEY)
-- ============================================================================

-- 1. Seed 4 Level Utama Kota Mathfungsi
INSERT INTO public.levels (level_number, title, topic, character_name, story_intro, theme_color) VALUES
(1, 'Pasar Mathfungsi', 'Konsep Fungsi Linear dan Tingkat Perubahan', 'Pak Damar & Naya', 'Menjelang Festival Kota Cerdas, Pak Damar (penjual buku) dan Naya (kurir logistik) kewalahan menghitung total harga pesanan serta tarif pengiriman antar-zona.', '#38BDF8'),
(2, 'Taman Mathfungsi', 'Grafik Fungsi Linear dan Gradien', 'Bu Rani', 'Bu Rani sedang merancang jalur pejalan kaki dan lintasan sepeda di Taman Mathfungsi agar kemiringannya aman dan nyaman dilalui pengunjung festival.', '#34D399'),
(3, 'Festival Mathfungsi', 'Persamaan Garis Lurus dan Sistem Persamaan Linear', 'Kak Arga', 'Kak Arga selaku panitia festival harus membandingkan dua vendor penyewaan tenda dan panggung untuk menentukan titik impas anggaran terbaik.', '#A78BFA'),
(4, 'Misi Akhir Mathfungsi', 'Penerapan Fungsi Linear dalam Kehidupan Sehari-hari', 'Warga Kota Mathfungsi', 'Hari pembukaan Festival Kota Cerdas tiba! Gabungkan seluruh kemampuanmu untuk membantu panitia mengambil keputusan akhir secara matematis.', '#FB7185')
ON CONFLICT (level_number) DO NOTHING;

-- 2. Seed 12 Sublevel (Mengambil level_id secara dinamis dari level_number)
INSERT INTO public.sublevels (level_id, sublevel_code, title, order_index)
SELECT l.id, v.code, v.title, v.ord
FROM (VALUES
  (1, '1.1', 'Mengenal Hubungan Antarvariabel', 1),
  (1, '1.2', 'Memahami Konsep Fungsi Linear', 2),
  (1, '1.3', 'Menentukan Nilai dan Tingkat Perubahan', 3),
  (2, '2.1', 'Mengenal Bidang Koordinat dan Titik Koordinat', 1),
  (2, '2.2', 'Menggambar Grafik Fungsi Linear', 2),
  (2, '2.3', 'Menentukan dan Menafsirkan Gradien', 3),
  (3, '3.1', 'Memahami Persamaan Garis Lurus', 1),
  (3, '3.2', 'Menentukan Persamaan Garis', 2),
  (3, '3.3', 'Menyelesaikan Sistem Persamaan Linear', 3),
  (4, '4.1', 'Mengenal Penerapan Fungsi Linear', 1),
  (4, '4.2', 'Membuat Model Matematika', 2),
  (4, '4.3', 'Misi Proyek dan Pemecahan Masalah', 3)
) AS v(lvl_num, code, title, ord)
JOIN public.levels l ON l.level_number = v.lvl_num
ON CONFLICT (sublevel_code) DO NOTHING;

-- 3. Bersihkan konten lama agar tidak ganda, lalu isi Konten Sublevel 1.1 - 4.3
DELETE FROM public.learning_contents;

-- Konten Lengkap Sublevel 1.1 (Cerita, Eksplorasi, Materi, Contoh Soal)
WITH s11 AS (SELECT id FROM public.sublevels WHERE sublevel_code = '1.1')
INSERT INTO public.learning_contents (sublevel_id, section_type, title, content_json, order_index)
SELECT id, 'story', 'Toko Buku Pak Damar di Pasar Mathfungsi',
  '{"narrative": "Pagi itu Pasar Mathfungsi sangat ramai. Pak Damar menjual paket buku catatan literasi seharga Rp5.000 per buku. Banyak pembeli memesan dalam jumlah berbeda-beda, dan Naya si kurir juga perlu mencatat ongkos kirim Rp3.000 per km. Yuk bantu Pak Damar menyusun pola hubungannya!"}'::jsonb, 1
FROM s11
UNION ALL
SELECT id, 'exploration', 'Amati Pola Pembelian Buku',
  '{"prompt": "Jika 1 buku berharga Rp5.000, 2 buku berharga Rp10.000, dan 3 buku berharga Rp15.000, besaran apa saja yang berubah dan besaran mana yang nilainya selalu tetap?"}'::jsonb, 2
FROM s11
UNION ALL
SELECT id, 'material', 'Variabel Bebas, Variabel Terikat, dan Pola Perubahan',
  '{"paragraphs": ["Dalam permasalahan sehari-hari, terdapat dua jenis besaran yang saling berhubungan. Variabel bebas (x) adalah besaran yang nilainya dapat ditentukan atau berubah lebih dulu (misalnya jumlah buku yang dibeli).", "Variabel terikat (y) adalah besaran yang nilainya bergantung pada variabel bebas (misalnya total harga yang harus dibayar)."], "formula": "Total Harga (y) = Harga Satuan × Jumlah Buku (x)"}'::jsonb, 3
FROM s11
UNION ALL
SELECT id, 'example', 'Menghitung Paket Buku Persiapan Festival',
  '{"problem": "Naya membantu Pak Damar mengantar pesanan buku tulis seharga Rp5.000 per buah dengan biaya bungkus tetap Rp2.000 per paket. Berapa total biaya jika pembeli memesan 6 buku?", "known": "Harga 1 buku = Rp5.000, biaya bungkus = Rp2.000, jumlah buku (x) = 6.", "asked": "Total biaya pembayaran (y).", "solution": "y = 5.000(6) + 2.000 = 30.000 + 2.000 = Rp32.000.\nInterpretasi: Pembeli harus membayar Rp32.000 untuk 6 buku beserta bungkusnya."}'::jsonb, 4
FROM s11;

-- Konten Cerita & Materi Sublevel 1.2 - 4.3
INSERT INTO public.learning_contents (sublevel_id, section_type, title, content_json, order_index)
SELECT s.id, 'story', 'Petualangan Sublevel ' || s.sublevel_code || ': ' || s.title,
  jsonb_build_object(
    'narrative',
    CASE s.sublevel_code
      WHEN '1.2' THEN 'Pak Damar mencatat bahwa setiap paket buku memiliki biaya administrasi tetap Rp2.000 ditambah Rp5.000 per buku. Mari kenali bentuk umum fungsi linear f(x) = mx + c!'
      WHEN '1.3' THEN 'Naya membandingkan tarif pengiriman antar-zona di Kota Mathfungsi untuk melihat berapa kenaikan biaya tiap tambahan 1 kilometer jarak tempuh.'
      WHEN '2.1' THEN 'Bu Rani menggambar denah Taman Mathfungsi di atas bidang berpetak dengan sumbu mendatar (X) dan sumbu tegak (Y) untuk menentukan letak air mancur.'
      WHEN '2.2' THEN 'Agar jalur sepeda taman lurus sempurna, Bu Rani menghubungkan titik-titik koordinat hasil persamaan y = 2x + 1 menjadi sebuah garis lurus.'
      WHEN '2.3' THEN 'Bu Rani mengukur kemiringan (gradien) jalur landai taman agar aman bagi kursi roda dan sepeda anak-anak.'
      WHEN '3.1' THEN 'Kak Arga memeriksa persamaan garis anggaran dekorasi Festival Kota Cerdas dalam bentuk eksplisit y = mx + c dan implisit ax + by = c.'
      WHEN '3.2' THEN 'Berdasarkan catatan dua titik pengeluaran hari pertama dan ketiga, Kak Arga menyusun persamaan garis lurus untuk memprediksi kebutuhan hari kelima.'
      WHEN '3.3' THEN 'Panitia membandingkan Vendor Tenda A (sewa tetap Rp300.000 + Rp20.000/kursi) dan Vendor B (sewa tetap Rp150.000 + Rp35.000/kursi) untuk mencari titik potong biaya yang sama.'
      WHEN '4.1' THEN 'Menjelang pembukaan festival, seluruh stan UMKM menghitung hubungan biaya tetap stan dan biaya variabel bahan baku.'
      WHEN '4.2' THEN 'Siswa menyusun model matematika dari brosur tarif listrik dan tiket masuk wahana Festival Kota Cerdas.'
      ELSE 'Misi Akhir! Gabungkan konsep tabel, gradien, grafik, dan titik potong dua garis untuk menentukan paket vendor paling hemat bagi Kota Mathfungsi.'
    END
  ), 1
FROM public.sublevels s
WHERE s.sublevel_code <> '1.1';

-- 4. Seed 12 Misi Sublevel
INSERT INTO public.missions (sublevel_id, title, story_context, xp_reward)
SELECT id,
  'Misi ' || sublevel_code || ': ' || title,
  'Bantu karakter Kota Mathfungsi menyelesaikan tantangan "' || title || '". Tuliskan variabel yang diketahui, model fungsi linear yang terbentuk, serta kesimpulan keputusanmu!',
  50
FROM public.sublevels
ON CONFLICT (sublevel_id) DO NOTHING;

-- 5. Seed Evaluasi Pertemuan (Mengambil level_id secara dinamis)
INSERT INTO public.evaluations (eval_code, title, level_id, duration_minutes, max_attempts, passing_score)
SELECT v.ecode, v.title, l.id, v.dur, v.att, 75
FROM (VALUES
  ('PRETEST', 'Pertemuan 1: Pretest Kemampuan Literasi Numerasi', NULL, 40, 1),
  ('EVAL_L1', 'Evaluasi Level 1: Pasar Mathfungsi', 1, 45, 2),
  ('EVAL_L2', 'Evaluasi Level 2: Taman Mathfungsi', 2, 45, 2),
  ('EVAL_L3', 'Evaluasi Level 3: Festival Mathfungsi', 3, 45, 2),
  ('EVAL_L4', 'Evaluasi Level 4: Misi Akhir Mathfungsi', 4, 45, 2),
  ('POSTTEST', 'Pertemuan 6: Posttest Kemampuan Literasi Numerasi', NULL, 40, 1)
) AS v(ecode, title, lvl_num, dur, att)
LEFT JOIN public.levels l ON l.level_number = v.lvl_num
ON CONFLICT (eval_code) DO NOTHING;

-- 6. RPC Aman untuk Pengajuan Lupa Password Siswa
CREATE OR REPLACE FUNCTION public.request_student_password_reset(p_nisn VARCHAR)
RETURNS JSONB AS $$
DECLARE
  v_student_id UUID;
  v_existing INT;
BEGIN
  SELECT id INTO v_student_id FROM public.students WHERE nisn = p_nisn;
  IF v_student_id IS NULL THEN
    RETURN jsonb_build_object('success', false, 'message', 'NISN tidak ditemukan. Periksa kembali NISN Anda.');
  END IF;

  SELECT COUNT(*) INTO v_existing
  FROM public.password_reset_requests
  WHERE student_id = v_student_id AND status = 'pending';

  IF v_existing > 0 THEN
    RETURN jsonb_build_object('success', false, 'message', 'Permintaan reset password Anda sudah masuk dan sedang menunggu persetujuan guru.');
  END IF;

  INSERT INTO public.password_reset_requests (student_id, status)
  VALUES (v_student_id, 'pending');

  RETURN jsonb_build_object('success', true, 'message', 'Permintaan reset password berhasil dikirim ke guru.');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 7. Contoh Soal Latihan Kontekstual Sublevel 1.1
DO $$
DECLARE
  v_sub11 INT;
  v_q1 UUID;
  v_v1 UUID;
BEGIN
  SELECT id INTO v_sub11 FROM public.sublevels WHERE sublevel_code = '1.1';

  IF v_sub11 IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM public.questions WHERE sublevel_id = v_sub11 AND category = 'practice'
  ) THEN
    INSERT INTO public.questions (sublevel_id, category, numeracy_indicator, question_type, difficulty, current_version)
    VALUES (v_sub11, 'practice', 2, 'mcq', 'easy', 1)
    RETURNING id INTO v_q1;

    INSERT INTO public.question_versions (question_id, version_number, stem_text, points, correct_answer_json, explanation)
    VALUES (
      v_q1,
      1,
      'Pak Damar menjual buku tulis literasi seharga Rp5.000 per buku dengan biaya kemasan tetap Rp2.000 per pesanan. Jika Rina membeli 4 buku, berapa total uang yang harus dibayar Rina?',
      10,
      '{"value": "C"}'::jsonb,
      'Model fungsi linear: y = 5.000x + 2.000. Untuk x = 4, maka y = 5.000(4) + 2.000 = 20.000 + 2.000 = Rp22.000.'
    )
    RETURNING id INTO v_v1;

    INSERT INTO public.question_options (question_version_id, option_label, option_text, is_correct) VALUES
    (v_v1, 'A', 'Rp18.000', false),
    (v_v1, 'B', 'Rp20.000', false),
    (v_v1, 'C', 'Rp22.000', true),
    (v_v1, 'D', 'Rp25.000', false);
  END IF;
END $$;