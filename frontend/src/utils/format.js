export const STATUSES = ['Applied', 'Interview', 'Selected', 'Rejected'];
export const JOB_TYPES = ['Full-time', 'Internship', 'Part-time'];

export const formatDate = (value) => {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
};

export const toInputDate = (value) => {
  if (!value) return '';
  return new Date(value).toISOString().slice(0, 10);
};

export const todayInputDate = () => new Date().toISOString().slice(0, 10);
