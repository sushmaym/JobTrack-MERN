import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers, Send, Users, Trophy, Ban, PlusCircle } from 'lucide-react';
import StatCard from '../components/StatCard.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Loading from '../components/Loading.jsx';
import { applicationApi, getErrorMessage } from '../services/api.js';
import { formatDate } from '../utils/format.js';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    applicationApi
      .stats()
      .then((data) => {
        if (active) setStats(data);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <Loading message="Loading dashboard..." />;

  if (error) {
    return (
      <div className="page">
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Your job search at a glance.</p>
        </div>
        <Link to="/applications/new" className="btn btn-primary">
          <PlusCircle size={16} />
          <span>Add application</span>
        </Link>
      </div>

      <div className="stats-grid">
        <StatCard label="Total applications" value={stats.total} icon={Layers} variant="blue" />
        <StatCard label="Applied" value={stats.applied} icon={Send} variant="indigo" />
        <StatCard label="Interview" value={stats.interview} icon={Users} variant="amber" />
        <StatCard label="Selected" value={stats.selected} icon={Trophy} variant="green" />
        <StatCard label="Rejected" value={stats.rejected} icon={Ban} variant="red" />
      </div>

      <div className="two-column">
        <section className="card">
          <h2>Status distribution</h2>
          {stats.total === 0 ? (
            <p className="muted">No applications yet. Add one to see the distribution.</p>
          ) : (
            <div className="bar-chart">
              {stats.distribution.map((item) => (
                <div key={item.status} className="bar-row">
                  <span className="bar-label">{item.status}</span>
                  <div className="bar-track">
                    <div className={`bar-fill bar-${item.status.toLowerCase()}`} style={{ width: `${item.percentage}%` }} />
                  </div>
                  <span className="bar-value">{item.count} ({item.percentage}%)</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card">
          <div className="card-header">
            <h2>Recent applications</h2>
            <Link to="/applications" className="link">View all</Link>
          </div>
          {stats.recent.length === 0 ? (
            <p className="muted">No recent applications.</p>
          ) : (
            <ul className="recent-list">
              {stats.recent.map((app) => (
                <li key={app._id}>
                  <Link to={`/applications/${app._id}`} className="recent-item">
                    <div>
                      <strong>{app.companyName}</strong>
                      <span className="muted">{app.jobRole} · {formatDate(app.applicationDate)}</span>
                    </div>
                    <StatusBadge status={app.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
