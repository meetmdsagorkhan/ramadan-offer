import React from 'react';
import RamadanBackground from '../components/RamadanBackground';
import RamadanSVGAnimation from '../components/RamadanSVGAnimation';

export default function AnimationDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 relative overflow-hidden">
      {/* Choose one of the animations */}
      <RamadanSVGAnimation />
      {/* <RamadanBackground /> */}
      
      {/* Center content area - visually calm */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl max-w-2xl mx-4">
          <h1 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-6">
            Ramadan & Eid Mubarak 🌙
          </h1>
          <p className="text-xl text-emerald-700 mb-8">
            Celebrate the festive season with Priyo Pay
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl font-semibold hover:from-emerald-700 hover:to-emerald-800 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
              Get Started
            </button>
            <button className="px-8 py-3 bg-gradient-to-r from-amber-400 to-amber-500 text-emerald-900 rounded-xl font-semibold hover:from-amber-500 hover:to-amber-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
