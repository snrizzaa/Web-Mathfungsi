import { useMemo, useState } from 'react';
import { useAuth } from '../lib/auth';
import * as api from '../lib/api';
import { LEVELS } from '../lib/content/levels';
import { Card, Button, Badge, Input, Modal, Empty } from '../components/UI';
import { Avatar, AVATARS } from '../components/Avatars';
import { fmtDate, INDICATORS, TYPE_LABEL } from '../lib/utils';
import { exportStudentPDF, exportClassPDF, exportExcel } from '../lib/reports';

const TABS = ['Ringkasan', 'Siswa', 'Akses & Jadwal', 'Bank Soal', 'Monitoring', 'Reset Password', 'Laporan'];

export default function TeacherDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('Ringkasan');
  return (
    <div className="space-y-5">
      <Card className="bg-gradient-to-br from-softblue-600 to-softblue-800 text-white">
        <p className="text-xs font-extrabold opacity-80">DASHBOARD GURU / ADMIN</p>
        <h1 className="text-2xl font-extrabold">{user.name}</h1>
      </Card>
      <div className="flex flex-wrap gap-2">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-2xl text-sm font-extrabold transition ${tab === t ? 'bg-softblue-500 text-white' : 'bg-white text-softblue-600 hover:bg-softblue-50'}`}>
            {t}
          </button>
        ))}
      </div>
      {tab === 'Ringkasan' && <Overview />}
      {tab === 'Siswa' && <Students />}
      {tab === 'Akses & Jadwal' && <Access />}
      {tab === 'Bank Soal' && <QuestionBank />}
      {tab === 'Monitoring' && <Monitoring />}
      {tab === 'Reset Password' && <Resets />}
      {tab === 'Laporan' && <Reports />}
    </div>
  );
}

/* ------------------------ Overview ------------------------ */
function Overview() {
  const students = api.listStudents();
  const attempts = api.getAttempts().filter(a => a.submittedAt);
  const avg = attempts.length ? Math.round(attempts.reduce((s, a) => s + a.totalScore, 0) / attempts.length * 10) / 10 : 0;
  const logs = api.getLogs().slice(0, 8);

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[['Total siswa', students.length, 'bg-softblue-100 text-softblue-700'],
          ['Disetujui', students.filter(s => s.status === 'approved').length, 'bg-emerald-100 text-emerald-700'],
          ['Menunggu', students.filter(s => s.status === 'pending').length, 'bg-amber-100 text-amber-700'],
          ['Rata-rata nilai', avg, 'bg-purple-100 text-purple-700']].map(([t, v, c]) => (
          <Card key={t} className={c}><p className="text-xs font-extrabold opacity-80">{t}</p><p className="text-3xl font-extrabold">{v}</p></Card>
        ))}
      </div>
      <Card>
        <h3 className="font-extrabold text-softblue-800 mb-3">Aktivitas Terbaru</h3>
        {logs.length === 0 ? <Empty text="Belum ada aktivitas." /> : (
          <ul className="space-y-2">
            {logs.map(l => (
              <li key={l.id} className="text-sm text-softblue-700 flex flex-wrap gap-2">
                <Badge tone="blue">{l.action}</Badge><span>{l.detail}</span>
                <span className="text-softblue-400 ml-auto text-xs font-bold">{fmtDate(l.at)}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

/* ------------------------ Students ------------------------ */
function Students() {
  const [rows, setRows] = useState(api.listStudents());
  const [q, setQ] = useState('');
  const [kelas, setKelas] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ name:'', nisn:'', kelas:'VIII-A', password:'siswa123' });
  const [impOpen, setImpOpen] = useState(false);
  const [impText, setImpText] = useState('');

  const kelasList = [...new Set(rows.map(r => r.kelas).filter(Boolean))];
  const filtered = rows.filter(r =>
    (!q || r.name.toLowerCase().includes(q.toLowerCase()) || r.nisn.includes(q)) &&
    (!kelas || r.kelas === kelas));

  const reload = () => setRows(api.listStudents());

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[180px]"><Input label="Cari nama / NISN" value={q} onChange={e => setQ(e.target.value)} /></div>
          <div className="min-w-[140px]">
            <label className="block text-sm font-bold text-softblue-800 mb-1.5">Kelas</label>
            <select value={kelas} onChange={e => setKelas(e.target.value)} className="w-full rounded-2xl border-2 border-softblue-100 px-3 py-2.5">
              <option value="">Semua</option>
              {kelasList.map(k => <option key={k}>{k}</option>)}
            </select>
          </div>
          <Button onClick={() => setAddOpen(true)}>+ Tambah Siswa</Button>
          <Button variant="soft" onClick={() => setImpOpen(true)}>Impor CSV</Button>
          <Button variant="ghost" onClick={() => {
            const demo = [
              { name:'Arka Pratama', nisn:'0012345678', kelas:'VIII-A', password:'siswa123' },
              { name:'Nara Kirana', nisn:'0012345679', kelas:'VIII-A', password:'siswa123' },
              { name:'Bima Saputra', nisn:'0012345680', kelas:'VIII-B', password:'siswa123' }
            ];
            api.bulkCreateStudents(demo); reload();
            alert('3 siswa DEMO ditambahkan (password: siswa123). Ganti password pada penggunaan nyata.');
          }}>Impor Siswa Demo</Button>
        </div>
      </Card>

      <Card>
        {filtered.length === 0 ? <Empty text="Belum ada siswa." /> : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead><tr className="text-softblue-500 text-left">
                {['Siswa','NISN','Kelas','Status','XP','Aksi'].map(h => <th key={h} className="py-2 pr-3 font-extrabold">{h}</th>)}
              </tr></thead>
              <tbody>
                {filtered.map(s => {
                  const prog = api.getProgress(s.id);
                  const done = Object.values(prog.sublevels || {}).filter(x => x.status === 'done').length;
                  return (
                    <tr key={s.id} className="border-t border-softblue-100">
                      <td className="py-2 pr-3">
                        <div className="flex items-center gap-2">
                          <Avatar keyName={s.avatar} size={34} />
                          <div>
                            <p className="font-extrabold text-softblue-800">{s.name}</p>
                            <p className="text-xs text-softblue-400 font-bold">{done}/12 sublevel</p>
                          </div>
                        </div>
                      </td>
                      <td>{s.nisn}</td>
                      <td>{s.kelas}</td>
                      <td>
                        {s.status === 'approved' ? <Badge tone="green">Disetujui</Badge>
                          : s.status === 'pending' ? <Badge tone="amber">Menunggu</Badge>
                          : <Badge tone="red">Nonaktif</Badge>}
                      </td>
                      <td className="font-bold">{s.xp || 0}</td>
                      <td>
                        <div className="flex flex-wrap gap-1">
                          {s.status !== 'approved' && <Button variant="success" className="!px-3 !py-1 !text-xs" onClick={() => { api.setStudentStatus(s.id, 'approved'); reload(); }}>Setujui</Button>}
                          {s.status === 'pending' && <Button variant="danger" className="!px-3 !py-1 !text-xs" onClick={() => { api.setStudentStatus(s.id, 'rejected'); reload(); }}>Tolak</Button>}
                          {s.status === 'approved' && <Button variant="ghost" className="!px-3 !py-1 !text-xs" onClick={() => { api.setStudentStatus(s.id, 'disabled'); reload(); }}>Nonaktifkan</Button>}
                          {s.status === 'disabled' && <Button variant="soft" className="!px-3 !py-1 !text-xs" onClick={() => { api.setStudentStatus(s.id, 'approved'); reload(); }}>Aktifkan</Button>}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Tambah Siswa">
        <div className="space-y-3">
          <Input label="Nama" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <Input label="NISN (username)" value={form.nisn} onChange={e => setForm({ ...form, nisn: e.target.value })} />
          <Input label="Kelas" value={form.kelas} onChange={e => setForm({ ...form, kelas: e.target.value })} />
          <Input label="Password Awal" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          <Button className="w-full" onClick={() => {
            const r = api.createStudent(form);
            if (r.error) return alert(r.error);
            setAddOpen(false); setForm({ name:'', nisn:'', kelas:'VIII-A', password:'siswa123' }); reload();
          }}>Simpan</Button>
        </div>
      </Modal>

      <Modal open={impOpen} onClose={() => setImpOpen(false)} title="Impor CSV" wide>
        <p className="text-sm text-softblue-600 mb-2 font-semibold">Format: <code>nama,nisn,kelas,password</code> — satu baris per siswa.</p>
        <textarea rows={8} value={impText} onChange={e => setImpText(e.target.value)}
          className="w-full rounded-2xl border-2 border-softblue-100 px-4 py-3 font-mono text-sm"
          placeholder={'Andi Wijaya,0011111111,VIII-A,siswa123\nSari Dewi,0011111112,VIII-A,siswa123'} />
        <Button className="w-full mt-3" onClick={() => {
          const lines = impText.split('\n').map(l => l.trim()).filter(Boolean);
          const parsed = lines.map(l => {
            const [name, nisn, kelas, password] = l.split(',').map(x => x.trim());
            return { name, nisn, kelas, password: password || 'siswa123' };
          }).filter(r => r.name && r.nisn);
          api.bulkCreateStudents(parsed); setImpOpen(false); setImpText(''); reload();
        }}>Impor</Button>
      </Modal>
    </div>
  );
}

/* ------------------------ Access control ------------------------ */
function Access() {
  const [acc, setAcc] = useState(api.getAccess());
  const [tick, setTick] = useState(0);
  const reload = () => { setAcc(api.getAccess()); setTick(t => t + 1); };

  const rows = [
    ...LEVELS.flatMap(l => l.sublevels.map(s => ({ key:`mission:${s.id}`, label:`Misi ${s.id} · ${s.title}` }))),
    { key:'eval:pretest', label:'Pretest' },
    ...LEVELS.map(l => ({ key:`eval:${l.id}`, label:`Evaluasi Level ${l.id}` })),
    { key:'eval:posttest', label:'Posttest' }
  ];

  return (
    <Card>
      <h3 className="font-extrabold text-softblue-800 mb-1">Kontrol Akses Misi & Evaluasi</h3>
      <p className="text-sm text-softblue-600 mb-4 font-semibold">Pengaturan diterapkan di lapisan data (backend) sehingga tidak bisa dilewati dari tampilan.</p>
      <div className="space-y-3">
        {rows.map(r => {
          const a = acc[r.key] || {};
          return (
            <div key={r.key} className="rounded-2xl border-2 border-softblue-100 p-3">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-extrabold text-softblue-800 text-sm flex-1 min-w-[180px]">{r.label}</p>
                <label className="flex items-center gap-2 text-sm font-bold">
                  <input type="checkbox" checked={!!a.open} onChange={e => { api.setAccess(r.key, { open: e.target.checked }); reload(); }} className="accent-softblue-500 w-4 h-4" />
                  Terbuka
                </label>
                <div className="flex flex-wrap gap-2">
                  <input type="datetime-local" value={a.startAt || ''} onChange={e => { api.setAccess(r.key, { startAt: e.target.value }); reload(); }}
                    className="rounded-xl border-2 border-softblue-100 px-2 py-1 text-xs" title="Mulai" />
                  <input type="datetime-local" value={a.endAt || ''} onChange={e => { api.setAccess(r.key, { endAt: e.target.value }); reload(); }}
                    className="rounded-xl border-2 border-softblue-100 px-2 py-1 text-xs" title="Berakhir" />
                  <input type="number" placeholder="menit" value={a.duration || ''} onChange={e => { api.setAccess(r.key, { duration: Number(e.target.value) }); reload(); }}
                    className="w-20 rounded-xl border-2 border-softblue-100 px-2 py-1 text-xs" title="Durasi (menit)" />
                  <input type="number" placeholder="percobaan" value={a.maxAttempts || ''} onChange={e => { api.setAccess(r.key, { maxAttempts: Number(e.target.value) }); reload(); }}
                    className="w-24 rounded-xl border-2 border-softblue-100 px-2 py-1 text-xs" title="Maks percobaan" />
                  <input type="number" placeholder="KKM" value={a.minScore || ''} onChange={e => { api.setAccess(r.key, { minScore: Number(e.target.value) }); reload(); }}
                    className="w-20 rounded-xl border-2 border-softblue-100 px-2 py-1 text-xs" title="Nilai minimum" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

/* ------------------------ Question bank ------------------------ */
function QuestionBank() {
  const [qs, setQs] = useState(api.getQuestions());
  const [filter, setFilter] = useState('');
  const [edit, setEdit] = useState(null);

  const reload = () => setQs(api.getQuestions());
  const shown = qs.filter(q => !filter || String(q.eval || q.sublevel).includes(filter));

  const blank = () => ({
    id: 'Q' + Date.now(), level:1, sublevel:'1.1', indicator:1, type:'mc', difficulty:'mudah',
    question:'', options:['','','',''], answer:0, explanation:'', weight:1, active:true
  });

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[200px]"><Input label="Filter (eval / sublevel)" value={filter} onChange={e => setFilter(e.target.value)} placeholder="1 / 2.3 / pretest" /></div>
          <Button onClick={() => setEdit(blank())}>+ Tambah Soal</Button>
        </div>
        <p className="text-xs text-softblue-400 font-bold mt-2">Total {qs.length} soal. Soal disimpan di basis data, bukan di dalam komponen.</p>
      </Card>

      {shown.slice(0, 100).map(q => (
        <Card key={q.id} className={q.active === false ? 'opacity-60' : ''}>
          <div className="flex flex-wrap gap-2 items-center mb-2">
            <Badge tone="blue">{q.eval ? `Evaluasi ${q.eval}` : `Sublevel ${q.sublevel}`}</Badge>
            <Badge tone="purple">{TYPE_LABEL[q.type]}</Badge>
            <Badge tone="amber">{q.difficulty}</Badge>
            <Badge tone="green">Indikator {q.indicator}</Badge>
            <span className="text-xs text-softblue-400 font-bold ml-auto">v{q.version || 1} · bobot {q.weight}</span>
          </div>
          <p className="text-sm font-bold text-softblue-800 mb-2 whitespace-pre-line">{q.question}</p>
          <div className="flex gap-2">
            <Button variant="soft" className="!px-3 !py-1 !text-xs" onClick={() => setEdit({ ...q })}>Edit</Button>
            <Button variant="ghost" className="!px-3 !py-1 !text-xs" onClick={() => { api.upsertQuestion({ ...q, active: q.active === false }); reload(); }}>
              {q.active === false ? 'Aktifkan' : 'Nonaktifkan'}
            </Button>
            <Button variant="danger" className="!px-3 !py-1 !text-xs" onClick={() => { if (confirm('Hapus soal ini?')) { api.deleteQuestion(q.id); reload(); } }}>Hapus</Button>
          </div>
        </Card>
      ))}

      <Modal open={!!edit} onClose={() => setEdit(null)} title="Editor Soal" wide>
        {edit && (
          <div className="space-y-3">
            <div className="grid sm:grid-cols-3 gap-3">
              <Input label="ID" value={edit.id} onChange={e => setEdit({ ...edit, id: e.target.value })} />
              <Input label="Level (0-4)" type="number" value={edit.level} onChange={e => setEdit({ ...edit, level: Number(e.target.value) })} />
              <Input label="Sublevel" value={edit.sublevel} onChange={e => setEdit({ ...edit, sublevel: e.target.value })} />
              <label className="block">
                <span className="block text-sm font-bold text-softblue-800 mb-1.5">Untuk Evaluasi (kosongkan bila latihan)</span>
                <select value={edit.eval || ''} onChange={e => setEdit({ ...edit, eval: e.target.value || undefined })}
                  className="w-full rounded-2xl border-2 border-softblue-100 px-3 py-2.5">
                  <option value="">— Latihan Sublevel —</option>
                  {['1','2','3','4','pretest','posttest'].map(x => <option key={x} value={x}>{x}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="block text-sm font-bold text-softblue-800 mb-1.5">Jenis Soal</span>
                <select value={edit.type} onChange={e => setEdit({ ...edit, type: e.target.value, answer: e.target.value === 'mcq' ? [] : '' })}
                  className="w-full rounded-2xl border-2 border-softblue-100 px-3 py-2.5">
                  {Object.entries(TYPE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="block text-sm font-bold text-softblue-800 mb-1.5">Indikator Literasi Numerasi</span>
                <select value={edit.indicator} onChange={e => setEdit({ ...edit, indicator: Number(e.target.value) })}
                  className="w-full rounded-2xl border-2 border-softblue-100 px-3 py-2.5">
                  {INDICATORS.map((t, i) => <option key={i} value={i + 1}>{i + 1}. {t}</option>)}
                </select>
              </label>
            </div>
            <div>
              <span className="block text-sm font-bold text-softblue-800 mb-1.5">Pertanyaan</span>
              <textarea rows={4} value={edit.question} onChange={e => setEdit({ ...edit, question: e.target.value })}
                className="w-full rounded-2xl border-2 border-softblue-100 px-4 py-3" />
            </div>
            {(edit.type === 'mc' || edit.type === 'mcq') && (
              <div className="space-y-2">
                <span className="block text-sm font-bold text-softblue-800">Pilihan</span>
                {edit.options.map((o, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input type={edit.type === 'mc' ? 'radio' : 'checkbox'} checked={edit.type === 'mc' ? edit.answer === i : (edit.answer || []).includes(i)}
                      onChange={() => {
                        if (edit.type === 'mc') setEdit({ ...edit, answer: i });
                        else {
                          const cur = edit.answer || [];
                          setEdit({ ...edit, answer: cur.includes(i) ? cur.filter(x => x !== i) : [...cur, i].sort() });
                        }
                      }} className="accent-softblue-500 w-4 h-4" />
                    <input value={o} onChange={e => { const opts = [...edit.options]; opts[i] = e.target.value; setEdit({ ...edit, options: opts }); }}
                      className="flex-1 rounded-xl border-2 border-softblue-100 px-3 py-1.5" placeholder={`Pilihan ${String.fromCharCode(65 + i)}`} />
                  </div>
                ))}
              </div>
            )}
            {(edit.type === 'short' || edit.type === 'essay') && (
              <Input label={edit.type === 'short' ? 'Kunci (pisahkan dengan | untuk alternatif)' : 'Kunci (untuk guru)'}
                value={Array.isArray(edit.answer) ? edit.answer.join('|') : (edit.answer || '')}
                onChange={e => setEdit({ ...edit, answer: edit.type === 'short' ? e.target.value.split('|') : e.target.value })} />
            )}
            <div>
              <span className="block text-sm font-bold text-softblue-800 mb-1.5">Pembahasan</span>
              <textarea rows={3} value={edit.explanation} onChange={e => setEdit({ ...edit, explanation: e.target.value })}
                className="w-full rounded-2xl border-2 border-softblue-100 px-4 py-3" />
            </div>
            <Button className="w-full" onClick={() => { api.upsertQuestion(edit); setEdit(null); reload(); }}>Simpan Soal</Button>
          </div>
        )}
      </Modal>
    </div>
  );
}

/* ------------------------ Monitoring ------------------------ */
function Monitoring() {
  const [sel, setSel] = useState(null);
  const [score, setScore] = useState('');
  const [note, setNote] = useState('');
  const attempts = api.getAttempts().filter(a => a.submittedAt).sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));

  return (
    <div className="space-y-4">
      <Card>
        <h3 className="font-extrabold text-softblue-800 mb-1">Hasil Pengerjaan Siswa</h3>
        <p className="text-sm text-softblue-600 font-semibold mb-3">Klik "Detail" untuk melihat jawaban, menilai uraian, dan memberi catatan.</p>
        {attempts.length === 0 ? <Empty text="Belum ada hasil pengerjaan." /> : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead><tr className="text-softblue-500 text-left">
                {['Siswa','Evaluasi','Waktu','Durasi','Nilai','Status',''].map(h => <th key={h} className="py-2 pr-3 font-extrabold">{h}</th>)}
              </tr></thead>
              <tbody>
                {attempts.map(a => {
                  const s = api.publicUserById(a.userId);
                  return (
                    <tr key={a.id} className="border-t border-softblue-100">
                      <td className="py-2 pr-3 font-extrabold text-softblue-800">{s?.name || '-'}</td>
                      <td>{a.evalId.replace('eval:', '')}</td>
                      <td>{fmtDate(a.submittedAt)}</td>
                      <td>{Math.round((a.durationMs || 0) / 60000)} menit</td>
                      <td className="font-extrabold text-softblue-700">{a.totalScore}</td>
                      <td>{a.graded ? <Badge tone="green">Selesai</Badge> : <Badge tone="amber">Perlu dinilai</Badge>}</td>
                      <td><Button variant="soft" className="!px-3 !py-1 !text-xs" onClick={() => { setSel(a); setNote(a.note || ''); }}>Detail</Button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal open={!!sel} onClose={() => setSel(null)} title="Detail Pengerjaan" wide>
        {sel && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-softblue-50 p-4 text-sm space-y-1">
              <p><b>Siswa:</b> {api.publicUserById(sel.userId)?.name} ({api.publicUserById(sel.userId)?.nisn})</p>
              <p><b>Evaluasi:</b> {sel.evalId} · Percobaan #{sel.attemptNo}</p>
              <p><b>Mulai:</b> {fmtDate(sel.startedAt)} · <b>Selesai:</b> {fmtDate(sel.submittedAt)}</p>
              <p><b>Nilai:</b> {sel.totalScore}</p>
            </div>
            {sel.questions.map((q, i) => {
              const ans = sel.answers[q.id];
              const essay = q.type === 'essay';
              return (
                <div key={q.id} className="rounded-2xl border-2 border-softblue-100 p-4">
                  <p className="text-xs font-extrabold text-softblue-400 mb-1">Soal {i + 1} · {TYPE_LABEL[q.type]} · Indikator {q.indicator}</p>
                  <p className="font-bold text-softblue-800 mb-2 whitespace-pre-line">{q.question}</p>
                  <p className="text-sm"><b>Jawaban siswa:</b> {
                    essay ? (ans || '-')
                    : q.type === 'mc' ? (ans !== undefined ? q.options[ans] : '-')
                    : q.type === 'mcq' ? ((ans || []).map(x => q.options[x]).join(' ; ') || '-')
                    : (ans || '-')
                  }</p>
                  {!essay && <p className="text-sm text-emerald-700"><b>Kunci:</b> {
                    q.type === 'mc' ? q.options[q.answer]
                    : q.type === 'mcq' ? q.answer.map(x => q.options[x]).join(' ; ')
                    : (Array.isArray(q.answer) ? q.answer[0] : q.answer)
                  }</p>}
                  {essay && (
                    <div className="mt-2 flex flex-wrap gap-2 items-center">
                      <input type="number" placeholder={`Nilai 0-${q.weight}`} max={q.weight}
                        defaultValue={sel.manualScores?.[q.id] ?? ''}
                        onChange={e => setScore(e.target.value)}
                        className="w-28 rounded-xl border-2 border-softblue-100 px-3 py-1.5 text-sm" />
                      <Button variant="success" className="!px-3 !py-1 !text-xs"
                        onClick={() => { api.gradeEssay(sel.id, q.id, Number(score) || 0, note); setSel({ ...api.getAttempts().find(x => x.id === sel.id) }); alert('Nilai tersimpan.'); }}>
                        Simpan Nilai
                      </Button>
                      <span className="text-xs text-softblue-400 font-bold">Maks {q.weight}</span>
                    </div>
                  )}
                </div>
              );
            })}
            <div>
              <span className="block text-sm font-bold text-softblue-800 mb-1.5">Catatan Guru</span>
              <textarea rows={3} value={note} onChange={e => setNote(e.target.value)}
                className="w-full rounded-2xl border-2 border-softblue-100 px-4 py-3" />
              <Button variant="soft" className="mt-2" onClick={() => {
                api.gradeEssay(sel.id, sel.questions.find(q => q.type === 'essay')?.id || '-', 0, note);
                alert('Catatan disimpan.');
              }}>Simpan Catatan</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

/* ------------------------ Reset requests ------------------------ */
function Resets() {
  const [reqs, setReqs] = useState(api.getResetRequests());
  const reload = () => setReqs(api.getResetRequests());
  return (
    <Card>
      <h3 className="font-extrabold text-softblue-800 mb-3">Permintaan Reset Password</h3>
      {reqs.length === 0 ? <Empty text="Tidak ada permintaan." /> : (
        <div className="space-y-3">
          {reqs.map(r => (
            <div key={r.id} className="rounded-2xl border-2 border-softblue-100 p-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex-1">
                  <p className="font-extrabold text-softblue-800">{r.name} <span className="text-softblue-400 font-bold text-xs">({r.nisn})</span></p>
                  <p className="text-xs text-softblue-400 font-bold">{fmtDate(r.createdAt)}</p>
                </div>
                <Badge tone={r.status === 'approved' ? 'green' : r.status === 'rejected' ? 'red' : 'amber'}>{r.status}</Badge>
                {r.status === 'pending' && (
                  <div className="flex gap-2">
                    <Button variant="success" className="!px-3 !py-1 !text-xs" onClick={() => { api.resolveReset(r.id, true); reload(); }}>Setujui</Button>
                    <Button variant="danger" className="!px-3 !py-1 !text-xs" onClick={() => { api.resolveReset(r.id, false); reload(); }}>Tolak</Button>
                  </div>
                )}
              </div>
              {r.status === 'approved' && (
                <div className="mt-2 rounded-xl bg-emerald-50 px-3 py-2 text-sm">
                  Token: <b className="font-mono">{r.token}</b>
                  {r.tokenUsed ? <span className="text-rose-600 font-bold ml-2">(sudah dipakai)</span>
                    : <span className="text-softblue-500 ml-2 text-xs">Berikan token ini kepada siswa secara langsung.</span>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

/* ------------------------ Reports ------------------------ */
function Reports() {
  const students = api.listStudents();
  const [kelas, setKelas] = useState('');
  const filtered = students.filter(s => !kelas || s.kelas === kelas);

  return (
    <div className="space-y-4">
      <Card>
        <h3 className="font-extrabold text-softblue-800 mb-3">Ekspor Laporan</h3>
        <div className="flex flex-wrap gap-3 items-end">
          <div className="min-w-[160px]">
            <label className="block text-sm font-bold text-softblue-800 mb-1.5">Filter Kelas</label>
            <select value={kelas} onChange={e => setKelas(e.target.value)} className="w-full rounded-2xl border-2 border-softblue-100 px-3 py-2.5">
              <option value="">Semua Kelas</option>
              {[...new Set(students.map(s => s.kelas))].map(k => <option key={k}>{k}</option>)}
            </select>
          </div>
          <Button onClick={() => exportExcel(filtered)}>Ekspor Excel (5 Sheet)</Button>
          <Button variant="soft" onClick={() => exportClassPDF(filtered, kelas || 'Semua')}>Laporan PDF Kelas</Button>
        </div>
      </Card>

      <Card>
        <h3 className="font-extrabold text-softblue-800 mb-3">Laporan Individu</h3>
        {filtered.length === 0 ? <Empty text="Belum ada siswa." /> : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map(s => (
              <div key={s.id} className="rounded-2xl border-2 border-softblue-100 p-3 flex items-center gap-3">
                <Avatar keyName={s.avatar} size={44} />
                <div className="flex-1">
                  <p className="font-extrabold text-softblue-800 text-sm">{s.name}</p>
                  <p className="text-xs text-softblue-400 font-bold">{s.nisn} · {s.kelas}</p>
                </div>
                <Button variant="soft" className="!px-3 !py-1 !text-xs" onClick={() => exportStudentPDF(s)}>PDF</Button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}