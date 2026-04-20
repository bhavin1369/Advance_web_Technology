const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      indexed: true,
    },
    description: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      required: true,
      indexed: true,
    },
    location: {
      type: String,
      required: true,
      indexed: true,
    },
    jobType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Contract', 'Temporary', 'Freelance'],
      indexed: true,
    },
    salary: {
      min: {
        type: Number,
        required: true,
      },
      max: {
        type: Number,
        required: true,
      },
      currency: {
        type: String,
        default: 'USD',
      }
    },
    experience: {
      type: String,
      enum: ['Entry', 'Mid', 'Senior', 'Executive'],
      indexed: true,
    },
    skills: [
      {
        type: String,
        indexed: true,
      }
    ],
    category: {
      type: String,
      required: true,
      indexed: true,
    },
    postedDate: {
      type: Date,
      default: Date.now,
    },
    deadline: {
      type: Date,
      required: true,
    },
    remote: {
      type: Boolean,
      default: false,
      indexed: true,
    },
    applications: {
      type: Number,
      default: 0,
    },
    active: {
      type: Boolean,
      default: true,
      indexed: true,
    },
  },
  { timestamps: true }
);

// Text index for search
jobSchema.index({ title: 'text', description: 'text', company: 'text' });

module.exports = mongoose.model('Job', jobSchema);
