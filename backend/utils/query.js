// Shared helpers for safe query handling in the admin list/export routes.
const mongoose = require('mongoose');

// Escape user input before using it in a $regex (prevents regex injection / ReDoS)
const escapeRegex = (str = '') => String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Build a case-insensitive "contains" regex from a search box value (max 100 chars)
const searchRegex = (search) => ({
  $regex: escapeRegex(String(search).slice(0, 100)),
  $options: 'i',
});

// Clamp page/limit so a client cannot request everything (limit=100000) or send NaN
const parsePaging = (query, { defaultLimit = 20, max = 100 } = {}) => {
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || defaultLimit, 1), max);
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  return { limit, page, skip: (page - 1) * limit };
};

// Parse a YYYY-MM-DD date from a query string; returns null when invalid
const parseDate = (value, endOfDay = false) => {
  if (!value || typeof value !== 'string') return null;
  const d = new Date(endOfDay ? `${value}T23:59:59.999Z` : value);
  return Number.isNaN(d.getTime()) ? null : d;
};

// router.param handler: reject malformed ObjectIds with 400 instead of a 500 CastError
const validateObjectId = (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid ID' });
  }
  return next();
};

// One CSV cell: always quoted, quotes escaped, and spreadsheet formulas neutralised
// (a value starting with = + - @ would otherwise execute when opened in Excel)
const csvCell = (value) => {
  if (value === undefined || value === null) return '""';
  let str = Array.isArray(value) ? value.join(', ') : String(value);
  if (/^[=+\-@\t\r]/.test(str)) str = `'${str}`;
  return `"${str.replace(/"/g, '""')}"`;
};

const csvRow = (values) => values.map(csvCell).join(',');

module.exports = {
  escapeRegex,
  searchRegex,
  parsePaging,
  parseDate,
  validateObjectId,
  csvCell,
  csvRow,
};
