import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="container py-5">
      <div className="row justify-content-center text-center">
        <div className="col-12 col-md-8 col-lg-6">
          <p className="display-1 fw-bold text-primary mb-0">404</p>
          <h1 className="h2 mb-3">Page not found</h1>
          <p className="lead text-muted mb-4">
            This page isn't part of the learning demo yet. Check the address or
            return to the homepage.
          </p>
          <Link to="/" className="btn btn-primary px-4 py-2">
            Go back home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default NotFound;