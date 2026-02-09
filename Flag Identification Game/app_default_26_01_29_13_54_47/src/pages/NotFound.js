import React from 'react';
import { Link } from 'react-router-dom';

// NotFound: shows 404 message and link to home
export default function NotFound() {
  return (
    <div className="text-center py-16">
      <h1 className="text-3xl font-bold mb-4">404 — Page Not Found</h1>
      <p className="mb-6 text-gray-600">The page you're looking for doesn't exist.</p>
      <Link to="/" className="px-4 py-2 bg-blue-600 text-white rounded">Go Home</Link>
    </div>
  );
}
