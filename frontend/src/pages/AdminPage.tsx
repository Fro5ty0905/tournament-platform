import { useEffect, useState } from "react";
import { api } from "../api";

interface AdminData {
  summary: { users: number; teams: number; tournaments: number; matches: number };
  logs: Array<{ id: number; action: string; entityType: string; entityId: number; createdAt: string }>;
}

export function AdminPage() {
  const [data, setData] = useState<AdminData | null>(null);

  useEffect(() => {
    api<AdminData>("/admin/dashboard").then(setData).catch(console.error);
  }, []);

  if (!data) return <div>Завантаження…</div>;

  return (
    <section className="page-stack">
      <div className="summary-grid">
        <article className="card"><strong>Користувачі</strong><span>{data.summary.users}</span></article>
        <article className="card"><strong>Команди</strong><span>{data.summary.teams}</span></article>
        <article className="card"><strong>Турніри</strong><span>{data.summary.tournaments}</span></article>
        <article className="card"><strong>Матчі</strong><span>{data.summary.matches}</span></article>
      </div>

      <div className="card">
        <h3>Останні записи журналу</h3>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Дія</th>
              <th>Сутність</th>
              <th>Об’єкт</th>
              <th>Час</th>
            </tr>
          </thead>
          <tbody>
            {data.logs.map((log) => (
              <tr key={log.id}>
                <td>{log.id}</td>
                <td>{log.action}</td>
                <td>{log.entityType}</td>
                <td>{log.entityId}</td>
                <td>{new Date(log.createdAt).toLocaleString("uk-UA")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
