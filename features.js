(()=>{const wait=()=>new Promise(r=>{const f=()=>window.WeightlessApp?r():setTimeout(f,80);f();});wait().then(()=>{
const app=document.getElementById('appShell'),nav=document.getElementById('tabs');if(!app||!nav)return;
const css=document.createElement('style');css.textContent='.tabs{grid-template-columns:repeat(5,minmax(0,1fr))}.wlimg{width:100%;max-height:200px;object-fit:contain;background:#f2f6f3;border:1px dashed #ccd9d0;border-radius:12px;margin:8px 0}.wlrange{display:grid;grid-template-columns:1fr 85px;gap:8px;align-items:center}.wlrange input[type=range]{padding:0;accent-color:var(--green)}.wlresult{background:#142c24;color:white;border-radius:13px;padding:13px;display:flex;justify-content:space-between;margin:10px 0}.wlresult strong{font-size:23px}.wlrow{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:11px 0;border-bottom:1px solid var(--line)}.wlrow small{display:block;color:var(--muted)}';document.head.appendChild(css);
const tab=document.createElement('button');tab.className='tab';tab.dataset.tab='foodTools';tab.innerHTML='<span class="ico">▣</span>Scanner';nav.appendChild(tab);
const screen=document.createElement('div');screen.id='foodToolsScreen';screen.className='screen';
screen.innerHTML=`
<div class="hero"><div class="eyebrow">Schneller erfassen</div><h2>Foto. Menge. Punkte.</h2><p class="sub">Nährwerttabelle scannen, Portion einstellen oder Lieblingsgerichte speichern.</p></div>
<div class="card"><div class="section-head" style="margin-top:0"><h3>Nährwerttabelle fotografieren</h3><span class="tag">OCR</span></div><p class="muted small">Die Texterkennung versucht kcal pro 100 g zu erkennen. Bitte prüfe den Wert.</p><div class="field"><label for="wlPhoto">Nährwerttabelle</label><input id="wlPhoto" type="file" accept="image/*" capture="environment"></div><img id="wlPreview" class="wlimg hidden" alt="Nährwerttabelle"><p id="wlStatus" class="small muted">Foto auswählen oder kcal manuell eingeben.</p><div class="grid"><div class="field"><label for="wlName">Produkt</label><input id="wlName" maxlength="70" placeholder="z. B. Müsli"></div><div class="field"><label for="wl100">kcal pro 100 g</label><input id="wl100" type="number" min="0" max="1000" placeholder="z. B. 380"></div></div><div class="field"><label for="wlRange">Produktmenge</label><div class="wlrange"><input id="wlRange" type="range" min="0" max="500" step="5" value="100"><input id="wlGrams" type="number" min="0" max="3000" value="100"></div><small id="wlGramsText" class="muted">100 g</small></div><div class="wlresult"><div><small>Portion kcal</small><br><strong id="wlKcal">0</strong></div><div style="text-align:right"><small>Punkte</small><br><strong id="wlPoints">0</strong></div></div><button id="wlAdd" class="primary full" type="button">Portion ins Tagebuch</button><button id="wlSavePortion" class="secondary full" type="button" style="margin-top:8px">Portion als Gericht speichern</button></div>
<div class="card"><div class="section-head" style="margin-top:0"><h3>Gespeicherte Gerichte</h3><span class="tag">Favoriten</span></div><div class="grid"><div class="field"><label for="wlMeal">Gericht</label><input id="wlMeal" maxlength="70" placeholder="z. B. Omelett"></div><div class="field"><label for="wlMealKcal">kcal pro Portion</label><input id="wlMealKcal" type="number" min="1" max="5000" placeholder="z. B. 420"></div></div><button id="wlSaveMeal" class="secondary full" type="button">Lieblingsgericht speichern</button><div id="wlFavorites" style="margin-top:12px"></div></div>
<div class="card"><div class="section-head" style="margin-top:0"><h3>Foto vom fertigen Essen</h3><span class="tag">KI-Schätzung</span></div><p class="muted small">KI-Schätzungen sind Näherungswerte. Portionsgröße, Öl und Soßen sind oft schwer erkennbar. Ergebnis nachträglich kontrollieren.</p><div class="field"><label for="wlDishPhoto">Foto vom Teller</label><input id="wlDishPhoto" type="file" accept="image/*" capture="environment"></div><img id="wlDishPreview" class="wlimg hidden" alt="Foto des Essens"><div class="field"><label for="wlDishName">Gericht (bearbeitbar)</label><input id="wlDishName" maxlength="70" placeholder="z. B. Reis mit Hähnchen"></div><div class="field"><label for="wlDishKcal">Geschätzte kcal für die Portion</label><input id="wlDishKcal" type="number" min="1" max="5000" placeholder="Nach KI oder manuell"></div><div class="field"><label for="wlEndpoint">Sicherer KI-Endpunkt (optional)</label><input id="wlEndpoint" type="url" placeholder="https://dein-server/estimate-food"></div><p id="wlAiStatus" class="note warning">Echte KI-Bilderkennung braucht einen sicheren Server. Kein API-Schlüssel in die öffentliche App eintragen.</p><button id="wlEstimate" class="secondary full" type="button">KI-Schätzung starten</button><button id="wlAddDish" class="primary full" type="button" style="margin-top:8px">Korrigierte Mahlzeit eintragen</button></div>`;
app.appendChild(screen);
tab.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===tab));document.querySelectorAll('.screen').forEach(x=>x.classList.toggle('active',x===screen));window.scrollTo({top:0,behavior:'smooth'});renderFavs();});
const $=id=>document.getElementById(id),api=()=>window.WeightlessApp.getState(),fmt=n=>Number(n||0).toLocaleString('de-DE',{maximumFractionDigits:1}),esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function calc(){const g=Number($('wlGrams').value)||0,k=Number($('wl100').value)||0,v=Math.round(g*k/100);$('wlRange').value=Math.min(500,g);$('wlGramsText').textContent=fmt(g)+' g';$('wlKcal').textContent=fmt(v)+' kcal';$('wlPoints').textContent=fmt(v/10);return v;}
function add(name,kcal,source){window.WeightlessApp.addFood(name,Math.round(kcal),source);}
function renderFavs(){const s=api();s.savedMeals=Array.isArray(s.savedMeals)?s.savedMeals:[];$('wlFavorites').innerHTML=s.savedMeals.length?s.savedMeals.map(m=>'<div class="wlrow"><div><strong>'+esc(m.name)+'</strong><small>'+fmt(m.kcal)+' kcal · '+fmt(m.kcal/10)+' Punkte</small></div><div><button class="primary" data-wla="'+esc(m.id)+'" type="button">+ Add</button> <button class="del" data-wld="'+esc(m.id)+'" type="button">×</button></div></div>').join(''):'<div class="empty">Noch keine gespeicherten Gerichte.</div>';document.querySelectorAll('[data-wla]').forEach(b=>b.onclick=()=>{const m=s.savedMeals.find(x=>x.id===b.dataset.wla);if(m)add(m.name,m.kcal,'saved-meal');});document.querySelectorAll('[data-wld]').forEach(b=>b.onclick=()=>{s.savedMeals=s.savedMeals.filter(x=>x.id!==b.dataset.wld);window.WeightlessApp.save();renderFavs();});}
function saveFav(name,kcal){const s=api();s.savedMeals=s.savedMeals||[];s.savedMeals.push({id:crypto.randomUUID(),name,kcal:Math.round(kcal)});window.WeightlessApp.save();renderFavs();}
$('wlEndpoint').value=(api().settings&&api().settings.aiEndpoint)||'';$('wlEndpoint').onchange=()=>{const s=api();s.settings=s.settings||{};s.settings.aiEndpoint=$('wlEndpoint').value.trim();window.WeightlessApp.save();};
$('wlRange').oninput=()=>{$('wlGrams').value=$('wlRange').value;calc();};$('wlGrams').oninput=calc;$('wl100').oninput=calc;
$('wlAdd').onclick=()=>{const v=calc(),n=$('wlName').value.trim()||'Produkt',g=Number($('wlGrams').value)||0;if(v<=0)return alert('Bitte Nährwert und Menge prüfen.');add(n+' ('+g+' g)',v,'nutrition-label');};
$('wlSavePortion').onclick=()=>{const v=calc(),n=$('wlName').value.trim()||'Produkt';if(v<=0)return alert('Bitte Produkt und Portion prüfen.');saveFav(n+' ('+fmt($('wlGrams').value)+' g)',v);};
$('wlSaveMeal').onclick=()=>{const n=$('wlMeal').value.trim(),v=Number($('wlMealKcal').value);if(!n||v<=0)return alert('Gericht und kcal pro Portion eingeben.');saveFav(n,v);$('wlMeal').value='';$('wlMealKcal').value='';};
$('wlPhoto').onchange=async e=>{const file=e.target.files[0];if(!file)return;$('wlPreview').src=URL.createObjectURL(file);$('wlPreview').classList.remove('hidden');$('wlStatus').textContent='Texterkennung läuft …';try{if(!window.Tesseract)throw Error('OCR-Modul nicht geladen; Werte bitte manuell eingeben.');const r=await Tesseract.recognize(file,'deu+eng'),txt=(r.data.text||'').replace(/,/g,'.'),m=txt.match(/(?:kcal|calories?)\s*[:.]?\s*(\d{2,4})/i)||txt.match(/(\d{2,4})\s*kcal/i);if(m&&+m[1]>0&&+m[1]<1000){$('wl100').value=+m[1];$('wlStatus').textContent='Erkannt: '+m[1]+' kcal pro 100 g. Bitte Etikett prüfen.';}else $('wlStatus').textContent='kcal pro 100 g nicht eindeutig erkannt; bitte manuell eingeben.';if(!$('wlName').value){const line=txt.split('\n').map(x=>x.trim()).find(x=>x.length>2&&x.length<70);if(line)$('wlName').value=line;}calc();}catch(err){$('wlStatus').textContent=err.message||'Texterkennung fehlgeschlagen.';}};
$('wlDishPhoto').onchange=e=>{const file=e.target.files[0];if(file){$('wlDishPreview').src=URL.createObjectURL(file);$('wlDishPreview').classList.remove('hidden');}};
$('wlEstimate').onclick=async()=>{const file=$('wlDishPhoto').files[0],url=$('wlEndpoint').value.trim();if(!file)return $('wlAiStatus').textContent='Bitte zuerst ein Foto auswählen.';if(!url)return $('wlAiStatus').textContent='Kein KI-Endpunkt eingerichtet. Für echte Bildanalyse ist ein eigener sicherer Server erforderlich.';$('wlEstimate').disabled=true;$('wlAiStatus').textContent='Foto wird zur Schätzung gesendet …';try{const fd=new FormData();fd.append('image',file);const res=await fetch(url,{method:'POST',body:fd});if(!res.ok)throw Error('HTTP '+res.status);const data=await res.json();if(!Number.isFinite(+data.kcal)||+data.kcal<=0)throw Error('Ungültige kcal-Antwort');$('wlDishName').value=String(data.name||'Geschätztes Gericht').slice(0,70);$('wlDishKcal').value=Math.round(+data.kcal);$('wlAiStatus').textContent='Schätzung: '+Math.round(+data.kcal)+' kcal'+(data.confidence?' · '+data.confidence:'')+'. Bitte kontrollieren.';}catch(err){$('wlAiStatus').textContent='KI-Schätzung nicht verfügbar: '+err.message+'. kcal manuell eintragen.';}finally{$('wlEstimate').disabled=false;}};
$('wlAddDish').onclick=()=>{const n=$('wlDishName').value.trim()||'Foto-Mahlzeit',v=Number($('wlDishKcal').value);if(v<=0)return alert('Bitte kcal eingeben oder korrigieren.');add(n,v,'photo-estimate');};
calc();renderFavs();
});})();


(function initBlsFoodSearch(){
  const form=document.getElementById('foodForm');
  const nameInput=document.getElementById('foodName');
  const kcalInput=document.getElementById('foodCalories');
  if(!form||!nameInput||!kcalInput||document.getElementById('wlBlsResults'))return;

  const nameField=nameInput.closest('.field');
  const kcalLabel=form.querySelector('label[for="foodCalories"]');
  const originalKcalLabel=kcalLabel?kcalLabel.textContent:'Kalorien (kcal)';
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
    '.wlbls-source{font-size:10px;color:#77857e;line-height:1.45;margin:9px 0 0}'
  ].join('');
  document.head.appendChild(style);

  const results=document.createElement('div');
  results.id='wlBlsResults';
  results.className='wlbls-results';
  results.setAttribute('role','listbox');
  results.setAttribute('aria-label','Lebensmittel aus dem Bundeslebensmittelschlüssel');
  nameField.insertAdjacentElement('afterend',results);

  const portionWrap=document.createElement('div');
  portionWrap.className='wlbls-portion hidden';
  portionWrap.innerHTML='<div class="field"><label for="wlBlsGrams">Wie viel Gramm?</label><input id="wlBlsGrams" type="number" min="1" max="3000" step="1" placeholder="z. B. 150" inputmode="decimal"></div>';
  results.insertAdjacentElement('afterend',portionWrap);
  const gramsInput=portionWrap.querySelector('#wlBlsGrams');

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
    return {id:String(row.id||row.code||name),name,kcal};
  }

  function setResultMessage(message){
    results.replaceChildren();
    const p=document.createElement('div');
    p.className='small muted';
    p.textContent=message;
    results.appendChild(p);
  }

  function updatePortion(){
    if(!selectedFood)return;
    const grams=number(gramsInput.value);
    if(!Number.isFinite(grams)||grams<=0||grams>3000){
      kcalInput.value='';
      details.textContent=grams===0?'Gramm eingeben – dann werden die Kalorien automatisch berechnet.':'Bitte eine Portionsmenge zwischen 1 und 3.000 g eingeben.';
      return;
    }
    const portionKcal=Math.round(selectedFood.kcal*grams/100);
    kcalInput.value=String(portionKcal);
    details.textContent=selectedFood.name+' · '+selectedFood.kcal+' kcal pro 100 g · Deine Portion: '+grams+' g = '+portionKcal+' kcal. Die Werte beziehen sich auf 100 g essbaren Anteil.';
  }

  function clearSelection(clearCalories){
    selectedFood=null;
    portionWrap.classList.add('hidden');
    details.classList.add('hidden');
    kcalInput.readOnly=false;
    if(kcalLabel)kcalLabel.textContent=originalKcalLabel;
    if(clearCalories)kcalInput.value='';
  }

  function chooseFood(food){
    selectedFood=food;
    nameInput.value=food.name;
    portionWrap.classList.remove('hidden');
    details.classList.remove('hidden');
    kcalInput.readOnly=true;
    if(kcalLabel)kcalLabel.textContent='Kalorien für diese Portion (kcal)';
    gramsInput.value='';
    updatePortion();
    results.replaceChildren();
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

  gramsInput.addEventListener('input',updatePortion);

  form.addEventListener('submit',()=>{
    if(!nameInput.value.trim()||!kcalInput.value)return;
    window.setTimeout(()=>{
      if(!nameInput.value.trim()){
        clearSelection(true);
        gramsInput.value='100';
        results.replaceChildren();
      }
    },0);
  });
})();
