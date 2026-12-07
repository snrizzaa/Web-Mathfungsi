export function Card({ className = '', children, ...p }) {
  return <div className={`bg-white rounded-3xl shadow-soft p-6 ${className}`} {...p}>{children}</div>;
}
export function Button({ variant = 'primary', className = '', ...p }) {
  const styles = {
    primary: 'bg-softblue-500 hover:bg-softblue-600 text-white',
    soft: 'bg-softblue-100 hover:bg-softblue-200 text-softblue-700',
    ghost: 'bg-transparent hover:bg-softblue-50 text-softblue-700',
    danger: 'bg-rose-500 hover:bg-rose-600 text-white',
    success: 'bg-emerald-500 hover:bg-emerald-600 text-white'
  };
  return <button className={`rounded-2xl px-5 py-2.5 font-bold transition disabled:opacity-40 disabled:cursor-not-allowed ${styles[variant]} ${className}`} {...p} />;
}
export function Input({ label, className = '', ...p }) {
  return (
    <label className="block">
      {label && <span className="block text-sm font-bold text-softblue-800 mb-1.5">{label}</span>}
      <input className={`w-full rounded-2xl border-2 border-softblue-100 focus:border-softblue-400 outline-none px-4 py-2.5 ${className}`} {...p} />
    </label>
  );
}
export function Badge({ children, tone = 'blue' }) {
  const tones = { blue:'bg-softblue-100 text-softblue-700', green:'bg-emerald-100 text-emerald-700',
                  amber:'bg-amber-100 text-amber-700', red:'bg-rose-100 text-rose-700',
                  purple:'bg-purple-100 text-purple-700' };
  return <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${tones[tone]}`}>{children}</span>;
}
export function Progress({ value = 0, tone = 'bg-softblue-500' }) {
  return (
    <div className="w-full h-3 bg-softblue-100 rounded-full overflow-hidden">
      <div className={`h-full ${tone} transition-all duration-500`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}
export function Modal({ open, onClose, title, children, wide }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-softblue-900/40 flex items-center justify-center p-4" onClick={onClose}>
      <div className={`bg-white rounded-3xl shadow-soft w-full ${wide ? 'max-w-4xl' : 'max-w-lg'} max-h-[90vh] overflow-y-auto p-6`} onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-extrabold text-softblue-800">{title}</h3>
          <button onClick={onClose} className="text-softblue-400 hover:text-softblue-700 text-2xl leading-none">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}
export function Empty({ text }) {
  return <div className="text-center py-10 text-softblue-400 font-semibold">{text}</div>;
}