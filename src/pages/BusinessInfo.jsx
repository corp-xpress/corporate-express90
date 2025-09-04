import React, { useMemo } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function BusinessInfo(){
  const navigate = useNavigate()
  const loc = useLocation()
  const qp = useMemo(()=> new URLSearchParams(loc.search), [loc.search])
  const entity = (qp.get('entity')||'LLC').toUpperCase()
  const state = qp.get('state')||'New York'

  async function submit(e){
    e.preventDefault()
    const form = new FormData(e.target)
    try{ await fetch('/api/send-business-info',{method:'POST', body: form}) }catch{}
    const passthrough = new URLSearchParams(loc.search.replace(/^\?/, ''))
    navigate(`/ein?${passthrough.toString()}`, { replace: true });
    if (typeof window!=='undefined') window.location.hash = `#/ein?${passthrough.toString()}`
  }

  
  function goEin(){
    try{
      const passthrough = new URLSearchParams(location.search.replace(/^\?/, ''));
      if (typeof window!=='undefined') window.location.hash = `#/ein?${passthrough.toString()}`;
    }catch(_){}
  }
return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold">Business Information ({'{'}entity{'}'} — {'{'}state{'}'})</h1>
      <p className="text-gray-600 mt-1">Tell us the details required to file your company.</p>
      <form onSubmit={submit} className="mt-6 grid gap-4">
        <label className="block"><span className="text-sm">Business Address</span>
          <input required name="biz_address" className="w-full border rounded p-2" /></label>
        <label className="block"><span className="text-sm">Contact Email</span>
          <input required type="email" name="contact_email" className="w-full border rounded p-2" /></label>
        <label className="block"><span className="text-sm">Contact Phone</span>
          <input required name="contact_phone" className="w-full border rounded p-2" /></label>
        <div className="flex gap-3 mt-4">
          <button type="submit" onClick={goEin} className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl">Next</button>
        </div>
      </form>
    </div>
  )
}
