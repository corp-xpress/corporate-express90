import React from 'react'
export default function Pricing(){
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold">Transparent Pricing</h1>
      <p className="text-gray-600 mt-2">Flat service fees + state fees. No hidden surprises.</p>
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl shadow bg-white"><div className="text-xl font-semibold">LLC</div><p className="text-gray-600 mt-1">Our fee: $125 + state fees</p></div>
        <div className="p-6 rounded-2xl shadow bg-white"><div className="text-xl font-semibold">C‑Corp</div><p className="text-gray-600 mt-1">Our fee: $125 + state fees</p></div>
        <div className="p-6 rounded-2xl shadow bg-white"><div className="text-xl font-semibold">S‑Corp</div><p className="text-gray-600 mt-1">Our fee: $149 + state fees</p></div>
        <div className="p-6 rounded-2xl shadow bg-white"><div className="text-xl font-semibold">DBA</div><p className="text-gray-600 mt-1">Our fee: $50 + local/county fees</p><p className="text-gray-500 text-sm mt-1">County fee charged at time of filing (est. $25–$50).</p></div>
      </div>
      <div className="mt-10 p-6 rounded-2xl border bg-white">
        <div className="font-semibold">Add‑Ons</div>
        <ul className="list-disc ml-6 mt-2 text-gray-700">
          <li>State Tax ID filing: +$100 (plus any state fee, where required)</li>
          <li>NY LLC Publishing: Albani Express Package — $750 total</li>
        </ul>
      </div>
    </div>
  )
}