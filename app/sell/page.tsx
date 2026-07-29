'use client';

import React, { useState } from 'react';

export default function PostAdPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=600&q=80',
  ]);

  // Form selections state
  const [formData, setFormData] = useState({
    city: 'Lahore',
    make: 'Toyota',
    model: 'Corolla',
    year: '2021',
    variant: 'Altis Grande 1.8 Automatic',
    registeredIn: 'Lahore',
    exteriorColor: 'White',
    mileage: '45000',
    price: '6100000',
    description: '',
    sellerName: 'Muhammad Ali',
    phone: '03001234567',
  });

  const availableFeatures = [
    'ABS Brakes', 'Airbags', 'Air Conditioning', 'Alloy Rims',
    'Cruise Control', 'Keyless Entry', 'Navigation System', 'Power Steering',
    'Power Windows', 'Rear Camera', 'Sunroof', 'Leather Seats'
  ];

  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'ABS Brakes', 'Airbags', 'Air Conditioning', 'Alloy Rims', 'Sunroof'
  ]);

  const toggleFeature = (feat: string) => {
    if (selectedFeatures.includes(feat)) {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== feat));
    } else {
      setSelectedFeatures([...selectedFeatures, feat]);
    }
  };

  // Mock file upload handler
  const handleAddSamplePhoto = () => {
    const samplePhotos = [
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
    ];
    if (images.length < 6) {
      setImages([...images, samplePhotos[images.length % samplePhotos.length]]);
    }
  };

  const removePhoto = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  // API Submission Handler
  const handleSubmitAd = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/cars', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: `${formData.make} ${formData.model} ${formData.variant} ${formData.year}`.trim(),
          price: formData.price,
          city: formData.city,
          make: formData.make,
          model: formData.model,
          year: formData.year,
          variant: formData.variant,
          mileage: formData.mileage,
          registeredIn: formData.registeredIn,
          exteriorColor: formData.exteriorColor,
          description: formData.description,
          features: selectedFeatures,
          sellerName: formData.sellerName,
          phone: formData.phone,
          images: images,
        }),
      });

      if (response.ok) {
        alert('Success! Your car ad is now saved in the database!');
        window.location.href = '/cars';
      } else {
        const errorData = await response.json();
        alert(errorData.error || 'Failed to post ad. Please check your form fields.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Something went wrong submitting your ad to the server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 font-sans pb-16">
      
      {/* ------------------- HEADER ------------------- */}
      <header className="sticky top-0 z-50 bg-white border-b border-zinc-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="text-2xl font-black text-zinc-950">
            YOUR<span className="text-emerald-600">WHEELS</span>
          </a>
          <span className="text-xs font-bold bg-zinc-100 text-zinc-700 px-3 py-1.5 rounded-full">
            Sell Your Car Free
          </span>
        </div>
      </header>

      {/* ------------------- MAIN CONTAINER ------------------- */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* PAGE TITLE */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-zinc-950">
            Post Your Car Ad on <span className="text-emerald-600">YourWheels</span>
          </h1>
          <p className="text-zinc-600 text-sm mt-2">
            Reach thousands of verified buyers in Pakistan within minutes.
          </p>
        </div>

        {/* STEP PROGRESS TRACKER */}
        <div className="bg-white p-4 rounded-2xl border border-zinc-200 shadow-xs mb-8">
          <div className="flex justify-between items-center text-xs font-bold text-zinc-600 px-2 sm:px-6">
            <div className={`flex items-center gap-2 ${currentStep >= 1 ? 'text-emerald-600' : ''}`}>
              <span className={`w-7 h-7 rounded-full flex items-center justify-center font-black ${currentStep >= 1 ? 'bg-emerald-600 text-white' : 'bg-zinc-200 text-zinc-600'}`}>1</span>
              <span className="hidden sm:inline">Vehicle Info</span>
            </div>
            <div className="h-0.5 flex-1 bg-zinc-200 mx-3">
              <div className={`h-0.5 bg-emerald-600 transition-all ${currentStep >= 2 ? 'w-full' : 'w-0'}`}></div>
            </div>
            <div className={`flex items-center gap-2 ${currentStep >= 2 ? 'text-emerald-600' : ''}`}>
              <span className={`w-7 h-7 rounded-full flex items-center justify-center font-black ${currentStep >= 2 ? 'bg-emerald-600 text-white' : 'bg-zinc-200 text-zinc-600'}`}>2</span>
              <span className="hidden sm:inline">Photos & Specs</span>
            </div>
            <div className="h-0.5 flex-1 bg-zinc-200 mx-3">
              <div className={`h-0.5 bg-emerald-600 transition-all ${currentStep >= 3 ? 'w-full' : 'w-0'}`}></div>
            </div>
            <div className={`flex items-center gap-2 ${currentStep >= 3 ? 'text-emerald-600' : ''}`}>
              <span className={`w-7 h-7 rounded-full flex items-center justify-center font-black ${currentStep >= 3 ? 'bg-emerald-600 text-white' : 'bg-zinc-200 text-zinc-600'}`}>3</span>
              <span className="hidden sm:inline">Price & Contact</span>
            </div>
          </div>
        </div>

        {/* FORM CONTAINER */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200 shadow-sm">
          
          {/* ================= STEP 1: VEHICLE TAXONOMY ================= */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-black text-zinc-950 pb-3 border-b border-zinc-100">
                Step 1: Vehicle Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">City</label>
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

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Make / Brand</label>
                  <select 
                    value={formData.make}
                    onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option>Toyota</option>
                    <option>Honda</option>
                    <option>Suzuki</option>
                    <option>Hyundai</option>
                    <option>Kia</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Model</label>
                  <select 
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option>Corolla</option>
                    <option>Yaris</option>
                    <option>Fortuner</option>
                    <option>Civic</option>
                    <option>Alto</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Year</label>
                  <select 
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option>2026</option>
                    <option>2025</option>
                    <option>2024</option>
                    <option>2023</option>
                    <option>2022</option>
                    <option>2021</option>
                    <option>2020</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Variant</label>
                  <input 
                    type="text" 
                    value={formData.variant}
                    onChange={(e) => setFormData({ ...formData, variant: e.target.value })}
                    placeholder="e.g. Altis Grande 1.8 Automatic"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Registered City</label>
                  <select 
                    value={formData.registeredIn}
                    onChange={(e) => setFormData({ ...formData, registeredIn: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option>Lahore</option>
                    <option>Karachi</option>
                    <option>Islamabad</option>
                    <option>Un-Registered</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Exterior Color</label>
                  <input 
                    type="text" 
                    value={formData.exteriorColor}
                    onChange={(e) => setFormData({ ...formData, exteriorColor: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" 
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button 
                  onClick={() => setCurrentStep(2)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3 rounded-xl transition shadow-md shadow-emerald-600/20 text-sm"
                >
                  Continue to Step 2 →
                </button>
              </div>
            </div>
          )}

          {/* ================= STEP 2: PHOTOS & FEATURES ================= */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-black text-zinc-950 pb-3 border-b border-zinc-100">
                Step 2: Upload Photos & Select Features
              </h2>

              {/* IMAGE DROPZONE */}
              <div>
                <label className="block text-xs font-bold text-zinc-700 uppercase mb-2">
                  Upload Car Photos (Max 6)
                </label>
                
                {/* Dropzone Area */}
                <div 
                  onClick={handleAddSamplePhoto}
                  className="border-2 border-dashed border-zinc-300 hover:border-emerald-500 bg-zinc-50 hover:bg-emerald-50/30 p-8 rounded-2xl text-center cursor-pointer transition"
                >
                  <div className="text-4xl mb-2">📸</div>
                  <div className="font-bold text-zinc-900 text-sm">Click to add car photos</div>
                  <p className="text-xs text-zinc-500 mt-1">Supports JPG, PNG up to 10MB each</p>
                </div>

                {/* Photo Previews */}
                {images.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-4">
                    {images.map((img, index) => (
                      <div key={index} className="relative h-24 rounded-xl overflow-hidden border border-zinc-200 group">
                        <img src={img} alt={`Upload ${index}`} className="w-full h-full object-cover" />
                        <button 
                          onClick={() => removePhoto(index)}
                          className="absolute top-1 right-1 bg-zinc-950/80 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold hover:bg-red-600 transition"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* FEATURES CHECKBOX GRID */}
              <div>
                <label className="block text-xs font-bold text-zinc-700 uppercase mb-3">Features & Options</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {availableFeatures.map((feat, i) => (
                    <label 
                      key={i} 
                      onClick={() => toggleFeature(feat)}
                      className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition flex items-center justify-between ${
                        selectedFeatures.includes(feat) 
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900' 
                          : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300'
                      }`}
                    >
                      <span>{feat}</span>
                      {selectedFeatures.includes(feat) && <span className="text-emerald-600">✓</span>}
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button 
                  onClick={() => setCurrentStep(1)}
                  className="border border-zinc-300 hover:border-zinc-950 text-zinc-900 font-bold px-6 py-3 rounded-xl text-sm transition"
                >
                  ← Back
                </button>
                <button 
                  onClick={() => setCurrentStep(3)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3 rounded-xl transition shadow-md shadow-emerald-600/20 text-sm"
                >
                  Continue to Step 3 →
                </button>
              </div>
            </div>
          )}

          {/* ================= STEP 3: PRICE, DESCRIPTION & CONTACT ================= */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-black text-zinc-950 pb-3 border-b border-zinc-100">
                Step 3: Pricing & Contact Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Demand Price (PKR)</label>
                  <input 
                    type="number" 
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="e.g. 6100000"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" 
                  />
                  <span className="text-xs text-emerald-600 font-bold mt-1 block">
                    ~ PKR {(Number(formData.price || 0) / 100000).toFixed(1)} Lacs
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Current Mileage (km)</label>
                  <input 
                    type="number" 
                    value={formData.mileage}
                    onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
                    placeholder="e.g. 45000"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Ad Description</label>
                <textarea 
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe your car's condition, maintenance history, and modifications..."
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Seller Name</label>
                  <input 
                    type="text" 
                    value={formData.sellerName}
                    onChange={(e) => setFormData({ ...formData, sellerName: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Mobile Phone Number</label>
                  <input 
                    type="text" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" 
                  />
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button 
                  disabled={isSubmitting}
                  onClick={() => setCurrentStep(2)}
                  className="border border-zinc-300 hover:border-zinc-950 text-zinc-900 font-bold px-6 py-3 rounded-xl text-sm transition disabled:opacity-50"
                >
                  ← Back
                </button>
                <button 
                  disabled={isSubmitting}
                  onClick={handleSubmitAd}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3.5 rounded-xl transition shadow-lg shadow-emerald-600/30 text-base disabled:opacity-50 flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      <span>Saving Ad...</span>
                    </>
                  ) : (
                    'Publish Ad Now'
                  )}
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}