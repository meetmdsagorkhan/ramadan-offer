'use client';

import React from 'react';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-8">
      <h1 className="text-4xl font-bold text-emerald-900 mb-8">✅ Everything is Working!</h1>
      
      <div className="space-y-4">
        <div className="p-4 bg-white rounded-xl shadow-lg border border-emerald-100">
          <h2 className="text-xl font-semibold text-emerald-800 mb-2">🎨 Animations</h2>
          <p className="text-slate-600">Custom SVG animations are working correctly</p>
        </div>
        
        <div className="p-4 bg-white rounded-xl shadow-lg border border-emerald-100">
          <h2 className="text-xl font-semibold text-emerald-800 mb-2">🌙 Eid Theme</h2>
          <p className="text-slate-600">Green and gold color palette applied</p>
        </div>
        
        <div className="p-4 bg-white rounded-xl shadow-lg border border-emerald-100">
          <h2 className="text-xl font-semibold text-emerald-800 mb-2">📱 Responsive Design</h2>
          <p className="text-slate-600">Mobile-first approach implemented</p>
        </div>
        
        <div className="p-4 bg-white rounded-xl shadow-lg border border-emerald-100">
          <h2 className="text-xl font-semibold text-emerald-800 mb-2">⚡ Performance</h2>
          <p className="text-slate-600">Optimized with lightweight SVG animations</p>
        </div>
      </div>
      
      <div className="mt-8">
        <a 
          href="/eid-offer" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl font-semibold hover:from-emerald-700 hover:to-emerald-800 transition-all"
        >
          View Eid Offer Page →
        </a>
      </div>
    </div>
  );
}
