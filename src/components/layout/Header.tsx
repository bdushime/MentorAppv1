import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, UserCircle } from 'lucide-react';
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          MentorMatch
        </Link>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-gray-700 hover:text-indigo-600 transition-colors">
            Home
          </Link>
          <Link to="/opportunities" className="text-gray-700 hover:text-indigo-600 transition-colors">
            Opportunities
          </Link>
          <div className="flex space-x-4">
            <Link to="/mentor/register" className="px-4 py-2 rounded-md bg-white border border-indigo-600 text-indigo-600 hover:bg-indigo-50 transition-colors">
              Become a Mentor
            </Link>
            <Link to="/mentee/register" className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">
              Find a Mentor
            </Link>
          </div>
        </nav>
        {/* Mobile Menu Button */}
        <button className="md:hidden text-gray-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {/* Mobile Navigation */}
      {isMenuOpen && <div className="md:hidden bg-white py-4 px-4 shadow-md">
          <nav className="flex flex-col space-y-4">
            <Link to="/" className="text-gray-700 hover:text-indigo-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            <Link to="/opportunities" className="text-gray-700 hover:text-indigo-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
              Opportunities
            </Link>
            <Link to="/mentor/register" className="px-4 py-2 rounded-md bg-white border border-indigo-600 text-indigo-600 hover:bg-indigo-50 transition-colors text-center" onClick={() => setIsMenuOpen(false)}>
              Become a Mentor
            </Link>
            <Link to="/mentee/register" className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition-colors text-center" onClick={() => setIsMenuOpen(false)}>
              Find a Mentor
            </Link>
          </nav>
        </div>}
    </header>;
};
export default Header;