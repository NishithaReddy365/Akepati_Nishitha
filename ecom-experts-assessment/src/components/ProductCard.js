import React from 'react';

export default function ProductCard({ product, onClick }) {
  return (
    <div
      onClick={() => onClick(product)}
      className="bg-white rounded-lg shadow hover:shadow-md transition cursor-pointer group"
    >
      <div className="relative">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-64 object-cover rounded-t-lg"
        />
        {/* Hover overlay + icon */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition" />
        <div className="absolute right-3 top-3 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow">
          <span className="text-base">+</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{product.title}</h3>
        <p className="text-gray-600">€{product.price}</p>
      </div>
    </div>
  );
}
