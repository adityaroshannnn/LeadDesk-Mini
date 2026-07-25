import React from 'react';

const StatCard = ({ title, value, icon, color }) => {
  return (
    <div className={`card border-0 border-start border-4 border-${color} shadow-sm h-100`}>
      <div className="card-body py-4">
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <div className="text-uppercase text-muted small fw-bold mb-1" style={{ letterSpacing: '0.5px' }}>
              {title}
            </div>
            <div className="h3 mb-0 fw-bold">{value}</div>
          </div>
          <div className={`bg-${color}-subtle text-${color} rounded-3 p-3 fs-3 d-inline-flex align-items-center justify-content-center`} style={{ width: '56px', height: '56px' }}>
            <i className={`bi bi-${icon}`}></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
