import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

// Navbar: shows app title and navigation links, adapts to mobile
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { currentUser, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold text-blue-600">FlagID</Link>
        <div className="hidden md:flex items-center space-x-4">
          <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
          <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">Competitions</Link>
          {currentUser ? (
            <>
              <span className="text-gray-600">Hello, {currentUser.name}</span>
              <button onClick={() => logout()} className="px-3 py-1 bg-red-500 text-white rounded">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 hover:text-blue-600">Login</Link>
              <Link to="/register" className="text-gray-700 hover:text-blue-600">Register</Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)} className="focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu items */}
      {open && (
        <div className="md:hidden border-t">
          <div className="px-4 py-3 space-y-2">
            <Link to="/" onClick={() => setOpen(false)} className="block">Home</Link>
            <Link to="/dashboard" onClick={() => setOpen(false)} className="block">Competitions</Link>
            {currentUser ? (
              <>
                <div className="block">Hello, {currentUser.name}</div>
                <button onClick={() => { logout(); setOpen(false); }} className="w-full text-left">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="block">Login</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="block">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
