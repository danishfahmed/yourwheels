import React from 'react';

export default function Home() {
  // Mock data for Featured Cars (with MVP-ready badges)
  const featuredCars = [
    {
      id: 1,
      title: 'Honda Civic Oriel 1.8 i-VTEC',
      price: 'PKR 68.5 Lacs',
      location: 'Lahore',
      year: '2022',
      mileage: '32,000 km',
      fuel: 'Petrol',
      transmission: 'Automatic',
      image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=600&q=80',
      badge: 'Verified Seller',
      badgeColor: 'bg-emerald-600',
    },
    {
      id: 2,
      title: 'Toyota Corolla Altis Grande 1.8',
      price: 'PKR 61.0 Lacs',
      location: 'Karachi',
      year: '2021',
      mileage: '45,000 km',
      fuel: 'Petrol',
      transmission: 'Automatic',
      image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=600&q=80',
      badge: 'Featured',
      badgeColor: 'bg-zinc-900',
    },
    {
      id: 3,
      title: 'Suzuki Alto VXR 660cc',
      price: 'PKR 27.8 Lacs',
      location: 'Islamabad',
      year: '2023',
      mileage: '12,500 km',
      fuel: 'Petrol',
      transmission: 'Manual',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
      badge: 'Individual Seller',
      badgeColor: 'bg-zinc-700',
    },
    {
      id: 4,
      title: 'Haval H6 HEV 1.5T',
      price: 'PKR 1.18 Crore',
      location: 'Rawalpindi',
      year: '2024',
      mileage: '4,000 km',
      fuel: 'Hybrid',
      transmission: 'Automatic',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
      badge: 'Featured',
      badgeColor: 'bg-zinc-900',
    },
  ];

  const bodyTypes = [
    { name: 'Sedan', count: '14,200+ Cars', icon: '🚗' },
    { name: 'SUV / Crossover', count: '8,500+ Cars', icon: '🚙' },
    { name: 'Hatchback', count: '18,100+ Cars', icon: '🚘' },
    { name: 'Compact SUV', count: '3,400+ Cars', icon: '🏎️' },
    { name: 'Double Cabin / Pickup', count: '1,900+ Cars', icon: '🛻' },
    { name: 'Van / MPV', count: '2,100+ Cars', icon: '🚐' },
  ];

  const popularMakes = [
    { name: 'Toyota', logo: '🔴' },
    { name: 'Honda', logo: '⚪' },
    { name: 'Suzuki', logo: '🔵' },
    { name: 'Hyundai', logo: '🔷' },
    { name: 'Kia', logo: '🖤' },
    { name: 'MG', logo: '🟢' },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* ------------------- 1. TOP UTILITY BAR ------------------- */}
      <div className="bg-zinc-950 text-zinc-300 text-xs py-2 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              #1 Automotive Marketplace in Pakistan
            </span>
            <a href="#" className="hidden sm:inline hover:text-white transition">Download Mobile App</a>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-emerald-400 transition">Sign In</a>
            <span className="text-zinc-700">|</span>
            <a href="#" className="hover:text-emerald-400 transition">Register</a>
          </div>
        </div>
      </div>

      {/* ------------------- 2. MAIN HEADER ------------------- */}
      <header className="sticky top-0 z-50 bg-white border-b border-zinc-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <a href="/" className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950">
              YOUR<span className="text-emerald-600">WHEELS</span>
            </a>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-bold text-zinc-800">
            <a href="/cars" className="text-emerald-600">Used Cars</a>
            <a href="/cars" className="hover:text-emerald-600 transition">New Cars</a>
            <a href="#" className="hover:text-emerald-600 transition">Bikes</a>
            <a href="#" className="hover:text-emerald-600 transition">Auto Parts</a>
            <div className="flex items-center gap-1.5 opacity-60 cursor-not-allowed">
              <span>Services</span>
              <span className="bg-zinc-200 text-zinc-700 text-[10px] font-black px-1.5 py-0.5 rounded">COMING SOON</span>
            </div>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Disabled Coming Soon Button */}
            <div className="hidden sm:flex items-center gap-2 border border-zinc-200 bg-zinc-100 text-zinc-400 font-bold px-3.5 py-2 rounded-xl text-xs cursor-not-allowed">
              <span>Inspect Car</span>
              <span className="bg-amber-100 text-amber-800 text-[9px] font-black px-1.5 py-0.5 rounded uppercase">Soon</span>
            </div>

            <a href="/sell" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl transition shadow-md shadow-emerald-600/20 text-sm">
              + Post an Ad
            </a>
          </div>
        </div>
      </header>

      {/* ------------------- 3. HERO SEARCH SECTION ------------------- */}
      <section className="bg-gradient-to-b from-white via-emerald-50/20 to-zinc-50 py-12 sm:py-16 px-4 border-b border-zinc-200">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight mb-3">
            Find Used Cars in Pakistan
          </h1>
          <p className="text-zinc-600 text-base sm:text-lg mb-8">
            With thousands of verified cars, find the right ride at the right price.
          </p>

          {/* Search Box Container */}
          <div className="bg-white rounded-2xl shadow-xl shadow-zinc-200/60 border border-zinc-200 overflow-hidden text-left max-w-3xl mx-auto">
            
            {/* Search Type Tabs */}
            <div className="flex border-b border-zinc-200 bg-zinc-50">
              <button className="flex-1 py-3.5 text-center font-bold text-sm text-emerald-600 bg-white border-b-2 border-emerald-600">
                Used Cars
              </button>
              <button className="flex-1 py-3.5 text-center font-bold text-sm text-zinc-600 hover:text-zinc-950 transition">
                New Cars
              </button>
              <button className="flex-1 py-3.5 text-center font-bold text-sm text-zinc-600 hover:text-zinc-950 transition">
                Bikes
              </button>
            </div>

            {/* Inputs Grid */}
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-600 mb-1">CAR MAKE OR MODEL</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Honda Civic, Alto" 
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-900 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-600 mb-1">CITY</label>
                  <select className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-900 text-sm font-medium">
                    <option value="">All Cities</option>
                    <option value="karachi">Karachi</option>
                    <option value="lahore">Lahore</option>
                    <option value="islamabad">Islamabad</option>
                    <option value="rawalpindi">Rawalpindi</option>
                    <option value="peshawar">Peshawar</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-600 mb-1">PRICE RANGE</label>
                  <select className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-900 text-sm font-medium">
                    <option value="">Any Price</option>
                    <option value="under-20">Under 20 Lacs</option>
                    <option value="20-40">20 - 40 Lacs</option>
                    <option value="40-70">40 - 70 Lacs</option>
                    <option value="above-70">70+ Lacs</option>
                  </select>
                </div>
              </div>

              <a href="/cars" className="block w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl transition text-base shadow-lg shadow-emerald-600/20">
                Search Cars
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- 4. BROWSE BY BODY TYPE ------------------- */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-zinc-200">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-black text-zinc-950">Browse by Body Type</h2>
            <p className="text-zinc-600 text-sm">Find vehicles tailored to your lifestyle</p>
          </div>
          <a href="/cars" className="text-emerald-600 font-bold text-sm hover:underline">View All Category →</a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {bodyTypes.map((type, index) => (
            <a 
              key={index} 
              href="/cars"
              className="bg-white p-5 rounded-2xl border border-zinc-200 hover:border-emerald-500 hover:shadow-md transition text-center cursor-pointer group block"
            >
              <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">{type.icon}</div>
              <h3 className="font-bold text-zinc-900 text-sm">{type.name}</h3>
              <p className="text-xs text-zinc-500 mt-1">{type.count}</p>
            </a>
          ))}
        </div>
      </section>

      {/* ------------------- 5. SERVICE BANNER (WITH COMING SOON OVERLAY) ------------------- */}
      <section className="py-12 bg-zinc-950 text-white border-b border-zinc-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-amber-500/20 text-amber-400 font-black text-xs px-3 py-1 rounded-full border border-amber-500/30">
                  ⚡ LAUNCHING SOON
                </span>
                <span className="text-zinc-400 text-xs font-bold">YourWheels Services</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
                200+ Point Doorstep Inspection & Managed Sales
              </h2>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                We are building Pakistan's most trusted car inspection service and managed sales concierge. Get notified as soon as we go live in your city!
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <button disabled className="bg-zinc-800 text-zinc-400 font-bold px-6 py-3 rounded-xl cursor-not-allowed flex items-center gap-2 border border-zinc-700">
                  <span>Book Inspection</span>
                  <span className="bg-amber-500/20 text-amber-400 text-[10px] px-2 py-0.5 rounded font-black">COMING SOON</span>
                </button>
                <button disabled className="border border-zinc-800 text-zinc-500 font-bold px-6 py-3 rounded-xl cursor-not-allowed text-xs">
                  Sell It For Me (Soon)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 opacity-75">
              <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
                <div className="text-amber-400 font-black text-3xl mb-1">200+</div>
                <div className="font-bold text-sm text-zinc-200">Checkpoints</div>
                <p className="text-xs text-zinc-500 mt-1">Engine, Transmission, Frame & Paint test.</p>
              </div>
              <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
                <div className="text-amber-400 font-black text-3xl mb-1">Doorstep</div>
                <div className="font-bold text-sm text-zinc-200">Service</div>
                <p className="text-xs text-zinc-500 mt-1">Inspector comes to seller location.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- 6. FEATURED CAR LISTINGS GRID ------------------- */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-zinc-200">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-black text-zinc-950">Featured Used Cars</h2>
            <p className="text-zinc-600 text-sm">Hand-picked verified cars across Pakistan</p>
          </div>
          <a href="/cars" className="text-emerald-600 font-bold text-sm hover:underline">View All Cars →</a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCars.map((car) => (
            <a 
              key={car.id} 
              href="/cars/1"
              className="bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-xl transition group flex flex-col block"
            >
              {/* Image Container */}
              <div className="relative h-48 bg-zinc-100 overflow-hidden">
                <img 
                  src={car.image} 
                  alt={car.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className={`absolute top-3 left-3 ${car.badgeColor} text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-sm`}>
                  {car.badge}
                </span>
              </div>

              {/* Card Details */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-zinc-950 text-base line-clamp-1 group-hover:text-emerald-600 transition">
                    {car.title}
                  </h3>
                  <div className="text-emerald-600 font-extrabold text-lg my-1">
                    {car.price}
                  </div>
                  <div className="text-xs font-medium text-zinc-500 mb-3">
                    📍 {car.location}
                  </div>
                </div>

                {/* Specs Pill List */}
                <div className="pt-3 border-t border-zinc-100 grid grid-cols-2 gap-2 text-xs text-zinc-600">
                  <div className="bg-zinc-50 px-2.5 py-1.5 rounded-lg border border-zinc-100 font-medium">
                    📅 {car.year}
                  </div>
                  <div className="bg-zinc-50 px-2.5 py-1.5 rounded-lg border border-zinc-100 font-medium">
                    🛣️ {car.mileage}
                  </div>
                  <div className="bg-zinc-50 px-2.5 py-1.5 rounded-lg border border-zinc-100 font-medium">
                    ⛽ {car.fuel}
                  </div>
                  <div className="bg-zinc-50 px-2.5 py-1.5 rounded-lg border border-zinc-100 font-medium">
                    ⚙️ {car.transmission}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ------------------- 7. POPULAR MAKES / BRANDS ------------------- */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-zinc-200">
        <h2 className="text-2xl font-black text-zinc-950 mb-6">Popular Car Brands</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {popularMakes.map((make, index) => (
            <a key={index} href="/cars" className="bg-white border border-zinc-200 hover:border-emerald-500 p-4 rounded-xl flex items-center justify-center gap-3 cursor-pointer hover:shadow-sm transition">
              <span className="text-2xl">{make.logo}</span>
              <span className="font-bold text-zinc-900 text-sm">{make.name}</span>
            </a>
          ))}
        </div>
      </section>

      {/* ------------------- 8. FOOTER ------------------- */}
      <footer className="bg-zinc-950 text-zinc-400 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-zinc-800">
            
            {/* Col 1: Brand Info */}
            <div className="lg:col-span-2">
              <a href="/" className="text-2xl font-black tracking-tight text-white mb-4 block">
                YOUR<span className="text-emerald-500">WHEELS</span>
              </a>
              <p className="text-sm text-zinc-400 max-w-sm mb-6 leading-relaxed">
                YourWheels is Pakistan's premier online automotive portal. Buy and sell verified cars, bikes, and auto parts with ease.
              </p>
            </div>

            {/* Col 2: Cars by City */}
            <div>
              <h4 className="text-white font-bold text-sm mb-4">Cars by City</h4>
              <ul className="space-y-2.5 text-xs text-zinc-400">
                <li><a href="/cars" className="hover:text-emerald-400 transition">Cars in Karachi</a></li>
                <li><a href="/cars" className="hover:text-emerald-400 transition">Cars in Lahore</a></li>
                <li><a href="/cars" className="hover:text-emerald-400 transition">Cars in Islamabad</a></li>
                <li><a href="/cars" className="hover:text-emerald-400 transition">Cars in Rawalpindi</a></li>
                <li><a href="/cars" className="hover:text-emerald-400 transition">Cars in Peshawar</a></li>
              </ul>
            </div>

            {/* Col 3: Cars by Make */}
            <div>
              <h4 className="text-white font-bold text-sm mb-4">Cars by Make</h4>
              <ul className="space-y-2.5 text-xs text-zinc-400">
                <li><a href="/cars" className="hover:text-emerald-400 transition">Toyota Cars for Sale</a></li>
                <li><a href="/cars" className="hover:text-emerald-400 transition">Honda Cars for Sale</a></li>
                <li><a href="/cars" className="hover:text-emerald-400 transition">Suzuki Cars for Sale</a></li>
                <li><a href="/cars" className="hover:text-emerald-400 transition">Hyundai Cars for Sale</a></li>
                <li><a href="/cars" className="hover:text-emerald-400 transition">Kia Cars for Sale</a></li>
              </ul>
            </div>

            {/* Col 4: Services (With Coming Soon Tags) */}
            <div>
              <h4 className="text-white font-bold text-sm mb-4">Upcoming Services</h4>
              <ul className="space-y-2.5 text-xs text-zinc-500">
                <li className="flex items-center justify-between">
                  <span>Car Inspection</span>
                  <span className="text-[9px] bg-zinc-800 text-amber-400 px-1.5 py-0.5 rounded font-bold">SOON</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Sell It For Me</span>
                  <span className="text-[9px] bg-zinc-800 text-amber-400 px-1.5 py-0.5 rounded font-bold">SOON</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Price Calculator</span>
                  <span className="text-[9px] bg-zinc-800 text-amber-400 px-1.5 py-0.5 rounded font-bold">SOON</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Auction Verification</span>
                  <span className="text-[9px] bg-zinc-800 text-amber-400 px-1.5 py-0.5 rounded font-bold">SOON</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-zinc-500">
            <p>© {new Date().getFullYear()} YourWheels (Pvt) Ltd. All Rights Reserved.</p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-400">Terms of Service</a>
              <a href="#" className="hover:text-zinc-400">Contact Us</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}