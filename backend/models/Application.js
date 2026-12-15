import mongoose from 'mongoose';

export const JOB_TYPES = ['Full-time', 'Internship', 'Part-time'];
export const STATUSES = ['Applied', 'Interview', 'Selected', 'Rejected'];

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      maxlength: [120, 'Company name must be at most 120 characters'],
    },
    jobRole: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true,
      maxlength: [120, 'Job role must be at most 120 characters'],
    },
    jobType: {
      type: String,
      enum: { values: JOB_TYPES, message: 'Job type must be Full-time, Internship or Part-time' },
      default: 'Full-time',
    },
    location: {
      type: String,
      trim: true,
      default: '',
      maxlength: [120, 'Location must be at most 120 characters'],
    },
    applicationDate: {
      type: Date,
      default: Date.now,
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [5000, 'Description must be at most 5000 characters'],
    },
    jobUrl: {
      type: String,
      trim: true,
      default: '',
      validate: {
        validator: (value) => {
          if (!value) return true;
          try {
            const url = new URL(value);
            return url.protocol === 'http:' || url.protocol === 'https:';
          } catch {
            return false;
          }
        },
        message: 'Job posting URL must be a valid http or https URL',
      },
    },
    salary: {
      type: String,
      trim: true,
      default: '',
      maxlength: [100, 'Salary must be at most 100 characters'],
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: 'Status must be Applied, Interview, Selected or Rejected' },
      default: 'Applied',
    },
  },
  { timestamps: true }
);

applicationSchema.index({ applicationDate: -1 });
applicationSchema.index({ status: 1 });
applicationSchema.index({ jobType: 1 });

const Application = mongoose.model('Application', applicationSchema);

export default Application;
