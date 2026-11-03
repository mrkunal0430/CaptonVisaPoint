const express = require('express');
const EligibilityLead = require('../models/EligibilityLead');
const { protect } = require('../middleware/auth');
const { syncLeadInBackground, syncLead } = require('../services/telecrmService');
const { mapEligibilityLead } = require('../services/telecrmMappers');
const {
  searchRegex,
  parsePaging,
  parseDate,
  validateObjectId,
  csvRow,
} = require('../utils/query');

const router = express.Router();
router.param('id', validateObjectId);

// Sorting is limited to indexed fields
const SORTABLE = ['createdAt', 'score', 'name'];

// Shared filter builder for the list and export routes
const buildFilter = ({ preference, status, startDate, endDate }) => {
  const filter = {};
  if (preference && preference !== 'all') filter.preference = String(preference);
  if (status && status !== 'all') filter.status = String(status);

  const from = parseDate(startDate);
  const to = parseDate(endDate, true);
  if (from || to) {
    filter.createdAt = {};
    if (from) filter.createdAt.$gte = from;
    if (to) filter.createdAt.$lte = to;
  }
  return filter;
};

// @route   POST /api/eligibility
// @desc    Submit eligibility check
// @access  Public
router.post('/', async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      city,
      preference,
      qualification,
      age,
      germanLevel,
      neetAppeared,
      neetScore,
      preferredCountry,
      preferredState,
      highestQualification,
      languageTest,
      preferredSector,
      mbbsStatus,
      neetPgStatus,
      extraInfo,
      score
    } = req.body;

    // Validate required fields
    if (!name || !email || !phone) {
      return res.status(400).json({ message: 'Name, email, and phone are required' });
    }

    if (!preference) {
      return res.status(400).json({ message: 'Preference selection is required' });
    }

    if (score === undefined) {
      return res.status(400).json({ message: 'Score is required' });
    }

    // Determine score category
    let scoreCategory = 'Good';
    if (score >= 70) scoreCategory = 'Excellent';
    else if (score < 50) scoreCategory = 'Needs Work';

    const eligibilityLead = await EligibilityLead.create({
      name,
      email,
      phone,
      city: city || '',
      preference,
      qualification: qualification || '',
      age: age || '',
      germanLevel: germanLevel || '',
      neetAppeared: neetAppeared || '',
      neetScore: neetScore || '',
      preferredCountry: preferredCountry || '',
      preferredState: preferredState || '',
      highestQualification: highestQualification || '',
      languageTest: languageTest || '',
      preferredSector: preferredSector || '',
      mbbsStatus: mbbsStatus || '',
      neetPgStatus: neetPgStatus || '',
      extraInfo: extraInfo || '',
      score,
      scoreCategory
    });

    res.status(201).json({
      success: true,
      message: 'Your eligibility check has been submitted. Our expert will contact you soon!',
      leadId: eligibilityLead._id
    });

    // Mirror to TeleCRM after responding so the visitor never waits on it
    syncLeadInBackground(EligibilityLead, eligibilityLead, mapEligibilityLead(eligibilityLead));
  } catch (error) {
    console.error('Eligibility Submission Error:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: Object.values(error.errors)[0].message });
    }
    res.status(500).json({ message: 'Failed to submit eligibility check. Please try again.' });
  }
});

// @route   GET /api/eligibility
// @desc    Get all eligibility leads with filters
// @access  Private (Admin only)
router.get('/', protect, async (req, res) => {
  try {
    const { search, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
    const filter = buildFilter(req.query);

    // Search by name, email, or phone
    if (search) {
      const term = searchRegex(search);
      filter.$or = [{ name: term }, { email: term }, { phone: term }];
    }

    const sort = {
      [SORTABLE.includes(sortBy) ? sortBy : 'createdAt']: sortOrder === 'asc' ? 1 : -1,
    };
    const { page, limit, skip } = parsePaging(req.query);

    const [leads, total] = await Promise.all([
      EligibilityLead.find(filter).sort(sort).skip(skip).limit(limit).lean(),
      EligibilityLead.countDocuments(filter)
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
    console.error('Get Eligibility Leads Error:', error);
    res.status(500).json({ message: 'Failed to fetch eligibility leads' });
  }
});

// @route   GET /api/eligibility/export
// @desc    Export eligibility leads as CSV
// @access  Private (Admin only)
router.get('/export', protect, async (req, res) => {
  try {
    const filter = buildFilter(req.query);
    const leads = await EligibilityLead.find(filter).sort({ createdAt: -1 }).lean();

    // Generate CSV with all fields
    const headers = [
      'Date', 'Name', 'Email', 'Phone', 'City', 'Preference',
      'Score', 'Score Category',
      // Ausbildung
      'Qualification', 'Age', 'German Level',
      // MBBS
      'NEET Appeared', 'NEET Score', 'Preferred Country', 'Preferred State',
      // Study Abroad
      'Highest Qualification', 'Language Test',
      // PG after MBBS
      'MBBS Status', 'NEET PG Status',
      // Jobs (legacy)
      'Preferred Sector',
      // Common
      'Other Info', 'Status', 'Notes'
    ];
    const csvRows = [csvRow(headers)];

    leads.forEach(lead => {
      const d = new Date(lead.createdAt);
      const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

      csvRows.push(csvRow([
        date,
        lead.name,
        lead.email,
        lead.phone,
        lead.city,
        lead.preference,
        lead.score || 0,
        lead.scoreCategory,
        lead.qualification,
        lead.age,
        lead.germanLevel,
        lead.neetAppeared,
        lead.neetScore,
        lead.preferredCountry,
        lead.preferredState,
        lead.highestQualification,
        lead.languageTest,
        lead.mbbsStatus,
        lead.neetPgStatus,
        lead.preferredSector,
        lead.extraInfo,
        lead.status || 'new',
        lead.notes
      ]));
    });

    // Add UTF-8 BOM so Excel opens the CSV correctly
    const BOM = '\uFEFF';
    const csv = BOM + csvRows.join('\r\n');

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename=eligibility-leads-${new Date().toISOString().split('T')[0]}.csv`);
    res.send(csv);
  } catch (error) {
    console.error('Export Error:', error);
    res.status(500).json({ message: 'Failed to export eligibility leads' });
  }
});

// @route   GET /api/eligibility/stats
// @desc    Get eligibility lead statistics
// @access  Private (Admin only)
router.get('/stats', protect, async (req, res) => {
  try {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const [
      total, newLeads, contacted, converted, today,
      preferenceStats, scoreCategoryStats, avgScoreResult
    ] = await Promise.all([
      EligibilityLead.countDocuments(),
      EligibilityLead.countDocuments({ status: 'new' }),
      EligibilityLead.countDocuments({ status: 'contacted' }),
      EligibilityLead.countDocuments({ status: 'converted' }),
      EligibilityLead.countDocuments({ createdAt: { $gte: startOfToday } }),
      // Preference breakdown
      EligibilityLead.aggregate([{ $group: { _id: '$preference', count: { $sum: 1 } } }]),
      // Score category breakdown
      EligibilityLead.aggregate([{ $group: { _id: '$scoreCategory', count: { $sum: 1 } } }]),
      // Average score
      EligibilityLead.aggregate([{ $group: { _id: null, avgScore: { $avg: '$score' } } }])
    ]);
    const avgScore = avgScoreResult[0]?.avgScore?.toFixed(1) || 0;

    res.json({
      success: true,
      stats: {
        total,
        new: newLeads,
        contacted,
        converted,
        avgScore,
        today,
        byPreference: preferenceStats,
        byScoreCategory: scoreCategoryStats
      }
    });
  } catch (error) {
    console.error('Eligibility Stats Error:', error);
    res.status(500).json({ message: 'Failed to fetch stats' });
  }
});

// @route   GET /api/eligibility/:id
// @desc    Get single eligibility lead
// @access  Private (Admin only)
router.get('/:id', protect, async (req, res) => {
  try {
    const lead = await EligibilityLead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({ message: 'Eligibility lead not found' });
    }

    res.json({ success: true, lead });
  } catch (error) {
    console.error('Get Eligibility Lead Error:', error);
    res.status(500).json({ message: 'Failed to fetch lead' });
  }
});

// @route   PUT /api/eligibility/:id
// @desc    Update eligibility lead status/notes
// @access  Private (Admin only)
router.put('/:id', protect, async (req, res) => {
  try {
    const { status, notes } = req.body;
    const updateData = {};

    if (status) updateData.status = status;
    if (notes !== undefined) updateData.notes = notes;

    const lead = await EligibilityLead.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({ message: 'Eligibility lead not found' });
    }

    res.json({ success: true, lead });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: Object.values(error.errors)[0].message });
    }
    console.error('Update Eligibility Lead Error:', error);
    res.status(500).json({ message: 'Failed to update lead' });
  }
});

// @route   DELETE /api/eligibility/:id
// @desc    Delete an eligibility lead
// @access  Private (Admin only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const lead = await EligibilityLead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({ message: 'Eligibility lead not found' });
    }

    res.json({ success: true, message: 'Eligibility lead deleted successfully' });
  } catch (error) {
    console.error('Delete Eligibility Lead Error:', error);
    res.status(500).json({ message: 'Failed to delete lead' });
  }
});


// @route   POST /api/eligibility/:id/telecrm-retry
// @desc    Re-push a single lead to TeleCRM after a failed sync
// @access  Private (Admin only)
router.post('/:id/telecrm-retry', protect, async (req, res) => {
  try {
    const lead = await EligibilityLead.findById(req.params.id);
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' });

    const result = await syncLead(EligibilityLead, lead, mapEligibilityLead(lead));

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
