'use client';

import React from 'react';

export default function EligibilitySection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4">
            Who Is This For?
          </h2>
          <p className="text-xl text-emerald-700 max-w-2xl mx-auto">
            Clear guidelines on who can participate in this special Eid offer
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Eligible Card */}
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-3xl p-8 border border-emerald-200 shadow-lg shadow-emerald-200/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-emerald-900">Eligible Customers ✨</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-white/60 rounded-xl">
                <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="font-medium text-emerald-800">New Individual Customers</span>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-white/60 rounded-xl">
                <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="font-medium text-emerald-800">Existing Individual Customers</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-emerald-600 text-white rounded-xl text-center">
              <p className="font-semibold">
                🎊 All individual customers can enjoy this special Eid offer!
              </p>
            </div>
          </div>

          {/* Not Eligible Card */}
          <div className="bg-gradient-to-br from-rose-50 to-rose-100 rounded-3xl p-8 border border-rose-200 shadow-lg shadow-rose-200/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-rose-600 text-white rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-rose-900">Not Eligible</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-white/60 rounded-xl">
                <div className="w-8 h-8 bg-rose-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <span className="font-medium text-rose-800">Business Accounts</span>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-white/60 rounded-xl">
                <div className="w-8 h-8 bg-rose-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <span className="font-medium text-rose-800">USD → MFS Transfers</span>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-white/60 rounded-xl">
                <div className="w-8 h-8 bg-rose-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <span className="font-medium text-rose-800">USD → Bank Direct Transfers</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-rose-100 rounded-xl">
              <p className="text-sm font-medium text-rose-700 text-center">
                💡 This offer only applies to USD to BDT wallet conversions
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-amber-100 border border-amber-200 rounded-full">
            <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-amber-800 font-medium">Offer valid from Feb 15 – Mar 31, 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
