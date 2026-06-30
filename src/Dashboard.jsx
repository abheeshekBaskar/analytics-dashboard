import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { getRevenue, getCustomers } from './api';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function fmtCurrency(v) {
  const n = parseFloat(v) || 0;
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

export default function Dashboard({ token, onLogout }) {
  const [revenue, setRevenue] = useState(null);
  const [customers, setCustomers] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const [rev, cust] = await Promise.all([getRevenue(token), getCustomers(token)]);
        setRevenue(rev);
        setCustomers(cust);
      } catch (err) {
        setError('Failed to load dashboard data.');
      }
    }
    load();
  }, [token]);

  if (error) return <p style={{ textAlign: 'center', marginTop: 40 }}>{error}</p>;
  if (!revenue || !customers) return <p style={{ textAlign: 'center', marginTop: 40 }}>Loading dashboard…</p>;

  const summary = revenue.summary || {};
  const retention = customers.retention || {};
  const topCustomers = customers.topCustomers || [];
  const trend = (revenue.trend || []).slice().reverse();

  const chartData = {
    labels: trend.map((t) => t.month),
    datasets: [
      {
        label: 'Revenue',
        data: trend.map((t) => parseFloat(t.revenue) || 0),
        backgroundColor: '#378ADD',
        borderRadius: 4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
  };

  return (
    <div style={{ maxWidth: 800, margin: '2rem auto', padding: '0 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2>Business analytics</h2>
        <button onClick={onLogout} style={{ padding: '6px 14px', cursor: 'pointer' }}>
          Sign out
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 24 }}>
        <MetricCard label="Total revenue" value={fmtCurrency(summary.total_revenue)} />
        <MetricCard label="Total orders" value={summary.total_orders ?? 0} />
        <MetricCard label="Avg order value" value={fmtCurrency(summary.avg_order_value)} />
        <MetricCard label="Retention rate" value={`${retention.retention_rate ?? 0}%`} />
      </div>

      <h3 style={{ marginBottom: 12 }}>Revenue trend</h3>
      <div style={{ marginBottom: 32 }}>
        <Bar data={chartData} options={chartOptions} />
      </div>

      <h3 style={{ marginBottom: 12 }}>Top customers</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #ddd' }}>
            <th style={{ textAlign: 'left', padding: 8 }}>Name</th>
            <th style={{ textAlign: 'left', padding: 8 }}>Email</th>
            <th style={{ textAlign: 'right', padding: 8 }}>Total spend</th>
          </tr>
        </thead>
        <tbody>
          {topCustomers.map((c) => (
            <tr key={c.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: 8 }}>{c.name}</td>
              <td style={{ padding: 8, color: '#666' }}>{c.email}</td>
              <td style={{ padding: 8, textAlign: 'right' }}>{fmtCurrency(c.total_spend)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MetricCard({ label, value }) {
  return (
    <div style={{ background: '#f5f5f5', borderRadius: 8, padding: 16 }}>
      <div style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 500 }}>{value}</div>
    </div>
  );
}
