'use client';

import React, { useState } from 'react';

export default function InspectionPage() {
  const [selectedTier, setSelectedTier] = useState('Standard');
  const [formData, setFormData] = useState({
    city: 'Lahore',
    address: '',
    carMake: 'Toyota',
    carModel: 'Corolla',
    carYear: '2021',
    preferredDate: '',
    preferredTime: 'Morning (10:00 AM - 01:00 PM)',
    fullName: '',
    phone: '',
  });

  const packages = [
    {
      id: 'Basic',
      name: 'Basic Inspection',
      price: 'PKR 3,999',
      recommended: false,
      checkpoints: '100+ Points',
      features: [
        'Outer Body & Paint Test (Visual)',
        'Engine & Transmission Basic Check',
        'Brake & Tire Depth Check',
        'Interior Controls & Electricals',
        'Digital PDF Report within 2 Hours',
      ],
    },
    {
      id: 'Standard',
      name: 'Standard Inspection',
      price: 'PKR 6,499',
      recommended: true,
      checkpoints: '150+ Points',
      features: [
        'Digital Paint Thickness Gauge Test',
        'OBD-II Computer Diagnostic Scan',
        'Engine & Gearbox Compression Test',
        'Suspension & Steering Check',
        'Road Test Drive Assessment',
        'Detailed Digital PDF Report + Photos',
      ],
    },
    {
      id: 'Premium',
      name: 'Comprehensive 200+ Point',
      price: 'PKR 9,999',
      recommended: false,
      checkpoints: '200+ Points',
      features: [
        'All Standard Inspection Checks',
        'Hybrid & EV High-Voltage Battery Scan',
        'Accident Frame & Structural Damage Test',
        'Auction Sheet Verification (Imported)',
        'Verified YourWheels Rating Badge',
        '1-on-1 Consultation with Senior Engineer',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 font-sans pb-16">
      
      {/* ------------------- HEADER ------------------- */}
      <header className="sticky top-0 z-50 bg-white border-b border-zinc-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="text-2xl font-black text-zinc-950">
            YOUR<span className="text-emerald-600">WHEELS</span>
          </a>
          <nav className="hidden lg:flex items-center gap-8 text-sm font-bold text-zinc-800">
            <a href="/cars" className="hover:text-emerald-600">Used Cars</a>
            <a href="#">New Cars</a>
            <a href="/inspection" className="text-emerald-600">Car Inspection</a>
            <a href="#">Auto Parts</a>
          </nav>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition">
            + Post an Ad
          </button>
        </div>
      </header>

      {/* ------------------- HERO BANNER ------------------- */}
      <section className="bg-zinc-950 text-white py-16 px-4 border-b border-zinc-800">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-emerald-500/20 text-emerald-400 font-bold text-xs px-3.5 py-1 rounded-full mb-4 border border-emerald-500/30">
            DOORSTEP CAR INSPECTION SERVICE
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
            Don't Buy a Used Car Without <span className="text-emerald-500">Inspecting It First</span>
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Our certified mechanics test over 200 checkpoints including body paint, engine diagnostic codes, frame integrity, and electricals right at the seller's doorstep.
          </p>

          <div className="flex flex-wrap justify-center gap-6 text-xs text-zinc-300 font-bold">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Doorstep Service in 15+ Cities
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Report Sent in 2 Hours
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              200+ Point Diagnostic
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- MAIN CONTAINER ------------------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* SECTION 1: PACKAGE TIERS */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">Select an Inspection Package</h2>
            <p className="text-zinc-600 text-sm mt-1">Transparent pricing with no hidden charges</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div 
                key={pkg.id}
                onClick={() => setSelectedTier(pkg.id)}
                className={`bg-white rounded-2xl border p-6 flex flex-col justify-between cursor-pointer transition relative ${
                  selectedTier === pkg.id 
                    ? 'border-emerald-600 ring-2 ring-emerald-600/20 shadow-xl' 
                    : 'border-zinc-200 hover:border-zinc-300 shadow-xs'
                }`}
              >
                {pkg.recommended && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[11px] font-black uppercase px-3 py-1 rounded-full shadow-sm">
                    Most Popular
                  </span>
                )}

                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-black text-lg text-zinc-950">{pkg.name}</h3>
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-md mt-1 inline-block">
                        {pkg.checkpoints}
                      </span>
                    </div>
                  </div>

                  <div className="text-3xl font-black text-zinc-950 mb-6">
                    {pkg.price}
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs font-semibold text-zinc-700">
                        <span className="text-emerald-600 font-bold">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  className={`w-full py-3 rounded-xl font-bold text-sm transition ${
                    selectedTier === pkg.id 
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20' 
                      : 'bg-zinc-100 text-zinc-800 hover:bg-zinc-200'
                  }`}
                >
                  {selectedTier === pkg.id ? 'Selected Package' : 'Choose Package'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: APPOINTMENT BOOKING FORM */}
        <div className="bg-white p-6 sm:p-10 rounded-2xl border border-zinc-200 shadow-lg max-w-4xl mx-auto">
          <div className="pb-6 border-b border-zinc-100 mb-6">
            <h2 className="text-2xl font-black text-zinc-950">
              Schedule Your Doorstep Inspection
            </h2>
            <p className="text-xs text-zinc-500 mt-1">
              Selected Plan: <span className="font-bold text-emerald-600">{selectedTier} Package</span>
            </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); alert('Inspection appointment booked! An agent will call you shortly.'); }} className="space-y-6">
            
            {/* CAR DETAILS */}
            <div>
              <h3 className="text-xs font-bold text-zinc-700 uppercase mb-3">1. Vehicle Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-500 mb-1">Make / Brand</label>
                  <input 
                    type="text" 
                    value={formData.carMake}
                    onChange={(e) => setFormData({ ...formData, carMake: e.target.value })}
                    placeholder="e.g. Toyota" 
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-500 mb-1">Model & Variant</label>
                  <input 
                    type="text" 
                    value={formData.carModel}
                    onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                    placeholder="e.g. Corolla Altis" 
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-500 mb-1">Model Year</label>
                  <input 
                    type="text" 
                    value={formData.carYear}
                    onChange={(e) => setFormData({ ...formData, carYear: e.target.value })}
                    placeholder="e.g. 2021" 
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" 
                  />
                </div>
              </div>
            </div>

            {/* LOCATION DETAILS */}
            <div>
              <h3 className="text-xs font-bold text-zinc-700 uppercase mb-3">2. Inspection Location</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-500 mb-1">City</label>
                  <select 
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option>Lahore</option>
                    <option>Karachi</option>
                    <option>Islamabad</option>
                    <option>Rawalpindi</option>
                    <option>Peshawar</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-zinc-500 mb-1">Seller Address / Area</label>
                  <input 
                    type="text" 
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="e.g. House #12, Block B, DHA Phase 5" 
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" 
                  />
                </div>
              </div>
            </div>

            {/* APPOINTMENT DATE & TIME */}
            <div>
              <h3 className="text-xs font-bold text-zinc-700 uppercase mb-3">3. Preferred Schedule</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-500 mb-1">Preferred Date</label>
                  <input 
                    type="date" 
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none text-zinc-800" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-500 mb-1">Time Slot</label>
                  <select 
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option>Morning (10:00 AM - 01:00 PM)</option>
                    <option>Afternoon (01:00 PM - 04:00 PM)</option>
                    <option>Evening (04:00 PM - 07:00 PM)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* CONTACT DETAILS */}
            <div>
              <h3 className="text-xs font-bold text-zinc-700 uppercase mb-3">4. Buyer Contact Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-500 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Your Name" 
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-500 mb-1">Mobile Phone</label>
                  <input 
                    type="text" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="03001234567" 
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" 
                  />
                </div>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-emerald-600/20 text-base"
            >
              Confirm & Book Inspection Appointment
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}