import React from 'react';

const LeadTable = ({ leads, onStatusToggle, onDelete }) => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'NEW':
        return <span className="badge bg-info-subtle text-info border border-info-subtle px-2.5 py-1.5 rounded-pill">New</span>;
      case 'CONTACTED':
        return <span className="badge bg-warning-subtle text-warning border border-warning-subtle px-2.5 py-1.5 rounded-pill">Contacted</span>;
      case 'CLOSED':
        return <span className="badge bg-success-subtle text-success border border-success-subtle px-2.5 py-1.5 rounded-pill">Closed</span>;
      default:
        return <span className="badge bg-secondary px-2.5 py-1.5 rounded-pill">{status}</span>;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead className="table-light">
          <tr>
            <th className="py-3 px-4">Name</th>
            <th className="py-3">Email</th>
            <th className="py-3">Budget Range</th>
            <th className="py-3" style={{ maxWidth: '250px' }}>Message</th>
            <th className="py-3">Status</th>
            <th className="py-3">Received At</th>
            <th className="py-3 text-end px-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center text-muted py-5">
                <i className="bi bi-inbox fs-2 d-block mb-2 text-secondary"></i>
                No leads matched your search query.
              </td>
            </tr>
          ) : (
            leads.map((lead) => (
              <tr key={lead.id}>
                <td className="fw-semibold px-4">{lead.name}</td>
                <td>
                  <a href={`mailto:${lead.email}`} className="text-decoration-none text-muted">
                    {lead.email}
                  </a>
                </td>
                <td>
                  <span className="text-dark fw-medium">{lead.budgetRange}</span>
                </td>
                <td className="text-truncate text-muted" style={{ maxWidth: '250px' }} title={lead.message}>
                  {lead.message || <em className="text-muted small">No message provided</em>}
                </td>
                <td>{getStatusBadge(lead.status)}</td>
                <td className="small text-muted">{formatDate(lead.createdAt)}</td>
                <td className="text-end px-4">
                  <div className="d-flex justify-content-end gap-2">
                    <div className="btn-group btn-group-sm">
                      <button
                        className="btn btn-outline-primary"
                        onClick={() => onStatusToggle(lead.id, 'CONTACTED')}
                        disabled={lead.status === 'CONTACTED' || lead.status === 'CLOSED'}
                        title="Mark as Contacted"
                      >
                        <i className="bi bi-telephone me-1"></i> Contact
                      </button>
                      <button
                        className="btn btn-outline-success"
                        onClick={() => onStatusToggle(lead.id, 'CLOSED')}
                        disabled={lead.status === 'CLOSED'}
                        title="Mark as Closed"
                      >
                        <i className="bi bi-check-lg me-1"></i> Close
                      </button>
                    </div>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onDelete(lead.id)}
                      title="Delete Lead"
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LeadTable;
