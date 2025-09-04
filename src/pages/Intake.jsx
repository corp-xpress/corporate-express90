import React, { useState } from 'react'
export default function Intake(){
  const [form, setForm] = useState({ name1:'', name2:'', entity:'LLC' })
  return (
    <section id="intake" className="p-8">
      <h2 className="text-2xl font-bold">Business Intake Form</h2>
      <p className="opacity-80 mb-4">Provide two preferred business names; we’ll check availability.</p>
      <div className="grid gap-3 max-w-xl">
        <input className="border p-2" placeholder="Preferred business name #1" value={form.name1} onChange={e=>setForm({...form,name1:e.target.value})} />
        <input className="border p-2" placeholder="Preferred business name #2" value={form.name2} onChange={e=>setForm({...form,name2:e.target.value})} />
        <select className="border p-2" value={form.entity} onChange={e=>setForm({...form,entity:e.target.value})}>
          <option>LLC</option><option>C‑Corp</option><option>S‑Corp</option><option>DBA</option>
        </select>
        <a href="#contact" className="px-4 py-2 border rounded w-max">Continue</a>
      </div>
    </section>
  )
}
