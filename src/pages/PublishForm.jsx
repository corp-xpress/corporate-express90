import React from 'react'
export default function PublishForm(){
  async function submit(e){
    e.preventDefault()
    const form = new FormData(e.target)
    try{ await fetch('/api/send-publish',{method:'POST', body: form}) }catch{}
    alert('Thanks! We\'ll get you a publishing quote ASAP.')
  }
  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold">Publish LLC — Get Quote</h1>
      <form onSubmit={submit} className="mt-6 grid gap-3">
        <label className="block"><span className="text-sm">Business Legal Name</span>
          <input required name="legal_name" className="w-full border rounded p-2"/></label>
        <label className="block"><span className="text-sm">Best Contact Email</span>
          <input required type="email" name="contact_email" className="w-full border rounded p-2"/></label>
        <label className="block"><span className="text-sm">Best Contact Phone</span>
          <input required name="contact_phone" className="w-full border rounded p-2"/></label>
        <div className="text-gray-700 mt-2"><strong>Price:</strong> Get Quote</div>
        <button className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl mt-2">Submit</button>
      </form>
    </div>
  )
}
