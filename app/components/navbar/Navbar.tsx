"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import navItems from './navItems';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="w-full bg-transparent border-b border-white/10">
      <div className="flex justify-between items-center h-18 p-6">
        {/* Logo */}
        <img src="/logo-milly.png" alt="" className="h-18 cursor-pointer" />

        {/* Desktop Divider 1 */}
        <div className="hidden md:block h-6 w-px bg-white/20"></div>

        {/* Desktop Nav Items */}
        <ul className="hidden md:flex items-center">
          {navItems.map((item, index) => (
            <li
              key={index}
              className="px-10 hover:underline"
              onClick={(e) => {
                e.preventDefault();
                const section = document.querySelector(item.path);
                section?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Link href={item.path} className="text-white/85 hover:text-white transition-colors duration-300">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Divider 2 */}
        <div className="hidden md:block h-6 w-px bg-white/20"></div>

        {/* Desktop Contact Button */}
        <button
          className="hidden md:block p-2 w-[173px] bg-white text-black cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            const section = document.querySelector("#Contact");
            section?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Contact me
        </button>

        {/* Mobile Hamburger Menu */}
        <div className="md:hidden flex items-center">
          <button onClick={toggleMobileMenu} className="text-white focus:outline-none">
            {isMobileMenuOpen ? (
              // Close icon (X)
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Hamburger icon
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-transparent border-t border-white/10">
          <ul className="flex flex-col items-center py-4">
            {navItems.map((item, index) => (
              <li
                key={index}
                className="py-2 hover:underline w-full text-center"
                onClick={(e) => {
                  e.preventDefault();
                  const section = document.querySelector(item.path);
                  section?.scrollIntoView({ behavior: 'smooth' });
                  setIsMobileMenuOpen(false); // Close menu after click
                }}
              >
                <Link href={item.path} className="text-white/85 hover:text-white transition-colors duration-300">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex justify-center pb-4">
            <button
              className="p-2 w-[173px] bg-white text-black cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                const section = document.querySelector("#Contact");
                section?.scrollIntoView({ behavior: "smooth" });
                setIsMobileMenuOpen(false); // Close menu after click
              }}
            >
              Contact me
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}