import React from 'react'
import { Link } from 'react-router-dom'

const items=[
  {key:'LLC',   title:'LLC Formation', desc:'Form an LLC in any state. NY publishing options supported.'},
  {key:'CCORP', title:'C‑Corp Formation', desc:'Great for startups planning equity and investors.'},
  {key:'SCORP', title:'S‑Corp Election', desc:'Pass‑through taxation for eligible small businesses.'},
  {key:'DBA',   title:'DBA / Fictitious Name', desc:'Operate under a trade name — county fees vary.'},
  {key:'PUBLISH', title:'Publish LLC', desc:'Standalone publishing service. Price: Get Quote.', link:'/publish'},
  {key:'STATETAX', title:'State Tax ID', desc:'We file your state tax ID where required.', link:'/state-tax-id'}
]

export default function Services(){
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold">Services</h1>
      <p className="text-gray-600 mt-2">Pick an option to begin—go straight to intake or preview pricing.</p>
      <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(i => (
          <div key={i.key} className="p-6 bg-white rounded-2xl shadow flex flex-col">
            <h3 className="text-xl font-semibold">{i.title}</h3>
            <p className="mt-2 text-gray-600 flex-grow">{i.desc}</p>
            <div className="mt-4 flex gap-3 flex-wrap">
      {i.link ? (
        <Link to={i.link} className="px-4 py-2 rounded-lg bg-teal-600 text-white">Open</Link>
      ) : (
        <>
          <Link to={`/intake?entity=${i.key}`} className="px-4 py-2 rounded-lg bg-teal-600 text-white">Start Intake</Link>
          <Link to={`/pricing?entity=${i.key}`} className="px-4 py-2 rounded-lg border border-teal-600 text-teal-700 bg-white">See Pricing</Link>
        </>
      )}
    </div>
          </div>
        ))}
      </div>
    </div>
  )
}
