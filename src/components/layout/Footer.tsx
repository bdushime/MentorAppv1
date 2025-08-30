import React from 'react';
import { Link } from 'react-router-dom';
const Footer = () => {
  return <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">MentorMatch</h3>
            <p className="text-gray-300">
              Connecting aspiring professionals with experienced mentors to
              foster growth and success.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">For Mentors</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/mentor/register" className="text-gray-300 hover:text-white transition-colors">
                  Become a Mentor
                </Link>
              </li>
              <li>
                <Link to="/mentor/dashboard" className="text-gray-300 hover:text-white transition-colors">
                  Mentor Dashboard
                </Link>
              </li>
              <li>
                <Link to="/opportunities" className="text-gray-300 hover:text-white transition-colors">
                  Post Opportunities
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">For Mentees</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/mentee/register" className="text-gray-300 hover:text-white transition-colors">
                  Find a Mentor
                </Link>
              </li>
              <li>
                <Link to="/mentee/dashboard" className="text-gray-300 hover:text-white transition-colors">
                  Mentee Dashboard
                </Link>
              </li>
              <li>
                <Link to="/opportunities" className="text-gray-300 hover:text-white transition-colors">
                  Browse Opportunities
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Success Stories
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>© 2023 MentorMatch. All rights reserved.</p>
        </div>
      </div>
    </footer>;
};
export default Footer;