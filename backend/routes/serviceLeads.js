const express = require('express');
const ServiceLead = require('../models/ServiceLead');
const { protect } = require('../middleware/auth');
const { syncLeadInBackground, syncLead } = require('../services/telecrmService');
const { mapServiceLead } = require('../services/telecrmMappers');
const {
  searchRegex,
  parsePaging,
  parseDate,
  validateObjectId,
  csvRow,
} = require('../utils/query');

const router = express.Router();
router.param('id', validateObjectId);

// Fields a public form may set: every schema field except the ones the server
// pins (serviceType/jobSubType) and the admin/internal ones. Prevents visitors
// from setting status, notes, createdAt, telecrm* etc. (mass assignment).
const PROTECTED_FIELDS = new Set([
  '_id', '__v', 'createdAt', 'updatedAt',
  'serviceType', 'jobSubType',
  'status', 'notes', 'assignedTo', 'followUpDate',
  'telecrmStatus', 'telecrmSyncedAt', 'telecrmError', 'telecrmAttempts',
]);
const PUBLIC_FIELDS = Object.keys(ServiceLead.schema.paths)
  .map((p) => p.split('.')[0])
  .filter((p) => !PROTECTED_FIELDS.has(p));

const pickPublicFields = (body = {}) =>
  Object.fromEntries(
    PUBLIC_FIELDS.filter((k) => body[k] !== undefined).map((k) => [k, body[k]])
  );

// Shared filter builder for the list and export routes
const buildFilter = ({ serviceType, jobSubType, status, source, budget, startDate, endDate }) => {
  const filter = {};
  if (serviceType && serviceType !== 'all') filter.serviceType = String(serviceType);
  if (jobSubType && jobSubType !== 'all') filter.jobSubType = String(jobSubType);
  if (status && status !== 'all') filter.status = String(status);
  if (source && source !== 'all') filter.source = String(source);

  // Budget filter based on service type
  if (budget && budget !== 'all') {
    if (serviceType === 'MBBS_INDIA') filter.budgetMbbsIndia = String(budget);
    else if (serviceType === 'MBBS_ABROAD') filter.budgetMbbsAbroad = String(budget);
    else if (serviceType === 'STUDY_ABROAD') filter.budgetStudyAbroad = String(budget);
  }

  const from = parseDate(startDate);
  const to = parseDate(endDate, true);
  if (from || to) {
    filter.createdAt = {};
    if (from) filter.createdAt.$gte = from;
    if (to) filter.createdAt.$lte = to;
  }
  return filter;
};

const formatDate = (value) => {
  if (!value) return '';
  const d = new Date(value);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// ─── Shared helper ────────────────────────────────────────────────────────────
/**
 * Normalise a Mongoose ValidationError into a human-readable message.
 * Returns null when the error is NOT a ValidationError so callers can
 * decide whether to bubble up a generic 500.
 */
function handleLeadError(error, res, context) {
  console.error(`${context} Error:`, error);

  if (error.name === 'ValidationError') {
    // Return the first meaningful validation message
    const messages = Object.values(error.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: messages[0] || 'Invalid data submitted. Please check your inputs.',
    });
  }

  return res.status(500).json({
    success: false,
    message: 'Failed to submit form. Please try again.',
  });
}

// ============ PUBLIC ROUTES (Form Submissions) ============

/**
 * All public service-lead forms share one shape: create the lead, respond,
 * then mirror it to TeleCRM. The sync runs after the response is sent so a
 * TeleCRM outage can never fail or delay a visitor submission.
 */
async function createServiceLead(req, res, base, message, context) {
  try {
    const lead = await ServiceLead.create({ ...pickPublicFields(req.body), ...base });
    res.status(201).json({ success: true, message, leadId: lead._id });

    syncLeadInBackground(ServiceLead, lead, mapServiceLead(lead));
  } catch (error) {
    handleLeadError(error, res, context);
  }
}

const COUNSELLOR_MSG = 'Thank you! Our counselor will contact you shortly.';
const jobsMsg = (role) => `Thank you! Our ${role} will contact you within 24 hours.`;

// Public form endpoints: path -> the fields the server pins plus its reply
const PUBLIC_LEAD_ROUTES = [
  ['/mbbs-india',      { serviceType: 'MBBS_INDIA' },   COUNSELLOR_MSG, 'MBBS India Lead'],
  ['/mbbs-abroad',     { serviceType: 'MBBS_ABROAD' },  COUNSELLOR_MSG, 'MBBS Abroad Lead'],
  ['/study-abroad',    { serviceType: 'STUDY_ABROAD' }, COUNSELLOR_MSG, 'Study Abroad Lead'],
  ['/work-abroad',     { serviceType: 'WORK_ABROAD' },  COUNSELLOR_MSG, 'Work Abroad Lead'],
  ['/healthcare-jobs',  { serviceType: 'WORK_ABROAD', jobSubType: 'HEALTHCARE_JOBS' },  jobsMsg('healthcare recruitment consultant'), 'Healthcare Jobs Lead'],
  ['/jobs-after-12th',  { serviceType: 'WORK_ABROAD', jobSubType: 'JOBS_AFTER_12TH' },  jobsMsg('placement consultant'),             'Jobs After 12th Lead'],
  ['/technical-jobs',   { serviceType: 'WORK_ABROAD', jobSubType: 'TECHNICAL_JOBS' },   jobsMsg('technical recruitment consultant'), 'Technical Jobs Lead'],
  ['/hospitality-jobs',  { serviceType: 'WORK_ABROAD', jobSubType: 'HOSPITALITY_JOBS' }, jobsMsg('hospitality recruitment consultant'), 'Hospitality Jobs Lead'],
  ['/engineering-jobs',  { serviceType: 'WORK_ABROAD', jobSubType: 'ENGINEERING_JOBS' }, jobsMsg('engineering recruitment consultant'), 'Engineering Jobs Lead'],
];

for (const [path, base, message, context] of PUBLIC_LEAD_ROUTES) {
  router.post(path, (req, res) => createServiceLead(req, res, base, message, context));
}

// ============ ADMIN ROUTES (Protected) ============

// @route   GET /api/service-leads
// @desc    Get all service leads with filters
// @access  Private (Admin only)
router.get('/', protect, async (req, res) => {
  try {
    const filter = buildFilter(req.query);
    const { search } = req.query;

    // Search by name, email, phone or city
    if (search) {
      const term = searchRegex(search);
      filter.$or = [
        { fullName: term },
        { email: term },
        { phone: term },
        { city: term }
      ];
    }

    const { page, limit, skip } = parsePaging(req.query);

    const [leads, total] = await Promise.all([
      ServiceLead.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      ServiceLead.countDocuments(filter)
    ]);

    res.json({
      success: true,
      leads,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
        limit
      }
    });
  } catch (error) {
    console.error('Get Service Leads Error:', error);
    res.status(500).json({ message: 'Failed to fetch leads' });
  }
});

// @route   GET /api/service-leads/stats
// @desc    Get service lead statistics
// @access  Private (Admin only)
router.get('/stats', protect, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const [total, statusStats, serviceStats, sourceStats, recentLeads, todayCount, weekCount] = await Promise.all([
      ServiceLead.countDocuments(),
      ServiceLead.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      ServiceLead.aggregate([{ $group: { _id: '$serviceType', count: { $sum: 1 } } }]),
      ServiceLead.aggregate([{ $group: { _id: '$source', count: { $sum: 1 } } }]),
      ServiceLead.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('fullName serviceType status createdAt')
        .lean(),
      ServiceLead.countDocuments({ createdAt: { $gte: today } }),
      ServiceLead.countDocuments({ createdAt: { $gte: weekAgo } })
    ]);

    res.json({
      success: true,
      stats: {
        total,
        today: todayCount,
        thisWeek: weekCount,
        byStatus: statusStats,
        byService: serviceStats,
        bySource: sourceStats,
        recentLeads
      }
    });
  } catch (error) {
    console.error('Stats Error:', error);
    res.status(500).json({ message: 'Failed to fetch stats' });
  }
});

// @route   GET /api/service-leads/export
// @desc    Export leads as CSV
// @access  Private (Admin only)
router.get('/export', protect, async (req, res) => {
  try {
    const filter = buildFilter(req.query);
    const leads = await ServiceLead.find(filter).sort({ createdAt: -1 }).lean();

    // Build CSV with all fields
    const headers = [
      'Date', 'Service Type', 'Job Sub Type', 'Full Name', 'Email', 'Phone', 'City', 'WhatsApp',
      'Status', 'Source',
      // MBBS India
      '12th Stream', 'Physics %', 'Chemistry %', 'Biology %', 'Overall PCB %',
      'NEET Appeared', 'NEET Score', 'NEET Qualified',
      'Budget', 'College Category', 'State Preference',
      // MBBS Abroad
      'PCB Studied', 'PCB Percentage', 'Passport Available', 'Plan To Go',
      // Study Abroad
      'Highest Qualification', 'Course Type', 'Current Percentage',
      'Language Test', 'Language Score',
      // Work Abroad
      'Qualification', 'Specialization', 'Years of Experience', 'Key Skills',
      'English Level', 'Language Certification', 'Job Field',
      'Age', 'Driving License',
      // Common
      'Country Preference',
      // Tracking
      'UTM Source', 'UTM Medium', 'UTM Campaign', 'UTM Term', 'UTM Content',
      'Landing Page', 'Referrer',
      // Management
      'Assigned To', 'Follow Up Date', 'Notes'
    ];

    const csvRows = [csvRow(headers)];

    leads.forEach(lead => {
      csvRows.push(csvRow([
        formatDate(lead.createdAt),
        lead.serviceType,
        lead.jobSubType,
        lead.fullName,
        lead.email,
        lead.phone,
        lead.city,
        lead.whatsapp,
        lead.status,
        lead.source,
        // MBBS India
        lead.twelfthStream,
        lead.physicsPercent,
        lead.chemistryPercent,
        lead.biologyPercent,
        lead.overallPCBPercent,
        lead.neetAppeared,
        lead.neetScore,
        lead.neetQualified,
        lead.budgetMbbsIndia || lead.budgetMbbsAbroad || lead.budgetStudyAbroad,
        lead.collegeCategory,
        lead.statePreference,
        // MBBS Abroad
        lead.pcbStudied,
        lead.pcbPercentage,
        lead.passportAvailable,
        lead.planToGo,
        // Study Abroad
        lead.highestQualification,
        lead.courseType,
        lead.currentPercentage,
        lead.languageTest,
        lead.languageScore,
        // Work Abroad
        lead.qualification,
        lead.specialization,
        lead.yearsOfExperience,
        lead.keySkills,
        lead.englishLevel,
        lead.languageCertification,
        lead.jobField,
        lead.age,
        lead.drivingLicense,
        // Common: arrays default to [], so merge all three rather than "||"
        [
          ...(lead.countryPreferenceMbbs || []),
          ...(lead.countryPreferenceStudy || []),
          ...(lead.countryPreferenceWork || []),
        ],
        // Tracking
        lead.utmSource,
        lead.utmMedium,
        lead.utmCampaign,
        lead.utmTerm,
        lead.utmContent,
        lead.landingPage,
        lead.referrer,
        // Management
        lead.assignedTo,
        formatDate(lead.followUpDate),
        lead.notes
      ]));
    });

    // Add UTF-8 BOM so Excel opens the CSV correctly
    const BOM = '\uFEFF';
    const csv = BOM + csvRows.join('\r\n');

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename=service-leads-${new Date().toISOString().split('T')[0]}.csv`);
    res.send(csv);
  } catch (error) {
    console.error('Export Error:', error);
    res.status(500).json({ message: 'Failed to export leads' });
  }
});

// @route   GET /api/service-leads/:id
// @desc    Get single lead details
// @access  Private (Admin only)
router.get('/:id', protect, async (req, res) => {
  try {
    const lead = await ServiceLead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    res.json({ success: true, lead });
  } catch (error) {
    console.error('Get Lead Error:', error);
    res.status(500).json({ message: 'Failed to fetch lead' });
  }
});

// @route   PUT /api/service-leads/:id
// @desc    Update lead (status, notes, etc.)
// @access  Private (Admin only)
router.put('/:id', protect, async (req, res) => {
  try {
    const { status, notes, assignedTo, followUpDate } = req.body;

    const updateData = {};
    if (status) updateData.status = status;
    if (notes !== undefined) updateData.notes = notes;
    if (assignedTo !== undefined) updateData.assignedTo = assignedTo;
    if (followUpDate) updateData.followUpDate = followUpDate;

    const lead = await ServiceLead.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    res.json({ success: true, lead });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: Object.values(error.errors)[0].message });
    }
    console.error('Update Lead Error:', error);
    res.status(500).json({ message: 'Failed to update lead' });
  }
});

// @route   DELETE /api/service-leads/:id
// @desc    Delete a lead
// @access  Private (Admin only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const lead = await ServiceLead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    res.json({ success: true, message: 'Lead deleted successfully' });
  } catch (error) {
    console.error('Delete Lead Error:', error);
    res.status(500).json({ message: 'Failed to delete lead' });
  }
});


// @route   POST /api/service-leads/:id/telecrm-retry
// @desc    Re-push a single lead to TeleCRM after a failed sync
// @access  Private (Admin only)
router.post('/:id/telecrm-retry', protect, async (req, res) => {
  try {
    const lead = await ServiceLead.findById(req.params.id);
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' });

    const result = await syncLead(ServiceLead, lead, mapServiceLead(lead));

    return res.json({
      success: result.ok,
      message: result.ok ? 'Lead synced to TeleCRM' : (result.skipped ? 'TeleCRM is not configured' : 'TeleCRM sync failed'),
      telecrmStatus: result.ok ? 'synced' : (result.skipped ? 'skipped' : 'failed'),
      error: result.ok ? '' : result.error,
    });
  } catch (error) {
    console.error('TeleCRM Retry Error:', error);
    return res.status(500).json({ success: false, message: 'Failed to retry TeleCRM sync' });
  }
});

module.exports = router;
