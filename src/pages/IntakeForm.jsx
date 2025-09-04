import React, { useState, useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import rules from '../../rules.json'

const BASE = { LLC:125, CCORP:125, SCORP:149, DBA:50 }

export default function IntakeForm(){
  const [entity, setEntity] = useState('LLC')
  const [state, setState] = useState('New York')
  const [addTaxId, setAddTaxId] = useState(false)
  const [publish, setPublish] = useState(false)
  const [publishingOption, setPublishingOption] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  const states = Object.keys(rules.states).sort()

  useEffect(()=>{
    const p = new URLSearchParams(location.search)
    const e = p.get('entity'); const s = p.get('state')
    if (e && ['LLC','CCORP','SCORP','DBA'].includes(e)) setEntity(e)
    if (s && rules.states[s]) setState(s)
  }, [location.search])

  useEffect(()=>{ setAddTaxId(false); setPublish(false); setPublishingOption('') }, [entity, state])
  useEffect(()=>{ if(entity==='LLC' && state==='New York' && publish && !publishingOption){ setPublishingOption('albani') } }, [entity,state,publish,publishingOption])

  const computed = useMemo(()=>{
    const s = rules.states[state] || {}
    const base = BASE[entity]
    let stateFee = null
    if(entity==='LLC') stateFee = s.llc_fee ?? null
    else if(entity==='CCORP' || entity==='SCORP') stateFee = s.corp_fee ?? null
    else if(entity==='DBA') stateFee = s.dba_fee ?? null

    const taxReq = s?.tax_id?.required || false
    const taxFee = s?.tax_id?.fee ?? 0
    const showTax = taxReq

    let total = base
    const notes = []
    if(stateFee==null) notes.push('State fee: Get Quote'); else total += stateFee
    if(entity==='DBA') notes.push('County fee charged at filing (est. $25–$50).')
    if(showTax && addTaxId){ total += taxFee + 100; notes.push(`State Tax ID: ${taxFee?`$${taxFee}`:'$0'} + $100 service`) }

    let publishingNote = null
    const isAlbani = (entity==='LLC' && state==='New York' && publish && publishingOption==='albani')
    if(entity==='LLC' && s.publishing){
      if(publish){
        if(isAlbani){ total = 750; publishingNote = 'NY LLC Publishing: Albani Express Package — $750 (all in)' }
        else if(publishingOption==='county'){ publishingNote = 'Publishing: Get Quote' }
        else { publishingNote = 'Publishing: choose an option' }
      } else {
        publishingNote = 'Publishing available as add‑on'
      }
    }
    return { base, stateFee, total, notes, publishingNote, showTax }
  }, [entity,state,addTaxId,publish,publishingOption])

  async function submit(e){
    e.preventDefault()
    try{ const form = new FormData(e.target); await fetch('/api/send-intake',{method:'POST', body: form}); }catch{}
    const params = new URLSearchParams({
      entity, state, addTaxId: addTaxId?'1':'0', publish: publish?'1':'0', publishingOption: publishingOption||''
    })
    navigate(`/business-info?${params.toString()}`, { replace:true });
    if (typeof window!=='undefined') window.location.hash = `#/business-info?${params.toString()}`
  }

  
  function goNext(){
    try{
      const params = new URLSearchParams({
        entity, state, addTaxId: addTaxId?'1':'0', publish: publish?'1':'0', publishingOption: publishingOption||''
      });
      if (typeof window!=='undefined') window.location.hash = `#/business-info?${params.toString()}`;
      try { navigate(`/business-info?${params.toString()}`, { replace:true }); } catch {}
    }catch(_){}
  }
return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold">Start Intake</h1>
      <p className="text-gray-600 mt-1">Answer a few questions. You’ll see the estimated price based on your selections.</p>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm">Entity Type</label>
          <select className="w-full mt-1 border rounded p-2" value={entity} onChange={e=>setEntity(e.target.value)}>
            <option value="LLC">LLC</option>
            <option value="CCORP">C‑Corp</option>
            <option value="SCORP">S‑Corp</option>
            <option value="DBA">DBA</option>
          </select>
        </div>
        <div>
          <label className="block text-sm">State</label>
          <select className="w-full mt-1 border rounded p-2" value={state} onChange={e=>setState(e.target.value)}>
            {states.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-4 p-4 rounded border bg-white">
        <div>Base fee: ${computed.base}</div>
        <div>State fee: {computed.stateFee==null ? 'Get Quote' : `$${computed.stateFee}`}</div>

        {computed.showTax && (
          <label className="mt-2 inline-flex items-center gap-2">
            <input type="checkbox" checked={addTaxId} onChange={e=>setAddTaxId(e.target.checked)} />
            <span>Add State Tax ID filing (+ state fee + $100)</span>
          </label>
        )}

        {entity==='LLC' && rules.states[state]?.publishing && (
          <div className="mt-2">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" name="publish" checked={publish} onChange={e=>{ setPublish(e.target.checked); if(!e.target.checked) setPublishingOption('') }} />
              <span>Publishing add‑on</span>
            </label>

            {publish && (
              state==='New York' ? (
                <div className="ml-6 mt-2 space-y-3">
                  <label className="block">
                    <input type="radio" name="publishingOption" value="albani" checked={publishingOption==='albani'} onChange={e=>setPublishingOption(e.target.value)} />{' '}
                    <span>Albani Express Package — $750 (all in)</span>
                  </label>
                  <label className="block">
                    <input type="radio" name="publishingOption" value="county" checked={publishingOption==='county'} onChange={e=>setPublishingOption(e.target.value)} />{' '}
                    <span>Publish in my county — Get Quote</span>
                  </label>
                </div>
              ) : (
                <div className="ml-6 mt-2 text-sm text-gray-600">Publish in my county — Get Quote</div>
              )
            )}

            {computed.publishingNote && <div className="ml-6 mt-2 text-sm text-gray-600">{computed.publishingNote}</div>}
        </div>
        )}

        <div className="mt-2 text-lg font-semibold">
          Estimated Total: {isNaN(computed.total) ? '—' : `$${computed.total}`}
        </div>
      </div>

      <form onSubmit={submit} className="mt-8 grid gap-3">
        <label className="block"><span className="text-sm">Business Legal Name</span>
          <input required name="legal_name" className="w-full border rounded p-2"/></label>
        <label className="block"><span className="text-sm">Alternative Name</span>
          <input name="alt_name" className="w-full border rounded p-2"/></label>
        <button type="submit" onClick={goNext} className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl">Next</button>
      </form>
    </div>
  )
}
