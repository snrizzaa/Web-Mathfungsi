import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import ExcelJS from 'exceljs';

export interface AttemptReportRow {
  studentName: string;
  nisn: string;
  className: string;
  evaluationTitle: string;
  startedAt: string;
  finishedAt: string;
  attemptNumber: number;
  totalScore: number;
  status: string;
  answers: {
    questionNumber: number;
    stem: string;
    indicator: number;
    studentAnswer: string;
    correctAnswer: string;
    isCorrect: boolean | null;
    scoreAwarded: number;
    teacherComment?: string;
  }[];
}

// 1. Unduh Laporan PDF Individu Siswa
export const downloadStudentPdfReport = (data: AttemptReportRow) => {
  const doc = new jsPDF();
  doc.setFontSize(14);
  doc.text('LAPORAN HASIL BELAJAR INDIVIDU - MATHFUNGSI', 14, 18);
  doc.setFontSize(10);
  doc.text('Universitas Singaperbangsa Karawang | Media Pembelajaran Fungsi Linear SMP Kelas VIII', 14, 24);

  autoTable(doc, {
    startY: 30,
    theme: 'grid',
    head: [['Identitas Siswa', 'Keterangan Evaluasi']],
    body: [
      [
        `Nama: ${data.studentName}\nNISN: ${data.nisn}\nKelas: ${data.className}`,
        `Evaluasi: ${data.evaluationTitle}\nTanggal: ${new Date(data.startedAt).toLocaleString('id-ID')}\nNilai Akhir: ${data.totalScore}`,
      ],
    ],
  });

  autoTable(doc, {
    startY: (doc as any).lastAutoTable.finalY + 8,
    head: [['No', 'Indikator', 'Jawaban Siswa', 'Kunci', 'Status', 'Skor', 'Catatan Guru']],
    body: data.answers.map((a) => [
      a.questionNumber,
      `Indikator ${a.indicator}`,
      a.studentAnswer || '-',
      a.correctAnswer || 'Uraian',
      a.isCorrect === null ? 'Dinilai Guru' : a.isCorrect ? 'Benar' : 'Salah',
      a.scoreAwarded,
      a.teacherComment || '-',
    ]),
  });

  doc.save(`Laporan_${data.nisn}_${data.evaluationTitle.replace(/\s+/g, '_')}.pdf`);
};

// 2. Unduh Laporan PDF Kelas
export const downloadClassPdfReport = (className: string, evalTitle: string, rows: AttemptReportRow[]) => {
  const doc = new jsPDF();
  const scores = rows.map((r) => Number(r.totalScore || 0));
  const avg = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2) : '0';
  const max = scores.length ? Math.max(...scores) : 0;
  const min = scores.length ? Math.min(...scores) : 0;

  doc.setFontSize(14);
  doc.text(`LAPORAN HASIL EVALUASI KELAS ${className.toUpperCase()}`, 14, 18);
  doc.setFontSize(10);
  doc.text(`Evaluasi: ${evalTitle} | Rata-rata: ${avg} | Tertinggi: ${max} | Terendah: ${min}`, 14, 25);

  autoTable(doc, {
    startY: 32,
    head: [['No', 'NISN', 'Nama Siswa', 'Percobaan', 'Status', 'Nilai Akhir']],
    body: rows.map((r, i) => [i + 1, r.nisn, r.studentName, r.attemptNumber, r.status, r.totalScore]),
  });

  doc.save(`Laporan_Kelas_${className}_${evalTitle.replace(/\s+/g, '_')}.pdf`);
};

// 3. Ekspor Excel Multi-Sheet (5 Sheet Sesuai Spesifikasi)
export const exportExcelFiveSheets = async (rows: AttemptReportRow[], fileName = 'Rekap_MATHFUNGSI.xlsx') => {
  const wb = new ExcelJS.Workbook();

  // Sheet 1: Student Summary
  const s1 = wb.addWorksheet('Student Summary');
  s1.addRow(['NISN', 'Nama Siswa', 'Kelas', 'Evaluasi', 'Nilai Akhir', 'Status']);
  rows.forEach((r) => s1.addRow([r.nisn, r.studentName, r.className, r.evaluationTitle, r.totalScore, r.status]));

  // Sheet 2: Detailed Answers
  const s2 = wb.addWorksheet('Detailed Answers');
  s2.addRow(['NISN', 'Nama Siswa', 'Evaluasi', 'No Soal', 'Indikator', 'Jawaban Siswa', 'Kunci', 'Status', 'Skor', 'Catatan']);
  rows.forEach((r) => {
    r.answers.forEach((a) => {
      s2.addRow([
        r.nisn,
        r.studentName,
        r.evaluationTitle,
        a.questionNumber,
        a.indicator,
        a.studentAnswer,
        a.correctAnswer,
        a.isCorrect === null ? 'Manual' : a.isCorrect ? 'Benar' : 'Salah',
        a.scoreAwarded,
        a.teacherComment || '',
      ]);
    });
  });

  // Sheet 3: Class Summary
  const s3 = wb.addWorksheet('Class Summary');
  s3.addRow(['Kelas', 'Jumlah Peserta', 'Rata-rata Nilai', 'Nilai Tertinggi', 'Nilai Terendah']);
  const byClass: Record<string, number[]> = {};
  rows.forEach((r) => {
    byClass[r.className] = byClass[r.className] || [];
    byClass[r.className].push(Number(r.totalScore || 0));
  });
  Object.entries(byClass).forEach(([cls, sc]) => {
    const avg = (sc.reduce((a, b) => a + b, 0) / sc.length).toFixed(2);
    s3.addRow([cls, sc.length, Number(avg), Math.max(...sc), Math.min(...sc)]);
  });

  // Sheet 4: Indicator Analysis (4 Indikator Literasi Numerasi)
  const s4 = wb.addWorksheet('Indicator Analysis');
  s4.addRow(['Indikator Literasi Numerasi', 'Total Butir Dijawab', 'Total Benar', 'Persentase Ketuntasan (%)']);
  [1, 2, 3, 4].forEach((ind) => {
    let total = 0;
    let correct = 0;
    rows.forEach((r) =>
      r.answers.forEach((a) => {
        if (a.indicator === ind) {
          total++;
          if (a.isCorrect) correct++;
        }
      })
    );
    const pct = total > 0 ? ((correct / total) * 100).toFixed(1) : '0.0';
    s4.addRow([`Indikator ${ind}`, total, correct, Number(pct)]);
  });

  // Sheet 5: Quiz History
  const s5 = wb.addWorksheet('Quiz History');
  s5.addRow(['NISN', 'Nama Siswa', 'Evaluasi', 'Waktu Mulai', 'Waktu Selesai', 'Percobaan Ke-', 'Nilai']);
  rows.forEach((r) =>
    s5.addRow([r.nisn, r.studentName, r.evaluationTitle, r.startedAt, r.finishedAt, r.attemptNumber, r.totalScore])
  );

  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
};