import React, { useState, useEffect } from 'react';
import StatCard from '../../components/StatCard';
import SearchBar from '../../components/SearchBar';
import LeadTable from '../../components/LeadTable';
import { leadService } from '../../services/api';

const AdminDashboard = () => {
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    contactedLeads: 0,
    closedLeads: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchDashboardData = async (query = '') => {
    try {
      setLoading(true);
      const [leadsResponse, statsResponse] = await Promise.all([
        leadService.getLeads(query),
        leadService.getStats(),
      ]);
      setLeads(leadsResponse);
      setStats(statsResponse);
      setError(null);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data. Please make sure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    // Fetch filtered list (stats remain global totals)
    leadService.getLeads(query)
      .then((res) => setLeads(res))
      .catch((err) => console.error('Error searching leads:', err));
  };

  const handleStatusToggle = async (id, newStatus) => {
    try {
      await leadService.updateStatus(id, newStatus);
      // Refresh list and stats
      fetchDashboardData(searchQuery);
    } catch (err) {
      console.error('Failed to update status:', err);
      alert('Error updating status. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead? This action cannot be undone.')) {
      try {
        await leadService.deleteLead(id);
        // Refresh list and stats
        fetchDashboardData(searchQuery);
      } catch (err) {
        console.error('Failed to delete lead:', err);
        alert('Error deleting lead. Please try again.');
      }
    }
  };

  return (
    <div className="container-fluid py-4 px-md-5">
      <header className="mb-4 d-flex justify-content-between align-items-center flex-wrap gap-3">
        <div>
          <h1 className="h3 fw-bold mb-1">Admin Dashboard</h1>
          <p className="text-muted mb-0">Manage system leads and pipeline analytics</p>
        </div>
        <button 
          className="btn btn-outline-primary d-flex align-items-center gap-2"
          onClick={() => fetchDashboardData(searchQuery)}
          disabled={loading}
        >
          <i className={`bi bi-arrow-clockwise ${loading ? 'spin-animation' : ''}`}></i>
          Refresh
        </button>
      </header>

      {error && (
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2 fs-5"></i>
          <div>{error}</div>
        </div>
      )}

      {/* Metrics Cards Grid */}
      <section className="row g-3 mb-4">
        <div className="col-sm-6 col-lg-3">
          <StatCard title="Total Leads" value={stats.totalLeads} icon="people" color="primary" />
        </div>
        <div className="col-sm-6 col-lg-3">
          <StatCard title="New Leads" value={stats.newLeads} icon="plus-circle" color="info" />
        </div>
        <div className="col-sm-6 col-lg-3">
          <StatCard title="Contacted" value={stats.contactedLeads} icon="telephone-outbound" color="warning" />
        </div>
        <div className="col-sm-6 col-lg-3">
          <StatCard title="Closed" value={stats.closedLeads} icon="check-circle" color="success" />
        </div>
      </section>

      {/* Leads Registry Control Table */}
      <section className="card shadow-sm border-0">
        <div className="card-body p-0">
          <div className="p-4 d-flex justify-content-between align-items-center flex-wrap gap-3 border-bottom">
            <h2 className="h5 mb-0 fw-bold d-flex align-items-center gap-2">
              <i className="bi bi-list-stars text-primary"></i> Leads Registry
            </h2>
            <SearchBar onSearch={handleSearch} />
          </div>

          {loading && leads.length === 0 ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-muted mt-2 small">Loading leads registry...</p>
            </div>
          ) : (
            <LeadTable 
              leads={leads} 
              onStatusToggle={handleStatusToggle} 
              onDelete={handleDelete} 
            />
          )}
        </div>
      </section>

      {/* Custom loading animation styling */}
      <style>{`
        .spin-animation {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
