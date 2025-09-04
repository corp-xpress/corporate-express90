export const config = { runtime: 'edge' }
export default async function handler(req){
  const form = await req.formData()
  const user = form.get('user')
  const pass = form.get('pass')
  if(user === (process.env.ADMIN_USER || '') && pass === (process.env.ADMIN_PASS || '')){
    return new Response('ok', {status:200})
  }
  return new Response('unauthorized', {status:401})
}