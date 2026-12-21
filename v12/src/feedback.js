const add=(p,t,v='',cl='')=>{let e=document.createElement(t);e.textContent=v;e.className=cl;p.append(e);return e},btn=(p,v,f,on=false)=>{let b=add(p,'button',v,on?'on':'');b.onclick=f;return b},grid=()=>add(main,'div','','grid'),field=(p,l,type='text',v='')=>{let a=add(p,'label',l),e=add(a,'input');e.type=type;e.value=v;return e};
function feedback(parent){
let d=add(parent,'details','','ideas')
add(d,'summary','Eine Idee für Diego')
add(d,'p','Was passt zu dir? Was würdest du anders machen? Erstelle hier eine Nachricht. Du entscheidest, ob und an wen du sie schickst.')
function choose(title,options){let l=add(d,'label',title),s=add(l,'select');for(let o of options)add(s,'option',o);return s}
let topic=choose('Wo soll sich etwas ändern?',['Startseite & Stil','Instagram','Meine Woche & Übungen','Tarife & Zahlung','Gruppenraum','Studio','Neue Idee'])
let priority=choose('Wie wichtig ist es dir?',['Bei Gelegenheit','Vor dem Start','Es funktioniert etwas nicht'])
let a=field(d,'Das möchte ich behalten (optional)'),b=add(add(d,'label','Das wünsche ich mir'),'textarea')
b.rows=4;b.placeholder='Zum Beispiel eine kurze Übung für die Zeit zwischen zwei Meetings.';b.maxLength=700;a.maxLength=180
add(d,'p','Bitte keine Codes, Namen von Mitgliedern oder Zahlungsdaten eingeben. Beim Verlassen der Seite geht der Entwurf verloren.')
let preview=add(d,'pre'),status=add(d,'p');status.setAttribute('role','status')
function update(){status.textContent='';preview.textContent=['Hey Diego, hier ist meine Idee für Breathwork+Life.',topic.value+' · '+priority.value,a.value.trim()?'Das mag ich: '+a.value.trim():'',b.value.trim()?'Mein Wunsch: '+b.value.trim():''].filter(Boolean).join('\n\n')}
for(let x of [topic,priority,a,b])x.oninput=update
update()
function validIdea(){if(b.value.trim())return true;status.textContent='Beschreibe zuerst deinen Wunsch.';b.focus();return false}
btn(d,'Nachricht kopieren',async()=>{if(!validIdea())return;try{await navigator.clipboard.writeText(preview.textContent);status.textContent='Kopiert. Jetzt im Chat mit Diego einfügen.'}catch{prompt('Nachricht manuell kopieren',preview.textContent)}},true)
btn(d,'Über WhatsApp teilen',()=>{if(!validIdea())return;if(confirm('Entwurf an WhatsApp übergeben? Wähle dort den Chat mit Diego und prüfe den Text vor dem Senden.'))window.open('https://wa.me/?text='+encodeURIComponent(preview.textContent),'_blank','noopener,noreferrer')})
}

feedback(document.querySelector("main"));document.querySelector("details").open=true