import { useAuth } from '../lib/auth';
import * as api from '../lib/api';
import { Card, Badge, Empty } from '../components/UI';
import { fmtDate, fmtDur } from '../lib/utils';

export default function History() {
  const { user } = useAuth();
  const attempts = api.attemptsOf(user.id).filter(a => a.submittedAt);
  const prog = api.getProgress(user.id);

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <h1 className="text-2xl font-extrabold text-softblue-900">Riwayat Belajar</h1>

      <div className="grid sm:grid-cols-3 gap-4">
        <Card><p className="text-xs font-extrabold text-softblue-400">XP</p><p className="text-3xl font-extrabold text-softblue-700">{user.xp || 0}</p></Card>
        <Card><p className="text-xs font-extrabold text-softblue-400">Sublevel selesai</p><p className="text-3xl font-extrabold text-emerald-600">{Object.values(prog.sublevels || {}).filter(x => x.status === 'done').length}</p></Card>
        <Card><p className="text-xs font-extrabold text-softblue-400">Misi selesai</p><p className="text-3xl font-extrabold text-purple-600">{Object.values(prog.missions || {}).filter(x => x.status === 'done').length}</p></Card>
      </div>

      <Card>
        <h2 className="font-extrabold text-softblue-800 mb-3">Riwayat Evaluasi</h2>
        {attempts.length === 0 ? <Empty text="Belum ada evaluasi yang dikerjakan." /> : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead><tr className="text-softblue-500 text-left">
                <th className="py-2 font-extrabold">Evaluasi</th><th className="font-extrabold">Percobaan</th>
                <th className="font-extrabold">Dikumpulkan</th><th className="font-extrabold">Durasi</th>
                <th className="font-extrabold">Nilai</th><th className="font-extrabold">Status</th>
              </tr></thead>
              <tbody>
                {attempts.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)).map(a => (
                  <tr key={a.id} className="border-t border-softblue-100">
                    <td className="py-2 font-bold text-softblue-800">{a.evalId.replace('eval:', '').replace('pretest','Pretest').replace('posttest','Posttest')}</td>
                    <td>#{a.attemptNo}</td>
                    <td>{fmtDate(a.submittedAt)}</td>
                    <td>{fmtDur(a.durationMs)}</td>
                    <td className="font-extrabold text-softblue-700">{a.totalScore}</td>
                    <td>{a.graded ? <Badge tone="green">Dinilai</Badge> : <Badge tone="amber">Menunggu guru</Badge>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}