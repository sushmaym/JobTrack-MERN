import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Inbox, SearchX } from 'lucide-react';
import ApplicationTable from '../components/ApplicationTable.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Loading from '../components/Loading.jsx';
import { applicationApi, getErrorMessage } from '../services/api.js';
import { useToast } from '../context/ToastContext.jsx';
import { STATUSES, JOB_TYPES } from '../utils/format.js';

const DEFAULT_FILTERS = { search: '', status: 'All', jobType: 'All', sort: 'newest' };

export default function Applications() {
  const toast = useToast();
  const [searchText, setSearchText] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Debounce the search box so the API is not called on every keystroke.
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((current) => ({ ...current, search: searchText.trim() }));
    }, 300);
    return () => clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    applicationApi
      .list(filters)
      .then((data) => {
        if (active) setApplications(data);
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
  }, [filters, reloadKey]);

  const isFiltered =
    filters.search !== '' || filters.status !== 'All' || filters.jobType !== 'All';

  const clearFilters = () => {
    setSearchText('');
    setFilters(DEFAULT_FILTERS);
  };

  const updateFilter = (name, value) => {
    setFilters((current) => ({ ...current, [name]: value }));
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await applicationApi.remove(deleteTarget._id);
      toast.success(`Deleted application for ${deleteTarget.companyName}`);
      setDeleteTarget(null);
      setReloadKey((key) => key + 1);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>All Applications</h1>
          <p className="muted">
            {loading ? 'Loading...' : `${applications.length} application${applications.length === 1 ? '' : 's'}`}
          </p>
        </div>
        <Link to="/applications/new" className="btn btn-primary">
          Add application
        </Link>
      </div>

      <div className="card filter-bar">
        <div className="search-box">
          <Search size={16} />
          <input
            type="search"
            placeholder="Search by company or role..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            aria-label="Search applications"
          />
        </div>
        <select value={filters.status} onChange={(e) => updateFilter('status', e.target.value)} aria-label="Filter by status">
          <option value="All">All statuses</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
        <select value={filters.jobType} onChange={(e) => updateFilter('jobType', e.target.value)} aria-label="Filter by job type">
          <option value="All">All job types</option>
          {JOB_TYPES.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        <select value={filters.sort} onChange={(e) => updateFilter('sort', e.target.value)} aria-label="Sort by application date">
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
        {isFiltered && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={clearFilters}>
            Clear
          </button>
        )}
      </div>

      {loading && <Loading message="Loading applications..." />}

      {!loading && error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && applications.length === 0 && (
        <div className="empty-state card">
          {isFiltered ? <SearchX size={44} /> : <Inbox size={44} />}
          <h2>{isFiltered ? 'No applications match your filters' : 'No applications yet'}</h2>
          <p className="muted">
            {isFiltered
              ? 'Try a different search term or clear the filters.'
              : 'Start tracking your job search by adding your first application.'}
          </p>
          {isFiltered ? (
            <button type="button" className="btn btn-ghost" onClick={clearFilters}>Clear filters</button>
          ) : (
            <Link to="/applications/new" className="btn btn-primary">Add your first application</Link>
          )}
        </div>
      )}

      {!loading && !error && applications.length > 0 && (
        <ApplicationTable applications={applications} onDelete={setDeleteTarget} />
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete application?"
        message={deleteTarget ? `This will permanently delete the ${deleteTarget.jobRole} application at ${deleteTarget.companyName}.` : ''}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
