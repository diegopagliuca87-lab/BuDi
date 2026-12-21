
const num=document.querySelector('#num'),list=document.querySelector('#list'),msg=document.querySelector('#status')
num.oninput=()=>{list.replaceChildren();msg.textContent=''}
document.querySelector('#generate').onclick=()=>{
num.oninput()
const n=num.value.replace(/[ ()-]/g,'')
if(!/^\+[1-9]\d{7,14}$/.test(n)){msg.textContent='Bitte mit + und Ländervorwahl eingeben.';return}
for(let [name,price] of [['Duo','3,90'],['Balance','6,90'],['Daily','9,90'],['Circle','14,90'],['Coach Duo','17,90'],['Coach Balance','21,90'],['Coach Daily','26,90']]){
let title=document.createElement('h3'),box=document.createElement('textarea'),b=document.createElement('button')
title.textContent=name+' · '+price+' €';box.readOnly=true;box.rows=4;box.setAttribute('aria-label',name)
box.value='https://wa.me/'+n.slice(1)+'?text='+encodeURIComponent('Hallo Anna, ich möchte '+name+' für 30 Tage zu '+price+' € anfragen. Bitte sende mir die Bedingungen und Zahlungsinformationen. Danke!')
b.textContent='Link kopieren';b.onclick=async()=>{try{await navigator.clipboard.writeText(box.value);b.textContent='Kopiert'}catch{box.focus();box.select();b.textContent='Markierten Text kopieren'}}
list.append(title,box,b)}
msg.textContent='7 Anfragelinks erstellt. Prüfe Nummer und Tarif vor der Verwendung.'}
