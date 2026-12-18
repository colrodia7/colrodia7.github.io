(async()=>{
 const key='chura.launch.v1'
 const status=document.querySelector('p')
 let id=location.hash.slice(1)
 if(!id)try{id=localStorage.getItem(key)}catch{}
 const invalid=()=>status.textContent='운영진에게 받은 전체 링크로 열어 주세요.'
 if(!id||!/^[A-Za-z0-9_-]+$/.test(id))return invalid()
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id))
 if(Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')!=='f27067370e3505813bb2fb7ba00df35c11a4453965a794b95efedf1cedcf455e')return invalid()
 try{localStorage.setItem(key,id)}catch{}
 const url='https://script.google.com/macros/s/'+id+'/exec'
 if(location.search==='?direct'){location.replace(url);return}
 const frame=document.createElement('iframe')
 frame.title='츄라E 회원 관리'
 frame.referrerPolicy='no-referrer'
 frame.src=url
 document.body.append(frame)
})().catch(()=>{document.querySelector('p').textContent='보안 연결을 확인한 후 다시 열어 주세요.'})
