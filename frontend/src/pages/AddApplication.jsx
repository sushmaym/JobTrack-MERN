import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm.jsx';
import { applicationApi, getErrorMessage, getFieldErrors } from '../services/api.js';
import { useToast } from '../context/ToastContext.jsx';

export default function AddApplication() {
  const navigate = useNavigate();
  const toast = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [serverErrors, setServerErrors] = useState({});

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    setServerErrors({});
    try {
      const created = await applicationApi.create(payload);
      toast.success('Application added successfully');
      navigate(`/applications/${created._id}`);
    } catch (err) {
      setServerErrors(getFieldErrors(err));
      toast.error(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Add Application</h1>
          <p className="muted">Record a new job opportunity you have applied for.</p>
        </div>
      </div>
      <section className="card">
        <ApplicationForm
          onSubmit={handleSubmit}
          onCancel={() => navigate('/applications')}
          submitting={submitting}
          submitLabel="Add application"
          serverErrors={serverErrors}
        />
      </section>
    </div>
  );
}
