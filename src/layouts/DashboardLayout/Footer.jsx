import React from 'react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="dashboard-footer">
      <p className="text-muted text-small">
        &copy; {year} AI Mailing CRM. All rights reserved.
      </p>
      <div className="footer-links text-small">
        <a href="#help">Help Center</a>
        <a href="#privacy">Privacy</a>
        <a href="#terms">Terms</a>
      </div>
    </footer>
  );
}
