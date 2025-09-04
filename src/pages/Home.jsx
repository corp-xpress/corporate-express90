import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <section className="relative min-h-[80vh] md:min-h-screen flex items-center justify-center overflow-hidden">
      <img src="https://images.unsplash.com/photo-1523958203904-cdcb402031fd?auto=format&fit=crop&w=1920&q=80"
           alt="Business skyline" className="absolute inset-0 w-full h-full object-cover"/>
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/40"/>
      <div className="relative z-10 max-w-4xl px-6 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold">Your Fast Track To Incorporation</h1>
        <p className="mt-4 text-white/90">Form your LLC, C‑Corp, S‑Corp, or DBA with transparent pricing and expert guidance.</p>
        <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
          <Link to="/intake" className="bg-teal-600 hover:bg-teal-700 px-6 py-3 rounded-xl font-semibold">Get Started</Link>
          <Link to="/services" className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl font-semibold">View Services</Link>
        </div>
      </div>
    
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context":"https://schema.org",
        "@type":"LocalBusiness",
        "name":"Corporate Express",
        "url": (import.meta?.env?.VITE_CANONICAL_URL || window.location.origin),
        "logo": ((import.meta?.env?.VITE_CANONICAL_URL || window.location.origin) + "/logo.svg"),
        "email":"info@corp-xpress.com",
        "description":"Fast, transparent company formation with state‑specific rules and pricing."
      })}} />
    </section>

  )
}
