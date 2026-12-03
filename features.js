(()=>{
const wait=()=>new Promise(resolve=>{const check=()=>window.WeightlessApp?resolve():setTimeout(check,80);check();});
wait().then(()=>{
const app=document.getElementById('appShell'),nav=document.getElementById('tabs');
if(!app||!nav)return;
const css=document.createElement('style');
css.textContent='.tabs{grid-template-columns:repeat(5,minmax(0,1fr))}.wlimg{width:100%;max-height:200px;object-fit:contain;background:#f2f6f3;border:1px dashed #ccd9d0;border-radius:12px;margin:8px 0}.wlrange{display:grid;grid-template-columns:1fr 85px;gap:8px;align-items:center}.wlrange input[type=range]{padding:0;accent-color:var(--green)}.wlresult{background:#142c24;color:white;border-radius:13px;padding:13px;display:flex;justify-content:space-between;margin:10px 0}.wlresult strong{font-size:23px}.wlrow{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:11px 0;border-bottom:1px solid var(--line)}.wlrow small{display:block;color:var(--muted)}.wl-chat{min-height:112px;max-height:360px;overflow-y:auto;display:flex;flex-direction:column;gap:9px;padding:12px;background:#f7faf8;border:1px solid var(--line);border-radius:15px}.wl-bubble{max-width:92%;padding:10px 12px;border-radius:14px;font-size:13px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}.wl-bubble.user{align-self:flex-end;background:#dff1e8;color:#234737}.wl-bubble.assistant{align-self:flex-start;background:#fff;border:1px solid #e4eae6}.wl-bubble img{display:block;max-width:190px;max-height:150px;object-fit:cover;border-radius:9px;margin-top:7px}.wl-ai-result{border:1px solid #cfe7d9;background:#f1faf4;border-radius:15px;padding:14px;margin-top:12px}.wl-ai-result strong{font-size:24px}.wl-ai-config{border-top:1px solid var(--line);padding-top:14px;margin-top:16px}.wl-ai-config summary{font-weight:750;color:#50645a;cursor:pointer}.wl-chat-actions{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}.wl-chat-actions textarea{width:100%;min-height:48px;max-height:110px;resize:vertical;border:1px solid #dce5df;background:#fbfdfb;border-radius:12px;padding:12px;color:var(--ink);font:inherit}.wl-chat-actions button{min-height:48px}.wl-status{min-height:20px}';
document.head.appendChild(css);
const tab=document.createElement('button');
tab.className='tab';tab.dataset.tab='foodTools';tab.innerHTML='<span class="ico">▣</span>KI-Chat';nav.appendChild(tab);
const screen=document.createElement('div');screen.id='foodToolsScreen';screen.className='screen';
screen.innerHTML=
'<div class="hero"><div class="eyebrow">Dein Essens-Chat</div><h2>Foto rein. Kalorien raus.</h2><p class="sub">Schick ein Bild, lass die Portion einschätzen und verbessere die Schätzung im Gespräch.</p></div>'+
'<div class="card"><div class="section-head" style="margin-top:0"><h3>Mit deiner Essens-KI sprechen</h3><span class="tag">Foto + Chat</span></div>'+
'<p class="muted small">Fotografiere deinen Teller. Die KI schätzt Gericht, Portionsgröße und Kalorien. Du kannst danach Zutaten, Öl, Soße oder Portionsgröße ergänzen.</p>'+
'<div id="wlAiMessages" class="wl-chat" aria-live="polite"><div class="wl-bubble assistant">Hallo! Schick mir ein Foto deines Essens. Ich nenne dir einen realistischen Schätzwert und eine Spanne. Du kannst anschließend alles korrigieren.</div></div>'+
'<div class="field" style="margin-top:12px"><label for="wlAiPhoto">Essensfoto hinzufügen</label><input id="wlAiPhoto" type="file" accept="image/*" capture="environment"></div>'+
'<img id="wlAiPreview" class="wlimg hidden" alt="Ausgewähltes Essen">'+
'<div class="wl-chat-actions"><textarea id="wlAiMessage" rows="2" maxlength="700" placeholder="z. B. Das ist eine normale Portion mit etwas Soße …"></textarea><button id="wlAiSend" class="primary" type="button">Senden</button></div>'+
'<p id="wlAiStatus" class="small muted wl-status" role="status" aria-live="polite">Noch nicht verbunden. Serveradresse und Zugangsschlüssel unten eintragen.</p><p class="small muted">Beim Senden wird das Foto an deinen Worker und OpenAI übertragen. Für die KI-Analyse können separate API-Kosten entstehen.</p>'+
'<div id="wlAiResult" class="wl-ai-result hidden"><div class="small muted">Aktuelle KI-Schätzung · du kannst den Wert ändern</div><div style="display:grid;grid-template-columns:minmax(0,1fr) 110px;gap:10px;align-items:end;margin-top:9px"><div class="field" style="margin:0"><label for="wlAiMeal">Gericht</label><input id="wlAiMeal" maxlength="70" placeholder="Gericht"></div><div class="field" style="margin:0"><label for="wlAiKcal">kcal</label><input id="wlAiKcal" type="number" min="1" max="5000" step="1"></div></div>'+
'<p id="wlAiRange" class="small muted" style="margin:9px 0 12px"></p><button id="wlAiAdd" class="primary full" type="button">Kalorien ins Tagebuch übernehmen</button></div>'+
'<div class="inline-actions" style="margin-top:10px"><button id="wlAiNew" class="secondary" type="button">Neue Mahlzeit</button></div>'+
'<details class="wl-ai-config"><summary>KI-Verbindung einrichten</summary><p class="small muted">Hier kommt nur die Adresse deines Workers und sein App-Zugangsschlüssel hinein – niemals dein OpenAI-API-Schlüssel.</p>'+
'<div class="field" style="margin-top:10px"><label for="wlEndpoint">Worker-Adresse</label><input id="wlEndpoint" type="url" autocomplete="url" placeholder="https://weightless-food-ai.deinname.workers.dev/estimate-food"></div>'+
'<div class="field"><label for="wlAiToken">App-Zugangsschlüssel</label><input id="wlAiToken" type="password" autocomplete="off" placeholder="Dein geheimer Worker-Zugangsschlüssel"></div>'+
'<p class="small muted">Der Zugangsschlüssel wird separat auf diesem Gerät gespeichert und nicht in dein Weightless-Backup übernommen. Die Fotos werden bei einer Analyse an deinen Worker und OpenAI übertragen.</p></details></div>'+
'<div class="card"><div class="section-head" style="margin-top:0"><h3>Nährwerttabelle fotografieren</h3><span class="tag">OCR</span></div><p class="muted small">Der Scanner erkennt kcal pro 100 g oder 100 ml auf dem Etikett. Bitte prüfe den erkannten Wert.</p>'+
'<div class="field"><label for="wlPhoto">Nährwerttabelle</label><input id="wlPhoto" type="file" accept="image/*" capture="environment"></div><img id="wlPreview" class="wlimg hidden" alt="Nährwerttabelle">'+
'<p id="wlStatus" class="small muted">Foto auswählen oder kcal manuell eingeben.</p><div class="grid"><div class="field"><label for="wlName">Produktname im Tagebuch</label><input id="wlName" maxlength="70" autocomplete="off" placeholder="z. B. Mandarinen" aria-describedby="wlNameHint"><small id="wlNameHint" class="muted">Dieser Name wird später in deiner Übersicht angezeigt.</small></div><div class="field"><label for="wl100">kcal pro 100 g/ml</label><input id="wl100" type="number" min="0" max="1000" placeholder="z. B. 380"></div></div>'+
'<div class="field"><label for="wlRange">Produktmenge</label><div class="wlrange"><input id="wlRange" type="range" min="0" max="500" step="5" value="100"><input id="wlGrams" type="number" min="0" max="3000" value="100"></div><small id="wlGramsText" class="muted">100 g</small></div>'+
'<div class="wlresult"><div><small>Portion kcal</small><br><strong id="wlKcal">0</strong></div><div style="text-align:right"><small>Punkte</small><br><strong id="wlPoints">0</strong></div></div><button id="wlAdd" class="primary full" type="button">Portion ins Tagebuch</button><button id="wlSavePortion" class="secondary full" type="button" style="margin-top:8px">Portion als Gericht speichern</button></div>'+
'<div class="card"><div class="section-head" style="margin-top:0"><h3>Gespeicherte Gerichte</h3><span class="tag">Favoriten</span></div><div class="grid"><div class="field"><label for="wlMeal">Gericht</label><input id="wlMeal" maxlength="70" placeholder="z. B. Omelett"></div><div class="field"><label for="wlMealKcal">kcal pro Portion</label><input id="wlMealKcal" type="number" min="1" max="5000" placeholder="z. B. 420"></div></div><button id="wlSaveMeal" class="secondary full" type="button">Lieblingsgericht speichern</button><div id="wlFavorites" style="margin-top:12px"></div></div>';
app.appendChild(screen);
tab.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===tab));document.querySelectorAll('.screen').forEach(x=>x.classList.toggle('active',x===screen));window.scrollTo({top:0,behavior:'smooth'});renderFavs();});
const $=id=>document.getElementById(id),api=()=>window.WeightlessApp.getState(),fmt=n=>Number(n||0).toLocaleString('de-DE',{maximumFractionDigits:1}),esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function calc(){const g=Number($('wlGrams').value)||0,k=Number($('wl100').value)||0,v=Math.round(g*k/100);$('wlRange').value=Math.min(500,g);$('wlGramsText').textContent=fmt(g)+' g';$('wlKcal').textContent=fmt(v)+' kcal';$('wlPoints').textContent=fmt(v/10);return v;}
function add(name,kcal,source){window.WeightlessApp.addFood(name,Math.round(kcal),source);}
function renderFavs(){const s=api();s.savedMeals=Array.isArray(s.savedMeals)?s.savedMeals:[];$('wlFavorites').innerHTML=s.savedMeals.length?s.savedMeals.map(m=>'<div class="wlrow"><div><strong>'+esc(m.name)+'</strong><small>'+fmt(m.kcal)+' kcal</small></div><div><button class="primary" data-wla="'+esc(m.id)+'" type="button">+ Add</button> <button class="del" data-wld="'+esc(m.id)+'" type="button">×</button></div></div>').join(''):'<div class="empty">Noch keine gespeicherten Gerichte.</div>';document.querySelectorAll('[data-wla]').forEach(b=>b.onclick=()=>{const m=s.savedMeals.find(x=>x.id===b.dataset.wla);if(m)add(m.name,m.kcal,'saved-meal');});document.querySelectorAll('[data-wld]').forEach(b=>b.onclick=()=>{s.savedMeals=s.savedMeals.filter(x=>x.id!==b.dataset.wld);window.WeightlessApp.save();renderFavs();});}
$('wlEndpoint').value=(api().settings&&api().settings.aiEndpoint)||'';
let storedToken='';try{storedToken=localStorage.getItem('weightless.ai.workerToken')||'';}catch(e){}
$('wlAiToken').value=storedToken;
$('wlEndpoint').onchange=()=>{const s=api();s.settings=s.settings||{};s.settings.aiEndpoint=$('wlEndpoint').value.trim();window.WeightlessApp.save();};
$('wlAiToken').onchange=()=>{try{localStorage.setItem('weightless.ai.workerToken',$('wlAiToken').value.trim());}catch(e){$('wlAiStatus').textContent='Der Zugangsschlüssel konnte nicht lokal gespeichert werden.';}};
$('wlRange').oninput=()=>{$('wlGrams').value=$('wlRange').value;calc();};$('wlGrams').oninput=calc;$('wl100').oninput=calc;
$('wlAdd').addEventListener('click',event=>{event.preventDefault();event.stopPropagation();const button=$('wlAdd'),status=$('wlStatus');try{const grams=Number($('wlGrams').value)||0,per100=Number($('wl100').value)||0,v=Math.round(grams*per100/100),name=$('wlName').value.trim();if(!name){status.textContent='Bitte zuerst den Produktnamen eingeben.';$('wlName').focus();return;}if(grams<=0||per100<=0||v<=0){status.textContent='Bitte Produktmenge und kcal pro 100 g prüfen.';return;}if(!window.WeightlessApp||typeof window.WeightlessApp.addFood!=='function')throw new Error('Tagebuch-Funktion nicht verfügbar. Bitte App neu öffnen.');const before=window.WeightlessApp.getState().food.length;window.WeightlessApp.addFood(name+' ('+fmt(grams)+' g)',v,'nutrition-label');const after=window.WeightlessApp.getState().food.length;if(after!==before+1)throw new Error('Der Eintrag wurde nicht übernommen.');status.textContent=fmt(v)+' kcal wurden ins Tagebuch eingetragen.';button.textContent='Eingetragen ✓';button.disabled=true;setTimeout(()=>{button.textContent='Portion ins Tagebuch';button.disabled=false;},1300);}catch(error){status.textContent='Eintrag fehlgeschlagen: '+(error&&error.message?error.message:'Bitte App neu öffnen.');console.error('Weightless scanner add failed',error);alert(status.textContent);}});
$('wlSavePortion').onclick=()=>{const v=calc(),n=$('wlName').value.trim();if(!n){$('wlStatus').textContent='Bitte zuerst den Produktnamen eingeben.';$('wlName').focus();return;}if(v<=0)return alert('Bitte Produkt und Portion prüfen.');saveFav(n+' ('+fmt($('wlGrams').value)+' g)',v);};
$('wlSaveMeal').onclick=()=>{const n=$('wlMeal').value.trim(),v=Number($('wlMealKcal').value);if(!n||v<=0)return alert('Gericht und kcal pro Portion eingeben.');saveFav(n,v);$('wlMeal').value='';$('wlMealKcal').value='';};
$('wlPhoto').onchange=async e=>{const file=e.target.files[0];if(!file)return;$('wlPreview').src=URL.createObjectURL(file);$('wlPreview').classList.remove('hidden');$('wlStatus').textContent='Texterkennung läuft …';try{if(!window.Tesseract)throw Error('OCR-Modul nicht geladen; Werte bitte manuell eingeben.');const r=await Tesseract.recognize(file,'deu+eng'),raw=(r.data.text||''),txt=raw.toLowerCase().replace(/,/g,'.').replace(/[\u00a0\u202f]/g,' '),basis=txt.match(/(?:pro|je|per|for)\s*100\s*(g|gr|ml)\b|\b100\s*(g|gr|ml)\b/),unit=basis?(basis[1]||basis[2]).replace('gr','g'):'',lines=txt.split(/\n+/).map(x=>x.trim()).filter(Boolean),kcalLines=lines.filter(x=>/kcal|calories?/.test(x)),candidates=[];for(const line of kcalLines){const re=/(\d{2,4}(?:\.\d+)?)\s*(?:kcal|calories?)|(?:kcal|calories?)\s*[:.]?\s*(\d{2,4}(?:\.\d+)?)/gi;let m;while((m=re.exec(line))!==null){const value=Number(m[1]||m[2]);if(value>0&&value<=1000)candidates.push({value,line});}}const explicit=candidates.find(c=>/(?:pro|je|per|for)\s*100\s*(?:g|gr|ml)|\b100\s*(?:g|gr|ml)\b/.test(c.line));const chosen=explicit||((unit&&candidates.length)?candidates[0]:null);if(chosen&&unit&&(!r.data.confidence||r.data.confidence>=35)){$('wl100').value=Math.round(chosen.value);$('wlStatus').textContent='Erkannt: '+Math.round(chosen.value)+' kcal pro 100 '+(unit==='ml'?'ml':'g')+'. Bitte Etikett prüfen.';}else{$('wlStatus').textContent='Bild nicht erkannt. Bitte Nährwerttabelle schärfer und vollständig fotografieren oder kcal pro 100 g/ml manuell eintragen.';}calc();}catch(err){$('wlStatus').textContent=err.message||'Texterkennung fehlgeschlagen.';}};
let chatHistory=[],pendingImageData=null,currentEstimate=null,chatBusy=false;
function bubble(role,text,imageData){const box=document.createElement('div');box.className='wl-bubble '+role;const content=document.createElement('div');content.textContent=text;box.appendChild(content);if(imageData){const img=document.createElement('img');img.src=imageData;img.alt='Gesendetes Essensfoto';box.appendChild(img);}const list=$('wlAiMessages');list.appendChild(box);list.scrollTop=list.scrollHeight;}
function setAiStatus(message,isError){$('wlAiStatus').textContent=message;$('wlAiStatus').style.color=isError?'#a23f3f':'';}
function compressImage(file){return new Promise((resolve,reject)=>{if(!file||!file.type||!/^image\/(jpeg|png|webp|heic|heif)$/i.test(file.type)){reject(new Error('Bitte ein Bild im Format JPEG, PNG oder WebP auswählen.'));return;}const objectUrl=URL.createObjectURL(file),img=new Image();img.onload=()=>{try{const max=1500,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw new Error('Bild konnte nicht vorbereitet werden.');ctx.drawImage(img,0,0,canvas.width,canvas.height);let data=canvas.toDataURL('image/jpeg',0.82);if(data.length>5500000)data=canvas.toDataURL('image/jpeg',0.68);URL.revokeObjectURL(objectUrl);if(data.length>5500000)throw new Error('Foto ist zu groß. Bitte ein kleineres Bild auswählen.');resolve(data);}catch(error){URL.revokeObjectURL(objectUrl);reject(error);}};img.onerror=()=>{URL.revokeObjectURL(objectUrl);reject(new Error('Das Bildformat kann Safari nicht lesen. Bitte als JPEG fotografieren oder auswählen.'));};img.src=objectUrl;});}
$('wlAiPhoto').onchange=async e=>{const file=e.target.files&&e.target.files[0];if(!file)return;setAiStatus('Foto wird für die Übertragung vorbereitet …');try{pendingImageData=await compressImage(file);$('wlAiPreview').src=pendingImageData;$('wlAiPreview').classList.remove('hidden');setAiStatus('Foto bereit. Schreibe noch dazu, was auf dem Teller ist – oder sende das Bild direkt.');}catch(error){pendingImageData=null;$('wlAiPreview').classList.add('hidden');setAiStatus(error.message,true);}};
function showEstimate(data){const kcal=Number(data.estimatedKcal);if(!Number.isFinite(kcal)||kcal<=0||kcal>5000)return;currentEstimate=data;$('wlAiMeal').value=String(data.mealName||'Geschätztes Essen').slice(0,70);$('wlAiKcal').value=Math.round(kcal);const low=Number(data.kcalLow),high=Number(data.kcalHigh),confidence=({low:'niedrig',medium:'mittel',high:'hoch'})[data.confidence]||'mittel';$('wlAiRange').textContent=(Number.isFinite(low)&&Number.isFinite(high)&&low>0&&high>=low?'Geschätzte Spanne: '+fmt(low)+'–'+fmt(high)+' kcal · ':'')+'Sicherheit der Schätzung: '+confidence+'. Foto-Schätzung bitte selbst prüfen.';$('wlAiResult').classList.remove('hidden');$('wlAiAdd').disabled=false;$('wlAiAdd').textContent='Kalorien ins Tagebuch übernehmen';}
async function sendChat(){if(chatBusy)return;const text=$('wlAiMessage').value.trim(),imageData=pendingImageData;if(!text&&!imageData){setAiStatus('Bitte ein Foto auswählen oder eine Nachricht schreiben.',true);return;}const endpoint=$('wlEndpoint').value.trim(),token=$('wlAiToken').value.trim();if(!endpoint){setAiStatus('Bitte zuerst die Worker-Adresse unter „KI-Verbindung einrichten“ eintragen.',true);return;}if(!token){setAiStatus('Bitte zuerst den App-Zugangsschlüssel unter „KI-Verbindung einrichten“ eintragen.',true);$('wlAiToken').focus();return;}let message=text;if(!message&&imageData)message='Bitte erkenne das Gericht auf dem Foto und schätze die Kalorien für die gesamte Portion.';if(!/^https:\/\//i.test(endpoint)){setAiStatus('Die Worker-Adresse muss mit https:// beginnen.',true);return;}chatBusy=true;$('wlAiSend').disabled=true;$('wlAiSend').textContent='…';$('wlAiMessage').value='';bubble('user',message,imageData);chatHistory.push({role:'user',content:message});if(chatHistory.length>14)chatHistory=chatHistory.slice(-14);pendingImageData=null;$('wlAiPhoto').value='';$('wlAiPreview').classList.add('hidden');setAiStatus('Die KI analysiert dein Essen …');try{const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify({messages:chatHistory,imageDataUrl:imageData})});let data={};try{data=await response.json();}catch(e){}if(!response.ok)throw new Error(data.error||('Serverfehler HTTP '+response.status));if(typeof data.reply!=='string'||!data.reply.trim())throw new Error('Die KI hat keine lesbare Antwort geliefert.');bubble('assistant',data.reply);chatHistory.push({role:'assistant',content:data.reply});if(chatHistory.length>14)chatHistory=chatHistory.slice(-14);if(Number.isFinite(Number(data.estimatedKcal))&&Number(data.estimatedKcal)>0)showEstimate(data);setAiStatus(data.needsClarification?'Die KI benötigt noch eine Angabe von dir.':'Analyse abgeschlossen. Prüfe den Schätzwert und passe ihn bei Bedarf an.');}catch(error){setAiStatus('KI nicht erreichbar: '+(error&&error.message?error.message:'Unbekannter Fehler'),true);bubble('assistant','Das hat gerade nicht funktioniert. Prüfe die Worker-Adresse und die Verbindung. Du kannst es erneut versuchen.');}finally{chatBusy=false;$('wlAiSend').disabled=false;$('wlAiSend').textContent='Senden';}}
$('wlAiSend').onclick=sendChat;
$('wlAiMessage').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendChat();}});
$('wlAiAdd').onclick=()=>{const name=$('wlAiMeal').value.trim()||'Foto-Mahlzeit',kcal=Number($('wlAiKcal').value);if(!Number.isFinite(kcal)||kcal<=0||kcal>5000){setAiStatus('Bitte einen gültigen Wert zwischen 1 und 5.000 kcal eingeben.',true);$('wlAiKcal').focus();return;}try{add(name,Math.round(kcal),'photo-ai-chat');$('wlAiAdd').disabled=true;$('wlAiAdd').textContent='Eingetragen ✓';setAiStatus(name+' · '+fmt(kcal)+' kcal wurden ins Tagebuch übernommen.');}catch(error){setAiStatus('Speichern fehlgeschlagen: '+error.message,true);}};
$('wlAiNew').onclick=()=>{if(chatBusy)return;chatHistory=[];pendingImageData=null;currentEstimate=null;$('wlAiMessage').value='';$('wlAiPhoto').value='';$('wlAiPreview').classList.add('hidden');$('wlAiResult').classList.add('hidden');$('wlAiMessages').replaceChildren();bubble('assistant','Neue Mahlzeit gestartet. Schick mir ein Foto und ich schätze die Kalorien.');setAiStatus('Bereit für das nächste Essen.');};
calc();renderFavs();
});
})();


(function initBlsFoodSearch(){
  const form=document.getElementById('foodForm');
  const nameInput=document.getElementById('foodName');
  const kcalInput=document.getElementById('foodCalories');
  if(!form||!nameInput||!kcalInput||document.getElementById('wlBlsResults'))return;

  const nameField=nameInput.closest('.field');
  const kcalLabel=form.querySelector('label[for="foodCalories"]');
  const originalKcalLabel=kcalLabel?kcalLabel.textContent:'Kalorien (kcal)';
  const measureRow=document.createElement('div');measureRow.className='form-row wlbls-measure';
  measureRow.innerHTML='<div class="field"><label for="wlMainAmount">Menge</label><input id="wlMainAmount" type="number" min="0.1" max="3000" step="0.1" value="1" inputmode="decimal"></div><div class="field"><label for="wlMainUnit">Einheit</label><select id="wlMainUnit"><option value="g">Gramm (g)</option><option value="ml">Milliliter (ml)</option><option value="piece">Stück</option><option value="slice">Scheibe</option><option value="cup">Tasse</option><option value="mug">Becher</option><option value="tsp">Teelöffel</option><option value="tbsp">Esslöffel</option><option value="portion">Portion</option></select></div>';
  nameField.insertAdjacentElement('afterend',measureRow);
  const mainAmount=measureRow.querySelector('#wlMainAmount'),mainUnit=measureRow.querySelector('#wlMainUnit');
  kcalInput.type='text';kcalInput.inputMode='numeric';kcalInput.readOnly=false;kcalInput.placeholder='Kalorien manuell oder Lebensmittel auswählen';
  if(kcalLabel)kcalLabel.textContent='Kalorien (kcal)';
  let selectedFood=null;
  let searchTimer=null;
  let requestNumber=0;

  const style=document.createElement('style');
  style.textContent=[
    '.wlbls-results{display:grid;gap:6px;margin:8px 0 12px}',
    '.wlbls-result{width:100%;text-align:left;background:#f8fbf9;border:1px solid #dce5df;border-radius:12px;padding:10px 12px;color:#17211f}',
    '.wlbls-result strong{display:block;font-size:13px}',
    '.wlbls-result small{display:block;color:#64736b;font-size:11px;margin-top:2px}',
    '.wlbls-meta{font-size:12px;line-height:1.45;margin:8px 0 12px}',
    '.wlbls-portion{display:flex;align-items:end;gap:10px}',
    '.wlbls-portion .field{flex:1;margin-bottom:12px}',
    '.wlbls-portion input{max-width:180px}',
    '.wlbls-measure{margin:12px 0 0}',
    '.wlbls-measure .field{flex:1;min-width:0}',
    '.wlbls-measure input,.wlbls-measure select{width:100%;min-width:0}',
    '.wlbls-source{font-size:10px;color:#77857e;line-height:1.45;margin:9px 0 0}'
  ].join('');
  document.head.appendChild(style);

  const results=document.createElement('div');
  results.id='wlBlsResults';
  results.className='wlbls-results';
  results.setAttribute('role','listbox');
  results.setAttribute('aria-label','Lebensmittel aus dem Bundeslebensmittelschlüssel');
  nameField.insertAdjacentElement('afterend',results);

  const portionWrap=document.createElement('div');portionWrap.className='wlbls-portion hidden';
  portionWrap.innerHTML='<div class="small muted" id="wlBlsConversion"></div>';results.insertAdjacentElement('afterend',portionWrap);
  const unitSelect=mainUnit,amountInput=mainAmount;let unitOptions=[];

  const details=document.createElement('div');
  details.className='note hidden wlbls-meta';
  details.setAttribute('aria-live','polite');
  portionWrap.insertAdjacentElement('afterend',details);

  const attribution=document.createElement('p');
  attribution.className='wlbls-source';
  attribution.innerHTML='Nährwertdaten: Max Rubner-Institut (2025), Bundeslebensmittelschlüssel (BLS) 4.0, DOI <a href="https://doi.org/10.25826/Data20251217-134202-0" target="_blank" rel="noopener">10.25826/Data20251217-134202-0</a> · Lizenz <a href="https://creativecommons.org/licenses/by/4.0/deed.de" target="_blank" rel="noopener">CC BY 4.0</a>. Suche/JSON-Aufbereitung: <a href="https://food-index.de/developers" target="_blank" rel="noopener">FoodIndex</a>. Die App rechnet die Werte auf deine Portionsmenge um.';
  form.appendChild(attribution);

  nameInput.setAttribute('autocomplete','off');
  nameInput.setAttribute('aria-controls','wlBlsResults');
  nameInput.setAttribute('aria-autocomplete','list');

  function number(value){
    const n=Number(value);
    return Number.isFinite(n)?n:NaN;
  }

  function extractRows(payload){
    if(Array.isArray(payload))return payload;
    if(!payload||typeof payload!=='object')return [];
    const candidates=[payload.results,payload.items,payload.foods,payload.data,payload.hits,payload.entries];
    for(const value of candidates){
      if(Array.isArray(value))return value;
      if(value&&typeof value==='object'){
        for(const nested of [value.results,value.items,value.foods,value.entries]){
          if(Array.isArray(nested))return nested;
        }
      }
    }
    return [];
  }

  function normalise(row){
    if(!row||typeof row!=='object')return null;
    const name=String(row.name||row.foodName||row.title||row.label||'').trim();
    const kcal=number(row.kcal??row.macros?.kcal??row.energyKcal??row.calories);
    if(!name||!Number.isFinite(kcal)||kcal<0||kcal>1000)return null;
    const id=String(row.id||row.code||name);
    const category=String(row.category?.key||row.categoryKey||id.charAt(0)||'').toUpperCase();
    return {id,name,kcal,category};
  }

  function setResultMessage(message){
    results.replaceChildren();
    const p=document.createElement('div');
    p.className='small muted';
    p.textContent=message;
    results.appendChild(p);
  }

  function updatePortion(){if(!selectedFood)return;const option=unitOptions.find(x=>x.key===unitSelect.value),amount=number(amountInput.value);
    if(!option||!Number.isFinite(amount)||amount<=0||amount>3000){kcalInput.value='💨';$('wlBlsConversion').textContent='Menge prüfen.';details.textContent='Bitte gültige Menge eingeben.';return;}
    if(!option.grams){kcalInput.value='💨';$('wlBlsConversion').textContent='Diese Einheit passt nicht zu diesem Lebensmittel.';details.textContent='Keine Berechnung: '+option.label+' ist für '+selectedFood.name+' keine sinnvolle Portionsangabe.';return;}
    const grams=amount*option.grams;if(!Number.isFinite(grams)||grams<=0||grams>3000){kcalInput.value='💨';details.textContent='Menge außerhalb des zulässigen Bereichs.';return;}
    const kcal=Math.round(selectedFood.kcal*grams/100);kcalInput.value=String(kcal);$('wlBlsConversion').textContent='Entspricht ca. '+fmt(grams)+' g essbarem Anteil.';
    details.textContent=selectedFood.name+' · '+selectedFood.kcal+' kcal / 100 g · '+fmt(amount)+' × '+option.label+' = ca. '+fmt(grams)+' g · '+kcal+' kcal. Haushaltsmaße sind Näherungswerte.';
  }

  function buildUnitOptions(food){
    const name=food.name.toLocaleLowerCase('de-DE');
    const category=String(food.category||'').toUpperCase();
    const options=[{key:'g',label:'Gramm (g)',grams:1,approx:false},{key:'ml',label:'Milliliter (ml)',grams:/wasser|kaffee|tee|saft|milch|getränk|cola|limonade/.test(name)?1:null,approx:true},{key:'piece',label:'Stück',grams:null,approx:true},{key:'slice',label:'Scheibe',grams:null,approx:true},{key:'cup',label:'Tasse',grams:/kaffee|tee|wasser/.test(name)?200:null,approx:true},{key:'mug',label:'Becher',grams:/kaffee|tee|wasser/.test(name)?250:/joghurt|quark|skyr/.test(name)?150:null,approx:true},{key:'tsp',label:'Teelöffel',grams:/öl/.test(name)?4.6:/honig|zucker|marmelade/.test(name)?7:null,approx:true},{key:'tbsp',label:'Esslöffel',grams:/öl/.test(name)?13.7:/honig|zucker|marmelade/.test(name)?20:null,approx:true},{key:'portion',label:'Portion',grams:null,approx:true}];
    const add=(label,grams,approx=true)=>options.push({key:'preset'+options.length,label,grams,approx});
    const isPear=/birn/.test(name),isApple=/apfel/.test(name),isBanana=/banane/.test(name),isOrange=/orange|mandarine|zitrone/.test(name),isAvocado=/avocado/.test(name),isKiwi=/kiwi/.test(name);
    const isFruit=category==='F'||/obst|beere|frucht/.test(name);
    const isEgg=/ei( |,|$)|eier/.test(name);
    const vegetableWeights=[[/tomat/,120],[/gurke/,300],[/paprika/,150],[/zwiebel/,80],[/karotte|möhre/,70],[/kartoffel/,150],[/zucchini/,250],[/champignon/,20],[/knoblauch/,5]];
    const vegetableMatch=vegetableWeights.find(([pattern])=>pattern.test(name));
    const isBread=/brot|brötchen|semmel|toast|baguette|knäckebrot|fladenbrot/.test(name);
    const isSliceFood=/käse|aufschnitt|wurst|schinken|salami/.test(name);
    const isNut=/nuss|mandel|haselnuss|walnuss|cashew|erdnuss|pistaz/.test(name);
    const isCereal=/haferflock|müsli|cornflakes|flakes|reis|nudel|pasta|mehl|grieß/.test(name);
    const isDairy=/milch|joghurt|jogurt|quark|skyr|kefir|buttermilch|sahne/.test(name);
    const isOil=/öl|olivenöl|sonnenblumenöl/.test(name);
    const isDrink=(category==='N'||/kaffee|tee|wasser|saft|schorle|limonade|cola|getränk|milch/.test(name))&&!/bohne|gemahlen|pulver|konzentrat/.test(name);
    const isSoup=/suppe|brühe|bouillon/.test(name);
    if(isPear){add('1 Birne, klein (ca. 130 g)',130);add('1 Birne, mittel (ca. 170 g)',170);add('1 Birne, groß (ca. 220 g)',220);}
    else if(isApple){add('1 Apfel, klein (ca. 120 g)',120);add('1 Apfel, mittel (ca. 150 g)',150);add('1 Apfel, groß (ca. 200 g)',200);}
    else if(isBanana){add('1 Banane, klein (ca. 90 g)',90);add('1 Banane, mittel (ca. 120 g)',120);add('1 Banane, groß (ca. 150 g)',150);}
    else if(isOrange){add('1 Stück, klein (ca. 100 g)',100);add('1 Stück, mittel (ca. 130 g)',130);add('1 Stück, groß (ca. 180 g)',180);}
    else if(isAvocado){add('½ Avocado (ca. 70 g)',70);add('1 Avocado (ca. 140 g)',140);}
    else if(isKiwi){add('1 Kiwi (ca. 75 g)',75);add('2 Kiwi (ca. 150 g)',150);}
    else if(isFruit){add('1 Stück, klein (ca. 100 g)',100);add('1 Stück, mittel (ca. 150 g)',150);add('1 Stück, groß (ca. 200 g)',200);add('1 Handvoll (ca. 80 g)',80);}
    if(vegetableMatch){const g=vegetableMatch[1];add('1 Stück (ca. '+g+' g)',g);add('2 Stück (ca. '+(g*2)+' g)',g*2);}
    if(category==='G'||vegetableMatch){add('1 Portion Gemüse (ca. 150 g)',150);add('1 Handvoll (ca. 30 g)',30);}
    if(isEgg){add('1 Ei (ca. 60 g essbarer Anteil)',60);add('2 Eier (ca. 120 g)',120);}
    if(isBread){add('1 Scheibe (ca. 40 g)',40);add('2 Scheiben (ca. 80 g)',80);if(/brötchen|semmel/.test(name))add('1 Brötchen (ca. 60 g)',60);}
    if(isSliceFood){add('1 Scheibe (ca. 25 g)',25);add('2 Scheiben (ca. 50 g)',50);}
    if(isNut){add('1 Esslöffel (ca. 10 g)',10);add('1 Handvoll (ca. 30 g)',30);}
    if(isCereal){add('1 Esslöffel (ca. 10 g)',10);add('1 Portion / Schale (ca. 50 g)',50);}
    if(isDairy){add('1 Becher (ca. 150 g)',150);add('1 Esslöffel (ca. 15 g)',15);}
    if(isOil){add('1 Teelöffel (ca. 5 ml / 4,6 g)',4.6);add('1 Esslöffel (ca. 15 ml / 13,7 g)',13.7);add('Milliliter (ca. 0,91 g/ml)',0.91);}
    if(isDrink){add('1 kleine Tasse (150 ml)',150);add('1 Tasse (200 ml)',200);add('1 Becher (250 ml)',250);add('1 Flasche (0,5 l / 500 ml)',500);add('Milliliter (ca. 1 g/ml)',1);}
    // Common beverage serving sizes; volume is converted to an approximate gram amount
    // (about 1 g/ml for typical drinks). Actual calories still come from the selected food.
    if(isDrink&&/bier|pils|weizen|helles|lager|radler|alkoholfrei|malzbier/.test(name)){
      add('1 Bierflasche (0,33 l)',330);
      add('1 kleines Bierglas (0,3 l)',300);
      add('1 großes Bierglas (0,5 l)',500);
      add('1 Maßkrug (1 l)',1000);
    }
    if(isDrink&&/wein|sekt|prosecco|champagner/.test(name)){
      add('1 kleines Glas (0,1 l)',100);
      add('1 Glas (0,2 l)',200);
      add('1 Flasche (0,75 l)',750);
    }
    if(isDrink&&/schnaps|likör|shot|vodka|wodka|whisky|whiskey|gin|rum/.test(name)){
      add('1 Shot (2 cl)',20);
      add('1 doppelter Shot (4 cl)',40);
      add('1 kleines Glas (2 cl)',20);
    }
    if(isSoup){add('1 Teller (ca. 250 ml)',250);add('1 Tasse (200 ml)',200);}
    if(!isOil&&!isDrink&&!isSoup&&(/soße|sauce|honig|sirup|senf|ketchup|marmelade|konfitüre/.test(name))){add('1 Teelöffel (ca. 5 g)',5);add('1 Esslöffel (ca. 15 g)',15);}
    const get=key=>options.find(x=>x.key===key),piece=get('piece'),slice=get('slice'),cup=get('cup'),mug=get('mug'),portion=get('portion');
    if(isPear)piece.grams=170;else if(isApple)piece.grams=150;else if(isBanana)piece.grams=120;else if(isOrange)piece.grams=130;else if(isAvocado)piece.grams=140;else if(isKiwi)piece.grams=75;else if(isEgg)piece.grams=60;else if(vegetableMatch)piece.grams=vegetableMatch[1];else if(isFruit)piece.grams=150;
    if(isBread)slice.grams=/brötchen|semmel/.test(name)?60:40;else if(isSliceFood)slice.grams=25;
    if(isDrink){cup.grams=/kaffee|tee|wasser/.test(name)?200:150;mug.grams=250;get('ml').grams=1;}
    if(isDairy){mug.grams=150;portion.grams=150;}if(isSoup){cup.grams=200;mug.grams=250;portion.grams=250;get('ml').grams=1;}if(isCereal)portion.grams=50;
    if(isOil){get('ml').grams=0.91;get('tsp').grams=4.6;get('tbsp').grams=13.7;}if(/kaffee|tee|wasser/.test(name)){cup.grams=200;mug.grams=250;}
    return options;
  }

  function clearSelection(clearCalories){selectedFood=null;portionWrap.classList.add('hidden');details.classList.add('hidden');kcalInput.readOnly=false;kcalInput.placeholder='Kalorien manuell eingeben';if(kcalLabel)kcalLabel.textContent='Kalorien (kcal)';if(clearCalories)kcalInput.value='';}

  function chooseFood(food){selectedFood=food;nameInput.value=food.name;portionWrap.classList.remove('hidden');details.classList.remove('hidden');kcalInput.readOnly=true;kcalInput.placeholder='Automatisch berechnet';if(kcalLabel)kcalLabel.textContent='Berechnete Kalorien (kcal)';
    unitOptions=buildUnitOptions(food);const lower=food.name.toLocaleLowerCase('de-DE');unitSelect.value=/birn|apfel|banane|orange|tomat|kartoffel/.test(lower)?'piece':/brot|toast|brötchen|käse|schinken/.test(lower)?'slice':/kaffee|tee|wasser/.test(lower)?'cup':'g';amountInput.value='1';updatePortion();results.replaceChildren();
  }

  function renderResults(rows,query){
    results.replaceChildren();
    const foods=rows.map(normalise).filter(Boolean).slice(0,8);
    if(!foods.length){
      setResultMessage('Keine passenden Treffer im BLS gefunden. Du kannst die Kalorien weiterhin manuell eintragen.');
      return;
    }
    const heading=document.createElement('div');
    heading.className='small muted';
    heading.textContent='Passendes Lebensmittel auswählen (Nährwerte je 100 g):';
    results.appendChild(heading);
    foods.forEach(food=>{
      const button=document.createElement('button');
      button.type='button';
      button.className='wlbls-result';
      button.setAttribute('role','option');
      const strong=document.createElement('strong');
      strong.textContent=food.name;
      const small=document.createElement('small');
      small.textContent=food.kcal+' kcal / 100 g';
      button.append(strong,small);
      button.addEventListener('click',()=>chooseFood(food));
      results.appendChild(button);
    });
  }

  async function searchFoods(query){
    const current=++requestNumber;
    try{
      const url='https://food-index.de/api/v1/search?q='+encodeURIComponent(query)+'&limit=8';
      const response=await fetch(url,{headers:{Accept:'application/json'}});
      if(!response.ok)throw new Error('HTTP '+response.status);
      const payload=await response.json();
      if(current!==requestNumber)return;
      renderResults(extractRows(payload),query);
    }catch(error){
      if(current!==requestNumber)return;
      setResultMessage('Die Lebensmittelsuche ist gerade nicht erreichbar. Bitte prüfe deine Internetverbindung oder trage die Kalorien manuell ein.');
    }
  }

  nameInput.addEventListener('input',()=>{
    if(selectedFood&&nameInput.value.trim()!==selectedFood.name)clearSelection(true);
    clearTimeout(searchTimer);
    const query=nameInput.value.trim();
    requestNumber++;
    results.replaceChildren();
    if(query.length<2)return;
    setResultMessage('Suche in über 7.000 Lebensmitteleinträgen …');
    searchTimer=setTimeout(()=>searchFoods(query),250);
  });

  unitSelect.addEventListener('change',updatePortion);
  amountInput.addEventListener('input',updatePortion);
  kcalInput.addEventListener('input',()=>{
    if(!selectedFood)kcalInput.value=kcalInput.value.replace(/[^0-9]/g,'');
  });

  const saveStatus=document.createElement('p');
  saveStatus.className='small muted';
  saveStatus.setAttribute('role','status');
  saveStatus.setAttribute('aria-live','polite');
  form.insertAdjacentElement('afterend',saveStatus);

  function showSaveStatus(message,isError=false){
    saveStatus.textContent=message;
    saveStatus.style.color=isError?'#a23f3f':'';
  }

  // One submit handler covers both tapping "+ Essen" and submitting with the keyboard.
  // Capture phase prevents the older form handler from writing the same entry a second time.
  form.addEventListener('submit',event=>{
    event.preventDefault();
    event.stopImmediatePropagation();

    const foodName=nameInput.value.trim();
    const rawCalories=kcalInput.value.trim();
    const calories=Number(rawCalories);

    if(!foodName){
      showSaveStatus('Bitte zuerst ein Lebensmittel eingeben.',true);
      nameInput.focus();
      return;
    }
    if(!/^\d+$/.test(rawCalories)||!Number.isFinite(calories)||calories<0||calories>10000){
      showSaveStatus('Bitte ein Lebensmittel auswählen und eine gültige Kalorienzahl berechnen lassen.',true);
      kcalInput.focus();
      return;
    }
    if(!window.WeightlessApp||typeof window.WeightlessApp.addFood!=='function'){
      showSaveStatus('Speichern ist gerade nicht verfügbar. Bitte die App neu laden.',true);
      return;
    }

    try{
      window.WeightlessApp.addFood(foodName,Math.round(calories),selectedFood?'food-form':'manual-food');
      nameInput.value='';
      kcalInput.value='';
      amountInput.value='1';
      unitSelect.value='g';
      unitOptions=[];
      selectedFood=null;
      portionWrap.classList.add('hidden');
      details.classList.add('hidden');
      results.replaceChildren();
      kcalInput.readOnly=false;
      kcalInput.placeholder='Kalorien manuell oder Lebensmittel auswählen';
      if(kcalLabel)kcalLabel.textContent='Kalorien (kcal)';
      showSaveStatus('Gespeichert: '+foodName+' · '+Math.round(calories)+' kcal');
    }catch(error){
      showSaveStatus('Der Eintrag konnte nicht gespeichert werden. Bitte erneut versuchen.',true);
    }
  },true);
})();
