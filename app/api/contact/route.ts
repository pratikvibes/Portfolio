import {NextResponse} from 'next/server'
export const runtime='nodejs'
const esc=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c] as string))
const bad=(error:string,status:number)=>NextResponse.json({error},{status})

export async function POST(req:Request){
  let b:any
  try{b=await req.json()}catch{return bad('Bad request',400)}
  if(b?.company)return NextResponse.json({ok:true}) // honeypot: bots fill this hidden field
  const name=String(b?.name||'').trim().slice(0,80)
  const email=String(b?.email||'').trim().slice(0,120)
  const message=String(b?.message||'').trim().slice(0,2000)
  if(!name||!message||!/^\S+@\S+\.\S+$/.test(email))return bad('Please fill all fields',400)

  const key=process.env.RESEND_API_KEY,to=process.env.CONTACT_TO_EMAIL,from=process.env.CONTACT_FROM_EMAIL
  if(!key||!to||!from)return bad('Email service is not configured',500)

  const r=await fetch('https://api.resend.com/emails',{
    method:'POST',
    headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},
    body:JSON.stringify({
      from,to:[to],reply_to:email,
      subject:`Portfolio message from ${name}`,
      html:`<p><b>${esc(name)}</b> &lt;${esc(email)}&gt;</p><p>${esc(message).replace(/\n/g,'<br>')}</p>`,
      text:`${message}\n\n- ${name} <${email}>`
    })
  })
  if(!r.ok)return bad('Could not send the email',502)
  return NextResponse.json({ok:true})
}