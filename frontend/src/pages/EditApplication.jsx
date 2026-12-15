import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ApplicationForm from '../components/ApplicationForm.jsx';
import Loading from '../components/Loading.jsx';
import { applicationApi, getErrorMessage, getFieldErrors } from '../services/api.js';
import { useToast } from '../context/ToastContext.jsx';
import { toInputDate } from '../utils/format.js';

export default function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [serverErrors, setServerErrors] = useState({});

  useEffect(() => {
    let active = true;
    applicationApi
      .get(id)
      .then((data) => {
        if (active) setApplication(data);
      })
      .catch((err) => {
        if (active) setLoadError(getErrorMessage(err));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    setServerErrors({});
    try {
      await applicationApi.update(id, payload);
      toast.success('Application updated successfully');
      navigate(`/applications/${id}`);
    } catch (err) {
      setServerErrors(getFieldErrors(err));
      toast.error(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loading message="Loading application..." />;

  if (loadError || !application) {
    return (
      <div className="page">
        <div className="empty-state card">
          <h2>Application unavailable</h2>
          <p className="muted">{loadError || 'This application could not be loaded.'}</p>
          <Link to="/applications" className="btn btn-primary"><ArrowLeft size={16} /> Back to applications</Link>
        </div>
      </div>
    );
  }

  const initialValues = {
    companyName: application.companyName || '',
    jobRole: application.jobRole || '',
    jobType: application.jobType || 'Full-time',
    location: application.location || '',
    applicationDate: toInputDate(application.applicationDate),
    description: application.description || '',
    jobUrl: application.jobUrl || '',
    salary: application.salary || '',
    status: application.status || 'Applied',
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <Link to={`/applications/${id}`} className="link back-link"><ArrowLeft size={16} /> Back to details</Link>
          <h1>Edit Application</h1>
          <p className="muted">Update the details for {application.companyName}.</p>
        </div>
      </div>
      <section className="card">
        <ApplicationForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          onCancel={() => navigate(`/applications/${id}`)}
          submitting={submitting}
          submitLabel="Save changes"
          serverErrors={serverErrors}
        />
      </section>
    </div>
  );
}
