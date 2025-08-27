import React, { useState } from "react";

const ProductModal = ({ product, onClose, onAddToCart }) => {
  // Always declare hooks at the top
  const [selectedColor, setSelectedColor] = useState(
    product?.colors ? product.colors[0] : ""
  );
  const [selectedSize, setSelectedSize] = useState("");

  if (!product) return null; // safe to return AFTER hooks are defined

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-[400px] relative p-6">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black text-lg"
        >
          ✕
        </button>

        {/* Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover rounded-lg mb-4"
        />

        {/* Info */}
        <h2 className="text-xl font-semibold">{product.name}</h2>
        <p className="text-gray-700">{product.price}</p>
        <p className="text-sm text-gray-500 mt-2">{product.description}</p>

        {/* Color */}
        <div className="mt-4">
          <h4 className="font-medium mb-2">Color</h4>
          <div className="flex gap-2">
            {product.colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`border px-4 py-2 rounded-md ${
                  selectedColor === color ? "bg-black text-white" : "hover:bg-gray-100"
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        {/* Size */}
        <div className="mt-4">
          <h4 className="font-medium mb-2">Size</h4>
          <select
            className="w-full border px-3 py-2 rounded-md"
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
          >
            <option value="">Choose your size</option>
            {product.sizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        {/* Add to Cart */}
        <button
          onClick={() =>
            onAddToCart({ ...product, color: selectedColor, size: selectedSize })
          }
          className="w-full mt-6 bg-black text-white py-3 rounded-md hover:bg-gray-800"
        >
          ADD TO CART →
        </button>
      </div>
    </div>
  );
};

export default ProductModal;
