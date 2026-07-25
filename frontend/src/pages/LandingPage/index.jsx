import React from 'react';
import LeadForm from '../../components/LeadForm';

const LandingPage = () => {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      {/* Hero Section */}
      <section className="bg-dark text-white py-5 position-relative overflow-hidden" style={{
        backgroundImage: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'
      }}>
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-7 text-center text-lg-start">
              <span className="badge bg-primary px-3 py-2 rounded-pill mb-3 text-uppercase fw-semibold tracking-wider">
                CRM platform
              </span>
              <h1 className="display-4 fw-bold lh-sm mb-3">
                Grow Your Business with <span className="text-primary">LeadDesk Mini</span>
              </h1>
              <p className="lead text-gray-300 mb-4 fs-5" style={{ color: '#cbd5e1' }}>
                Capture prospects, manage pipeline interactions, and turn more leads into customers with our lightweight CRM solution.
              </p>
              <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
                <a href="#register" className="btn btn-primary btn-lg px-4 py-2.5 fw-bold shadow-sm">
                  Get Started Free
                </a>
                <a href="#features" className="btn btn-outline-light btn-lg px-4 py-2.5 fw-bold">
                  Learn More
                </a>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="card shadow-lg border-0" id="register">
                <div className="card-body p-4 text-dark">
                  <h3 className="card-title fw-bold mb-1">Let's Connect</h3>
                  <p className="text-muted small mb-4">Complete this form and our sales team will reach out shortly.</p>
                  <LeadForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Info Section */}
      <section className="py-5 bg-white" id="features">
        <div className="container py-4">
          <div className="text-center max-w-2xl mx-auto mb-5">
            <h2 className="fw-bold">Why Choose LeadDesk Mini?</h2>
            <p className="text-muted">A minimal CRM tool built to convert operations with zero clutter.</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm p-3 text-center">
                <div className="bg-primary-subtle text-primary rounded-circle p-3 d-inline-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '60px', height: '60px' }}>
                  <i className="bi bi-lightning-charge fs-3"></i>
                </div>
                <h4 className="fw-bold">Instant Setup</h4>
                <p className="text-muted small mb-0">Deploy and register prospects instantly with zero onboarding times.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm p-3 text-center">
                <div className="bg-success-subtle text-success rounded-circle p-3 d-inline-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '60px', height: '60px' }}>
                  <i className="bi bi-shield-check fs-3"></i>
                </div>
                <h4 className="fw-bold">Secure Pipelines</h4>
                <p className="text-muted small mb-0">Database checks keep lead integrity intact and prevent record duplicates.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm p-3 text-center">
                <div className="bg-warning-subtle text-warning rounded-circle p-3 d-inline-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '60px', height: '60px' }}>
                  <i className="bi bi-bar-chart-line fs-3"></i>
                </div>
                <h4 className="fw-bold">Simple Tracking</h4>
                <p className="text-muted small mb-0">One-click status updates and search keep management processes clear.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky style footer */}
      <footer className="bg-dark text-white-50 py-4 mt-auto border-top border-secondary">
        <div className="container">
          <div className="row align-items-center justify-content-between g-3">
            <div className="col-md-6 text-center text-md-start">
              <span className="fw-bold text-white fs-5">LeadDesk Mini</span>
              <p className="small mb-0 mt-1">© {new Date().getFullYear()} LeadDesk Inc. All rights reserved.</p>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <div className="d-flex justify-content-center justify-content-md-end gap-3 fs-5">
                <a href="#" className="text-white-50 hover:text-white"><i className="bi bi-twitter-x"></i></a>
                <a href="#" className="text-white-50 hover:text-white"><i className="bi bi-github"></i></a>
                <a href="#" className="text-white-50 hover:text-white"><i className="bi bi-linkedin"></i></a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
