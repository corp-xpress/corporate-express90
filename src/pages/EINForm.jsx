import React,{useState} from 'react'
export default function EINForm(){
  const [status,setStatus]=useState('')
  async function submit(e){
    e.preventDefault()
    setStatus('')
    const form = new FormData(e.target)
    try{ await fetch('/api/send-ein',{method:'POST',body:form}) }catch{}

    const p = new URLSearchParams(window.location.search)
    const payload = new URLSearchParams({
      entity: p.get('entity')||'LLC',
      state: p.get('state')||'New York',
      addTaxId: p.get('addTaxId')==='1'?'1':'0',
      publish: p.get('publish')==='1'?'1':'0',
      publishingOption: p.get('publishingOption')||''
    })
    const cs = await fetch('/api/create-checkout-session',{method:'POST',body:payload})
    if(cs.status===400){ setStatus('Please request a quote for this selection.'); return }
    if(!cs.ok){ setStatus('Failed to start checkout'); return }
    const data = await cs.json()
    if(data.url){ window.location.href=data.url } else { setStatus('Checkout session missing URL') }
  }
  return <div className="max-w-xl mx-auto px-6 py-12">
    <h1 className="text-2xl font-bold">Request EIN (Free)</h1>
    <p className="text-gray-600 mt-1">We’ll file your EIN at no additional charge.</p>
    <form onSubmit={submit} className="mt-6 grid gap-3">
      <label className="block"><span className="text-sm">Responsible Party Full Name</span>
        <input required name="responsible_name" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">SSN / ITIN</span>
        <input required name="ssn" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">Business Address</span>
        <input required name="address" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">Phone</span>
        <input required name="phone" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">Entity Type</span>
        <select name="entity" className="w-full border rounded p-2"><option>LLC</option><option>CCORP</option><option>SCORP</option><option>DBA</option></select></label>
      <label className="block"><span className="text-sm">Number of Members / Shareholders</span>
        <input required name="members" className="w-full border rounded p-2" defaultValue="1"/></label>
      <button className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl">Submit and Checkout</button>
    </form>
    {status && <p className="mt-3 text-sm text-red-600">{status}</p>}
  </div>
}
