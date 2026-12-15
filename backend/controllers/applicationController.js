import Application, { JOB_TYPES, STATUSES } from '../models/Application.js';
import { ApiError, asyncHandler } from '../middleware/errorMiddleware.js';

const OBJECT_ID_PATTERN = /^[a-fA-F0-9]{24}$/;
const WRITABLE_FIELDS = [
  'companyName',
  'jobRole',
  'jobType',
  'location',
  'applicationDate',
  'description',
  'jobUrl',
  'salary',
  'status',
];

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const assertValidId = (id) => {
  if (!OBJECT_ID_PATTERN.test(id)) {
    throw new ApiError(400, 'Invalid application ID');
  }
};

// Keep only writable fields. Empty strings for enum/date fields are dropped so defaults apply.
const pickFields = (body = {}) => {
  const data = {};
  for (const field of WRITABLE_FIELDS) {
    if (!Object.prototype.hasOwnProperty.call(body, field)) continue;
    let value = body[field];
    if (typeof value === 'string' && value === '' && ['applicationDate', 'jobType', 'status'].includes(field)) {
      continue;
    }
    if (value === null) value = '';
    data[field] = value;
  }
  return data;
};

export const getApplications = asyncHandler(async (req, res) => {
  const { search = '', status = '', jobType = '', sort = 'newest' } = req.query;
  const filter = {};

  const term = String(search).trim().slice(0, 100);
  if (term) {
    const pattern = new RegExp(escapeRegex(term), 'i');
    filter.$or = [{ companyName: pattern }, { jobRole: pattern }];
  }

  if (status && status !== 'All') {
    if (!STATUSES.includes(status)) throw new ApiError(400, 'Invalid status filter');
    filter.status = status;
  }

  if (jobType && jobType !== 'All') {
    if (!JOB_TYPES.includes(jobType)) throw new ApiError(400, 'Invalid job type filter');
    filter.jobType = jobType;
  }

  const direction = sort === 'oldest' ? 1 : -1;
  const applications = await Application.find(filter)
    .sort({ applicationDate: direction, _id: direction })
    .lean();

  res.json(applications);
});

export const getApplicationById = asyncHandler(async (req, res) => {
  assertValidId(req.params.id);
  const application = await Application.findById(req.params.id).lean();
  if (!application) throw new ApiError(404, 'Application not found');
  res.json(application);
});

export const createApplication = asyncHandler(async (req, res) => {
  const application = await Application.create(pickFields(req.body));
  res.status(201).json(application);
});

export const updateApplication = asyncHandler(async (req, res) => {
  assertValidId(req.params.id);
  const updates = pickFields(req.body);
  if (Object.keys(updates).length === 0) {
    throw new ApiError(400, 'No valid fields provided to update');
  }

  const application = await Application.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  if (!application) throw new ApiError(404, 'Application not found');
  res.json(application);
});

export const deleteApplication = asyncHandler(async (req, res) => {
  assertValidId(req.params.id);
  const application = await Application.findByIdAndDelete(req.params.id);
  if (!application) throw new ApiError(404, 'Application not found');
  res.json({ message: 'Application deleted successfully' });
});

export const getStats = asyncHandler(async (req, res) => {
  const grouped = await Application.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  const counts = Object.fromEntries(STATUSES.map((status) => [status, 0]));
  for (const item of grouped) {
    if (Object.prototype.hasOwnProperty.call(counts, item._id)) {
      counts[item._id] = item.count;
    }
  }

  const total = Object.values(counts).reduce((sum, value) => sum + value, 0);
  const recent = await Application.find()
    .sort({ applicationDate: -1, _id: -1 })
    .limit(5)
    .lean();

  res.json({
    total,
    applied: counts.Applied,
    interview: counts.Interview,
    selected: counts.Selected,
    rejected: counts.Rejected,
    distribution: STATUSES.map((status) => ({
      status,
      count: counts[status],
      percentage: total ? Math.round((counts[status] / total) * 100) : 0,
    })),
    recent,
  });
});
