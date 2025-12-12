"use client"; 
import React from 'react';
import { Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <div
      style={{ backgroundImage: "url('/footer-sec.png')" }}
      className="w-full bg-cover bg-center text-white"
    >
      <div className="max-w-7xl mx-auto py-16 px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Logo & Description */}
        <div className="space-y-4">
          <img src="/logo-milly.png" alt="Logo" className="h-20 cursor-pointer" />
          <p className="text-sm">
            DigiCop Solutions is an incredible software house offering Web Designing, Web Development, Mobile Application Development, E-commerce Solutions, Embedded Systems, Custom Software Development, Software Consultancy, and Digital Marketing services under a single roof.
          </p>
          <div className="flex space-x-3 mt-2">
            <Instagram className="text-white cursor-pointer p-2 border border-white" size={28} />
            <Facebook className="text-white cursor-pointer p-2 border border-white " size={28} />
            <Linkedin className="text-white cursor-pointer p-2 border border-white  :" size={28} />
            <Twitter className="text-white cursor-pointer p-2 border border-white " size={28} />
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold" style={{ fontFamily: "Glorify DEMO" }}>Quick Links</h2>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-orange-400 cursor-pointer">Home</li>
            <li className="hover:text-orange-400 cursor-pointer">About Us</li>
            <li className="hover:text-orange-400 cursor-pointer">Services</li>
            <li className="hover:text-orange-400 cursor-pointer">Portfolio</li>
            <li className="hover:text-orange-400 cursor-pointer">Contact Us</li>
          </ul>
        </div>

        {/* Services */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold" style={{ fontFamily: "Glorify DEMO" }}>Services</h2>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-orange-400 cursor-pointer">Web Development</li>
            <li className="hover:text-orange-400 cursor-pointer">Mobile App Development</li>
            <li className="hover:text-orange-400 cursor-pointer">Digital Marketing</li>
            <li className="hover:text-orange-400 cursor-pointer">Graphic Design</li>
            <li className="hover:text-orange-400 cursor-pointer">SEO Optimization</li>
          </ul>
        </div>

        {/* Support */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold" style={{ fontFamily: "Glorify DEMO" }}>Support</h2>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-orange-400 cursor-pointer">FAQ</li>
            <li className="hover:text-orange-400 cursor-pointer">Help Center</li>
            <li className="hover:text-orange-400 cursor-pointer">Terms of Service</li>
            <li className="hover:text-orange-400 cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="border-t border-white/30 mt-8 py-4 text-center text-sm">
        &copy; {new Date().getFullYear()} DigiCop Solutions. All rights reserved.
      </div>
    </div>
  );
}
