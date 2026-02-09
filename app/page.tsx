import React from 'react';
import Head from 'next/head'; 
import RamadanBackground from '../components/RamadanBackground';

export default function Page() {
  return (
    <div className="min-h-screen bg-[#FDFCF7] text-slate-900 selection:bg-emerald-600 selection:text-white relative overflow-hidden">
      <Head>
        {/* Modern, high-end geometric sans-serif */}
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </Head>

      <RamadanBackground />

      <style dangerouslySetInnerHTML={{ __html: `
        body { font-family: 'Outfit', sans-serif; }
        
        @keyframes slow-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-slow-spin {
          animation: slow-spin 20s linear infinite;
        }
        .glass {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
        .islamic-pattern-overlay {
          mask-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l2.5 7.5L40 10l-7.5 2.5L30 20l-2.5-7.5L20 10l7.5-2.5z' fill='%23000'/%3E%3C/svg%3E");
          opacity: 0.04;
        }
        .text-gradient {
          background: linear-gradient(135deg, #059669 0%, #d97706 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}} />

      {/* HEADER */}
      <header className="fixed top-0 w-full z-50 glass border-b border-emerald-100/50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <a href="https://pay.priyo.com/" target="_blank" rel="noopener noreferrer">
            <img src="/Priyo Pay Logo.svg" alt="Priyo Pay" className="h-7 w-auto" />
          </a>
          
          <nav className="hidden md:flex items-center space-x-10 text-sm font-bold uppercase tracking-wider text-emerald-900/70">
            <a href="#how-it-works" className="hover:text-emerald-600 transition-colors">How it Works</a>
            <a href="#eligibility" className="hover:text-emerald-600 transition-colors">Eligibility</a>
            <a href="#terms" className="hover:text-emerald-600 transition-colors">Terms</a>
          </nav>

          <div className="flex items-center gap-4">
            <a href="https://pay.priyo.com/login" className="px-6 py-2.5 rounded-full border border-emerald-200 font-bold text-sm hover:bg-emerald-50 transition-all text-emerald-900">Log In</a>
            <a href="https://pay.priyo.com/signup" className="px-6 py-2.5 rounded-full bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all">Sign Up</a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-40 pb-20 md:pt-56 md:pb-32">
        <div className="absolute inset-0 islamic-pattern-overlay pointer-events-none" />
        
        <div className="container mx-auto px-6 relative text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-100 mb-8">
            <span className="text-[11px] font-black text-amber-700 tracking-[0.2em] uppercase">Ramadan Special Offer</span>
            <span className="text-lg">🌙</span>
          </div>

          <h1 className="text-6xl md:text-[90px] font-extrabold text-slate-900 leading-[0.95] tracking-tight mb-8">
            The Gift of <br />
            <span className="text-gradient">Seamless</span> Celebration
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-500 font-medium leading-relaxed mb-12">
            Experience the spirit of giving with <span className="text-emerald-600 font-bold">Zero Conversion Fees</span>. 
            Send money home effortlessly this festive season.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <a href="https://pay.priyo.com/bd/user/transferMoney" className="px-12 py-5 rounded-2xl bg-emerald-600 text-white font-extrabold text-lg shadow-2xl shadow-emerald-200 hover:scale-105 transition-transform">
              Convert Now 🌙
            </a>
            <div className="flex items-center gap-2 text-slate-400 font-bold text-sm uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              Until March 31, 2026
            </div>
          </div>
        </div>
      </section>

   {/* -----------------------------------------------------------------------
    POST-HERO — RAMADAN CONVERSION FLOW (ENHANCED)
----------------------------------------------------------------------- */}
<section id="how-it-works" className="py-24 relative bg-white overflow-hidden">

  {/* Background Decoration (Subtle Glow) */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-emerald-50/50 rounded-[100%] blur-3xl -z-10" />

  <style dangerouslySetInnerHTML={{ __html: `
    .bento-card {
      transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.4s ease;
    }
    .bento-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 20px 40px -15px rgba(6, 78, 59, 0.1);
    }
    /* Animated Strike-through */
    .strike-animated {
      position: relative;
      display: inline-block;
    }
    .strike-animated::after {
      content: '';
      position: absolute;
      left: -5%;
      top: 50%;
      width: 0%;
      height: 2px;
      background: #ef4444;
      transform: rotate(-12deg);
      animation: strike 1s ease-out 0.5s forwards;
    }
    @keyframes strike {
      to { width: 110%; }
    }
  `}} />

  <div className="container mx-auto px-6 relative z-10">

    {/* Header */}
    <div className="text-center max-w-3xl mx-auto mb-20">      
      <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-heading leading-tight">
        From USD to Bank in <br className="hidden md:block" />
        <span className="text-emerald-600 relative whitespace-nowrap">
          Three Simple Steps
          {/* subtle underline decoration */}
          <svg className="absolute w-full h-3 -bottom-1 left-0 text-emerald-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="6" fill="none" /></svg>
        </span>
      </h2>

      <p className="mt-6 text-slate-600 text-lg leading-relaxed max-w-2xl mx-auto">
        Maximize your remittance this Ramadan. Convert your Priyo USD balance to BDT with <span className="font-bold text-slate-900 bg-emerald-100 px-1 rounded">0% fees</span> and withdraw to any local bank.
      </p>
    </div>

    {/* Steps Grid */}
    <div className="relative grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

      {/* DESKTOP CONNECTOR LINES (SVG) */}
      <div className="hidden lg:block absolute top-1/2 left-0 w-full h-10 -translate-y-1/2 z-0 pointer-events-none text-slate-200">
        <svg className="w-full h-full" preserveAspectRatio="none">
          {/* Line 1 to 2 */}
          <path d="M250,20 C350,20 380,20 450,20" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" fill="none" />
          {/* Line 2 to 3 */}
          <path d="M850,20 C920,20 950,20 1050,20" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" fill="none" />
        </svg>
      </div>


     {/* --- STEP 01: BEGIN --- */}
<div className="group bento-card relative bg-white rounded-[2.5rem] p-8 border border-slate-100 flex flex-col h-full transition-all duration-500 hover:border-emerald-200 shadow-sm hover:shadow-2xl hover:shadow-emerald-500/5 overflow-hidden">
  
  {/* Modern Glow Background - Only visible on hover */}
  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />

  {/* Header: Icon & Dynamic Badge */}
  <div className="flex justify-between items-start mb-10">
    <div className="relative">
      <div className="w-16 h-16 bg-slate-50 rounded-[1.25rem] flex items-center justify-center group-hover:bg-emerald-600 group-hover:rotate-6 transition-all duration-500 shadow-inner group-hover:shadow-emerald-500/50">
        <svg className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
        </svg>
      </div>
      {/* Small floating "Live" dot */}
      <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full animate-pulse" />
    </div>
    
    <div className="flex flex-col items-end">
      <span className="px-3 py-1 bg-emerald-50 text-[10px] font-black text-emerald-700 uppercase tracking-[0.2em] rounded-lg border border-emerald-100 shadow-sm">
        Step 01
      </span>
      <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest mt-2 group-hover:text-emerald-400 transition-colors">
        Account Ready
      </span>
    </div>
  </div>

  {/* Content: High-End Typography */}
  <div className="flex-grow">
    <h4 className="text-2xl font-extrabold text-slate-900 mb-5 tracking-tight leading-tight group-hover:text-emerald-800 transition-colors font-heading">
      Begin Your <br/>
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">Festive Journey</span>
    </h4>
    
    <div className="space-y-6">
      <p className="text-slate-500 font-medium leading-relaxed text-sm">
        Log in to your dashboard or join us in <span className="text-emerald-600 font-bold border-b-2 border-emerald-100">under minutes</span>. Your path to joy starts here.
      </p>

      {/* Modern Instructional Path */}
      <div className="relative pl-6 space-y-4">
        {/* Connecting Vertical Line */}
        <div className="absolute left-0 top-2 bottom-2 w-[1px] bg-slate-100" />
        
        <div className="relative">
          <div className="absolute -left-[27.5px] top-1.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white shadow-sm" />
          <p className="text-xs font-bold text-slate-800 uppercase tracking-tight">Navigate</p>
          <p className="text-[11px] text-slate-400 font-semibold group-hover:text-slate-600">Open the Transfer/Withdraw Menu</p>
        </div>

        <div className="relative">
          <div className="absolute -left-[27.5px] top-1.5 w-3 h-3 rounded-full bg-slate-200 group-hover:bg-emerald-400 transition-colors border-2 border-white shadow-sm" />
          <p className="text-xs font-bold text-slate-800 uppercase tracking-tight">Select</p>
          <p className="text-[11px] text-slate-400 font-semibold group-hover:text-slate-600 italic">USD to BDT Wallet conversion</p>
        </div>
      </div>
    </div>
  </div>

  {/* Footer: Micro-Interaction Progress */}
  <div className="mt-10 pt-6 border-t border-slate-50 flex items-center justify-between">
    <div className="flex gap-1">
      <div className="w-4 h-1 rounded-full bg-emerald-600" />
      <div className="w-1.5 h-1 rounded-full bg-slate-100 group-hover:bg-emerald-200 transition-colors duration-500" />
      <div className="w-1.5 h-1 rounded-full bg-slate-100 group-hover:bg-emerald-200 transition-colors duration-700" />
    </div>
    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest group-hover:text-emerald-500 transition-colors">
      Instant Setup
    </span>
  </div>
</div>

      {/* --- STEP 02: THE CONVERSION (HERO CARD) --- */}
<div className="group bento-card relative bg-white rounded-[2.5rem] p-1 shadow-sm transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10">
  
  {/* The Animated Glow Border (Reacts on Hover) */}
  <div className="absolute -inset-[1px] bg-gradient-to-r from-emerald-400 via-amber-400 to-emerald-400 rounded-[2.6rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-[2px]"></div>
  
  <div className="relative h-full bg-white rounded-[2.4rem] p-8 flex flex-col overflow-hidden">
    
    {/* Decorative Background Glow */}
    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

    {/* Header: Icon & Badge */}
    <div className="flex justify-between items-start mb-10">
      <div className="w-16 h-16 bg-emerald-600 rounded-[1.25rem] flex items-center justify-center shadow-lg shadow-emerald-200 group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">
         <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
         </svg>
      </div>
      <div className="flex flex-col items-end">
        <span className="px-3 py-1 bg-amber-50 text-[10px] font-black text-amber-700 uppercase tracking-[0.2em] rounded-lg border border-amber-200 shadow-sm">
          Ramadan Offer
        </span>
        <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest mt-2 group-hover:text-amber-500 transition-colors">
          Step 02
        </span>
      </div>
    </div>

    {/* Content Section */}
    <div className="flex-grow">
      <h4 className="text-2xl font-extrabold text-slate-900 mb-5 tracking-tight leading-tight font-heading">
        Convert to BDT <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-amber-500">Fee-Free</span>
      </h4>

      {/* Modern Pricing Comparison Block */}
      <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-4 relative overflow-hidden group-hover:bg-white group-hover:border-emerald-100 transition-all duration-500">
        <div className="flex justify-between items-center opacity-40">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Standard Fee</span>
          <div className="relative">
            <span className="text-lg font-black text-slate-400">1.0%</span>
            <div className="absolute top-1/2 left-[-10%] w-[120%] h-[2px] bg-rose-500 rotate-[-15deg] rounded-full" />
          </div>
        </div>
        
        <div className="h-px bg-slate-200 w-full" />

        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-xs font-black text-emerald-900 uppercase tracking-tighter">Festive Fee</span>
            <span className="text-[10px] text-emerald-600 font-bold">Limited Time</span>
          </div>
          <div className="text-right">
            <span className="text-5xl font-black text-emerald-600 tracking-tighter drop-shadow-sm group-hover:scale-110 transition-transform">0%</span>
          </div>
        </div>
      </div>

      <p className="mt-6 text-[13px] font-medium text-slate-500 leading-relaxed">
        Full conversion amount is credited to your <span className="text-slate-900 font-bold">BDT Wallet</span>. No hidden costs, just 100% of your value.
      </p>
    </div>

    {/* Footer: Step Progress Segment */}
    <div className="mt-10 pt-6 border-t border-slate-50 flex items-center justify-between">
      <div className="flex gap-1">
        <div className="w-4 h-1 rounded-full bg-emerald-100 group-hover:bg-emerald-200 transition-colors" />
        <div className="w-4 h-1 rounded-full bg-emerald-600 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
        <div className="w-1.5 h-1 rounded-full bg-slate-100" />
      </div>
      <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest group-hover:text-emerald-500 transition-colors">
        Automated Waiver
      </span>
    </div>
  </div>
</div>


      {/* --- STEP 03: WITHDRAW --- */}
<div className="group bento-card relative bg-white rounded-[2.5rem] p-8 border border-slate-100 flex flex-col h-full transition-all duration-500 hover:border-emerald-200 shadow-sm hover:shadow-2xl hover:shadow-emerald-500/5 overflow-hidden">
  
  {/* Subtle "Success" Glow Background */}
  <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />

  {/* Header: Icon & Step Badge */}
  <div className="flex justify-between items-start mb-10">
    <div className="w-16 h-16 bg-slate-50 rounded-[1.25rem] flex items-center justify-center group-hover:bg-slate-900 group-hover:rotate-6 transition-all duration-500 shadow-inner">
       <svg className="w-8 h-8 text-emerald-600 group-hover:text-emerald-400 transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
       </svg>
    </div>
    <div className="flex flex-col items-end">
      <span className="px-3 py-1 bg-emerald-50 text-[10px] font-black text-emerald-700 uppercase tracking-[0.2em] rounded-lg border border-emerald-100 shadow-sm">
        Step 03
      </span>
      <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest mt-2 group-hover:text-emerald-400 transition-colors">
        Final Step
      </span>
    </div>
  </div>

  {/* Content Section */}
  <div className="flex-grow">
    <h4 className="text-2xl font-extrabold text-slate-900 mb-5 tracking-tight leading-tight group-hover:text-emerald-800 transition-colors font-heading">
      Withdraw to <br/>
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">Any Bank</span>
    </h4>
    
    <div className="space-y-6">
      <p className="text-slate-500 font-medium leading-relaxed text-sm">
        Send your BDT funds to any bank account in Bangladesh <span className="text-slate-900 font-bold">instantly</span>. No extra hurdles—just your money, where you need it.
      </p>

      {/* Modern Status Badge / Mini-Card */}
      <div className="p-4 rounded-2xl bg-slate-900 text-white shadow-xl relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Network Ready</span>
          </div>
          <span className="text-[9px] font-bold opacity-50 uppercase tracking-widest text-white">Universal Support</span>
        </div>
        <p className="mt-3 text-xs font-bold text-emerald-50 tracking-wide">Compatible with all major Bangladeshi banks</p>
        
        {/* Animated Flash Effect */}
        <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:left-full transition-all duration-1000" />
      </div>
    </div>
  </div>

  {/* Footer: Progress Complete */}
  <div className="mt-10 pt-6 border-t border-slate-50 flex items-center justify-between">
    <div className="flex gap-1">
      <div className="w-1.5 h-1 rounded-full bg-emerald-200" />
      <div className="w-1.5 h-1 rounded-full bg-emerald-200" />
      <div className="w-8 h-1 rounded-full bg-emerald-600 shadow-[0_0_8px_rgba(16,185,129,0.4)] transition-all" />
    </div>
    <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest animate-pulse">
      Instant Transfer
    </span>
  </div>
</div>

    </div>
  </div>
</section>



      {/* ELIGIBILITY - Bento Style */}
      <section id="eligibility" className="py-24 bg-emerald-50/30">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center mb-16 text-emerald-950">Who can participate?</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="md:col-span-2 glass p-10 rounded-[2.5rem] border border-emerald-100 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-extrabold mb-4 text-emerald-900">Individual Accounts</h3>
                <p className="text-slate-500 font-medium mb-8">Whether you're a long-term user or just joined today, this offer is built for your personal celebrations.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {['New Customers', 'Existing Users', 'Individual Wallets'].map(tag => (
                  <span key={tag} className="px-5 py-2 rounded-full bg-white text-emerald-700 text-xs font-extrabold shadow-sm border border-emerald-50 uppercase tracking-wider">{tag}</span>
                ))}
              </div>
            </div>
            <div className="bg-rose-50/50 p-10 rounded-[2.5rem] border border-rose-100">
              <h3 className="text-2xl font-extrabold mb-4 text-rose-900">Exclusions</h3>
              <ul className="space-y-4 text-sm font-bold text-rose-700/70">
                <li className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center text-[10px]">✕</span> Business Accounts
                </li>
                <li className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center text-[10px]">✕</span> Direct Bank Transfers
                </li>
                <li className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center text-[10px]">✕</span> MFS Withdrawals
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TERMS */}
      <section id="terms" className="py-24 border-t border-emerald-50">
        <div className="container mx-auto px-6 max-w-3xl">
          <details className="group glass p-2 rounded-[2rem] border border-emerald-100">
            <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
              <span className="font-extrabold text-emerald-950 text-lg">Detailed Terms & Conditions</span>
              <span className="w-10 h-10 rounded-full bg-white border border-emerald-50 flex items-center justify-center group-open:rotate-180 transition-transform">↓</span>
            </summary>
            <div className="p-6 pt-0 text-sm text-slate-500 font-medium leading-relaxed space-y-4 border-t border-emerald-50 mt-4">
              <p>• Offer strictly limited to USD to BDT conversions to BDT wallet only.</p>
              <p>• No minimum or maximum transaction amount limit applies.</p>
              <p>• Prevailing market exchange rates apply at the time of conversion.</p>
              <p>• Standard KYC, AML, and fraud prevention checks remain active.</p>
              <p>• Priyo Pay reserves the right to modify or end the campaign without prior notice.</p>
            </div>
          </details>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="bg-emerald-900 rounded-[3.5rem] p-12 md:p-24 overflow-hidden relative text-center">
             <div className="absolute inset-0 islamic-pattern-overlay opacity-10 pointer-events-none" />
             <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tighter">Celebrate Eid with <br/>Full Value.</h2>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="https://pay.priyo.com/signup" className="px-10 py-5 rounded-2xl bg-amber-400 text-emerald-950 font-black text-lg hover:bg-amber-300 transition-all hover:scale-105 shadow-2xl">
                    Create BDT Account
                    </a>
                    <a href="https://pay.priyo.com/convert" className="px-10 py-5 rounded-2xl bg-emerald-600 text-white font-black text-lg hover:bg-emerald-500 transition-all hover:scale-105 shadow-2xl border border-emerald-500">
                    Convert Now 🌙
                    </a>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* -----------------------------------------------------------------------
          RESTORED ORIGINAL FOOTER
      ----------------------------------------------------------------------- */}
      <footer className="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white py-16 px-6 border-t border-emerald-800">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                 <img src="/priyopay-logo.png" alt="Priyo Pay" className="w-auto h-5 mt-[-14px]" />
              </div>
              <p className="text-gray-400 leading-relaxed mb-6 text-sm">
Priyo Payments LLC, a subsidiary of Priyo Inc., is a financial technology company, not a bank. Banking services are provided by Regent Bank, Member FDIC. FDIC insurance only covers failure of insured depository institutions. Certain conditions must be satisfied for pass-through FDIC deposit insurance to apply.              </p>
              <div className="space-y-2 text-xs text-emerald-300">
                <p>FDIC Insured • Bank-Level Security</p>
                <p>Licensed Money Transmitter</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4 capitalize">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="https://www.priyo.com/about/" className="text-emerald-300 hover:text-emerald-100 transition-colors">About Us</a></li>
                <li><a href="https://jobs.priyo.com/" className="text-emerald-300 hover:text-emerald-100 transition-colors">Careers</a></li>
                <li><a href="https://news.priyo.com/" className="text-emerald-300 hover:text-emerald-100 transition-colors">News & Updates</a></li>
                <li><a href="https://www.priyo.com/contact/" className="text-emerald-300 hover:text-emerald-100 transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4 capitalize">Services</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="https://www.priyo.com/personal/" className="text-emerald-300 hover:text-emerald-100 transition-colors">Personal</a></li>
                <li><a href="https://www.priyo.com/business/" className="text-emerald-300 hover:text-emerald-100 transition-colors">Business</a></li>
                <li><a href="https://www.priyo.com/card/" className="text-emerald-300 hover:text-emerald-100 transition-colors">Card</a></li>
                <li><a href="https://www.priyo.com/advertising/" className="text-emerald-300 hover:text-emerald-100 transition-colors">Advertising</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4 capitalize">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="https://www.priyo.com/privacy/" className="text-emerald-300 hover:text-emerald-100 transition-colors">Privacy Policy</a></li>
                <li><a href="https://www.priyo.com/terms/" className="text-emerald-300 hover:text-emerald-100 transition-colors">Terms</a></li>
                <li><a href="https://www.priyo.com/disclosures/" className="text-emerald-300 hover:text-emerald-100 transition-colors">Disclosures</a></li>
              </ul>
              
              <div className="mt-6">
                <p className="text-xs text-emerald-400 mb-2 font-bold uppercase tracking-widest">Newsletter</p>
                <div className="flex">
                  <input type="email" placeholder="Email address" className="bg-emerald-800/50 border border-emerald-600 text-white text-sm rounded-l-xl px-3 py-2 w-full focus:ring-2 focus:ring-emerald-400 focus:outline-none placeholder-emerald-400" />
                  <button className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-3 py-2 rounded-r-xl text-sm hover:from-emerald-600 hover:to-emerald-700 transition-all">→</button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-emerald-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-emerald-300 text-sm">© 2014 - 2026 Priyo. All Rights Reserved.</p>
              <div className="flex items-center space-x-6 text-sm text-emerald-400 font-bold">
                <span>🇺🇸 United States</span>
                <span>🇧🇩 Bangladesh</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}