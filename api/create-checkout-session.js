import Stripe from 'stripe'
import fs from 'fs'
import path from 'path'

function calcTotal(entity, state, addTaxId, publish, publishingOption, rules){
  const BASE = { LLC:125, CCORP:125, SCORP:149, DBA:50 }
  const e = entity.toUpperCase()
  const s = rules.states[state] || {}
  let total = BASE[e] || 0
  let stateFee = null
  if(e==='LLC') stateFee = s.llc_fee ?? null
  else if(e==='DBA') stateFee = s.dba_fee ?? null
  else stateFee = s.corp_fee ?? null
  if(stateFee!=null) total += stateFee
  if(e==='LLC' && state==='New York' && publish && publishingOption==='albani'){ return 750 }
  if(addTaxId){ total += (s?.tax_id?.fee||0) + 100 }
  return total
}

export default async function handler(req){
  try{
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
    const url = new URL(req.url)
    const form = await req.formData()
    const entity = (form.get('entity')||'LLC')
    const state = form.get('state') || 'New York'
    const addTaxId = form.get('addTaxId')==='1'
    const publish = form.get('publish')==='1'
    const publishingOption = form.get('publishingOption')||''

    const rulesPath = path.join(process.cwd(), 'rules.json')
    const rules = JSON.parse(fs.readFileSync(rulesPath,'utf8'))

    const total = calcTotal(entity, state, addTaxId, publish, publishingOption, rules)
    const amount = Math.round(total*100)

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        { price_data: { currency: 'usd', product_data: { name: `Corporate Express — ${entity} (${state})` }, unit_amount: amount }, quantity: 1 }
      ],
      success_url: url.origin + '/#/success',
      cancel_url: url.origin + '/#/ein?canceled=1',
      metadata: { entity, state, addTaxId: addTaxId?'1':'0', publish: publish?'1':'0', publishingOption, computed_total: String(total) }
    })
    return new Response(JSON.stringify({id: session.id, url: session.url}), {status:200, headers:{'content-type':'application/json'}})
  }catch(err){
    return new Response(JSON.stringify({error:String(err?.message||err)}), {status:500, headers:{'content-type':'application/json'}})
  }
}
