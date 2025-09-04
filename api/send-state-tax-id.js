export default async function handler(req){
  try{
    const form = await req.formData();
    const entries = Array.from(form.entries()).map(([k,v])=>`${k}: ${v}`).join('\n');
    try{
      if(process.env.RESEND_API_KEY){
        const { Resend } = await import('resend');
        const resend = new Resend(process.env.RESEND_API_KEY);
        await resend.emails.send({ from:'info@corp-xpress.com', to:['info@corp-xpress.com'], subject:'State Tax ID Request', text:entries });
      }
    }catch(e){}
    return new Response(JSON.stringify({ok:true}), {status:200, headers:{'content-type':'application/json'}});
  }catch(e){
    return new Response(JSON.stringify({ok:false}), {status:200, headers:{'content-type':'application/json'}});
  }
}
