const plans=[["Free",[0],1,0,""],["Duo",[0,3],1,3.9,""],["Balance",[0,2,4,6],2,6.9,""],["Daily",[0,1,2,3,4,5,6],3,9.9,""],["Circle",[0],1,14.9,"Gruppencoaching · 2 feste Termine à 50 Min. pro Kalendermonat"],["Coach Duo",[0,3],1,17.9,"Gruppencoaching · 2 feste Termine à 50 Min. pro Kalendermonat"],["Coach Balance",[0,2,4,6],2,21.9,"Gruppencoaching · 2 feste Termine à 50 Min. pro Kalendermonat"],["Coach Daily",[0,1,2,3,4,5,6],3,26.9,"Gruppencoaching · 2 feste Termine à 50 Min. pro Kalendermonat"]];
const main=document.querySelector('main'),nav=document.querySelector('nav'),dlg=document.querySelector('dialog'),box=dlg.querySelector('article')
let data={},tab='',day=0
const add=(p,t,v='',cl='')=>{let e=document.createElement(t);e.textContent=v;e.className=cl;p.append(e);return e},btn=(p,v,f,on=false)=>{let b=add(p,'button',v,on?'on':'');b.onclick=f;return b},grid=()=>add(main,'div','','grid'),field=(p,l,type='text',v='')=>{let a=add(p,'label',l),e=add(a,'input');e.type=type;e.value=v;return e},price=n=>n.toLocaleString('de-DE',{style:'currency',currency:'EUR'}),date=v=>new Date(v).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'})
function play(i,demo){box.replaceChildren();let ms=(1+i%3)*60000,last=0,clock
add(box,'small','In deinem Tempo');add(box,'h3',tasks[i][0]).id='sessionTitle';add(box,'div','','orb');add(box,'p',tasks[i][1]);add(box,'p','Atme bequem weiter. Bei Unwohlsein aufhören.');let display=add(box,'h2'),toggle=btn(box,'Start',()=>{if(clock){clearInterval(clock);clock=null;toggle.textContent='Weiter'}else{last=Date.now();clock=setInterval(tick,200);toggle.textContent='Pause'}},true)
function tick(){if(clock){let now=Date.now();ms=Math.max(0,ms-now+last);last=now}let sec=Math.ceil(ms/1000);display.textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');if(!ms){clearInterval(clock);toggle.setAttribute('aria-live','polite');toggle.textContent='Abschließen';toggle.onclick=finish;early.hidden=true}}
let finished=false
function finish(){if(finished)return;finished=true;clearInterval(clock);dlg.close();if(!demo)api('done',{id:i});else document.querySelector('#status').textContent='Übung abgeschlossen. Die Gratisprobe wird nicht gespeichert.'}
let early=btn(box,'Jetzt abschließen',finish)
if(i===15){display.hidden=true;toggle.hidden=true;early.textContent='Abschließen'}
if(i===0||i===9)add(box,'p',(i===0?['Was leuchtet heute?','Welche Oberfläche spürst du?','Was ist an diesem Ort anders?','Womit möchtest du anfangen?']:['Was darf warten?','Was möchtest du ablegen?','Was lässt du heute offen?','Was kann morgen leichter sein?'])[data.variation||0])
btn(box,'Ohne Speichern schließen',()=>dlg.close());dlg.onclose=()=>clearInterval(clock);tick();dlg.showModal()}let tasks,filter='Alle',chosen=Number(new URLSearchParams(location.search).get('tarif'))
function destination(i){
const keep=new URLSearchParams('tarif='+i),q=new URLSearchParams(location.search)
for(let k of ['utm_source','utm_medium','utm_campaign'])if(/^[a-z0-9_-]{1,60}$/i.test(q.get(k)||''))keep.set(k,q.get(k))
return '/?'+keep}
const link=(p,t,v)=>{let a=add(p,'a',t);a.href=v;a.target='_top';a.rel='noreferrer';return a}
const login=p=>link(p,'Mit ChatGPT anmelden','/signin-with-chatgpt?return_to='+encodeURIComponent(location.pathname+location.search))
function copy(p,url){btn(p,'Link kopieren',async e=>{try{await navigator.clipboard.writeText(url);e.target.textContent='Kopiert ✓'}catch{prompt('Link zum Kopieren',url)}})}
let busy=false;async function api(op,args={}){if(busy)return;busy=true;const status=document.querySelector('#status');status.textContent=op==='state'?'Wird geladen …':'Wird gespeichert …';main.setAttribute('aria-busy','true');try{let r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(15000),body:JSON.stringify({op,page:data.page||0,...args})});if(!r.ok)throw Error('rejected');data=await r.json();tasks=data.tasks;render();if(['receipt','apply'].includes(op))location.assign('/konto');if(op==='save')alert('Schritt gespeichert. Prüfe deine Änderungen im Kundenbereich.');if(op==='calendar')alert('Termine gespeichert. Prüfe die angezeigten Zeiten.')}catch{status.textContent='Änderung nicht bestätigt. Bitte erst den aktuellen Stand prüfen. ';btn(status,'Stand neu laden',()=>api('state'));if(!main.childElementCount)btn(main,'Erneut laden',()=>api('state'));return}finally{busy=false;main.removeAttribute('aria-busy')}status.textContent=op==='done'?'Übung abgeschlossen.':op==='state'?'':'Stand aktualisiert.';if(op==='done')main.focus()} 
function render(){
main.replaceChildren();nav.replaceChildren();let {cfg,admin,uid}=data
link(nav,'Mitgliedschaften','/');link(nav,'Meine Woche','/konto')
if(admin)link(nav,'Studio','/studio')
if(uid)link(nav,'Abmelden','/signout-with-chatgpt?return_to=/')
if(location.pathname==='/studio')studio()
else if(location.pathname==='/konto')account()
else shop()
let f=add(main,'footer');add(f,'p','Breathwork+Life  ·  Your Breath. Your Power. Your Life.')
if(cfg.ig)link(f,'@'+cfg.ig+' folgen','https://www.instagram.com/'+cfg.ig+'/')
for(let [k,l] of [['legal','Impressum'],['privacy','Datenschutz'],['contact','Kontakt']])if(cfg[k])link(f,l,cfg[k])}
let frequency=0
function shop(){
if(!plans[chosen])chosen=0
if(chosen){
const [n,d,k,p,l]=plans[chosen],card=add(main,'article','','quick')
add(card,'small',l?'Gruppenangebot':'Deine Auswahl · Nur App')
add(card,'h2',n+' · '+price(p))
add(card,'p',d.length*k+(d.length*k===1?' Übung':' Übungen')+' pro Woche · einmalig für 30 Tage. Der Textplan wiederholt sich. Kein Abo.')
if(l)add(card,'p',data.groupPlans?.[chosen]?'Kauf erst nach Platzbestätigung.':'Vormerkung · Kauf pausiert');if(!data.uid)link(card,'Mit ChatGPT anmelden','/signin-with-chatgpt?return_to='+encodeURIComponent(destination(chosen)))
else if(!data.admin){if(data.application||data.request)link(card,'Mein Antrag','/konto');else btn(card,'Kostenlos beantragen',()=>api('apply',{plan:Number(new URLSearchParams(location.search).get('tarif'))}),true)}
add(card,'p','Erst der separate Kauf kostet Geld. Freigabe nach persönlicher Prüfung.')
}
let h=add(main,'section');add(h,'small','VIVA LA ANNA   /   BREATHWORK + LIFE');let headline=add(h,'h1','Out of office.');add(headline,'span','In my body.');add(h,'p','Zwischen Business, Breathwork und Fernweh. Eine Minute nur für dich, bevor der nächste Call beginnt.');add(h,'div','Viva la pausa.','paper')
if(chosen&&plans[chosen])h.className='compact';btn(h,plans[chosen]&&chosen?'Zu '+plans[chosen][0]:'Tarife entdecken',()=>{let t=main.querySelector('.selected')||main.querySelector('.row');t.tabIndex=-1;t.focus();t.scrollIntoView({block:'start'})});btn(h,'Gratis ausprobieren',()=>play(0,true))
let ed=add(main,'div','','ed');add(ed,'span','01  /  The pause club');add(ed,'span','@viva_la_anna_');add(main,'h2','Wie viel Pause passt in deine Woche?')
add(main,'p','Kostenlos beantragen. Einmal zahlen für 30 Tage. Der Plan wiederholt sich wöchentlich. Kein Abo.')
let row=add(main,'div','','row')
for(let f of ['Alle','Nur App','Mit Gruppencoaching']){let b=btn(row,f,()=>{filter=f;chosen=0;frequency=0;render();main.querySelector('.row .on').focus?.()},filter===f);b.setAttribute?.('aria-pressed',String(filter===f))}
let chooser=add(main,'details','','chooser');chooser.open=!!frequency;add(chooser,'summary',frequency?frequency+' pro Woche':'Nach Wochenumfang filtern');let freq=add(chooser,'div','','frequency')
for(const count of [0,1,2,8,21]){
let b=btn(freq,count?count+' / Woche':'Alle Umfänge',()=>{frequency=count;chosen=0;render();main.querySelector(frequency?'.frequency .on':'.chooser summary').focus()},frequency===count)
b.setAttribute?.('aria-pressed',String(frequency===count))}
let g=grid();g.classList.add("plans")
for(let i of [...plans.keys()].sort((a,b)=>(b===chosen)-(a===chosen))){
let [n,d,c,p,l]=plans[i];if(frequency&&frequency!==d.length*c)continue;if(filter!=='Alle'&&filter!==(i<4?'Nur App':'Mit Gruppencoaching'))continue
let a=add(g,'article','',chosen===i&&i?'selected':'');add(a,'div',({3:'A little less rush.',5:'Room to breathe.'})[i]||'','cover c'+i);add(a,'small',chosen===i&&i?'Deine Auswahl · '+(l?'Gruppe':'App'):l?'App + Gruppe':'App');add(a,'h3',n)
add(a,'p',d.length+(d.length===1?' Tag':' Tage')+' × '+c+(c===1?' Aufgabe · ':' Aufgaben · ')+d.length*c+' pro Woche');add(a,'p',l?l+' per Video. Du nimmst an den Terminen teil, die in deine Laufzeit fallen.':'Textanleitung, Timer und Wochenübersicht');add(a,'h3',price(p));if(i)add(a,'small','einmalig für 30 Tage')
if(l)add(a,'b',data.groupPlans?.[i]?'Auf Anfrage · Platzbestätigung vor Kauf':'Vormerkung · Kauf pausiert');if(!i)link(a,'Kostenlos üben','/konto')

else if(data.admin)add(a,'b','Studioansicht');else if(!data.uid){add(a,'p','Erst anmelden, dann kostenlos beantragen.');link(a,'Mit ChatGPT anmelden','/signin-with-chatgpt?return_to='+encodeURIComponent(destination(i)))}
else if(data.request||data.application)link(a,'Mein Antrag','/konto')
else btn(a,'Kostenlos beantragen',()=>api('apply',{plan:i}),true)
if(i)copy(a,location.origin+'/?tarif='+i)}
add(main,'p','Du trainierst in deinem Tempo. Die Inhalte dienen dem Wohlbefinden. Bei Unwohlsein beende die Übung.')}
function accessList(parent,spans,target){
for(let x of spans){let a=add(parent,'article');add(a,'small',Date.now()<x.start?'Vorgemerkt':'Aktiv');add(a,'h3',plans[x.plan][0]);add(a,'p',date(x.start)+' bis '+date(x.end))
if(target)add(a,'p',x.orderRef?'Bestellende …'+x.orderRef+' · Buchung '+x.booking.slice(0,8):'Altbuchung · Beleg separat abgleichen');copy(a,location.origin+'/konto?zugang='+x.link)
if(target)btn(a,'Nur diese Laufzeit entfernen',()=>{if(confirm(plans[x.plan][0]+' ab '+date(x.start)+' entfernen? Weitere Buchungen behalten ihre Daten. Erstattung separat beim Anbieter vornehmen.'))api('cancel',{target,id:x.link})})}}
function account(){
if(!data.uid){add(main,'h2','Deine persönliche Woche');add(main,'p','Nach der Anmeldung gehört die kostenlose Übung dir. Bezahlte Tarife werden nach Prüfung der Bestellung aktiviert.');login(main);return}
let requested=new URLSearchParams(location.search).get('zugang')
if(requested&&!data.periods.some(x=>x.link===requested)){add(main,'h2','Zugang nicht verfügbar');add(main,'p','Dieser Link gehört zu einem anderen Konto oder ist abgelaufen.');link(main,'Zum eigenen Konto','/konto');return}
let h=add(main,'section');h.className='compact';add(h,'small','MY WEEK  /  '+plans[data.plan][0]);add(h,'h1','Deine Woche');add(h,'p',tasks.filter((x,i)=>x&&data.done[i]).length+' von '+tasks.filter(Boolean).length+' Übungen abgeschlossen'+(data.plan?' · Zugang bis '+date(data.until):''))
if(data.done.some(Boolean))btn(main,'Fortschritt löschen',()=>{if(confirm('Alle gespeicherten Übungsmarkierungen entfernen? Deine Zugänge bleiben erhalten.'))api('clearProgress')})
if(data.application&&!data.request){
let a=add(main,'article'),i=data.application.plan,v=data.cfg.links[i]
add(a,'small','Antrag eingegangen · '+date(data.application.at))
add(a,'h3',plans[i][0]+' · '+price(data.application.price));btn(a,'Status aktualisieren',()=>api('state'))
if(i>=4)add(a,'p',data.fullDates?.length?'Vollständige Termine bei Freigabe jetzt · '+data.fullDates.map(date).join(' · '):'Aktuell keine vollständigen Termine im voraussichtlichen Zeitraum.')
if(!v)add(a,'p',i>=4?'Anfrage gespeichert. Die Gastgeberin prüft Platz und Termine. Später Status aktualisieren. Bei Fragen Kontakt nutzen.':'Antrag gespeichert. Der Kauf ist derzeit pausiert.')
else if(new URL(v).hostname==='wa.me'){add(a,'p','Frage Anna per WhatsApp nach den Zahlungsdetails. Die Anfrage ist kostenlos. Gib nach der Zahlung die vereinbarte Referenz als Bestellnummer ein.');link(a,'Bei Anna anfragen · WhatsApp',v).target='_blank'}else{add(a,'p','Bezahle beim Anbieter. Kehre danach hierher zurück und gib die Bestellnummer ein. Die Freischaltung erfolgt nach persönlicher Prüfung.');link(a,'Zum Kauf · '+new URL(v).hostname,v).target='_blank'}
if(i>=4&&!data.application.reserved&&data.cfg.contact)link(a,'Anfrage klären',data.cfg.contact).target='_blank';if(i<4||data.application.reserved){add(a,'h3','Schon bezahlt?')
add(a,'p','Melde deine Bestellung hier. Bitte kaufe kein zweites Mal.')
if(data.cfg.contact)link(a,'Hilfe zur Bestellung',data.cfg.contact).target='_blank'
let r=field(a,'Bestellnummer ohne #');r.required=true;r.pattern='[A-Za-z0-9_\\-]{4,64}';r.title='4 bis 64 Buchstaben, Ziffern, Bindestriche oder Unterstriche';btn(a,'Zur Prüfung senden',()=>{r.value=r.value.trim().replace(/^#/,'');if(r.reportValidity())api('receipt',{plan:i,ref:r.value,applicationAt:data.application.at})})
}if(data.application.reserved)add(a,'p','Platz reserviert. Für eine Absage kontaktiere die Gastgeberin.');else btn(a,'Antrag zurückziehen',()=>{if(confirm('Unbezahlten Antrag zurückziehen? Bereits geleistete Zahlungen werden dadurch nicht erstattet.'))api('withdraw',{applicationAt:data.application.at})})}
if(data.request){add(main,'p','Bestellung für '+plans[data.request.plan][0]+' wird geprüft. Sende den folgenden Prüfcode zusammen mit deiner Bestellnummer von der beim Kauf verwendeten E-Mail-Adresse über den Kontakt der Betreiberin.');add(main,'h3',data.verify);if(data.cfg.contact)link(main,'Zum Betreiberkontakt',data.cfg.contact).target='_blank';else add(main,'p','Der Kontakt ist noch nicht eingerichtet. Bewahre deine Bestellnummer auf. Teile den Prüfcode nicht öffentlich.');btn(main,'Freigabe prüfen',()=>api('state'))}
if(!data.admin){let test=add(main,'details');add(test,'summary','Technikprobe · Mit Einladung teilnehmen');let pin=field(test,'Probecode der Gastgeberin');btn(test,'Probe beitreten',()=>{let v=pin.value.trim();if(!/^probe-[0-9a-f]{32}$/.test(v))return alert('Bitte den vollständigen Probecode mit probe- einfügen.');joinRoom(v)})}
accessList(main,data.periods);if(data.plan>=4)schedule(false)
let g=grid();tasks.forEach((t,i)=>{if(!t)return;let a=add(g,'article');add(a,'small','Mo Di Mi Do Fr Sa So'.split(' ')[Math.floor(i/3)]+' · '+(i%3+1)+' Min.');add(a,'h3',t[0]);add(a,'p',t[1]);btn(a,data.done[i]?'✓ Wiederholen':'Starten',()=>play(i,false),true)})}
function studio(){
let mast=add(main,'div','','studioCover'),mt=add(mast,'h2');add(mt,'small','VIVA LA ANNA / BACKSTAGE');add(mt,'span','Studio')
if(!data.uid)return login(main)
if(!data.admin){if(!data.setup)return add(main,'p','Dieses Konto hat keinen Studiozugang.')
let c=field(main,'Einmalcode · Nur mit dem Konto der Betreiberin einlösen','password');btn(main,'Studio übernehmen',()=>{if(confirm('Dieses ChatGPT-Konto dauerhaft als einzige Administration festlegen?'))api('claim',{code:c.value.trim()})});return}
add(main,'h2','Hola, Anna.');feedback(main);let cfg=data.cfg,users=[...data.users],rank=m=>m.request?0:m.application?1:2
users.sort((a,b)=>rank(a)-rank(b))
let pending=users.filter(m=>m.request).length
add(main,'p','Auf dieser Seite · '+pending+' Bestellungen prüfen · '+users.filter(m=>rank(m)===1).length+' Anträge ohne Beleg')
btn(main,'Zur Prüfung',()=>document.getElementById('orders').focus())
let guide=add(main,'article','','guide'),future=data.calendar.filter(t=>Date.parse(t)>Date.now()),ready=cfg.ig&&cfg.legal&&cfg.privacy&&cfg.contact
let appCount=cfg.links.slice(1,4).filter(Boolean).length,groupCount=cfg.links.slice(4).filter(Boolean).length
add(guide,'small','✿ Dein Start · Nur für dich')
add(guide,'h2','Schritt für Schritt')
add(guide,'p','Profil '+(ready?'eingetragen':'unvollständig')+'  ·  '+appCount+' App-Kaufseiten  ·  '+future.length+' kommende Termine  ·  '+groupCount+' Gruppen-Kaufseiten')
add(guide,'p','Du kannst mit dem kostenlosen Angebot beginnen. Die Zahlen zeigen gespeicherte Einträge. Ob ein Link oder eine Zahlung funktioniert, prüfst du selbst.')
let parts=[],first=!ready?0:!appCount?1:!future.length?2:3
function panel(title){
let d=add(guide,'details'),s=add(d,'summary',(parts.length+1)+' · '+title)
d.open=parts.length===first;parts.push(d);return d}
let social=panel('Instagram & Kontakt'),pay=panel('App-Zahlung einrichten'),dates=panel('Gruppencoaching planen'),group=panel('Gruppen separat abrechnen'),check=panel('Testkauf & Freischaltung')
function note(p,t,v){add(p,'h3',t);add(p,'p',v)}
function next(p,i){btn(p,'Weiter · '+parts[i].firstChild.textContent,()=>{parts[i].open=true;parts[i].firstChild.focus()})}
note(social,'Dein öffentliches Profil','Trage deinen Benutzernamen ein, zum Beispiel atemzeit. Du brauchst hier weder dein Instagram-Passwort noch einen Anmeldecode. Der Name erzeugt einen Profil-Link.')
let ig=field(social,'Instagram-Name','text',cfg.ig||'viva_la_anna_'),legal=field(social,'Impressum · HTTPS','url',cfg.legal),privacy=field(social,'Datenschutz · HTTPS','url',cfg.privacy),contact=field(social,'Kontaktseite · HTTPS','url',cfg.contact)
let originLink=location.origin+'/'
let inputs=Array(8).fill(null)
function saveSection(i){
let config={...cfg,links:[...cfg.links]},fields=i===0?[legal,privacy,contact]:i===1?inputs.slice(1,4):inputs.slice(4)
function fail(f,msg){f.focus();alert(msg)}
if(i===0){
config.ig=ig.value.trim().replace(/^@/,'')
if(!/^[A-Za-z0-9_][A-Za-z0-9._]{0,29}$/.test(config.ig)||config.ig.includes('..')||config.ig.endsWith('.'))return fail(ig,'Bitte nur den Namen eingeben, ohne Profiladresse oder Leerzeichen.')}
for(let f of fields){
let v=f.value.trim()
if(!v&&i>0){config.links[inputs.indexOf(f)]='';continue}
try{let u=new URL(v)
if(u.protocol!=='https:'||u.port||u.username||u.password||!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(u.hostname)||v.length>=700)throw Error()
if(i===3&&/(^|\.)(myshopify\.com|shopify\.com|shop\.app)$/.test(u.hostname))return fail(f,'Shopify ist nur für die drei App-Tarife vorgesehen.')
if(i>0)config.links[inputs.indexOf(f)]=u.href
else config[['legal','privacy','contact'][fields.indexOf(f)]]=u.href
}catch{return fail(f,'Bitte die vollständige öffentliche Adresse mit https:// eintragen. Keine Zugangsdaten einfügen.')}}
let active=config.links.filter(Boolean)
if(new Set(active).size!==active.length)return alert('Jeder Tarif braucht eine eigene Kaufseite. Bitte doppelte Adressen ändern.')
if(i>0&&active.length&&!ready)return alert('Bitte zuerst Schritt 1 vollständig speichern.')
let diff=config.links.map((v,k)=>v!==cfg.links[k]?plans[k][0]+' · '+(v?new URL(v).hostname:'deaktivieren'):'').filter(Boolean)
if(i===3&&config.links.slice(4).some((v,k)=>v&&v!==cfg.links[k+4])){if(!probe.checked||future.length<2)return alert('Zuerst zwei künftige Termine speichern und die erfolgreiche Probe bestätigen.')}

if(i>0&&!diff.length)return alert('Keine Kaufseite geändert.')
if(!confirm((i===0?'Profil und Kontakt veröffentlichen?':'Kaufseiten jetzt ändern?\n'+diff.join('\n')+'\nPreis, Empfänger und Zahlungsart beim Anbieter geprüft?')+'\nNur dieser Schritt wird gespeichert. Andere ungespeicherte Eingaben gehen verloren.'))return
return api('save',{config,configVersion:data.configVersion,rehearsed:i===3&&probe.checked})}
btn(social,'Profil und Kontakt speichern',()=>saveSection(0),true)
if(cfg.ig)link(social,'Gespeichertes Profil prüfen','https://www.instagram.com/'+cfg.ig+'/').target='_blank'
note(social,'Deinen Link teilen','Kopiere den Link unten. Öffne dein Instagram-Profil, bearbeite es und füge bei den Links einen externen Link ein. Titelvorschlag „Deine Atemzeit“. In einer Story kannst du denselben Link als Link-Sticker verwenden. Öffne ihn anschließend vom Handy aus.')
add(social,'code',originLink);copy(social,originLink)
function offers(p,start,end,step){
note(p,'Kaufseiten vorbereiten','Erstelle beim Anbieter pro Tarif eine Einmalzahlung in Euro für 30 Tage ohne Versand oder automatische Verlängerung. Käufer brauchen eine eindeutige Bestellnummer. Trage nur öffentliche Kaufseiten ein. Keine API-Schlüssel oder persönlichen Bezahladressen.')
for(let i=start;i<=end;i++){
let a=add(p,'article'),[n,,,amount]=plans[i]
add(a,'h3',n+' · '+price(amount))
inputs[i]=field(a,'Kaufseite · leer lassen zum Deaktivieren','url',cfg.links[i]||'')

if(cfg.links[i])link(a,'Kaufseite prüfen',cfg.links[i]).target='_blank'
add(a,'p','Instagram-Direktlink zu '+n);copy(a,originLink+'?tarif='+i)}
btn(p,'Kaufseiten prüfen und speichern',()=>saveSection(step),true)}
note(pay,'Anbieter selbst wählen','Du brauchst keinen Shop. Wähle je Tarif einen eigenen Zahlungslink oder einen WhatsApp-Anfragelink aus Datei 10. Bei Anfragen vereinbart ihr die Zahlung privat. Gib erst nach geprüftem Zahlungseingang frei. Nach dem Speichern erreichen Antragsteller die Kaufseite über „Meine Woche“.')
offers(pay,1,3,1)
note(dates,'Zwei gemeinsame Termine','Wähle „Zwei Termine hinzufügen“. Gib beide Zeiten in deiner Ortszeit ein. Pro Berliner Kalendermonat sind zwei Termine möglich, mit mindestens einer Stunde Abstand. Speichere den Kalender separat. Löschen eines Datums entfernt den Termin beim Speichern.')
note(dates,'Am Tag der Sitzung','Ab zehn Minuten vorher „Raum starten“ wählen. Mitglieder öffnen „Meine Woche“. Erst mit Kopfhörern Kamera und Mikrofon einschalten. Prüfe mit zwei Testpersonen, dass beide nur dich sehen und hören. Bei fremden Stimmen sofort „Für alle beenden“.')
note(dates,'Private Technikprobe · 10 Minuten','Starte mit Kopfhörern und zwei Testpersonen auf getrennten Geräten. Teile nur den Probecode privat. Die Gäste melden sich bei „Meine Woche“ an und wählen „Technikprobe“. Kein Kauf nötig. Ab 20 Minuten vor einem regulären Termin bleibt die Probe gesperrt.')
btn(dates,'Technikprobe starten',()=>joinRoom('probe-'+crypto.randomUUID().replaceAll('-','')),true)
schedule(true,dates)
note(group,'Zwei Gruppenplätze insgesamt · '+data.seats+' belegt','Nur nach erfolgreicher Geräteprobe aktivieren. Plätze vor dem Kauf einzeln unter Anträge reservieren. Reservierungen bleiben bis zur Freigabe oder Absage bestehen. Bei Absage erst Zahlung ausschließen und den externen Kaufzugang schließen. Keine bereits zugesagten Termine löschen.')
let probe=field(group,'Zwei Gäste auf getrennten Geräten haben bestätigt, dass sie nur mich sehen und hören.','checkbox')
note(group,'Vor dem Gruppenverkauf','Nutze einen eigenen Zahlungs- oder Anfragelink pro Gruppentarif. Prüfe für jeden angebotenen Monat beide Termine. Plane laufend Folgetermine ein. Eine Mitgliedschaft umfasst die Termine innerhalb ihrer 30 Tage.')

offers(group,4,7,3)
note(check,'1 · Aus Sicht des Mitglieds','Öffne den Instagram-Link mit einem anderen Konto. Tarif wählen, mit ChatGPT anmelden und kostenlos beantragen. Nach der Zahlung unter „Meine Woche“ die Bestellnummer eingeben. Prüfcode und Bestellnummer von der Käuferadresse an deinen Kontakt senden.')
note(check,'2 · Im Studio prüfen','Vergleiche beim Anbieter den Status bezahlt, Empfänger, Betrag, Tarif, Bestellnummer und Käuferadresse. Bei Abweichungen nicht freischalten. Gib den Prüfcode bei der passenden Bestellung ein und wähle „30 Tage aktivieren“.')
note(check,'3 · Zugang bestätigen','Das Mitglied aktualisiert „Meine Woche“ und prüft Übung und Laufzeit. Neue Zeiträume schließen an bestehende an. Erstattungen beim Anbieter separat durchführen und im Studio nur die betroffene Laufzeit entfernen.')
btn(check,'Zu den Bestellungen',()=>document.getElementById('orders').focus())
parts.slice(0,-1).forEach((p,i)=>next(p,i+1))


let heading=add(main,'h2','Anträge und Freischaltungen');heading.id='orders';heading.tabIndex=-1;add(main,'p','Zuerst Bestellungen mit Beleg. Vor dem Aktualisieren alle Änderungen speichern.');btn(main,'Aktualisieren',()=>api('state'))
if(data.page)btn(main,'Vorherige Seite',()=>api('state',{page:data.page-1}))
if(data.more)btn(main,'Nächste Seite',()=>api('state',{page:data.page+1}))
for(let m of users){let a=add(main,'article'),target=m.target;add(a,'h3',plans[m.plan][0]+' · '+target.slice(-8))
if(m.application?.plan>=4&&(!m.request||!m.application.reserved)){
let r=m.application.reserved,st=m.periods.at(-1)?.end||Date.now(),dates=data.calendar.filter(t=>Date.parse(t)>=st+3600000&&Date.parse(t)+3000000<=st+2592000000)
add(a,'p','Passende Termine · '+(dates.map(date).join(' · ')||'keine ab einer Stunde Vorlauf'))
if(!r&&data.seats>=2&&!m.periods.some(x=>x.plan>=4))add(a,'p','Beide Plätze belegt · Anfrage wartet.');else if(r||(cfg.links[m.application.plan]||m.request)&&dates.length)btn(a,r?'Reservierung aufheben':'Platz reservieren',()=>{if(confirm(r?'Keine Zahlung offen und externen Kaufzugang geschlossen?':'Termine und Kapazität geprüft? Das Mitglied erhält Zugriff auf die Kaufseite.'))api(r?'release':'reserve',{target,applicationAt:m.application.at})})
else add(a,'p','Zuerst Kaufseite und passende Termine einrichten.')}
if(m.application&&!m.request)add(a,'p','Beantragt · '+plans[m.application.plan][0]+' · '+date(m.application.at)+' · noch keine Bestellnummer');if(m.request){let {ref,plan}=m.request;if(plan>=4){let start=m.periods.at(-1)?.end||Date.now();let full=data.calendar.filter(t=>Date.parse(t)>=start&&Date.parse(t)+3000000<=start+2592000000);add(a,'p','Volle Termine · '+(full.map(date).join(' · ')||'keine')+' · Vor Freigabe Plätze und Ersatz klären.')} add(a,'p',plans[plan][0]+' · '+price(plans[plan][3])+' · Bestellung '+ref)
let proof=field(a,'Prüfcode aus der Nachricht der verifizierten Käuferadresse');btn(a,'30 Tage aktivieren',()=>{if(plan>=4&&!confirm('Bestehenden Gruppenkauf geprüft und verfügbare Plätze und Ersatz bestätigt?'))return;if(confirm('Identität der kaufenden Person, Betrag, Bestellnummer und Zahlung beim Anbieter geprüft? Neue Laufzeit schließt an die bisherige an.'))api('approve',{target,ref,plan,proof:proof.value.trim()})});btn(a,'Ablehnen',()=>{if(confirm('Bestellung '+ref+' wirklich ablehnen?'))api('decline',{target,requestId:m.request.id})})}
accessList(a,m.periods,target);if(m.plan){add(a,'p','Bis '+date(m.until));btn(a,'Alle Laufzeiten beenden',()=>{if(confirm('Auch andere bezahlte Laufzeiten werden entfernt. Keine Rückzahlung. Wirklich alle Zugänge beenden?'))api('revoke',{target,periodKeys:m.periods.map(x=>x.link)})})}
}}
api('state')

function schedule(admin,main=document.querySelector("main")){
add(main,'h2','Gruppencoaching')
add(main,'p','Geplant sind zwei Termine je Berliner Kalendermonat, jeweils 50 Minuten. Wie viele in deine 30 Tage fallen, hängt vom Startdatum ab. Der Zugang endet auch im Gespräch mit dem Gruppentarif. Zeiten in deiner Ortszeit. Einlass ab zehn Minuten vorher.')
if(admin){
let b=add(main,'article'),inputs=[]
add(b,'p','Lege zwei Termine pro Monat fest. Leere Felder entfernen einen Termin. Bei Änderungen die Gruppe informieren. Laufende Termine nicht ändern.')
function line(s){let d=s?new Date(s):null
let input=field(b,'Datum und Uhrzeit','datetime-local',d?new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16):'')
input.disabled=!!d&&+d<=Date.now()+600000
const initial=input.value
inputs.push(()=>s&&input.value===initial?s:input.value)}
data.calendar.filter(t=>Date.parse(t)+3000000>Date.now()).forEach(line)
btn(b,'Zwei Termine hinzufügen',()=>{line();line()})
btn(b,'Termine speichern',()=>{const slots=[]
for(const read of inputs){const v=read();if(!v)continue
let d=new Date(v)
if(!Number.isFinite(+d)||(!v.endsWith('Z')&&(new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)!==v||d.getTimezoneOffset()!==new Date(+d+3600000).getTimezoneOffset()&&new Date(+d+3600000).getHours()===d.getHours()))){alert('Diese Ortszeit ist ungültig oder doppelt. Bitte eine andere Uhrzeit wählen.');return}
slots.push(d.toISOString())}
if(!confirm('Kalender mit '+slots.length+' sichtbaren Terminen speichern? Andere ungespeicherte Eingaben gehen verloren.'))return;return api('calendar',{slots,calendarVersion:data.calendarVersion})},true)}
let g=add(main,'div','','grid'),n=0
for(let t of data.calendar){let ms=Date.parse(t)-Date.now();if(ms<= -3000000)continue;n++
let b=add(g,'article');add(b,'h3',date(t));add(b,'p','Bild und Stimme der Mitglieder gehen nur zur Gastgeberin. Kamera und Mikrofon starten ausgeschaltet.')
if(ms<=600000&&!admin&&data.until<=Date.now())add(b,'p','Zugang aktualisieren.')
else if(ms<=600000)btn(b,admin?'Raum starten':'Jetzt teilnehmen',()=>joinRoom(t),true)
else add(b,'p','Einlass ab '+date(Date.parse(t)-600000))}
if(!n)add(main,'p','Noch keine Termine veröffentlicht.')
btn(main,'Termine aktualisieren',()=>api('state'))}
async function joinRoom(when){
const trial=when.startsWith('probe-'),host=data.admin
if(!confirm(host?'Direkte Verbindung mit Google STUN. Netzwerkadressen können sichtbar sein. Bitte Kopfhörer aufsetzen, damit die Gruppe keine anderen Stimmen über dein Mikrofon hört. Raum öffnen?':'Du verbindest dich direkt mit der Gastgeberin. Dabei können Netzwerkadressen sichtbar werden. Für den Verbindungsaufbau wird Google STUN verwendet. Kamera und Mikrofon sind beim Start aus. Fortfahren?'))return
const peers=new Map(),local=new MediaStream(),tag=crypto.randomUUID()
let ended=false,loop,fail=0,deadline=setTimeout(()=>stop('Termin beendet'),Math.max(0,(trial?Date.now()+600000:Math.min(Date.parse(when)+3000000,host?Infinity:(data.groupEnd||data.until)))-Date.now()))
const rpc=async(action,other={})=>{let r=await fetch('/api',{method:'POST',signal:AbortSignal.timeout(8000),keepalive:['stop','leave'].includes(action),headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'room',action,when,tag,hostTag:tag,...other})});if(!r.ok){if(r.status===400)stop('Raum oder Zugang nicht verfügbar');throw Error()}return r.json()}
main.replaceChildren();nav.replaceChildren()
add(main,'h2',host?'Deine Gruppe':'Deine Gastgeberin')
let status=add(main,'p','Verbindung wird aufgebaut …'),controls=add(main,'div'),me=add(main,'video');me.autoplay=me.muted=me.playsInline=true;me.srcObject=local;me.hidden=true
let stage=grid()
function drop(k){let p=peers.get(k);if(p){p.pc.close();p.card.remove();peers.delete(k)}}
function stop(msg){if(ended)return;ended=true;clearTimeout(deadline);clearTimeout(loop);local.getTracks().forEach(t=>t.stop());for(let k of peers.keys())drop(k);rpc(host?'stop':'leave').catch(()=>{});main.replaceChildren();add(main,'h2',msg);link(main,'Zurück',host?'/studio':'/konto')}
window.addEventListener('pagehide',()=>stop('Beendet'),{once:true})
for(let [kind,label] of [['video','Kamera'],['audio','Mikrofon']]){
let b=btn(controls,label+' einschalten',async()=>{b.disabled=true
try{let old=local.getTracks().find(t=>t.kind===kind),track=null
if(old){old.stop();local.removeTrack(old)}else{
let s=await navigator.mediaDevices.getUserMedia({[kind]:kind==='audio'?{echoCancellation:true,noiseSuppression:true}:{width:320,height:240,frameRate:15}})
track=s.getTracks()[0];if(ended){track.stop();return}local.addTrack(track)}
for(let p of peers.values())if(p.send[kind])await p.send[kind].replaceTrack(track)
me.hidden=!local.getVideoTracks().length;b.textContent=label+(track?' ausschalten':' einschalten')
}catch{let t=local.getTracks().find(x=>x.kind===kind);if(t){t.stop();local.removeTrack(t)}b.textContent=label+' einschalten';alert(label+' nicht verfügbar. Berechtigung prüfen oder ohne fortfahren.')}finally{b.disabled=false}})}
btn(controls,host?'Für alle beenden':'Verlassen',()=>stop('Termin beendet'))
function create(k,token){
let pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]}),card=add(stage,'article'),label=add(card,'p',host?'Mitglied '+k.slice(-6):'Gastgeberin'),v=add(card,'video'),stream=new MediaStream()
v.srcObject=stream;v.autoplay=v.playsInline=true;v.controls=true
let p={pc,card,token,send:{}};peers.set(k,p)
pc.ontrack=e=>{stream.addTrack(e.track);v.play().catch(()=>{})}
pc.onconnectionstatechange=()=>{label.textContent=(host?'Mitglied '+k.slice(-6):'Gastgeberin')+' · '+({connected:'Verbunden',failed:'Verbindung fehlgeschlagen',disconnected:'Unterbrochen'}[pc.connectionState]||'Verbindet …')}
return p}
async function setup(k,token,offer){
let p=create(k,token),pc=p.pc
if(host)await pc.setRemoteDescription({type:'offer',sdp:offer})
for(let kind of ['audio','video']){
let t=host?pc.getTransceivers().find(x=>x.receiver.track.kind===kind):pc.addTransceiver(kind,{direction:'sendrecv'})
t.direction='sendrecv';p.send[kind]=t.sender
await t.sender.replaceTrack(local.getTracks().find(x=>x.kind===kind)||null)}
await pc.setLocalDescription(host?await pc.createAnswer():await pc.createOffer())
if(pc.iceGatheringState!=='complete')await new Promise(resolve=>{let timer=setTimeout(resolve,6000);pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete'){clearTimeout(timer);resolve()}}})
if(ended||peers.get(k)!==p)return
let r=await rpc(host?'answer':'offer',{sdp:pc.localDescription.sdp,peer:k,tag:token});if(r.full)return stop('Alle Plätze sind belegt. Bitte die Gastgeberin kontaktieren.');if(r.closed)stop('Der Raum ist noch nicht geöffnet oder bereits beendet.')}
async function poll(){if(ended)return
try{let r=await rpc('poll');if(ended)return;if(r.closed)return stop('Raum geschlossen')
if(host){for(let k of peers.keys())if(!r.peers.some(x=>x.peer===k&&x.tag===peers.get(k).token))drop(k)
for(let x of r.peers)if(!peers.has(x.peer))setup(x.peer,x.tag,x.offer).catch(()=>drop(x.peer))
status.textContent=Array.from(peers.values()).filter(p=>p.pc.connectionState==='connected').length+' verbunden · '+peers.size+' angemeldet · Kopfhörer verwenden. Nur deine eigenen Geräte werden gesendet.'}
else{let pc=peers.get('host').pc;if(r.answer&&!pc.remoteDescription)await pc.setRemoteDescription({type:'answer',sdp:r.answer});status.textContent=r.answer?'Falls nötig, Wiedergabe im Video starten.':'Warte auf die Gastgeberin …'}
fail=0}catch{if(++fail>2)return stop('Verbindung unterbrochen')}
loop=setTimeout(poll,3000)}
try{if(host){await rpc('open');if(trial&&!ended){let info=add(main,'article');add(info,'h3','Private Probe · Zwei Gäste');add(info,'p','Nur diesen Probecode teilen. Gäste öffnen '+location.origin+'/konto und wählen Technikprobe.');add(info,'code',when).style.overflowWrap='anywhere';btn(info,'Probecode kopieren',async()=>{try{await navigator.clipboard.writeText(when);status.textContent='Probecode kopiert'}catch{prompt('Probecode',when)}})}if(ended){await rpc('stop');return}}else await setup('host',tag);await poll()}catch{stop('Raum derzeit nicht verfügbar')}}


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
