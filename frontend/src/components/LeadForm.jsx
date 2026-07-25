import React, { useState } from 'react';
import { leadService } from '../services/api';

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budgetRange: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
    // Clear validation error when user types
    if (errors[id]) {
      setErrors((prev) => ({
        ...prev,
        [id]: null,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    setSuccess(false);

    try {
      await leadService.createLead(formData);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        budgetRange: '',
        message: '',
      });
    } catch (err) {
      if (err.response && err.response.status === 400 && err.response.data.details) {
        setErrors(err.response.data.details);
      } else {
        setErrors({ global: 'Failed to submit lead. Please try again later.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {success && (
        <div className="alert alert-success alert-dismissible fade show" role="alert">
          <i className="bi bi-check-circle-fill me-2"></i>
          <strong>Thank you!</strong> Your details have been submitted successfully.
          <button 
            type="button" 
            className="btn-close" 
            onClick={() => setSuccess(false)}
            aria-label="Close"
          ></button>
        </div>
      )}

      {errors.global && (
        <div className="alert alert-danger" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {errors.global}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="name" className="form-label fw-semibold">Full Name</label>
          <input
            type="text"
            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
            id="name"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            required
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-semibold">Email Address</label>
          <input
            type="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            id="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
          {errors.email && <div className="invalid-feedback">{errors.email}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="budgetRange" className="form-label fw-semibold">Budget Range</label>
          <select
            className={`form-select ${errors.budgetRange ? 'is-invalid' : ''}`}
            id="budgetRange"
            value={formData.budgetRange}
            onChange={handleChange}
            required
          >
            <option value="">Select your budget range...</option>
            <option value="$1,000 - $5,000">$1,000 - $5,000</option>
            <option value="$5,000 - $10,000">$5,000 - $10,000</option>
            <option value="$10,000 - $25,000">$10,000 - $25,000</option>
            <option value="$25,000+">$25,000+</option>
          </select>
          {errors.budgetRange && <div className="invalid-feedback">{errors.budgetRange}</div>}
        </div>

        <div className="mb-4">
          <label htmlFor="message" className="form-label fw-semibold">Message</label>
          <textarea
            className={`form-control ${errors.message ? 'is-invalid' : ''}`}
            id="message"
            rows="3"
            placeholder="Tell us about your project requirements..."
            value={formData.message}
            onChange={handleChange}
          ></textarea>
          {errors.message && <div className="invalid-feedback">{errors.message}</div>}
        </div>

        <button 
          type="submit" 
          className="btn btn-primary w-100 py-2.5 fw-bold d-flex align-items-center justify-content-center"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              Submitting...
            </>
          ) : (
            'Submit Details'
          )}
        </button>
      </form>
    </div>
  );
};

export default LeadForm;
