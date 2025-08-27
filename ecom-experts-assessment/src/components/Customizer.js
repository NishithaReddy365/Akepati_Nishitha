import React, { useState, useEffect } from 'react';


export default function Customizer({ banner, setBanner, allProducts, selectedIds, setSelectedIds }) {
  const [localSelected, setLocalSelected] = useState(selectedIds);

  useEffect(() => setLocalSelected(selectedIds), [selectedIds]);

  function toggle(id) {
    setLocalSelected(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      if (prev.length >= 6) return prev; // max 6
      return [...prev, id];
    });
  }

  useEffect(() => setSelectedIds(localSelected), [localSelected, setSelectedIds]);

  return (
    <div className="bg-white p-4 rounded-md shadow mb-6">
      <h4 className="font-semibold mb-2">Customizer</h4>

      <div className="mb-3">
        <label className="text-sm">Banner Title</label>
        <input className="w-full border p-2 mt-1" value={banner.title} onChange={e => setBanner(b => ({...b, title: e.target.value}))} />
      </div>

      <div className="mb-3">
        <label className="text-sm">Banner Subtitle</label>
        <input className="w-full border p-2 mt-1" value={banner.subtitle} onChange={e => setBanner(b => ({...b, subtitle: e.target.value}))} />
      </div>

      <div className="mb-3">
        <label className="text-sm">CTA Text</label>
        <input className="w-full border p-2 mt-1" value={banner.cta} onChange={e => setBanner(b => ({...b, cta: e.target.value}))} />
      </div>

      <div>
        <div className="text-sm font-medium mb-1">Choose up to 6 products</div>
        <div className="grid grid-cols-2 gap-2">
          {allProducts.map(p => (
            <label key={p.id} className="flex items-center gap-2">
              <input type="checkbox" checked={localSelected.includes(p.id)} onChange={() => toggle(p.id)} />
              <span className="text-sm">{p.title}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
