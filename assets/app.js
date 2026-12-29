
function setLang(l){document.documentElement.lang=l==='bn'?'bn':'en';
document.querySelectorAll('[data-en]').forEach(e=>{e.textContent=l==='bn'?e.dataset.bn:e.dataset.en});
document.querySelectorAll('[data-en-html]').forEach(e=>{e.innerHTML=l==='bn'?e.dataset.bnHtml:e.dataset.enHtml});
localStorage.setItem('sp-lang',l);var b=document.getElementById('langBtn');if(b)b.textContent=l==='bn'?'EN':'বাংলা';}
document.addEventListener('DOMContentLoaded',()=>{setLang(localStorage.getItem('sp-lang')||'en');
var b=document.getElementById('langBtn');if(b)b.onclick=()=>setLang((localStorage.getItem('sp-lang')||'en')==='en'?'bn':'en');
var f=document.getElementById('enquiry');if(f)f.onsubmit=e=>{e.preventDefault();document.getElementById('sent').hidden=false;f.reset();};});
