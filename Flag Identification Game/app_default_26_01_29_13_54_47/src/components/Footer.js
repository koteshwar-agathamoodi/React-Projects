import React from 'react';
import { Link } from 'react-router-dom';

// Footer: simple site footer
export default function Footer() {
  return (
    <footer className="bg-white border-t mt-8">
      <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-500">
        <Link to="/">FlagID</Link> — Practice flag recognition. All data stored in browser localStorage.
      </div>
    </footer>
  );
}
