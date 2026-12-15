import { useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import { JOB_TYPES, STATUSES, todayInputDate } from '../utils/format.js';

const EMPTY_VALUES = {
  companyName: '',
  jobRole: '',
  jobType: 'Full-time',
  location: '',
  applicationDate: todayInputDate(),
  description: '',
  jobUrl: '',
  salary: '',
  status: 'Applied',
};

const validate = (values) => {
  const errors = {};
  const companyName = values.companyName.trim();
  const jobRole = values.jobRole.trim();

  if (!companyName) errors.companyName = 'Company name is required';
  else if (companyName.length > 120) errors.companyName = 'Must be at most 120 characters';

  if (!jobRole) errors.jobRole = 'Job role is required';
  else if (jobRole.length > 120) errors.jobRole = 'Must be at most 120 characters';

  if (!JOB_TYPES.includes(values.jobType)) errors.jobType = 'Select a valid job type';
  if (!STATUSES.includes(values.status)) errors.status = 'Select a valid status';

  if (values.location.trim().length > 120) errors.location = 'Must be at most 120 characters';

  if (values.applicationDate) {
    const date = new Date(values.applicationDate);
    if (Number.isNaN(date.getTime())) errors.applicationDate = 'Enter a valid date';
  }

  if (values.jobUrl.trim()) {
    try {
      const url = new URL(values.jobUrl.trim());
      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        errors.jobUrl = 'URL must start with http:// or https://';
      }
    } catch {
      errors.jobUrl = 'Enter a valid URL, for example https://company.com/careers';
    }
  }

  if (values.salary.trim().length > 100) errors.salary = 'Must be at most 100 characters';
  if (values.description.trim().length > 5000) errors.description = 'Must be at most 5000 characters';

  return errors;
};

export default function ApplicationForm({
  initialValues,
  onSubmit,
  onCancel,
  submitting = false,
  submitLabel = 'Save application',
  serverErrors = {},
}) {
  const [values, setValues] = useState({ ...EMPTY_VALUES, ...(initialValues || {}) });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSubmit({
      companyName: values.companyName.trim(),
      jobRole: values.jobRole.trim(),
      jobType: values.jobType,
      location: values.location.trim(),
      applicationDate: values.applicationDate || undefined,
      description: values.description.trim(),
      jobUrl: values.jobUrl.trim(),
      salary: values.salary.trim(),
      status: values.status,
    });
  };

  const fieldError = (name) => errors[name] || serverErrors[name];

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <Field label="Company name *" name="companyName" value={values.companyName} onChange={handleChange} error={fieldError('companyName')} placeholder="e.g. Infosys" />
        <Field label="Job role *" name="jobRole" value={values.jobRole} onChange={handleChange} error={fieldError('jobRole')} placeholder="e.g. Frontend Developer" />

        <div className="form-field">
          <label htmlFor="jobType">Job type</label>
          <select id="jobType" name="jobType" value={values.jobType} onChange={handleChange} className={fieldError('jobType') ? 'input-error' : ''}>
            {JOB_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          {fieldError('jobType') && <span className="field-error">{fieldError('jobType')}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="status">Application status</label>
          <select id="status" name="status" value={values.status} onChange={handleChange} className={fieldError('status') ? 'input-error' : ''}>
            {STATUSES.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
          {fieldError('status') && <span className="field-error">{fieldError('status')}</span>}
        </div>

        <Field label="Location" name="location" value={values.location} onChange={handleChange} error={fieldError('location')} placeholder="e.g. Bengaluru or Remote" />

        <Field label="Application date" name="applicationDate" type="date" value={values.applicationDate} onChange={handleChange} error={fieldError('applicationDate')} />

        <Field label="Salary / stipend" name="salary" value={values.salary} onChange={handleChange} error={fieldError('salary')} placeholder="e.g. ₹25,000 per month" />

        <Field label="Job posting URL" name="jobUrl" type="url" value={values.jobUrl} onChange={handleChange} error={fieldError('jobUrl')} placeholder="https://" />

        <div className="form-field form-field-full">
          <label htmlFor="description">Job description</label>
          <textarea id="description" name="description" rows={5} value={values.description} onChange={handleChange} className={fieldError('description') ? 'input-error' : ''} placeholder="Key responsibilities, requirements, notes..." />
          {fieldError('description') && <span className="field-error">{fieldError('description')}</span>}
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? <Loader2 size={16} className="spinner" /> : <Save size={16} />}
          <span>{submitting ? 'Saving...' : submitLabel}</span>
        </button>
      </div>
    </form>
  );
}

function Field({ label, name, value, onChange, error, type = 'text', placeholder }) {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={error ? 'input-error' : ''}
      />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}
