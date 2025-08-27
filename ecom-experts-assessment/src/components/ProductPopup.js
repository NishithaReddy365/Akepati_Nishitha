import React, { useEffect, useState } from 'react';

export default function ProductPopup({ product, onClose, onAddToCart }) {
  const [selected, setSelected] = useState({});
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!product) return;
    const init = {};
    Object.keys(product.variants || {}).forEach(key => {
      init[key] = product.variants[key][0];
    });
    setSelected(init);
    setQty(1);
  }, [product]);

  if (!product) return null;

  function handleAdd() {
    onAddToCart({ productId: product.id, title: product.title, price: product.price, selectedVariants: selected, qty });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl p-6 relative">
        {/* Close */}
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-black">✕</button>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Image */}
          <div className="flex-1">
            <img src={product.image} alt={product.title} className="w-full h-80 object-cover rounded-lg" />
          </div>

          {/* Details */}
          <div className="flex-1">
            <h2 className="text-2xl font-bold">{product.title}</h2>
            <p className="text-gray-600 mb-4">€{product.price}</p>

            {Object.keys(product.variants || {}).map(key => (
              <div key={key} className="mb-4">
                <p className="text-sm font-medium mb-1">{key}</p>
                <div className="flex gap-2 flex-wrap">
                  {product.variants[key].map(opt => (
                    <button
                      key={opt}
                      onClick={() => setSelected(prev => ({ ...prev, [key]: opt }))}
                      className={`px-3 py-1 border rounded-full text-sm ${
                        selected[key] === opt ? 'bg-black text-white border-black' : 'border-gray-300'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex items-center gap-3 mb-6">
              <label className="text-sm">Qty</label>
              <input
                type="number"
                min={1}
                value={qty}
                onChange={e => setQty(Number(e.target.value))}
                className="border rounded px-2 py-1 w-20"
              />
            </div>

            <button onClick={handleAdd} className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-800">
              ADD TO CART →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

