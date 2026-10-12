import React, { useState, useEffect } from "react";
import axios from "axios";
import TelecrmStatusCell from "./TelecrmStatusCell";
import {
  FiSearch,
  FiTrash2,
  FiRefreshCw,
  FiPhone,
  FiMail,
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiFilter,
  FiX,
  FiChevronDown,
  FiChevronUp,
  FiMapPin,
  FiGlobe,
  FiBriefcase,
  FiBookOpen,
  FiAward,
  FiDownload,
  FiMessageCircle,
  FiEdit3,
  FiSave,
} from "react-icons/fi";

const API_URL = import.meta.env.VITE_API_URL;

const EligibilityLeadsTable = ({ token }) => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [expandedLead, setExpandedLead] = useState(null);
  const [editingNotes, setEditingNotes] = useState(null);
  const [notesText, setNotesText] = useState("");
  const [filters, setFilters] = useState({
    preference: "all",
    status: "all",
    search: "",
    startDate: "",
    endDate: "",
  });
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  });
  const [stats, setStats] = useState(null);
  const [fetchError, setFetchError] = useState(null);

  const fetchLeads = async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const params = {
        page: pagination.page,
        limit: pagination.limit,
        sortBy,
        sortOrder,
        ...filters,
      };

      const res = await axios.get(`${API_URL}/eligibility`, {
        headers: { Authorization: `Bearer ${token}` },
        params,
      });

      setLeads(res.data.leads);
      setPagination(res.data.pagination);
    } catch (error) {
      console.error("Error fetching eligibility leads:", error);
      if (error.response?.status === 401) return; // interceptor handles logout
      setFetchError(
        error.response?.data?.message || "Failed to fetch eligibility leads.",
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${API_URL}/eligibility/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStats(res.data.stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  useEffect(() => {
    fetchLeads();
    fetchStats();
  }, [
    pagination.page,
    filters.preference,
    filters.status,
    filters.startDate,
    filters.endDate,
    sortBy,
    sortOrder,
  ]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchLeads();
    }, 500);
    return () => clearTimeout(timer);
  }, [filters.search]);

  const handleDelete = async (id) => {
    if (
      window.confirm("Are you sure you want to delete this eligibility lead?")
    ) {
      try {
        await axios.delete(`${API_URL}/eligibility/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchLeads();
        fetchStats();
      } catch (error) {
        console.error("Error deleting lead:", error);
        alert("Failed to delete lead");
      }
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await axios.put(
        `${API_URL}/eligibility/${id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      fetchLeads();
      fetchStats();
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update status");
    }
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  const handleNotesUpdate = async (id) => {
    try {
      await axios.put(
        `${API_URL}/eligibility/${id}`,
        { notes: notesText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditingNotes(null);
      setNotesText("");
      fetchLeads();
    } catch (error) {
      console.error("Error updating notes:", error);
      alert("Failed to update notes");
    }
  };

  const handleExport = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.preference !== "all") params.append("preference", filters.preference);
      if (filters.status !== "all") params.append("status", filters.status);
      if (filters.startDate) params.append("startDate", filters.startDate);
      if (filters.endDate) params.append("endDate", filters.endDate);

      const res = await axios.get(
        `${API_URL}/eligibility/export?${params.toString()}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          responseType: "blob",
        }
      );

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `eligibility-leads-${new Date().toISOString().split("T")[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export error:", error);
      alert("Failed to export leads. Please try again.");
    }
  };

  const startEditNotes = (lead) => {
    setEditingNotes(lead._id);
    setNotesText(lead.notes || "");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "contacted":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "converted":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getPreferenceLabel = (pref) => {
    const labels = {
      ausbildung: "Ausbildung",
      "mbbs-abroad": "MBBS Abroad",
      "mbbs-india": "MBBS India",
      "study-abroad": "Study Abroad",
      "pg-india": "PG after MBBS India",
      "pg-germany": "PG after MBBS Germany",
      jobs: "Jobs/Work",
    };
    return labels[pref] || pref;
  };

  const getPreferenceColor = (pref) => {
    switch (pref) {
      case "ausbildung":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "mbbs-abroad":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "mbbs-india":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "study-abroad":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "pg-india":
        return "bg-green-100 text-green-700 border-green-300";
      case "pg-germany":
        return "bg-rose-100 text-rose-700 border-rose-300";
      case "jobs":
        return "bg-orange-100 text-orange-700 border-orange-300";
      default:
        return "bg-slate-100 text-slate-700 border-slate-300";
    }
  };

  const getScoreColor = (score) => {
    if (score >= 70) return "text-blue-700 bg-blue-50";
    if (score >= 50) return "text-yellow-600 bg-yellow-50";
    return "text-red-600 bg-red-50";
  };

  const clearFilters = () => {
    setFilters({
      preference: "all",
      status: "all",
      search: "",
      startDate: "",
      endDate: "",
    });
  };

  const hasActiveFilters =
    filters.preference !== "all" ||
    filters.status !== "all" ||
    filters.startDate ||
    filters.endDate;

  const renderLeadDetails = (lead) => {
    const details = [];

    if (lead.preference === "ausbildung") {
      if (lead.qualification)
        details.push({ label: "Qualification", value: lead.qualification });
      if (lead.age) details.push({ label: "Age", value: lead.age });
      if (lead.germanLevel)
        details.push({ label: "German Level", value: lead.germanLevel });
    } else if (
      lead.preference === "mbbs-abroad" ||
      lead.preference === "mbbs-india"
    ) {
      if (lead.neetAppeared)
        details.push({ label: "NEET Appeared", value: lead.neetAppeared });
      if (lead.neetScore)
        details.push({ label: "NEET Score", value: lead.neetScore });
      if (lead.preferredCountry)
        details.push({
          label: "Preferred Country",
          value: lead.preferredCountry,
        });
      if (lead.preferredState)
        details.push({ label: "Preferred State", value: lead.preferredState });
      if (lead.highestQualification)
        details.push({
          label: "Qualification",
          value: lead.highestQualification,
        });
    } else if (lead.preference === "study-abroad") {
      if (lead.highestQualification)
        details.push({
          label: "Qualification",
          value: lead.highestQualification,
        });
      if (lead.languageTest)
        details.push({ label: "Language Test", value: lead.languageTest });
      if (lead.age) details.push({ label: "Age", value: lead.age });
      if (lead.preferredCountry)
        details.push({
          label: "Preferred Country",
          value: lead.preferredCountry,
        });
    } else if (
      lead.preference === "pg-india" ||
      lead.preference === "pg-germany"
    ) {
      if (lead.mbbsStatus)
        details.push({ label: "MBBS Status", value: lead.mbbsStatus });
      if (lead.neetPgStatus)
        details.push({ label: "NEET PG Status", value: lead.neetPgStatus });
      if (lead.germanLevel)
        details.push({ label: "German Level", value: lead.germanLevel });
      if (lead.age) details.push({ label: "Age", value: lead.age });
    } else if (lead.preference === "jobs") {
      if (lead.highestQualification)
        details.push({
          label: "Qualification",
          value: lead.highestQualification,
        });
      if (lead.preferredSector)
        details.push({
          label: "Preferred Sector",
          value: lead.preferredSector,
        });
      if (lead.preferredCountry)
        details.push({
          label: "Preferred Country",
          value: lead.preferredCountry,
        });
      if (lead.age) details.push({ label: "Age", value: lead.age });
    }

    if (lead.city) details.push({ label: "City", value: lead.city });
    if (lead.extraInfo)
      details.push({ label: "Other Info", value: lead.extraInfo });

    return details;
  };

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-800 flex items-center gap-2">
            <FiAward className="text-blue-700" />
            Eligibility Check Leads
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {pagination.total} total eligibility checks
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-700 text-white rounded-xl hover:bg-blue-800 transition-colors"
          >
            <FiDownload size={18} />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-colors ${
              showFilters || hasActiveFilters
                ? "bg-blue-700 text-white"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            <FiFilter size={18} />
            <span className="hidden sm:inline">Filters</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 bg-white rounded-full" />
            )}
          </button>
          <button
            onClick={() => {
              fetchLeads();
              fetchStats();
            }}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors text-slate-600"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} size={18} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
            <div className="text-2xl font-bold text-slate-800">
              {stats.total}
            </div>
            <div className="text-sm text-slate-500">Total Checks</div>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
            <div className="text-2xl font-bold text-blue-700">{stats.new}</div>
            <div className="text-sm text-blue-700">New Leads</div>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
            <div className="text-2xl font-bold text-blue-600">
              {stats.avgScore}%
            </div>
            <div className="text-sm text-blue-600">Avg Score</div>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
            <div className="text-2xl font-bold text-blue-700">
              {stats.converted}
            </div>
            <div className="text-sm text-blue-700">Converted</div>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search by name, email, or phone..."
          className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all bg-white"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white p-4 md:p-5 rounded-xl shadow-sm border border-slate-100 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-slate-800">Filter Leads</h3>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-blue-700 hover:underline flex items-center gap-1"
              >
                <FiX size={14} /> Clear all
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-600">
                Preference
              </label>
              <select
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 bg-white text-slate-700"
                value={filters.preference}
                onChange={(e) =>
                  setFilters({ ...filters, preference: e.target.value })
                }
              >
                <option value="all">All Preferences</option>
                <option value="ausbildung">Ausbildung</option>
                <option value="mbbs-abroad">MBBS Abroad</option>
                <option value="mbbs-india">MBBS India</option>
                <option value="study-abroad">Study Abroad</option>
                <option value="pg-india">PG after MBBS India</option>
                <option value="pg-germany">PG after MBBS Germany</option>
                <option value="jobs">Jobs/Work (legacy)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-600">
                Status
              </label>
              <select
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 bg-white text-slate-700"
                value={filters.status}
                onChange={(e) =>
                  setFilters({ ...filters, status: e.target.value })
                }
              >
                <option value="all">All Status</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="converted">Converted</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-600">
                From Date
              </label>
              <input
                type="date"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 bg-white text-slate-700"
                value={filters.startDate}
                onChange={(e) =>
                  setFilters({ ...filters, startDate: e.target.value })
                }
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-600">
                To Date
              </label>
              <input
                type="date"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 bg-white text-slate-700"
                value={filters.endDate}
                onChange={(e) =>
                  setFilters({ ...filters, endDate: e.target.value })
                }
              />
            </div>
          </div>
        </div>
      )}

      {/* Sorting Options */}
      <div className="flex items-center gap-3 text-sm">
        <span className="text-slate-500">Sort by:</span>
        <button
          onClick={() => handleSort("createdAt")}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors ${
            sortBy === "createdAt"
              ? "bg-blue-100 text-blue-800"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          Date
          {sortBy === "createdAt" &&
            (sortOrder === "desc" ? <FiChevronDown /> : <FiChevronUp />)}
        </button>
        <button
          onClick={() => handleSort("score")}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors ${
            sortBy === "score"
              ? "bg-blue-100 text-blue-800"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          Score
          {sortBy === "score" &&
            (sortOrder === "desc" ? <FiChevronDown /> : <FiChevronUp />)}
        </button>
      </div>

      {/* Content Area */}
      {loading ? (
        <div className="bg-white rounded-xl p-12 text-center">
          <div className="inline-block w-10 h-10 border-4 border-blue-700 border-t-transparent rounded-full animate-spin mb-3"></div>
          <p className="text-slate-500">Loading eligibility leads...</p>
        </div>
      ) : leads.length > 0 ? (
        <>
          {/* Desktop Table View */}
          <div className="hidden lg:block bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 text-slate-600 text-sm font-semibold border-b border-slate-100">
                  <tr>
                    <th className="p-4">Date</th>
                    <th className="p-4">Name</th>
                    <th className="p-4">Contact</th>
                    <th className="p-4">Preference</th>
                    <th className="p-4 text-center">Score</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">CRM</th>
                    <th className="p-4 text-center">Details</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {leads.map((lead) => (
                    <React.Fragment key={lead._id}>
                      <tr
                        className="hover:bg-slate-50 transition-colors"
                      >
                        <td className="p-4 text-slate-500 whitespace-nowrap text-sm">
                          {new Date(lead.createdAt).toLocaleDateString()}
                        </td>
                        <td className="p-4 font-medium text-slate-800">
                          {lead.name}
                        </td>
                        <td className="p-4">
                          <div className="flex flex-col text-sm gap-1">
                            <a
                              href={`tel:${lead.phone}`}
                              className="text-blue-700 hover:text-blue-800 flex items-center gap-1.5"
                            >
                              <FiPhone size={14} /> {lead.phone}
                            </a>
                            <a
                              href={`mailto:${lead.email}`}
                              className="text-blue-500 hover:underline flex items-center gap-1.5"
                            >
                              <FiMail size={14} /> {lead.email}
                            </a>
                          </div>
                        </td>
                        <td className="p-4">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${getPreferenceColor(
                              lead.preference,
                            )}`}
                          >
                            {getPreferenceLabel(lead.preference)}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <span
                            className={`inline-flex items-center justify-center w-12 h-12 rounded-full font-bold text-lg ${getScoreColor(
                              lead.score,
                            )}`}
                          >
                            {lead.score}%
                          </span>
                        </td>
                        <td className="p-4">
                          <select
                            value={lead.status}
                            onChange={(e) =>
                              handleStatusUpdate(lead._id, e.target.value)
                            }
                            className={`text-xs font-semibold px-3 py-1.5 rounded-full border cursor-pointer focus:ring-2 focus:ring-offset-1 ${getStatusColor(
                              lead.status,
                            )}`}
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="converted">Converted</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                        <td className="p-4">
                          <TelecrmStatusCell
                            lead={lead}
                            token={token}
                            endpoint="eligibility"
                            onSynced={fetchLeads}
                          />
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() =>
                              setExpandedLead(
                                expandedLead === lead._id ? null : lead._id,
                              )
                            }
                            className="p-2 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            {expandedLead === lead._id ? (
                              <FiChevronUp size={18} />
                            ) : (
                              <FiChevronDown size={18} />
                            )}
                          </button>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-1">
                            <a
                              href={`https://wa.me/${lead.phone?.replace(/\D/g, '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="WhatsApp"
                            >
                              <FiMessageCircle size={18} />
                            </a>
                            <button
                              onClick={() => handleDelete(lead._id)}
                              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete Lead"
                            >
                              <FiTrash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                      {expandedLead === lead._id && (
                        <tr key={`${lead._id}-expanded`} className="bg-slate-50">
                          <td colSpan={9} className="p-4">
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {renderLeadDetails(lead).map((detail, idx) => (
                                  <div
                                    key={idx}
                                    className="bg-white p-3 rounded-lg border border-slate-200"
                                  >
                                    <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                                      <FiBookOpen size={12} /> {detail.label}
                                    </div>
                                    <div className="font-medium text-slate-800 capitalize">
                                      {detail.value}
                                    </div>
                                  </div>
                                ))}
                              </div>
                              {/* Notes Section */}
                              <div className="bg-white p-4 rounded-lg border border-slate-200">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-slate-600">Notes</span>
                                  {editingNotes === lead._id ? (
                                    <button
                                      onClick={() => handleNotesUpdate(lead._id)}
                                      className="text-xs text-blue-700 hover:text-blue-800 flex items-center gap-1"
                                    >
                                      <FiSave size={12} /> Save
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => startEditNotes(lead)}
                                      className="text-xs text-brand-blue hover:text-blue-600 flex items-center gap-1"
                                    >
                                      <FiEdit3 size={12} /> Edit
                                    </button>
                                  )}
                                </div>
                                {editingNotes === lead._id ? (
                                  <textarea
                                    value={notesText}
                                    onChange={(e) => setNotesText(e.target.value)}
                                    className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm"
                                    rows={2}
                                    placeholder="Add notes..."
                                  />
                                ) : (
                                  <p className="text-sm text-slate-600">
                                    {lead.notes || "No notes yet"}
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="lg:hidden space-y-4">
            {leads.map((lead) => (
              <div
                key={lead._id}
                className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden"
              >
                {/* Card Header */}
                <div className="p-4 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-800 text-lg">
                        {lead.name}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                        <FiCalendar size={12} />
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div
                      className={`flex items-center justify-center w-14 h-14 rounded-full font-bold text-xl ${getScoreColor(
                        lead.score,
                      )}`}
                    >
                      {lead.score}%
                    </div>
                  </div>

                  {/* Preference & Status */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${getPreferenceColor(
                        lead.preference,
                      )}`}
                    >
                      {getPreferenceLabel(lead.preference)}
                    </span>
                    <select
                      value={lead.status}
                      onChange={(e) =>
                        handleStatusUpdate(lead._id, e.target.value)
                      }
                      className={`text-xs font-semibold px-3 py-1.5 rounded-full border cursor-pointer ${getStatusColor(
                        lead.status,
                      )}`}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="converted">Converted</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>

                  {/* Contact Info */}
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`tel:${lead.phone}`}
                      className="flex items-center gap-2 px-3 py-2 bg-blue-50 rounded-lg text-sm text-blue-800 hover:bg-blue-100 transition-colors"
                    >
                      <FiPhone size={16} />
                      {lead.phone}
                    </a>
                    <a
                      href={`mailto:${lead.email}`}
                      className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg text-sm text-blue-600 hover:bg-slate-100 transition-colors"
                    >
                      <FiMail size={16} />
                      {lead.email}
                    </a>
                  </div>
                </div>

                {/* Expandable Details */}
                <div className="border-t border-slate-100">
                  <button
                    onClick={() =>
                      setExpandedLead(
                        expandedLead === lead._id ? null : lead._id,
                      )
                    }
                    className="w-full px-4 py-3 flex items-center justify-between text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    <span>View Details</span>
                    {expandedLead === lead._id ? (
                      <FiChevronUp />
                    ) : (
                      <FiChevronDown />
                    )}
                  </button>

                  {expandedLead === lead._id && (
                    <div className="px-4 pb-4 space-y-3">
                      {renderLeadDetails(lead).map((detail, idx) => (
                        <div key={idx} className="bg-slate-50 p-3 rounded-lg">
                          <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                            <FiBookOpen size={12} /> {detail.label}
                          </div>
                          <div className="font-medium text-slate-800 capitalize">
                            {detail.value}
                          </div>
                        </div>
                      ))}
                      {/* Notes Section */}
                      <div className="bg-slate-50 p-3 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2 text-slate-500 text-xs">
                            <FiBookOpen size={12} /> Notes
                          </div>
                          {editingNotes === lead._id ? (
                            <button
                              onClick={() => handleNotesUpdate(lead._id)}
                              className="text-xs text-blue-700 hover:text-blue-800 flex items-center gap-1"
                            >
                              <FiSave size={12} /> Save
                            </button>
                          ) : (
                            <button
                              onClick={() => startEditNotes(lead)}
                              className="text-xs text-brand-blue hover:text-blue-600 flex items-center gap-1"
                            >
                              <FiEdit3 size={12} /> Edit
                            </button>
                          )}
                        </div>
                        {editingNotes === lead._id ? (
                          <textarea
                            value={notesText}
                            onChange={(e) => setNotesText(e.target.value)}
                            className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm bg-white"
                            rows={2}
                            placeholder="Add notes..."
                          />
                        ) : (
                          <div className="font-medium text-slate-800">
                            {lead.notes || "No notes yet"}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex justify-between px-4 py-3 border-t border-slate-100 bg-slate-50">
                  <a
                    href={`https://wa.me/${lead.phone?.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 text-blue-700 hover:bg-blue-50 rounded-lg transition-colors text-sm font-medium"
                  >
                    <FiMessageCircle size={16} /> WhatsApp
                  </a>
                  <button
                    onClick={() => handleDelete(lead._id)}
                    className="flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
                  >
                    <FiTrash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="text-sm text-slate-500 text-center sm:text-left">
                  Showing {(pagination.page - 1) * pagination.limit + 1} to{" "}
                  {Math.min(
                    pagination.page * pagination.limit,
                    pagination.total,
                  )}{" "}
                  of {pagination.total}
                </div>
                <div className="flex items-center justify-center gap-2">
                  <button
                    disabled={pagination.page === 1}
                    onClick={() =>
                      setPagination({
                        ...pagination,
                        page: pagination.page - 1,
                      })
                    }
                    className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <FiChevronLeft size={20} />
                  </button>

                  <div className="flex items-center gap-1">
                    {[...Array(Math.min(pagination.pages, 5))].map((_, i) => {
                      let pageNum;
                      if (pagination.pages <= 5) {
                        pageNum = i + 1;
                      } else if (pagination.page <= 3) {
                        pageNum = i + 1;
                      } else if (pagination.page >= pagination.pages - 2) {
                        pageNum = pagination.pages - 4 + i;
                      } else {
                        pageNum = pagination.page - 2 + i;
                      }

                      return (
                        <button
                          key={pageNum}
                          onClick={() =>
                            setPagination({ ...pagination, page: pageNum })
                          }
                          className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                            pagination.page === pageNum
                              ? "bg-blue-700 text-white"
                              : "hover:bg-slate-100 text-slate-600"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    disabled={pagination.page === pagination.pages}
                    onClick={() =>
                      setPagination({
                        ...pagination,
                        page: pagination.page + 1,
                      })
                    }
                    className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <FiChevronRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      ) : fetchError ? (
        <div className="bg-white rounded-xl p-12 text-center">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiAward className="text-red-400 text-2xl" />
          </div>
          <h3 className="text-lg font-semibold text-slate-800 mb-2">
            Could Not Load Leads
          </h3>
          <p className="text-slate-500 mb-4">{fetchError}</p>
          <button
            onClick={() => { fetchLeads(); fetchStats(); }}
            className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors flex items-center gap-2 mx-auto"
          >
            <FiRefreshCw size={16} /> Retry
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-xl p-12 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiAward className="text-slate-400 text-2xl" />
          </div>
          <h3 className="text-lg font-semibold text-slate-800 mb-2">
            No Eligibility Leads Found
          </h3>
          <p className="text-slate-500">
            {hasActiveFilters
              ? "Try adjusting your filters to see more results."
              : "No eligibility checks have been submitted yet."}
          </p>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="mt-4 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors"
            >
              Clear Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default EligibilityLeadsTable;
