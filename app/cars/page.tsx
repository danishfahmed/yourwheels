import React from 'react';

export default function CarsPage() {
  const listings = [
    {
      id: 1,
      title: 'Honda Civic Oriel 1.8 i-VTEC 2022',
      price: 'PKR 68.5 Lacs',
      city: 'Lahore',
      area: 'DHA Phase 5',
      year: '2022',
      mileage: '32,000 km',
      fuel: 'Petrol',
      engine: '1800 cc',
      transmission: 'Automatic',
      updated: 'Updated 2 hours ago',
      sellerType: 'Verified Seller',
      image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=600&q=80',
      isInspected: true,
      score: '9.1/10',
    },
    {
      id: 2,
      title: 'Toyota Corolla Altis Grande 1.8 2021',
      price: 'PKR 61.0 Lacs',
      city: 'Karachi',
      area: 'PECHS',
      year: '2021',
      mileage: '45,000 km',
      fuel: 'Petrol',
      engine: '1800 cc',
      transmission: 'Automatic',
      updated: 'Updated 5 hours ago',
      sellerType: 'Individual',
      image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=600&q=80',
      isInspected: false,
    },
    {
      id: 3,
      title: 'Suzuki Alto VXR 660cc 2023',
      price: 'PKR 27.8 Lacs',
      city: 'Islamabad',
      area: 'F-11',
      year: '2023',
      mileage: '12,500 km',
      fuel: 'Petrol',
      engine: '660 cc',
      transmission: 'Manual',
      updated: 'Updated 1 day ago',
      sellerType: 'Managed by YourWheels',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
      isInspected: true,
      score: '8.8/10',
    },
    {
      id: 4,
      title: 'Kia Sportage AWD 2022',
      price: 'PKR 74.0 Lacs',
      city: 'Rawalpindi',
      area: 'Saddar',
      year: '2022',
      mileage: '28,000 km',
      fuel: 'Petrol',
      engine: '2000 cc',
      transmission: 'Automatic',
      updated: 'Updated 3 days ago',
      sellerType: 'Verified Seller',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
      isInspected: true,
      score: '9.4/10',
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 font-sans">
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-zinc-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="text-2xl font-black text-zinc-950">
            YOUR<span className="text-emerald-600">WHEELS</span>
          </a>
          <nav className="hidden lg:flex items-center gap-8 text-sm font-bold text-zinc-800">
            <a href="/cars" className="text-emerald-600">Used Cars</a>
            <a href="#">New Cars</a>
            <a href="#">Bikes</a>
            <a href="#">Auto Parts</a>
          </nav>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition">
            + Post an Ad
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Breadcrumb */}
        <div className="text-xs text-zinc-500 mb-4 flex items-center gap-2">
          <a href="/" className="hover:underline">Home</a>
          <span>/</span>
          <a href="/cars" className="hover:underline">Used Cars</a>
          <span>/</span>
          <span className="text-zinc-900 font-semibold">Cars for Sale in Pakistan</span>
        </div>

        {/* Search Title Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-zinc-200 gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-950">
              Used Cars for Sale in Pakistan
            </h1>
            <p className="text-xs text-zinc-500 mt-1">Showing 1 - 20 of 4,250 results</p>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 text-sm font-semibold">
            <span className="text-zinc-600">Sort By:</span>
            <select className="bg-white border border-zinc-300 rounded-xl px-3 py-2 text-zinc-900 font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500">
              <option>Updated Date: Recent First</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Model Year: Newest First</option>
              <option>Mileage: Lowest First</option>
            </select>
          </div>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-6">
          
          {/* LEFT SIDEBAR: FILTERS */}
          <div className="lg:col-span-1 space-y-6 bg-white p-5 rounded-2xl border border-zinc-200 shadow-xs h-fit">
            <div className="flex justify-between items-center pb-4 border-b border-zinc-200">
              <h2 className="font-black text-base text-zinc-950">Filter Search</h2>
              <button className="text-xs text-emerald-600 font-bold hover:underline">Reset All</button>
            </div>

            {/* Filter: City */}
            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-2">City</label>
              <select className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-2.5 text-sm font-medium">
                <option>All Cities</option>
                <option>Lahore</option>
                <option>Karachi</option>
                <option>Islamabad</option>
                <option>Rawalpindi</option>
                <option>Peshawar</option>
              </select>
            </div>

            {/* Filter: Make & Model */}
            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-2">Make / Brand</label>
              <select className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-2.5 text-sm font-medium">
                <option>All Makes</option>
                <option>Honda</option>
                <option>Toyota</option>
                <option>Suzuki</option>
                <option>Hyundai</option>
                <option>Kia</option>
              </select>
            </div>

            {/* Filter: Price Range */}
            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-2">Price Range (PKR)</label>
              <div className="grid grid-cols-2 gap-2">
                <input type="text" placeholder="Min Lacs" className="bg-zinc-50 border border-zinc-200 rounded-xl p-2.5 text-xs font-medium" />
                <input type="text" placeholder="Max Lacs" className="bg-zinc-50 border border-zinc-200 rounded-xl p-2.5 text-xs font-medium" />
              </div>
            </div>

            {/* Filter: Year */}
            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-2">Year</label>
              <div className="grid grid-cols-2 gap-2">
                <input type="text" placeholder="From 2010" className="bg-zinc-50 border border-zinc-200 rounded-xl p-2.5 text-xs font-medium" />
                <input type="text" placeholder="To 2026" className="bg-zinc-50 border border-zinc-200 rounded-xl p-2.5 text-xs font-medium" />
              </div>
            </div>

            {/* Filter: Transmission */}
            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-2">Transmission</label>
              <div className="space-y-2 text-sm font-medium">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500" /> Automatic
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500" /> Manual
                </label>
              </div>
            </div>

            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-sm transition">
              Apply Filters
            </button>
          </div>

          {/* RIGHT SIDE: LISTINGS LIST */}
          <div className="lg:col-span-3 space-y-4">
            {listings.map((car) => (
              <div 
                key={car.id} 
                className="bg-white rounded-2xl border border-zinc-200 p-4 hover:border-emerald-500 hover:shadow-md transition flex flex-col sm:flex-row gap-5"
              >
                {/* Car Image */}
                <div className="sm:w-64 h-48 sm:h-auto bg-zinc-100 rounded-xl overflow-hidden relative shrink-0">
                  <img src={car.image} alt={car.title} className="w-full h-full object-cover" />
                  {car.isInspected && (
                    <span className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                      Inspected {car.score}
                    </span>
                  )}
                </div>

                {/* Listing Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-extrabold text-lg text-zinc-950 hover:text-emerald-600 cursor-pointer transition">
                        {car.title}
                      </h3>
                      <div className="text-emerald-600 font-black text-xl whitespace-nowrap">
                        {car.price}
                      </div>
                    </div>

                    <p className="text-xs text-zinc-500 font-medium mt-1">
                      📍 {car.area}, {car.city}
                    </p>

                    {/* Specs Pills */}
                    <div className="flex flex-wrap gap-2 my-4">
                      <span className="bg-zinc-100 text-zinc-700 text-xs font-semibold px-2.5 py-1 rounded-lg">
                        📅 {car.year}
                      </span>
                      <span className="bg-zinc-100 text-zinc-700 text-xs font-semibold px-2.5 py-1 rounded-lg">
                        🛣️ {car.mileage}
                      </span>
                      <span className="bg-zinc-100 text-zinc-700 text-xs font-semibold px-2.5 py-1 rounded-lg">
                        ⛽ {car.fuel}
                      </span>
                      <span className="bg-zinc-100 text-zinc-700 text-xs font-semibold px-2.5 py-1 rounded-lg">
                        ⚙️ {car.transmission}
                      </span>
                      <span className="bg-zinc-100 text-zinc-700 text-xs font-semibold px-2.5 py-1 rounded-lg">
                        🔧 {car.engine}
                      </span>
                    </div>
                  </div>

                  {/* Footer & Actions */}
                  <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs">
                    <span className="text-zinc-400 font-medium">{car.updated}</span>
                    <div className="flex gap-2">
                      <button className="border border-zinc-300 hover:border-zinc-950 text-zinc-900 font-bold px-4 py-2 rounded-xl transition">
                        Show Phone
                      </button>
                      <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl transition shadow-xs">
                        WhatsApp Seller
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}