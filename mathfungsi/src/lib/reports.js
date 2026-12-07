import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as api from './api';
import { fmtDate, INDICATORS } from './utils';

export function exportStudentPDF(student) {
  const doc = new jsPDF();
  const attempts = api.attemptsOf(student.id).filter(a => a.submittedAt);
  doc.setFontSize(16); doc.text('MATHFUNGSI - Laporan Belajar Siswa', 14, 18);
  doc.setFontSize(10);
  doc.text(`Nama  : ${student.name}`, 14, 28);
  doc.text(`NISN  : ${student.nisn}`, 14, 34);
  doc.text(`Kelas : ${student.kelas}`, 14, 40);
  doc.text(`XP    : ${student.xp || 0}`, 14, 46);

  autoTable(doc, {
    startY: 54,
    head: [['Evaluasi', 'Tanggal', 'Durasi', 'Percobaan', 'Nilai', 'Status']],
    body: attempts.map(a => [
      a.evalId.replace('eval:', ''), fmtDate(a.submittedAt),
      `${Math.round((a.durationMs || 0) / 60000)} mnt`, `#${a.attemptNo}`,
      a.totalScore, a.graded ? 'Dinilai' : 'Menunggu'
    ]),
    styles: { fontSize: 9 }
  });

  attempts.forEach(a => {
    doc.addPage();
    doc.setFontSize(12); doc.text(`Detail ${a.evalId} - Percobaan #${a.attemptNo}`, 14, 18);
    autoTable(doc, {
      startY: 24,
      head: [['No', 'Soal', 'Jawaban Siswa', 'Kunci', 'Status', 'Skor']],
      body: a.questions.map((q, i) => {
        const ans = a.answers[q.id];
        const ansText = q.type === 'essay' ? (ans || '-')
          : q.type === 'mc' ? (ans !== undefined ? q.options[ans] : '-')
          : q.type === 'mcq' ? ((ans || []).map(x => q.options[x]).join('; ') || '-')
          : (ans || '-');
        const keyText = q.type === 'essay' ? '(manual)' : q.type === 'mc' ? q.options[q.answer]
          : q.type === 'mcq' ? q.answer.map(x => q.options[x]).join('; ')
          : (Array.isArray(q.answer) ? q.answer[0] : q.answer);
        const ok = q.type === 'essay' ? (a.manualScores?.[q.id] ?? '-') : (api.isCorrect(q, ans) ? q.weight : 0);
        return [i + 1, q.question.slice(0, 70), String(ansText).slice(0, 60), String(keyText).slice(0, 50),
                q.type === 'essay' ? 'Manual' : (api.isCorrect(q, ans) ? 'Benar' : 'Salah'), ok];
      }),
      styles: { fontSize: 7 }
    });
  });

  doc.save(`Laporan_${student.name.replace(/\s/g, '_')}.pdf`);
}

export function exportClassPDF(students, kelasLabel) {
  const doc = new jsPDF();
  doc.setFontSize(16); doc.text(`Laporan Kelas ${kelasLabel}`, 14, 18);
  const rows = students.map(s => {
    const at = api.attemptsOf(s.id).filter(a => a.submittedAt);
    const avg = at.length ? Math.round(at.reduce((x, a) => x + a.totalScore, 0) / at.length * 10) / 10 : 0;
    return [s.name, s.nisn, s.kelas, at.length, avg, s.xp || 0];
  });
  autoTable(doc, {
    startY: 26,
    head: [['Nama', 'NISN', 'Kelas', 'Jml Evaluasi', 'Rata-rata', 'XP']],
    body: rows, styles: { fontSize: 9 }
  });
  const scores = rows.map(r => r[4]).filter(v => v > 0);
  const avg = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : '0';
  doc.text(`Rata-rata kelas: ${avg} | Tertinggi: ${Math.max(0, ...scores)} | Terendah: ${scores.length ? Math.min(...scores) : 0}`, 14, doc.lastAutoTable.finalY + 10);

  // analisis indikator
  const allAttempts = api.getAttempts().filter(a => a.submittedAt && students.some(s => s.id === a.userId));
  const perInd = [1, 2, 3, 4].map(ind => {
    let ok = 0, tot = 0;
    allAttempts.forEach(a => a.questions.forEach(q => {
      if (q.indicator !== ind || q.type === 'essay') return;
      tot++; if (api.isCorrect(q, a.answers[q.id])) ok++;
    }));
    return [INDICATORS[ind - 1], tot, ok, tot ? Math.round(ok / tot * 100) : 0];
  });
  doc.addPage(); doc.setFontSize(13); doc.text('Analisis Indikator Literasi Numerasi', 14, 18);
  autoTable(doc, {
    startY: 24, head: [['Indikator', 'Butir', 'Benar', '%']], body: perInd, styles: { fontSize: 9 }
  });
  doc.save(`Laporan_Kelas_${kelasLabel}.pdf`);
}

export async function exportExcel(students) {
  const ExcelJS = (await import('exceljs')).default;
  const wb = new ExcelJS.Workbook();

  const allAttempts = api.getAttempts().filter(a => a.submittedAt);

  /* 1. Student Summary */
  const s1 = wb.addWorksheet('Student Summary');
  s1.addRow(['Nama', 'NISN', 'Kelas', 'Status', 'XP', 'Jumlah Evaluasi', 'Rata-rata', 'Nilai Tertinggi']);
  students.forEach(s => {
    const at = allAttempts.filter(a => a.userId === s.id);
    const scores = at.map(a => a.totalScore);
    s1.addRow([s.name, s.nisn, s.kelas, s.status, s.xp || 0, at.length,
      scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length * 10) / 10 : 0,
      scores.length ? Math.max(...scores) : 0]);
  });

  /* 2. Detailed Answers */
  const s2 = wb.addWorksheet('Detailed Answers');
  s2.addRow(['Siswa', 'NISN', 'Evaluasi', 'Percobaan', 'No', 'Soal', 'Jawaban', 'Kunci', 'Status', 'Skor', 'Indikator']);
  allAttempts.filter(a => students.some(s => s.id === a.userId)).forEach(a => {
    const s = api.publicUserById(a.userId);
    a.questions.forEach((q, i) => {
      const ans = a.answers[q.id];
      const ansText = q.type === 'essay' ? (ans || '') : q.type === 'mc' ? (ans !== undefined ? q.options[ans] : '')
        : q.type === 'mcq' ? ((ans || []).map(x => q.options[x]).join('; ')) : (ans || '');
      const keyText = q.type === 'essay' ? '(manual)' : q.type === 'mc' ? q.options[q.answer]
        : q.type === 'mcq' ? q.answer.map(x => q.options[x]).join('; ') : (Array.isArray(q.answer) ? q.answer[0] : q.answer);
      s2.addRow([s?.name, s?.nisn, a.evalId, a.attemptNo, i + 1, q.question,
        String(ansText), String(keyText),
        q.type === 'essay' ? 'Manual' : (api.isCorrect(q, ans) ? 'Benar' : 'Salah'),
        q.type === 'essay' ? (a.manualScores?.[q.id] ?? '') : (api.isCorrect(q, ans) ? q.weight : 0),
        q.indicator]);
    });
  });

  /* 3. Class Summary */
  const s3 = wb.addWorksheet('Class Summary');
  const byClass = {};
  students.forEach(s => {
    const at = allAttempts.filter(a => a.userId === s.id);
    byClass[s.kelas] = byClass[s.kelas] || { n: 0, total: 0, arr: [] };
    byClass[s.kelas].n++;
    at.forEach(a => { byClass[s.kelas].total += a.totalScore; byClass[s.kelas].arr.push(a.totalScore); });
  });
  s3.addRow(['Kelas', 'Jumlah Siswa', 'Rata-rata', 'Tertinggi', 'Terendah', 'Ketuntasan (%)']);
  Object.entries(byClass).forEach(([k, v]) => {
    const arr = v.arr;
    const avg = arr.length ? v.total / arr.length : 0;
    s3.addRow([k, v.n, Math.round(avg * 10) / 10,
      arr.length ? Math.max(...arr) : 0, arr.length ? Math.min(...arr) : 0,
      arr.length ? Math.round(arr.filter(x => x >= 70).length / arr.length * 100) : 0]);
  });

  /* 4. Indicator Analysis */
  const s4 = wb.addWorksheet('Indicator Analysis');
  s4.addRow(['Indikator', 'Total Butir Dijawab', 'Benar', 'Persentase (%)']);
  [1, 2, 3, 4].forEach(ind => {
    let ok = 0, tot = 0;
    allAttempts.filter(a => students.some(s => s.id === a.userId)).forEach(a => a.questions.forEach(q => {
      if (q.indicator !== ind || q.type === 'essay') return;
      tot++; if (api.isCorrect(q, a.answers[q.id])) ok++;
    }));
    s4.addRow([INDICATORS[ind - 1], tot, ok, tot ? Math.round(ok / tot * 100) : 0]);
  });

  /* 5. Quiz History */
  const s5 = wb.addWorksheet('Quiz History');
  s5.addRow(['Siswa', 'NISN', 'Evaluasi', 'Tanggal', 'Durasi (menit)', 'Percobaan', 'Nilai', 'Status']);
  allAttempts.filter(a => students.some(s => s.id === a.userId)).forEach(a => {
    const s = api.publicUserById(a.userId);
    s5.addRow([s?.name, s?.nisn, a.evalId, fmtDate(a.submittedAt),
      Math.round((a.durationMs || 0) / 60000), a.attemptNo, a.totalScore, a.graded ? 'Dinilai' : 'Menunggu']);
  });

  const buf = await wb.xlsx.writeBuffer();
  const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `MATHFUNGSI_Export_${Date.now()}.xlsx`; a.click();
  URL.revokeObjectURL(url);
}