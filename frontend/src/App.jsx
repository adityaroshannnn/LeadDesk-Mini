import React, { useState } from 'react';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container">
          <span className="navbar-brand fw-bold cursor-pointer" onClick={() => setCurrentPage('landing')}>
            LeadDesk Mini
          </span>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <button 
                  className={`nav-link btn btn-link border-0 ${currentPage === 'landing' ? 'active fw-bold' : ''}`}
                  onClick={() => setCurrentPage('landing')}
                >
                  Landing Page
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link btn btn-link border-0 ${currentPage === 'admin' ? 'active fw-bold' : ''}`}
                  onClick={() => setCurrentPage('admin')}
                >
                  Admin Dashboard
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <main className="py-4">
        {currentPage === 'landing' ? <LandingPage /> : <AdminDashboard />}
      </main>
    </div>
  );
}

export default App;
