import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, ExternalLink, Building2, MapPin, CalendarDays, Wallet, Clock, Briefcase } from 'lucide-react';
import StatusBadge from '../components/StatusBadge.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Loading from '../components/Loading.jsx';
import { applicationApi, getErrorMessage } from '../services/api.js';
import { useToast } from '../context/ToastContext.jsx';
import { formatDate, STATUSES } from '../utils/format.js';

export default function ApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    applicationApi
      .get(id)
      .then((data) => {
        if (active) setApplication(data);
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
  }, [id]);

  const handleStatusChange = async (e) => {
    const status = e.target.value;
    setUpdatingStatus(true);
    try {
      const updated = await applicationApi.update(id, { status });
      setApplication(updated);
      toast.success(`Status updated to ${status}`);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await applicationApi.remove(id);
      toast.success('Application deleted');
      navigate('/applications');
    } catch (err) {
      toast.error(getErrorMessage(err));
      setDeleting(false);
      setConfirmOpen(false);
    }
  };

  if (loading) return <Loading message="Loading application..." />;

  if (error || !application) {
    return (
      <div className="page">
        <div className="empty-state card">
          <h2>Application unavailable</h2>
          <p className="muted">{error || 'This application could not be loaded.'}</p>
          <Link to="/applications" className="btn btn-primary">
            <ArrowLeft size={16} /> Back to applications
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <Link to="/applications" className="link back-link">
            <ArrowLeft size={16} /> Back to applications
          </Link>
          <h1>{application.jobRole}</h1>
          <p className="muted">{application.companyName}</p>
        </div>
        <div className="header-actions">
          <Link to={`/applications/${id}/edit`} className="btn btn-ghost">
            <Pencil size={16} /> Edit
          </Link>
          <button type="button" className="btn btn-danger" onClick={() => setConfirmOpen(true)}>
            <Trash2 size={16} /> Delete
          </button>
        </div>
      </div>

      <div className="two-column details-layout">
        <section className="card">
          <h2>Overview</h2>
          <dl className="detail-list">
            <DetailItem icon={Building2} label="Company" value={application.companyName} />
            <DetailItem icon={Briefcase} label="Job role" value={application.jobRole} />
            <DetailItem icon={Clock} label="Job type" value={application.jobType} />
            <DetailItem icon={MapPin} label="Location" value={application.location || '—'} />
            <DetailItem icon={CalendarDays} label="Application date" value={formatDate(application.applicationDate)} />
            <DetailItem icon={Wallet} label="Salary / stipend" value={application.salary || '—'} />
            <DetailItem
              icon={ExternalLink}
              label="Job posting"
              value={
                application.jobUrl ? (
                  <a href={application.jobUrl} target="_blank" rel="noreferrer" className="link">
                    Open posting
                  </a>
                ) : (
                  '—'
                )
              }
            />
          </dl>
        </section>

        <div className="stack">
          <section className="card">
            <h2>Application status</h2>
            <div className="status-row">
              <StatusBadge status={application.status} />
            </div>
            <label htmlFor="statusSelect" className="muted small">Update status</label>
            <select id="statusSelect" value={application.status} onChange={handleStatusChange} disabled={updatingStatus} className="status-select">
              {STATUSES.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </section>

          <section className="card">
            <h2>Job description</h2>
            {application.description ? (
              <p className="description">{application.description}</p>
            ) : (
              <p className="muted">No description added.</p>
            )}
          </section>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete application?"
        message={`This will permanently delete the ${application.jobRole} application at ${application.companyName}. This cannot be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}

function DetailItem({ icon: Icon, label, value }) {
  return (
    <div className="detail-item">
      <dt>
        <Icon size={16} />
        {label}
      </dt>
      <dd>{value}</dd>
    </div>
  );
}
