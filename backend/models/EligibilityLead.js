const mongoose = require('mongoose');

const eligibilityLeadSchema = new mongoose.Schema({
  // Personal Details (Step 3)
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  city: {
    type: String,
    trim: true,
    default: ''
  },

  // Step 1 - Preference Type
  preference: {
    type: String,
    required: true,
    // 'jobs' is no longer offered on the site but kept so older records stay valid
    enum: ['study-abroad', 'ausbildung', 'mbbs-india', 'mbbs-abroad', 'pg-india', 'pg-germany', 'jobs']
  },

  // Step 2 - Ausbildung specific
  qualification: {
    type: String,
    enum: ['10th', '12th', 'diploma', 'graduation', 'bachelors', 'masters', 'others', ''],
    default: ''
  },
  age: {
    type: String,
    default: ''
  },
  germanLevel: {
    type: String,
    enum: ['A1', 'A2', 'B1', 'B2', 'Not Started', ''],
    default: ''
  },

  // Step 2 - MBBS specific
  neetAppeared: {
    type: String,
    enum: ['yes', 'no', 'waiting', ''],
    default: ''
  },
  neetScore: {
    type: String,
    default: ''
  },
  preferredCountry: {
    type: String,
    default: ''
  },
  preferredState: {
    type: String,
    default: ''
  },

  // Step 2 - Study Abroad specific
  highestQualification: {
    type: String,
    default: ''
  },
  languageTest: {
    type: String,
    default: ''
  },

  // Step 2 - PG after MBBS specific
  mbbsStatus: {
    type: String,
    enum: ['final-year', 'internship', 'completed', ''],
    default: ''
  },
  neetPgStatus: {
    type: String,
    enum: ['qualified', 'appeared', 'not-yet', ''],
    default: ''
  },

  // Free-text answers from forms that do not map to the fields above
  // (e.g. the MBBS Abroad quiz: budget, readiness)
  extraInfo: {
    type: String,
    trim: true,
    default: ''
  },

  // Step 2 - Jobs specific (legacy)
  preferredSector: {
    type: String,
    enum: ['health care', 'it', 'hospitality', 'others', ''],
    default: ''
  },

  // Scoring
  score: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  scoreCategory: {
    type: String,
    enum: ['Excellent', 'Good', 'Needs Work'],
    default: 'Good'
  },

  // Status for admin tracking
  status: {
    type: String,
    enum: ['new', 'contacted', 'converted', 'closed'],
    default: 'new'
  },

  // Admin notes
  notes: {
    type: String,
    trim: true,
    default: ''
  },

  // ===== TELECRM SYNC =====
  // Mirror status for the one-way push to TeleCRM. See services/telecrmService.js
  telecrmStatus: {
    type: String,
    enum: ['pending', 'synced', 'failed', 'skipped'],
    default: 'pending'
  },
  telecrmSyncedAt: Date,
  telecrmError: { type: String, default: '' },
  telecrmAttempts: { type: Number, default: 0 },
}, {
  timestamps: true
});

// Indexes for filtering and sorting
eligibilityLeadSchema.index({ createdAt: -1 });
eligibilityLeadSchema.index({ telecrmStatus: 1 });
eligibilityLeadSchema.index({ score: -1 });
eligibilityLeadSchema.index({ preference: 1 });
eligibilityLeadSchema.index({ status: 1 });

module.exports = mongoose.model('EligibilityLead', eligibilityLeadSchema);
