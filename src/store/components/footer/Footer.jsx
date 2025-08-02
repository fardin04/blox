import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../containers/Logo.jsx'  

function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 border-t border-gray-700">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center">
              <Logo width="100px" />
            </div>
            <p className="text-sm text-gray-400">
              The modern blogging platform for creators and businesses.
            </p>
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} Blox. All rights reserved.
            </p>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-200 mb-4">
              Company
            </h3>
            <ul className="space-y-2">
              {['Features', 'Pricing', 'Affiliate Program', 'Press Kit'].map((item) => (
                <li key={item}>
                  <Link
                    className="text-gray-400 hover:text-white transition-colors"
                    to="/"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-200 mb-4">
              Support
            </h3>
            <ul className="space-y-2">
              {['Account', 'Help', 'Contact Us', 'Customer Support'].map((item) => (
                <li key={item}>
                  <Link
                    className="text-gray-400 hover:text-white transition-colors"
                    to="/"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-200 mb-4">
              Legals
            </h3>
            <ul className="space-y-2">
              {['Terms & Conditions', 'Privacy Policy', 'Licensing'].map((item) => (
                <li key={item}>
                  <Link
                    className="text-gray-400 hover:text-white transition-colors"
                    to="/"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright - Mobile View */}
        <div className="mt-8 pt-8 border-t border-gray-700 md:hidden">
          <p className="text-xs text-center text-gray-500">
            &copy; {new Date().getFullYear()} Blox. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer