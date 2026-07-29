'use client';

import React, { useState, useEffect } from 'react';

interface CarImage {
  id: string;
  url: string;
}

interface User {
  name: string;
  phone: string;
}

interface CarListing {
  id: string;
  title: string;
  price: number;
  city: string;
  make: string;
  model: string;
  year: number;
  variant?: string;
  mileage: number;
  transmission: string;
  fuelType: string;
  registeredIn: string;
  exteriorColor: string;
  description: string;
  features: string[];
  isFeatured: boolean;
  isInspected: boolean;
  images: CarImage[];
  user: User;
  createdAt: string;
}

export default function CarsPage() {
  const [listings, setListings] = useState<CarListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedMake, setSelectedMake] = useState('All');

  // Fetch car listings from Neon PostgreSQL API
  useEffect(() => {
    async function fetchCars() {
      try {
        const response = await fetch('/api/cars');
        if (response.ok) {
          const data = await response.json();
          setListings(data);
        } else {
          console.error('Failed to fetch car listings');
        }
      } catch (error) {
        console.error('Error fetching cars:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchCars();
  }, []);

  // Filter listings based on user search and dropdown selections
  const filteredListings = listings.filter((car) => {
    const matchesSearch =
      car.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.make.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCity = selectedCity === 'All' || car.city === selectedCity;
    const matchesMake = selectedMake === 'All' || car.make === selectedMake;

    return matchesSearch && matchesCity && matchesMake;
  });

  // Helper to format price into PKR Lacs / Crores or comma separated
  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `PKR ${(price / 10000000).toFixed(2)} Crore`;
    } else if (price >= 100000) {
      return `PKR ${(price / 100000).toFixed(2)} Lacs`;
    }
    return `PKR ${price.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 font-sans pb-16">
      {/* ---------------- HEADER ---------------- */}
      <header className="sticky top-0 z-50 bg-white border-b border-zinc-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="text-2xl font-black text-zinc-950">
            YOUR<span className="text-emerald-600">WHEELS</span>
          </a>
          <div className="flex items-center gap-4">
            <a
              href="/inspection"
              className="hidden sm:inline-block text-xs font-bold text-zinc-700 hover:text-emerald-600 transition"
            >
              Book Inspection
            </a>
            <a
              href="/sell"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition shadow-md shadow-emerald-600/20"
            >
              + Post an Ad
            </a>
          </div>
        </div>
      </header>

      {/* ---------------- MAIN CONTAINER ---------------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TOP BANNER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-zinc-950">
              Browse Used Cars in <span className="text-emerald-600">Pakistan</span>
            </h1>
            <p className="text-zinc-600 text-sm mt-1">
              Explore verified used car listings backed by Neon PostgreSQL.
            </p>
          </div>
          <a
            href="/sell"
            className="self-start md:self-auto bg-zinc-900 hover:bg-zinc-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition"
          >
            Sell Your Car
          </a>
        </div>

        {/* SEARCH & FILTERS BAR */}
        <div className="bg-white p-4 rounded-2xl border border-zinc-200 shadow-xs mb-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Search Keywords</label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Toyota, Corolla, Civic..."
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">City</label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="All">All Cities</option>
              <option value="Lahore">Lahore</option>
              <option value="Karachi">Karachi</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Rawalpindi">Rawalpindi</option>
              <option value="Peshawar">Peshawar</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Make / Brand</label>
            <select
              value={selectedMake}
              onChange={(e) => setSelectedMake(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="All">All Makes</option>
              <option value="Toyota">Toyota</option>
              <option value="Honda">Honda</option>
              <option value="Suzuki">Suzuki</option>
              <option value="Hyundai">Hyundai</option>
              <option value="Kia">Kia</option>
            </select>
          </div>
        </div>

        {/* CAR LISTINGS GRID */}
        {loading ? (
          /* Loading Skeletons */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="bg-white rounded-2xl border border-zinc-200 overflow-hidden p-4 animate-pulse">
                <div className="w-full h-48 bg-zinc-200 rounded-xl mb-4"></div>
                <div className="h-5 bg-zinc-200 rounded-md w-3/4 mb-2"></div>
                <div className="h-4 bg-zinc-200 rounded-md w-1/2 mb-4"></div>
                <div className="h-8 bg-zinc-200 rounded-xl"></div>
              </div>
            ))}
          </div>
        ) : filteredListings.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-2xl border border-zinc-200 p-12 text-center my-8">
            <div className="text-5xl mb-4">🚗</div>
            <h3 className="text-xl font-black text-zinc-900 mb-2">No Car Ads Found</h3>
            <p className="text-zinc-600 text-sm max-w-md mx-auto mb-6">
              There are no car listings matching your filters yet. Be the first to post an ad!
            </p>
            <a
              href="/sell"
              className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl text-sm transition shadow-md shadow-emerald-600/20"
            >
              Post Your Car Ad Now
            </a>
          </div>
        ) : (
          /* Live Database Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((car) => {
              const coverImage =
                car.images && car.images.length > 0
                  ? car.images[0].url
                  : 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=600&q=80';

              return (
                <div
                  key={car.id}
                  className="bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:border-emerald-500 hover:shadow-lg transition-all duration-200 flex flex-col group"
                >
                  {/* Card Header / Image */}
                  <div className="relative h-48 w-full bg-zinc-100 overflow-hidden">
                    <img
                      src={coverImage}
                      alt={car.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {car.city}
                    </span>
                    {car.isInspected && (
                      <span className="absolute top-3 right-3 bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                        Verified Inspected
                      </span>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xl font-black text-emerald-600 mb-1">
                        {formatPrice(car.price)}
                      </div>
                      <h2 className="text-base font-bold text-zinc-900 line-clamp-1 group-hover:text-emerald-600 transition">
                        {car.title}
                      </h2>

                      {/* Key Specs */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 font-medium mt-3 pb-3 border-b border-zinc-100">
                        <span className="bg-zinc-100 text-zinc-700 px-2 py-1 rounded-md font-bold">
                          {car.year}
                        </span>
                        <span>•</span>
                        <span>{car.mileage.toLocaleString()} km</span>
                        <span>•</span>
                        <span>{car.fuelType || 'Petrol'}</span>
                        <span>•</span>
                        <span>{car.transmission || 'Automatic'}</span>
                      </div>
                    </div>

                    {/* Footer / CTA Buttons */}
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <a
                        href={`/cars/${car.id}`}
                        className="flex-1 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 text-center font-bold py-2.5 rounded-xl text-xs transition"
                      >
                        View Details
                      </a>
                      <a
                        href={`https://wa.me/92${car.user?.phone?.replace(/^0/, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center gap-1 shadow-xs"
                      >
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}