import { Link, useNavigate } from 'react-router-dom';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge.jsx';
import { formatDate } from '../utils/format.js';

export default function ApplicationTable({ applications, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Type</th>
            <th>Location</th>
            <th>Applied on</th>
            <th>Status</th>
            <th className="actions-col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app._id} onClick={() => navigate(`/applications/${app._id}`)} className="clickable-row">
              <td data-label="Company">
                <Link to={`/applications/${app._id}`} className="company-link" onClick={(e) => e.stopPropagation()}>
                  {app.companyName}
                </Link>
              </td>
              <td data-label="Role">{app.jobRole}</td>
              <td data-label="Type">{app.jobType}</td>
              <td data-label="Location">{app.location || '—'}</td>
              <td data-label="Applied on">{formatDate(app.applicationDate)}</td>
              <td data-label="Status">
                <StatusBadge status={app.status} />
              </td>
              <td className="actions-cell" onClick={(e) => e.stopPropagation()}>
                <Link to={`/applications/${app._id}`} className="icon-btn" title="View" aria-label="View">
                  <Eye size={16} />
                </Link>
                <Link to={`/applications/${app._id}/edit`} className="icon-btn" title="Edit" aria-label="Edit">
                  <Pencil size={16} />
                </Link>
                <button type="button" className="icon-btn icon-btn-danger" title="Delete" aria-label="Delete" onClick={() => onDelete(app)}>
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
