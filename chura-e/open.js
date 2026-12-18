const key='chura.launch.v1'
const $=s=>document.querySelector(s)
const form=$('form'),help=$('aside')
const prefix='https://script.google.com/macros/s/'
let frame,timer
function promptLink(msg){
 $('p').textContent=msg
 form.hidden=false
}
async function openApp(id){
 const invalid=()=>promptLink('츄라E 링크 또는 기존 구글 웹앱 주소를 넣어 주세요.')
 if(!id||!/^[A-Za-z0-9_-]+$/.test(id))return invalid()
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id))
 if(Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')!=='f27067370e3505813bb2fb7ba00df35c11a4453965a794b95efedf1cedcf455e')return invalid()
 try{localStorage.setItem(key,id)}catch{}
 const url='https://script.google.com/macros/s/'+id+'/exec'
 if(location.search==='?direct'){location.replace(url);return}

 form.hidden=true
 $('p').textContent='회원 목록을 불러오고 있어요.'
 $('a').href=url
 frame=document.createElement('iframe')
 frame.title='츄라E 회원 관리'
 frame.referrerPolicy='no-referrer'
 frame.src=url

 function reveal(){
  clearTimeout(timer)
  frame.className='ready'
  help.hidden=true
  $('main').hidden=true
 }
 window.addEventListener('message',e=>{
  if(e.data==='chura:list-ready' && /^https:\/\/[a-z0-9-]+\.googleusercontent\.com$/.test(e.origin))reveal()
 })
 timer=setTimeout(()=>{help.hidden=false;frame.className='ready'},12000)
 document.body.append(frame)
 $('#close').onclick=reveal
 $('#retry').onclick=()=>{help.hidden=true;frame.src=url;timer=setTimeout(()=>{help.hidden=false},12000)}
}
function start(id){openApp(id).catch(()=>promptLink('Safari 또는 Chrome에서 다시 열어 주세요.'))}
form.onsubmit=e=>{
 e.preventDefault()
 const value=$('input').value.trim()
 const id=value.startsWith(prefix)?value.slice(prefix.length).split('/')[0]:value.split('#')[1]
 start(id)
}
let initial=location.hash.slice(1)
if(!initial)try{initial=localStorage.getItem(key)}catch{}
start(initial)
