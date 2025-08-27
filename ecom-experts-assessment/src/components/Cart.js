import React from 'react';

/*
Cart: simple list with totals and remove buttons
cartItems: array { productId, title, price, selectedVariants, qty }
onRemove(index) removes item
*/
export default function Cart({ cartItems, onRemove }) {
  const total = cartItems.reduce((s, it) => s + it.price * (it.qty || 1), 0);

  return (
    <aside className="mt-6 bg-white p-4 rounded-md shadow">
      <h4 className="font-semibold mb-2">Cart</h4>
      {cartItems.length === 0 ? <div className="text-gray-500">Your cart is empty</div> : (
        <div className="space-y-3">
          {cartItems.map((it, idx) => (
            <div key={idx} className="flex justify-between items-start">
              <div>
                <div className="font-medium">{it.title} × {it.qty}</div>
                <div className="text-xs text-gray-600">{it.selectedVariants ? Object.entries(it.selectedVariants).map(([k,v]) => `${k}: ${v}`).join(', ') : ''}</div>
              </div>
              <div>
                <div>€{(it.price * (it.qty || 1)).toFixed(2)}</div>
                <button onClick={() => onRemove(idx)} className="text-red-500 text-xs mt-1">Remove</button>
              </div>
            </div>
          ))}
          <div className="pt-2 border-t flex justify-between font-semibold">Total: <span>€{total.toFixed(2)}</span></div>
        </div>
      )}
    </aside>
  );
}
