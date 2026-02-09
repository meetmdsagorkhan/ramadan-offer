'use client';

import React, { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribing:', email);
    setEmail('');
  };

  return (
    <footer className="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white py-16 px-6 border-t border-emerald-800">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              {/* Logo placeholder */}
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-amber-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">PP</span>
              </div>
              <span className="text-xl font-bold">Priyo Pay</span>
            </div>
            <p className="text-emerald-200 leading-relaxed mb-6 text-sm max-w-sm">
              Priyo is a fintech company, not a bank. Banking services are provided by Regent Bank, Member FDIC. 
              FDIC insurance applies under specific conditions and only covers bank failures.
            </p>
            <div className="space-y-2 text-xs text-emerald-400">
              <p>FDIC Insured • Bank-Level Security</p>
              <p>Licensed Money Transmitter</p>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 bg-emerald-800 hover:bg-emerald-700 rounded-full flex items-center justify-center transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-emerald-800 hover:bg-emerald-700 rounded-full flex items-center justify-center transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-emerald-800 hover:bg-emerald-700 rounded-full flex items-center justify-center transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-lg">Company</h3>
            <ul className="space-y-3">
              <li><a href="https://www.priyo.com/about/" className="text-emerald-300 hover:text-emerald-100 transition-colors text-sm">About Us</a></li>
              <li><a href="https://jobs.priyo.com/" className="text-emerald-300 hover:text-emerald-100 transition-colors text-sm">Careers</a></li>
              <li><a href="https://news.priyo.com/" className="text-emerald-300 hover:text-emerald-100 transition-colors text-sm">News & Updates</a></li>
              <li><a href="https://www.priyo.com/contact/" className="text-emerald-300 hover:text-emerald-100 transition-colors text-sm">Contact</a></li>
            </ul>
          </div>
          
          {/* Services Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-lg">Services</h3>
            <ul className="space-y-3">
              <li><a href="https://www.priyo.com/personal/" className="text-emerald-300 hover:text-emerald-100 transition-colors text-sm">Personal</a></li>
              <li><a href="https://www.priyo.com/business/" className="text-emerald-300 hover:text-emerald-100 transition-colors text-sm">Business</a></li>
              <li><a href="https://www.priyo.com/card/" className="text-emerald-300 hover:text-emerald-100 transition-colors text-sm">Card</a></li>
              <li><a href="https://www.priyo.com/advertising/" className="text-emerald-300 hover:text-emerald-100 transition-colors text-sm">Advertising</a></li>
            </ul>
          </div>
          
          {/* Legal & Newsletter */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-lg">Legal</h3>
            <ul className="space-y-3 mb-6">
              <li><a href="https://www.priyo.com/privacy/" className="text-emerald-300 hover:text-emerald-100 transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="https://www.priyo.com/terms/" className="text-emerald-300 hover:text-emerald-100 transition-colors text-sm">Terms</a></li>
              <li><a href="https://www.priyo.com/disclosures/" className="text-emerald-300 hover:text-emerald-100 transition-colors text-sm">Disclosures</a></li>
            </ul>
            
            {/* Newsletter */}
            <div>
              <h4 className="font-semibold text-white mb-3">Newsletter</h4>
              <p className="text-xs text-emerald-400 mb-3">Get Eid offers and updates</p>
              <form onSubmit={handleSubscribe} className="flex">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-emerald-800/50 border border-emerald-600 text-white text-sm rounded-l-md px-3 py-2 w-full focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 placeholder-emerald-400" 
                  required
                />
                <button 
                  type="submit"
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-3 py-2 rounded-r-md text-sm hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg shadow-emerald-500/30"
                >
                  →
                </button>
              </form>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-emerald-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-emerald-300 text-sm">© 2014 - 2026 Priyo. All Rights Reserved.</p>
            <div className="flex items-center space-x-6 text-sm text-emerald-400">
              <span className="flex items-center gap-2">
                🇺🇸 United States
              </span>
              <span className="flex items-center gap-2">
                🇧🇩 Bangladesh
              </span>
            </div>
          </div>
          
          {/* Eid Special Note */}
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/20 border border-amber-500/30 rounded-full">
              <span className="text-amber-300 text-sm">🌙 Eid Mubarak from the Priyo Pay Family!</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
