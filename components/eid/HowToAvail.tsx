'use client';

import React, { useState } from 'react';

export default function HowToAvail() {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const steps = [
    {
      number: 1,
      title: "Log In / Sign Up",
      description: "Log in to your existing Priyo Pay account or create a new one to get started.",
      icon: "🔐",
      details: "Quick and secure registration process with email verification."
    },
    {
      number: 2,
      title: "Select Conversion",
      description: "Choose the 'USD to BDT Wallet' conversion option in your dashboard.",
      icon: "💱",
      details: "Navigate to the transfer section and select USD to BDT conversion."
    },
    {
      number: 3,
      title: "Enjoy Waiver",
      description: "The conversion fee is automatically waived. No coupon code needed!",
      icon: "🎉",
      details: "Your withdrawal fee will be $0 during the Eid promotional period."
    }
  ];

  const toggleStepComplete = (stepNumber: number) => {
    setCompletedSteps(prev => 
      prev.includes(stepNumber) 
        ? prev.filter(n => n !== stepNumber)
        : [...prev, stepNumber]
    );
  };

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50/50 to-amber-50/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4">
            How to Avail
          </h2>
          <p className="text-xl text-emerald-700 max-w-2xl mx-auto">
            Get your fee waiver in 3 simple steps
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Desktop Timeline */}
          <div className="hidden md:block">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-emerald-200 to-amber-200"></div>
              
              {steps.map((step, index) => (
                <div key={step.number} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8 order-2'}`}>
                    <div 
                      className={`bg-white/90 backdrop-blur-sm p-6 rounded-2xl border-2 shadow-lg hover:shadow-xl transition-all cursor-pointer ${
                        completedSteps.includes(step.number) 
                          ? 'border-emerald-300 bg-emerald-50' 
                          : 'border-emerald-100 hover:border-emerald-200'
                      }`}
                      onClick={() => toggleStepComplete(step.number)}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-2xl">{step.icon}</span>
                        <h3 className="text-xl font-bold text-emerald-900">{step.title}</h3>
                        {completedSteps.includes(step.number) && (
                          <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <p className="text-slate-700 mb-2">{step.description}</p>
                      <p className="text-sm text-emerald-600">{step.details}</p>
                    </div>
                  </div>
                  
                  {/* Step Number Circle */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg z-10">
                    {step.number}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-6">
            {steps.map((step) => (
              <div 
                key={step.number}
                className={`bg-white/90 backdrop-blur-sm p-6 rounded-2xl border-2 shadow-lg hover:shadow-xl transition-all cursor-pointer ${
                  completedSteps.includes(step.number) 
                    ? 'border-emerald-300 bg-emerald-50' 
                    : 'border-emerald-100 hover:border-emerald-200'
                }`}
                onClick={() => toggleStepComplete(step.number)}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-lg flex-shrink-0">
                    {step.number}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{step.icon}</span>
                      <h3 className="text-xl font-bold text-emerald-900">{step.title}</h3>
                      {completedSteps.includes(step.number) && (
                        <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <p className="text-slate-700 mb-2">{step.description}</p>
                    <p className="text-sm text-emerald-600">{step.details}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Progress Indicator */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-4 px-6 py-3 bg-white/90 backdrop-blur-sm rounded-full border border-emerald-200 shadow-lg">
              <span className="text-emerald-700 font-medium">Progress:</span>
              <div className="flex gap-2">
                {steps.map((step) => (
                  <div 
                    key={step.number}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                      completedSteps.includes(step.number)
                        ? 'bg-emerald-500 text-white'
                        : 'bg-emerald-200 text-emerald-700'
                    }`}
                  >
                    {completedSteps.includes(step.number) ? '✓' : step.number}
                  </div>
                ))}
              </div>
              <span className="text-emerald-700 font-bold">
                {completedSteps.length}/{steps.length} Completed
              </span>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <a 
              href="https://pay.priyo.com/bd/user/transferMoney"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl font-bold text-lg hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Start Converting Now 🚀
            </a>
            <p className="mt-4 text-sm text-emerald-600">
              No coupon code required • Fee automatically waived
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
