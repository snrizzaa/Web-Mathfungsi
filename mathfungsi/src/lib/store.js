const P = 'mf_v1_';
export const store = {
  get(key, fb) {
    try { const v = localStorage.getItem(P + key); return v === null ? fb : JSON.parse(v); }
    catch { return fb; }
  },
  set(key, val) { localStorage.setItem(P + key, JSON.stringify(val)); },
  del(key) { localStorage.removeItem(P + key); }
};