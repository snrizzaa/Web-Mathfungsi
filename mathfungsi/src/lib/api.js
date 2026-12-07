import { store } from './store';
import { uid, nowISO, hashPassword, normalize } from './utils';
import { LEVELS } from './content/levels';
import { QUESTIONS } from './content/questions';

const K = { users:'users', attempts:'attempts', access:'access', progress:'progress',
            reset:'reset', questions:'questions', logs:'logs', grades:'grades',
            session:'session', setup:'setup', achievements:'achievements' };

/* ---------- boot ---------- */
export function boot() {
  if (!store.get(K.questions, null)) store.set(K.questions, QUESTIONS);
  if (!store.get(K.access, null)) store.set(K.access, defaultAccess());
}
function defaultAccess() {
  const a = {};
  LEVELS.forEach(l => {
    l.sublevels.forEach(s => { a[`mission:${s.id}`] = { open:false }; });
    a[`eval:${l.id}`] = { open:false, duration:40, maxAttempts:2, minScore:70 };
  });
  a['eval:pretest'] = { open:false, duration:30, maxAttempts:1, minScore:70 };
  a['eval:posttest'] = { open:false, duration:30, maxAttempts:1, minScore:70 };
  return a;
}

/* ---------- provisioning ---------- */
export const isProvisioned = () => !!store.get(K.setup, false);
export function provisionAdmin({ name, username, password }) {
  const salt = uid();
  const users = store.get(K.users, []);
  users.push({ id: uid(), name, username, salt, hash: hashPassword(password, salt),
               role:'teacher', status:'approved', createdAt: nowISO() });
  store.set(K.users, users); store.set(K.setup, true);
  log(username, 'provision_admin', 'Akun admin pertama dibuat');
}

/* ---------- auth ---------- */
export function login(username, password) {
  const users = store.get(K.users, []);
  const u = users.find(x => x.username.toLowerCase() === String(username).toLowerCase().trim());
  if (!u) return { error:'Akun tidak ditemukan.' };
  if (u.hash !== hashPassword(password, u.salt)) return { error:'Password salah.' };
  if (u.status === 'disabled') return { error:'Akun dinonaktifkan. Hubungi guru.' };
  store.set(K.session, u.id);
  log(u.username, 'login', `Login sebagai ${u.role}`);
  return { user: publicUser(u) };
}
export function logout() { store.del(K.session); }
export function currentUser() {
  const id = store.get(K.session, null);
  if (!id) return null;
  return publicUser(store.get(K.users, []).find(u => u.id === id));
}
function publicUser(u) {
  if (!u) return null;
  const { hash, salt, ...rest } = u;
  return rest;
}
export const publicUserById = (id) => publicUser(store.get(K.users, []).find(u => u.id === id));

/* ---------- logs ---------- */
export function log(actor, action, detail) {
  const logs = store.get(K.logs, []);
  logs.unshift({ id: uid(), actor, action, detail, at: nowISO() });
  store.set(K.logs, logs.slice(0, 500));
}
export const getLogs = () => store.get(K.logs, []);

/* ---------- students management ---------- */
export const allUsers = () => store.get(K.users, []).map(publicUser);
export const listStudents = () => allUsers().filter(u => u.role === 'student');

export function createStudent({ name, nisn, kelas, password }) {
  const users = store.get(K.users, []);
  if (users.some(u => u.username === nisn)) return { error: 'NISN sudah terdaftar.' };
  const salt = uid();
  const u = { id: uid(), name, username: nisn, nisn, kelas, role:'student',
              status:'pending', avatar:'arka', xp:0, badges:[], salt,
              hash: hashPassword(password, salt), createdAt: nowISO() };
  users.push(u); store.set(K.users, users);
  log('system', 'create_student', `${name} (${nisn})`);
  return { user: publicUser(u) };
}
export function bulkCreateStudents(rows) {
  const out = [];
  rows.forEach(r => { const res = createStudent(r); if (res.user) out.push(res.user); });
  return out;
}
export function updateStudent(id, patch) {
  const users = store.get(K.users, []);
  const i = users.findIndex(u => u.id === id);
  if (i < 0) return;
  users[i] = { ...users[i], ...patch };
  store.set(K.users, users);
  log('teacher', 'update_student', id);
}
export function setStudentStatus(id, status) {
  updateStudent(id, { status });
  log('teacher', 'approval', `${id} -> ${status}`);
}
export function setAvatar(id, avatar) { updateStudent(id, { avatar }); }
export function addXP(id, amount) {
  const users = store.get(K.users, []);
  const u = users.find(x => x.id === id); if (!u) return;
  u.xp = (u.xp || 0) + amount;
  store.set(K.users, users);
  checkBadges(id);
}
function checkBadges(id) {
  const users = store.get(K.users, []); const u = users.find(x => x.id === id); if (!u) return;
  const prog = getProgress(id);
  const doneSub = Object.values(prog.sublevels || {}).filter(s => s.status === 'done').length;
  const doneMission = Object.values(prog.missions || {}).filter(s => s.status === 'done').length;
  const b = new Set(u.badges || []);
  if (doneSub >= 1) b.add('Penjelajah Pemula');
  if (doneSub >= 6) b.add('Ahli Fungsi Linear');
  if (prog.missions?.['2.3']?.status === 'done') b.add('Pengamat Grafik');
  if (doneMission >= 4) b.add('Pemecah Masalah');
  if (doneMission >= 12) b.add('Penyelamat Kota Mathfungsi');
  u.badges = [...b]; store.set(K.users, users);
}

/* ---------- progress ---------- */
export function getProgress(userId) {
  const all = store.get(K.progress, {});
  return all[userId] || { sublevels:{}, missions:{}, practice:{} };
}
export function saveProgress(userId, patch) {
  const all = store.get(K.progress, {});
  const cur = all[userId] || { sublevels:{}, missions:{}, practice:{} };
  const merged = {
    sublevels: { ...cur.sublevels, ...(patch.sublevels||{}) },
    missions:  { ...cur.missions,  ...(patch.missions||{}) },
    practice:  { ...cur.practice,  ...(patch.practice||{}) }
  };
  all[userId] = merged; store.set(K.progress, all);
  return merged;
}
export function markSublevelDone(userId, subId) {
  saveProgress(userId, { sublevels: { [subId]: { status:'done', at: nowISO() } } });
  addXP(userId, 20);
}
export function markPracticeDone(userId, subId, score) {
  const prog = getProgress(userId);
  if (!prog.practice?.[subId]) {
    saveProgress(userId, { practice: { [subId]: { status:'done', best: score, at: nowISO() } } });
    addXP(userId, 15);
  } else if (score > (prog.practice[subId].best || 0)) {
    saveProgress(userId, { practice: { [subId]: { ...prog.practice[subId], best: score } } });
  }
}
export function markMissionDone(userId, subId, score) {
  saveProgress(userId, { missions: { [subId]: { status:'done', score, at: nowISO() } } });
  addXP(userId, 50);
}

/* ---------- access control ---------- */
export const getAccess = () => store.get(K.access, defaultAccess());
export function setAccess(key, patch) {
  const a = getAccess();
  a[key] = { ...(a[key] || {}), ...patch };
  store.set(K.access, a); log('teacher', 'access', `${key} -> ${JSON.stringify(patch)}`);
}
export function isOpen(key) {
  const a = getAccess()[key];
  if (!a || !a.open) return false;
  const now = Date.now();
  if (a.startAt && now < new Date(a.startAt).getTime()) return false;
  if (a.endAt && now > new Date(a.endAt).getTime()) return false;
  return true;
}

/* ---------- questions ---------- */
export const getQuestions = () => store.get(K.questions, []);
export function saveQuestions(qs) { store.set(K.questions, qs); }
export function upsertQuestion(q) {
  const qs = getQuestions(); const i = qs.findIndex(x => x.id === q.id);
  if (i >= 0) qs[i] = { ...qs[i], ...q, version: (qs[i].version || 1) + 1 };
  else qs.push({ ...q, version: 1 });
  saveQuestions(qs); log('teacher', 'question_save', q.id);
}
export function deleteQuestion(id) {
  saveQuestions(getQuestions().filter(q => q.id !== id)); log('teacher','question_delete', id);
}
export function questionsForSublevel(subId) {
  return getQuestions().filter(q => q.sublevel === subId && q.active !== false);
}
export function questionsForEval(evalId) {
  return getQuestions().filter(q => q.eval === evalId && q.active !== false);
}

/* ---------- attempts ---------- */
export const getAttempts = () => store.get(K.attempts, []);
export const attemptsOf = (userId) => getAttempts().filter(a => a.userId === userId);
export const attemptsFor = (userId, evalId) => attemptsOf(userId).filter(a => a.evalId === evalId);

export function startAttempt(userId, evalId, questions) {
  const attempts = getAttempts();
  const prior = attempts.filter(a => a.userId === userId && a.evalId === evalId);
  const acc = getAccess()[evalId] || {};
  if (prior.length >= (acc.maxAttempts ?? 99)) return { error: 'Batas percobaan tercapai.' };
  const attempt = {
    id: uid(), userId, evalId, attemptNo: prior.length + 1,
    startedAt: nowISO(), submittedAt: null,
    questions: questions.map(q => ({ ...q })), // snapshot -> versioning aman
    answers: {}, autoScore: 0, manualScore: 0, totalScore: 0, graded: false, note: ''
  };
  attempts.push(attempt); store.set(K.attempts, attempts);
  return { attempt };
}
export function submitAttempt(attemptId, answers, durationMs) {
  const attempts = getAttempts();
  const a = attempts.find(x => x.id === attemptId); if (!a) return;
  a.answers = answers; a.submittedAt = nowISO(); a.durationMs = durationMs;
  const auto = gradeAuto(a);
  a.autoScore = auto.earned; a.maxScore = auto.max; a.hasEssay = auto.hasEssay;
  a.totalScore = auto.max ? Math.round(auto.earned / auto.max * 1000) / 10 : 0;
  a.graded = !auto.hasEssay;
  store.set(K.attempts, attempts);
  if (a.evalId.startsWith('eval:') && a.evalId !== 'eval:pretest' && a.evalId !== 'eval:posttest') {
    // tidak mengubah progress; misi tetap terpisah
  }
  return a;
}
function gradeAuto(a) {
  let earned = 0, max = 0, hasEssay = false;
  a.questions.forEach(q => {
    const w = q.weight || 1; max += w;
    if (q.type === 'essay') { hasEssay = true; return; }
    if (isCorrect(q, a.answers[q.id])) earned += w;
  });
  return { earned, max, hasEssay };
}
export function isCorrect(q, ans) {
  if (ans === undefined || ans === null || ans === '') return false;
  if (q.type === 'mc') return Number(ans) === Number(q.answer);
  if (q.type === 'mcq') {
    const a = Array.isArray(ans) ? [...ans].map(Number).sort() : [];
    const b = Array.isArray(q.answer) ? [...q.answer].map(Number).sort() : [];
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }
  if (q.type === 'short') {
    const accepted = Array.isArray(q.answer) ? q.answer : [q.answer];
    return accepted.some(x => normalize(x) === normalize(ans));
  }
  return false;
}
export function gradeEssay(attemptId, questionId, score, note) {
  const attempts = getAttempts();
  const a = attempts.find(x => x.id === attemptId); if (!a) return;
  a.manualScores = { ...(a.manualScores || {}), [questionId]: Number(score) };
  a.note = note ?? a.note;
  let earned = 0, max = 0;
  a.questions.forEach(q => {
    const w = q.weight || 1; max += w;
    if (q.type === 'essay') earned += (a.manualScores[q.id] || 0);
    else if (isCorrect(q, a.answers[q.id])) earned += w;
  });
  a.totalScore = max ? Math.round(earned / max * 1000) / 10 : 0;
  a.graded = a.questions.every(q => q.type !== 'essay' || a.manualScores?.[q.id] !== undefined);
  store.set(K.attempts, attempts);
  log('teacher', 'grade_essay', `${attemptId}/${questionId}`);
}
export function reopenAttempt(attemptId) {
  const attempts = getAttempts();
  store.set(K.attempts, attempts.filter(a => a.id !== attemptId));
  log('teacher', 'reopen_eval', attemptId);
}

/* ---------- password reset ---------- */
export const getResetRequests = () => store.get(K.reset, []);
export function requestReset(nisn) {
  const u = store.get(K.users, []).find(x => x.username === String(nisn).trim());
  if (!u) return { error: 'NISN tidak terdaftar.' };
  const reqs = getResetRequests();
  if (reqs.some(r => r.userId === u.id && r.status === 'pending'))
    return { error: 'Sudah ada permintaan yang menunggu verifikasi guru.' };
  reqs.unshift({ id: uid(), userId: u.id, name: u.name, nisn: u.nisn, status:'pending', createdAt: nowISO() });
  store.set(K.reset, reqs);
  log(u.username, 'reset_request', 'Permintaan reset password');
  return { ok: true };
}
export function resolveReset(id, approve) {
  const reqs = getResetRequests();
  const r = reqs.find(x => x.id === id); if (!r) return;
  r.status = approve ? 'approved' : 'rejected';
  r.resolvedAt = nowISO();
  if (approve) {
    r.token = uid().toUpperCase() + uid().toUpperCase().slice(0, 4);
    r.tokenExpires = Date.now() + 1000 * 60 * 60 * 24; // 24 jam
    r.tokenUsed = false;
  }
  store.set(K.reset, reqs);
  log('teacher', 'reset_resolve', `${id} -> ${r.status}`);
  return r;
}
export function consumeResetToken(token, newPassword) {
  const reqs = getResetRequests();
  const r = reqs.find(x => x.token && x.token === String(token).trim().toUpperCase());
  if (!r) return { error:'Token tidak valid.' };
  if (r.tokenUsed) return { error:'Token sudah dipakai.' };
  if (Date.now() > r.tokenExpires) return { error:'Token kedaluwarsa.' };
  const users = store.get(K.users, []);
  const u = users.find(x => x.id === r.userId); if (!u) return { error:'Akun tidak ditemukan.' };
  u.salt = uid(); u.hash = hashPassword(newPassword, u.salt);
  store.set(K.users, users);
  r.tokenUsed = true; store.set(K.reset, reqs);
  log(u.username, 'reset_password', 'Password direset via token');
  return { ok: true };
}