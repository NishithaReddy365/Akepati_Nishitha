import React, { useState, useMemo } from 'react';
import productsList from './data/products';
import Banner from './components/Banner';
import Grid from './components/Grid';
import ProductPopup from './components/ProductPopup';
import Customizer from './components/Customizer';
import Cart from './components/Cart';

export default function App() {
  // banner editable content
  const [banner, setBanner] = useState({
    title: 'The Gift Guide',
    subtitle: 'Find the ideal gift for your loved ones.',
    cta: 'Choose Gift'
  });

  // grid selection (IDs)
  const [selectedIds, setSelectedIds] = useState(productsList.map(p => p.id)); // default all 6

  // popup product
  const [popupProduct, setPopupProduct] = useState(null);

  // cart items
  const [cart, setCart] = useState([]);

  // For visible grid products derive from selectedIds
  const gridProducts = useMemo(() => {
    return productsList.filter(p => selectedIds.includes(p.id)).slice(0, 6);
  }, [selectedIds]);

  // Add to cart handler with special rule:
  // If added item has Color === 'Black' and Size === 'Medium' -> also add Soft Winter Jacket
  function addToCart(item) {
    // item: { productId, title, price, selectedVariants, qty }
    setCart(prev => {
      // merge if same productId + same variant snapshot
      const key = `${item.productId}::${JSON.stringify(item.selectedVariants || {})}`;
      const idx = prev.findIndex(x => `${x.productId}::${JSON.stringify(x.selectedVariants || {})}` === key);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx].qty = (copy[idx].qty || 1) + (item.qty || 1);
        return copy;
      }
      return [...prev, { ...item, qty: item.qty || 1 }];
    });

    // Check special rule
    const sel = item.selectedVariants || {};
    if ((sel.Color === 'Black' || sel.color === 'Black') && (sel.Size === 'Medium' || sel.size === 'Medium')) {
      // find Soft Winter Jacket product
      const softJ = productsList.find(p => p.title === 'Soft Winter Jacket');
      if (softJ) {
        // add with default variants for that product if not already added
        setCart(prev => {
          const defaultVariants = {};
          Object.keys(softJ.variants || {}).forEach(k => defaultVariants[k] = softJ.variants[k][0]);
          const key2 = `${softJ.id}::${JSON.stringify(defaultVariants)}`;
          const exists = prev.some(x => `${x.productId}::${JSON.stringify(x.selectedVariants || {})}` === key2);
          if (exists) return prev;
          return [...prev, { productId: softJ.id, title: softJ.title, price: softJ.price, selectedVariants: defaultVariants, qty: 1 }];
        });
      }
    }
  }

  function removeFromCart(index) {
    setCart(prev => prev.filter((_,i) => i !== index));
  }

  function onBannerDotClick(index) {
    // Map dot -> popup product for demo
    const p = gridProducts[index] || gridProducts[0];
    setPopupProduct(p);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          {/* <div className="text-xl font-bold">EcomExperts Demo</div> */}
          {/* <div className="text-sm text-gray-600">Implementing assessment UI</div> */}
        </div>
      </header>

      <main>
        <Banner title={banner.title} subtitle={banner.subtitle} cta={banner.cta} onDotClick={onBannerDotClick} />

        <div className="max-w-6xl mx-auto px-4 md:flex md:gap-6">
          <div className="md:flex-1">
            <Grid products={gridProducts} onProductClick={(p) => setPopupProduct(p)} />
          </div>

          <div className="md:w-80 mt-6 md:mt-0">
            <Customizer banner={banner} setBanner={setBanner} allProducts={productsList} selectedIds={selectedIds} setSelectedIds={setSelectedIds} />
            <Cart cartItems={cart} onRemove={removeFromCart} />
          </div>
        </div>
      </main>

      {popupProduct && <ProductPopup product={popupProduct} onClose={() => setPopupProduct(null)} onAddToCart={addToCart} />}
    </div>
  );
}
