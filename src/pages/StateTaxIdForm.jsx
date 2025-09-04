import React, { useMemo } from 'react'
import rules from '../../rules.json'

export default function StateTaxIdForm(){
  const states = useMemo(()=> Object.keys(rules.states).filter(s=> rules.states[s]?.tax_id?.required), [])
  async function submit(e){
    e.preventDefault()
    const form = new FormData(e.target)
    try{ await fetch('/api/send-state-tax-id',{method:'POST', body: form}) }catch{}
    alert('Thanks! We\'ll process your state tax ID request.')
  }
  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold">State Tax ID</h1>
      <form onSubmit={submit} className="mt-6 grid gap-3">
        <label className="block"><span className="text-sm">Business Legal Name</span>
          <input required name="legal_name" className="w-full border rounded p-2"/></label>
        <label className="block"><span className="text-sm">State</span>
          <select required name="state" className="w-full border rounded p-2">
            {states.map(s => <option key={s}>{s}</option>)}
          </select></label>
        <label className="block"><span className="text-sm">Contact Email</span>
          <input required type="email" name="contact_email" className="w-full border rounded p-2"/></label>
        <label className="block"><span className="text-sm">Contact Phone</span>
          <input required name="contact_phone" className="w-full border rounded p-2"/></label>
        <button className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl">Submit</button>
      </form>
    </div>
  )
}
