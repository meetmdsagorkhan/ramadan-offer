'use client';

import React from 'react';

interface TermsAccordionProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function TermsAccordion({ isOpen, setIsOpen }: TermsAccordionProps) {
  const terms = [
    {
      title: "Offer Scope",
      content: "This offer is strictly limited to USD to BDT conversions to BDT wallet only. All other fees remain same.",
      key: "a"
    },
    {
      title: "Transaction Limits",
      content: "There is no minimum or maximum transaction amount limit to avail this offer. All transaction amounts are eligible.",
      key: "b"
    },
    {
      title: "Exchange Rate",
      content: "The exchange rate applied for all USD to BDT conversions will be Priyo Pay's prevailing market exchange rate on the date and time of the conversion transaction. This campaign only waives the conversion fee and does not impact the applicable exchange rate.",
      key: "c"
    },
    {
      title: "Compliance & Security",
      content: "All transactions under this campaign are subject to Priyo Pay's standard KYC, AML, and fraud prevention checks. Priyo Pay reserves the right to hold or reject any transaction to complete mandatory compliance checks.",
      key: "d"
    },
    {
      title: "Dispute Resolution",
      content: "In case of any dispute or claim arising out of this campaign, the decision of Priyo Pay will be final and binding.",
      key: "e"
    },
    {
      title: "Campaign Modifications",
      content: "Priyo Pay reserves the right to modify, suspend, extend, or terminate this campaign at any time, without prior notice, in case of regulatory changes, technical issues, unfair usage, or any other unforeseen circumstances. We will endeavor to communicate any material changes to our customers wherever possible.",
      key: "f"
    },
    {
      title: "Technical Issues",
      content: "Priyo Pay is not liable for any technical failures, network issues, or circumstances beyond our reasonable control that may prevent a customer from availing this offer.",
      key: "g"
    }
  ];

  return (
    <section id="terms" className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4">
            Terms & Conditions
          </h2>
          <p className="text-xl text-emerald-700 max-w-2xl mx-auto">
            Please read the details carefully
          </p>
        </div>

        <div className="border border-emerald-200 rounded-2xl bg-emerald-50/50 backdrop-blur-sm shadow-xl shadow-emerald-200/30 overflow-hidden">
          {/* Main Accordion Header */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full px-8 py-6 bg-gradient-to-r from-emerald-50 to-amber-50 hover:from-emerald-100 hover:to-amber-100 transition-all duration-300 flex items-center justify-between text-left group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-emerald-900">Full Terms & Conditions</h3>
                <p className="text-emerald-600">Click to {isOpen ? 'hide' : 'expand'} all terms</p>
              </div>
            </div>
            <div className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
              <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>

          {/* Expandable Content */}
          <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
            <div className="px-8 pb-8 border-t border-emerald-100">
              <div className="pt-6 space-y-6">
                {terms.map((term, index) => (
                  <div 
                    key={term.key}
                    className="bg-white rounded-xl p-6 border border-emerald-100 hover:border-emerald-200 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-gradient-to-br from-emerald-100 to-amber-100 text-emerald-700 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {term.key}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-emerald-900 mb-2">{term.title}</h4>
                        <p className="text-slate-700 leading-relaxed">{term.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Important Notice */}
              <div className="mt-8 p-6 bg-gradient-to-r from-amber-50 to-emerald-50 rounded-xl border border-amber-200">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-amber-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-900 mb-2">Important Notice</h4>
                    <p className="text-amber-800">
                      This promotional offer is valid only during the specified period (Feb 15 – Mar 31, 2026) 
                      and subject to the terms outlined above. Please ensure you understand all conditions 
                      before participating.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mt-6 text-center">
                <p className="text-emerald-700 mb-4">Have questions about these terms?</p>
                <a 
                  href="https://help.priyo.com"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Contact Support
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Summary */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-emerald-50 rounded-xl border border-emerald-100">
            <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h4 className="font-bold text-emerald-900 mb-1">Limited Time</h4>
            <p className="text-sm text-emerald-700">Feb 15 – Mar 31, 2026</p>
          </div>
          
          <div className="text-center p-6 bg-amber-50 rounded-xl border border-amber-100">
            <div className="w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-bold text-amber-900 mb-1">No Limits</h4>
            <p className="text-sm text-amber-700">All transaction amounts</p>
          </div>
          
          <div className="text-center p-6 bg-emerald-50 rounded-xl border border-emerald-100">
            <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h4 className="font-bold text-emerald-900 mb-1">Secure</h4>
            <p className="text-sm text-emerald-700">Bank-level protection</p>
          </div>
        </div>
      </div>
    </section>
  );
}
