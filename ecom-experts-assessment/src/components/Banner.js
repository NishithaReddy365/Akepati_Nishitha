import React from 'react';

export default function Banner({ title, subtitle, cta, onDotClick }) {
  return (
    <section className="w-full bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="relative rounded-lg overflow-hidden shadow-md">
          {/* Banner image */}
          <div className="h-72 md:h-[420px] relative">
            <img
              src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1600&auto=format&fit=crop"
              alt="banner"
              className="object-cover w-full h-full"
            />

            {/* Clickable dots */}
            <button onClick={() => onDotClick(0)} className="absolute left-12 top-24 dot" aria-label="dot-0" />
            <button onClick={() => onDotClick(1)} className="absolute left-1/2 top-32 dot" aria-label="dot-1" />
            <button onClick={() => onDotClick(2)} className="absolute right-16 top-48 dot" aria-label="dot-2" />

            {/* Overlay text */}
            <div className="absolute top-6 left-6 flex items-center gap-3">
              <span className="px-3 py-1 border-2 border-red-500 text-xs md:text-sm font-medium text-red-600 bg-white">
                TISSO VISION
              </span>
              <span className="px-3 py-1 border-2 border-red-500 text-xs md:text-sm text-red-600 bg-white">
                {subtitle}
              </span>
              <button className="ml-4 bg-[#ffdf5b] px-3 py-1 text-sm font-medium rounded-sm">
                {cta} →
              </button>
            </div>
          </div>

          {/* Heading below */}
          <div className="p-6">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 border-2 border-red-500 inline-block px-4 py-2">
              {title}
            </h1>
            <p className="mt-2 text-gray-700 max-w-lg">
              Discover joy: your ultimate holiday gift destination. Explore a curated selection and find the perfect gifts.
            </p>
            <div className="mt-4">
              <button className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800">
                Shop Now →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

