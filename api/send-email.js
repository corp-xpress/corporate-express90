import { Resend } from 'resend'
export const config = { runtime: 'edge' }
export default async function handler(req){
  const resend = new Resend(process.env.RESEND_API_KEY)
  const form = await req.formData()
  const name = form.get('name')
  const email = form.get('email')
  const message = form.get('message')
  await resend.emails.send({
    from: 'noreply@yourdomain.com',
    to: [process.env.ADMIN_EMAIL || 'info@corp-xpress.com'],
    subject: 'New Contact Message',
    text: `From: ${name} <${email}>\n\n${message}`
  })
  return new Response('ok', {status:200})
}