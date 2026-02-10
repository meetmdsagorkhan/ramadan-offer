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
            <a href="https://accounts.priyo.com/login/?next=https://pay.priyo.com/auth/login" target="_blank" className="px-6 py-2.5 rounded-full border border-emerald-200 font-bold text-sm hover:bg-emerald-50 transition-all text-emerald-900">Log In</a>
            <a href="https://pay.priyo.com/get-started" target="_blank" className="px-6 py-2.5 rounded-full bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all">Sign Up</a>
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
            <span className="text-gradient">EID</span> Celebration
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-500 font-medium leading-relaxed mb-12">
            Experience the spirit of giving with <span className="text-emerald-600 font-bold">Zero Conversion Fees</span>. 
            Send money home effortlessly this festive season.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <a href="https://pay.priyo.com/bd/user/transferMoney" target="_blank" className="px-12 py-5 rounded-2xl bg-emerald-600 text-white font-extrabold text-lg shadow-2xl shadow-emerald-200 hover:scale-105 transition-transform">
              Convert Now 🌙
            </a>
            <div className="flex items-center gap-2 text-slate-400 font-bold text-sm uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              Until March 20, 2026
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

      {/* --- STEP 02: THE CONVERSION (HERO CARD) - DEFAULT ACTIVE STATE --- */}
<div className="bento-card relative bg-white rounded-[2.5rem] p-1 shadow-2xl shadow-emerald-500/10 transition-all duration-500">
  
  {/* The Glow Border - Now visible by default */}
  <div className="absolute -inset-[1px] bg-gradient-to-r from-emerald-400 via-amber-400 to-emerald-400 rounded-[2.6rem] opacity-100 blur-[2px] -z-10"></div>
  
  <div className="relative h-full bg-white rounded-[2.4rem] p-8 flex flex-col overflow-hidden">
    
    {/* Decorative Background Glow - Now visible by default */}
    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-100 transition-opacity"></div>

    {/* Header: Icon & Badge */}
    <div className="flex justify-between items-start mb-10">
      <div className="w-16 h-16 bg-emerald-600 rounded-[1.25rem] flex items-center justify-center shadow-lg shadow-emerald-200 scale-110 -rotate-12 transition-all">
         <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
         </svg>
      </div>
      <div className="flex flex-col items-end text-right">
        <span className="px-3 py-1 bg-amber-50 text-[10px] font-black text-amber-700 uppercase tracking-[0.2em] rounded-lg border border-amber-200 shadow-sm">
          Ramadan Offer
        </span>
        <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest mt-2 transition-colors">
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

      {/* Modern Pricing Comparison Block - Active State */}
      <div className="bg-white rounded-2xl p-5 border border-emerald-100 space-y-4 relative overflow-hidden transition-all duration-500">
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
            <span className="text-xs font-black text-emerald-900 uppercase tracking-tighter">Ramadan Fee</span>
            <span className="text-[10px] text-emerald-600 font-bold">Limited Time</span>
          </div>
          <div className="text-right">
            <span className="text-5xl font-black text-emerald-600 tracking-tighter drop-shadow-sm scale-110 transition-transform inline-block">0%</span>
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
        <div className="w-4 h-1 rounded-full bg-emerald-200" />
        <div className="w-4 h-1 rounded-full bg-emerald-600 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
        <div className="w-1.5 h-1 rounded-full bg-slate-100" />
      </div>
      <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest transition-colors">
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
        Send your BDT funds to any bank account in Bangladesh <span className="text-slate-900 font-bold">within one banking day</span>. No extra hurdles—just your money, where you need it.
      </p>

      {/* Modern Status Badge / Mini-Card */}
      <div className="p-4 rounded-2xl bg-slate-900 text-white shadow-xl relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Network Ready</span>
          </div>
          <span className="text-[9px] font-bold opacity-50 uppercase tracking-widest text-white">Local Support</span>
        </div>
        <p className="mt-3 text-xs font-bold text-emerald-50 tracking-wide">Compatible with all Bangladeshi banks</p>
        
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
      Local Transfer
    </span>
  </div>
</div>

    </div>
  </div>
</section>



{/* --- ELIGIBILITY: ULTRA-MODERN BENTO CARDS --- */}
<section id="eligibility" className="py-24 relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50">
  {/* Dynamic Background Orbs */}
  <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl animate-pulse"></div>
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
  
  <div className="container mx-auto px-6 relative z-10">
    <div className="text-center max-w-4xl mx-auto mb-20">
      <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-emerald-100/80 backdrop-blur-sm border border-emerald-200/50 mb-6">
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
        <span className="text-xs font-bold text-emerald-700 uppercase tracking-[0.3em]">eligibility</span>
      </div>
      <h2 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tighter leading-none mb-4">
        Who is <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-600">Eligible?</span>
      </h2>
      <p className="text-lg text-slate-500 font-medium">Clear eligibility criteria for this exclusive offer</p>
    </div>

    <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-stretch">
      
      {/* ELIGIBLE CARD: PREMIUM GLASS HERO */}
      <div className="lg:col-span-2 relative group">
        {/* Animated Border Glow */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-400 rounded-[2.5rem] opacity-30 group-hover:opacity-60 blur-xl transition-all duration-500"></div>
        
        <div className="relative h-full bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-10 md:p-14 overflow-hidden border border-white/50 shadow-2xl">
          {/* Floating Elements */}
          <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-emerald-100 to-amber-100 rounded-full opacity-50 blur-2xl"></div>
          <div className="absolute bottom-10 left-10 w-24 h-24 bg-emerald-200/30 rounded-full blur-xl"></div>

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-emerald-500/30 transform rotate-3 hover:rotate-6 transition-transform duration-300">
                  <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-4xl font-extrabold text-slate-900 tracking-tighter leading-tight mb-3">Individual<br/>Accounts</h3>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-lg shadow-emerald-500/50"></div>
                    <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Waiver Fully Active</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <p className="text-xl text-slate-600 font-medium leading-relaxed max-w-2xl">
                This festive season, <span className="text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-lg">100% conversion fee waiver</span> is active for every personal user sending joy home.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { label: 'New Customers', desc: 'Join & save instantly', icon: '✨', color: 'emerald' },
                  { label: 'Existing Users', desc: 'Auto-activation', icon: '🤝', color: 'amber' }
                ].map((tag) => (
                  <div key={tag.label} className="group/card relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-50 to-amber-50 rounded-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative p-6 rounded-2xl bg-white border border-slate-100 hover:border-emerald-200 transition-all duration-300 shadow-sm hover:shadow-lg">
                      <span className="text-3xl mb-4 block">{tag.icon}</span>
                      <p className="text-lg font-bold text-slate-900 mb-2">{tag.label}</p>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-tight">{tag.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* EXCLUSIONS CARD: PREMIUM DARK GLASS */}
      <div className="relative group">
        {/* Animated Border */}
        <div className="absolute -inset-0.5 bg-gradient-to-br from-slate-700 via-slate-600 to-emerald-700 rounded-[2.5rem] opacity-50 group-hover:opacity-70 blur-xl transition-all duration-500"></div>
        
        <div className="relative h-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-[2.5rem] p-10 flex flex-col justify-between overflow-hidden border border-white/10">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_rgba(16,185,129,0.1)_0%,_transparent_50%)]"></div>
          
          <div className="relative z-10">
            <div className="w-20 h-20 bg-gradient-to-br from-rose-500/20 to-rose-600/20 rounded-2xl flex items-center justify-center text-rose-400 mb-8 border border-rose-500/20 shadow-2xl shadow-rose-500/10 backdrop-blur-sm">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            
            <h3 className="text-3xl font-extrabold text-white mb-8 tracking-tight">Exclusions</h3>
            
            <ul className="space-y-6">
              {[
                { t: 'Business Accounts', d: 'Commercial usage', icon: '🏢' },
                { t: 'Direct Bank Transfers', d: 'Direct USD to Local Banks', icon: '🏦' },
                { t: 'MFS Withdrawals', d: 'Mobile services (bkash, nagad, upay etc)', icon: '📱' }
              ].map((item) => (
                <li key={item.t} className="group/item flex items-start gap-4">
                  <div className="w-8 h-8 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-400 border border-rose-500/20 group-hover/item:bg-rose-500/20 transition-all">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-100 mb-1">{item.t}</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-tight">{item.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative z-10 mt-12 pt-8 border-t border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">eligibility</p>
                <p className="text-sm font-bold text-slate-300">Individual Only</p>
              </div>
              <div className="w-4 h-4 rounded-full bg-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.8)] animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

     {/* --- TERMS & CONDITIONS: CLICKBAIT BENTO UPGRADE --- */}
<section id="terms" className="py-24 relative bg-white overflow-hidden">
  <div className="container mx-auto px-6">
    <div className="max-w-4xl mx-auto">
      
      <div className="text-center mb-12">
        <h2 className="text-[11px] font-black text-emerald-600 uppercase tracking-[0.4em] mb-4 font-heading">
          Campaign Transparency
        </h2>
        <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight font-heading">Terms & Conditions</h3>
      </div>

      <div className="relative group">
        <div className="absolute -inset-[1px] bg-gradient-to-r from-emerald-100 via-slate-200 to-amber-100 rounded-[2.5rem] opacity-100 blur-[1px] -z-10"></div>
        
        <div className="relative bg-white rounded-[2.4rem] overflow-hidden border border-white shadow-xl shadow-slate-200/50">
          
          {/* Key Highlights Grid */}
          <div className="grid md:grid-cols-3 border-b border-slate-50">
            <div className="p-8 border-r border-slate-50 hover:bg-emerald-50/30 transition-colors">
              <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-2">Scope</p>
              <p className="text-sm font-bold text-slate-800 leading-snug">USD to BDT Wallet only.</p>
            </div>
            <div className="p-8 border-r border-slate-50 hover:bg-emerald-50/30 transition-colors">
              <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-2">Limits</p>
              <p className="text-sm font-bold text-slate-800 leading-snug">No min/max amount required.</p>
            </div>
            <div className="p-8 hover:bg-emerald-50/30 transition-colors">
              <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-2">Rates</p>
              <p className="text-sm font-bold text-slate-800 leading-snug">Market exchange rates apply.</p>
            </div>
          </div>

          {/* CLICKBAIT COLLAPSIBLE CONTENT */}
          <details className="group">
            <summary className="flex items-center justify-between p-10 cursor-pointer list-none bg-emerald-50/20 hover:bg-emerald-50/50 transition-all duration-300">
              <div className="flex items-center gap-6">
                {/* Pulsing Icon to draw the eye */}
                <div className="relative">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-200 group-open:rotate-180 transition-all duration-500">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                        </svg>
                    </div>
                    <div className="absolute inset-0 rounded-2xl bg-emerald-400 animate-ping opacity-20 group-open:hidden"></div>
                </div>

                <div>
                   <h4 className="font-black text-slate-900 text-lg tracking-tight leading-none mb-2 group-open:text-emerald-700 transition-colors">
                      Everything you need to know.
                   </h4>
                   <p className="text-[11px] font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-2">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      Tap to reveal the full campaign details
                   </p>
                </div>
              </div>

              {/* Reveal Badge */}
              <div className="hidden md:flex flex-col items-end">
                  <div className="px-4 py-2 rounded-xl bg-white border border-emerald-100 text-[10px] font-black text-emerald-700 shadow-sm group-hover:shadow-md transition-all">
                      OPEN DETAILS
                  </div>
                  <span className="text-[9px] font-bold text-slate-300 mt-2 tracking-tighter group-open:opacity-0 transition-opacity">
                      SECURE & TRANSPARENT
                  </span>
              </div>
            </summary>

            <div className="px-10 pb-12 pt-8 bg-white">
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
                {[
                  { id: 'a', text: "Strictly limited to USD to BDT conversions to BDT wallet. Other fees remain same." },
                  { id: 'b', text: "Zero limits on transaction amounts. Every dollar sent is eligible for the waiver." },
                  { id: 'c', text: "Market-leading exchange rates applied in real-time. No hidden markups." },
                  { id: 'd', text: "Full compliance with KYC & AML standards. Your safety is our top priority." },
                  { id: 'e', text: "Decisions by Priyo Pay regarding any disputes are final and binding." },
                  { id: 'f', text: "Right to modify or extend the campaign based on regulatory or market changes." },
                  { id: 'g', text: "Not liable for third-party network issues preventing participation." }
                ].map((item) => (
                  <div key={item.id} className="flex gap-4 group/item">
                    <span className="flex-none w-6 h-6 rounded-md bg-slate-50 text-[10px] font-black text-slate-400 flex items-center justify-center border border-slate-100 group-hover/item:text-emerald-600 group-hover/item:border-emerald-200 transition-all">
                      {item.id.toUpperCase()}
                    </span>
                    <p className="text-[13px] text-slate-500 font-medium leading-relaxed group-hover/item:text-slate-700 transition-colors">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-slate-50 flex items-center justify-between">
                <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Released: Feb 2026</p>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                  <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                </div>
              </div>
            </div>
          </details>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* --- COMPACT CTA: STREAMLINED FINALE --- */}
<section className="py-16 relative overflow-hidden bg-white">
  
  <div className="container mx-auto px-6">
    <div className="relative max-w-5xl mx-auto group">
      
      {/* Thinner, more focused Glow Border */}
      <div className="absolute -inset-[1px] bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-400 rounded-[2.5rem] opacity-100 blur-[1px] -z-10 shadow-lg"></div>
      
      <div className="relative bg-emerald-800 rounded-[2.4rem] p-10 md:p-14 overflow-hidden border border-emerald-700/50">
        
        {/* Pattern & Glows */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none islamic-pattern-overlay" />
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-emerald-400 rounded-full blur-[80px] opacity-20" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
          
          {/* Left Side: Content */}
          <div className="text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-6">
               <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
               <span className="text-[9px] font-black text-amber-200 uppercase tracking-[0.2em]">Ramadan Special</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter leading-[1.1] font-heading">
              Celebrate Eid with <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 to-amber-200 italic">Full Value.</span>
            </h2>

            <p className="text-emerald-100/70 text-sm font-medium leading-relaxed">
              Send blessings home with <span className="text-white font-bold">0% conversion fees</span>. 
              Secure, fast and trusted by thousands.
            </p>
          </div>

          {/* Right Side: Action Buttons & Stats */}
          <div className="flex flex-col gap-4 w-full md:w-auto min-w-[240px]">
            <a href="https://pay.priyo.com/get-started" 
            target="_blank"
               className="w-full px-8 py-4 rounded-2xl bg-amber-400 text-emerald-950 font-black text-base text-center shadow-xl hover:bg-white hover:scale-105 transition-all">
               Create Your Account Now
            </a>
            
            <a href="https://www.priyo.com/contact" 
            target="_blank"
               className="w-full px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-md text-white font-black text-base text-center border border-white/20 hover:bg-white/20 transition-all">
               Contact Us
            </a>

            {/* Compact Trust Stats */}
            <div className="flex items-center justify-between px-2 pt-2 opacity-60">
               <div className="text-center">
                  <p className="text-white font-black text-xs">$0</p>
                  <p className="text-[8px] text-emerald-200 font-bold uppercase tracking-widest">Fees</p>
               </div>
               <div className="w-px h-4 bg-white/20" />
               <div className="text-center">
                  <p className="text-white font-black text-xs">Live</p>
                  <p className="text-[8px] text-emerald-200 font-bold uppercase tracking-widest">Rates</p>
               </div>
               <div className="w-px h-4 bg-white/20" />
               <div className="text-center">
                  <p className="text-white font-black text-xs">24/7</p>
                  <p className="text-[8px] text-emerald-200 font-bold uppercase tracking-widest">Support</p>
               </div>
            </div>
          </div>
          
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