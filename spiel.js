'use strict';

const game = document.querySelector('#game');
const panel = document.querySelector('#panel');
const albumTitle = document.querySelector('#panelTitle');
const panelBody = document.querySelector('#panelBody');
const saveKey = 'pytales:minnas-tuer:3';
let state;
let cover = true;
let previousArt = '';
let storageAvailable = true;
let earlierAlbum = false;
const icons = {
  key:'<circle cx="7.5" cy="8" r="4.3"/><path d="m10.5 11 8.5 8.5 2-2-2-2 1.5-1.5-2-2-1.5 1.5-4-4"/>',
  book:'<path d="M3 5.5c2-1 5.4-1.1 9 1.2 3.6-2.3 7-2.2 9-1.2v13c-2-1-5.4-1.1-9 1.2-3.6-2.3-7-2.2-9-1.2zM12 7v12"/>',
  archive:'<path d="m4 8 8-4 8 4M4 9h16M5 19h14M3 21h18M7 11v6m5-6v6m5-6v6"/>',
  pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  laut:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 6q6 6 0 12"/>',
  leise:'<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5"/>',
  zoom:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5M7 10h6m-3-3v6"/>'
};
function icon(key) {
  const box = document.createElement('span');
  box.className='icon';
  box.setAttribute('aria-hidden','true');
  box.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+icons[key]+'</svg>';
  return box;
}
function el(tag,cls='',str='') {
  const node=document.createElement(tag);
  if(cls) node.className=cls;
  if(str) node.textContent=str;
  return node;
}
function button(label,cls,act) {
  const node=el('button',cls,label);
  node.type='button';
  node.addEventListener('click',act);
  return node;
}
function persist() {
  try {
    localStorage.setItem(saveKey,JSON.stringify({edition:4,name:state.name,picks:state.events.map(e=>e.id)}));
  } catch {storageAvailable=false;}
}
try {
  state=Spiel.recover(JSON.parse(localStorage.getItem(saveKey)));
  earlierAlbum=Boolean(localStorage.getItem('pytales:Der Schlüssel zu Minnas Tür'));
} catch {storageAvailable=false;}
function go(id) {
  const next=Spiel.advance(state,id);
  if (id==='aufschliessen' || next.scene==='kueche57') Klaenge.play('schluessel');
  if (['saum','tasche','gelesen','pfeil','lied','rezept'].includes(id)) Klaenge.play('stift');
  if (['los','letter','umschlag','post','samstag','blatt'].includes(id)) Klaenge.play('papier');
  state=next;
  persist();
  render(true);
}
function openPanel(title,nodes) {
  panel.classList.toggle('image-panel',nodes.some(node=>node.classList.contains('image-viewer')));
  albumTitle.textContent=title;
  panelBody.replaceChildren(...nodes);
  if (!panel.open) panel.showModal();
  panel.scrollTop=0;
}
function external(url,label) {
  const a=el('a','source-link',label);
  a.href=url;
  a.target='_blank';
  a.rel='noopener noreferrer';
  return a;
}
function sourceItems(items) {
  return items.map(src=>{
    const row=el('section','source');
    row.append(el('h3','',src.title),el('p','source-ref',src.location),el('p','',src.note),external(src.url,'Zur Quelle ↗'));
    if(src.proofUrl && src.proofUrl!==src.url) row.append(external(src.proofUrl,'Zur erschlossenen Fundstelle ↗'));
    return row;
  });
}
function showSources(chapter) {
  const intro=el('p','', 'Die Familie, ihr Kiosk, die Wohnung und ihre Briefe sind erfunden. Die Illustrationen zeigen diese erzählte Welt. Für den Weg, die Sperren und die Besuchsregeln gelten die folgenden Belege.');
  let records=Quellen;
  const figuren=el('p','source-ref','Die Spielfigur ist deutsche Zivilistin mit ständigem Wohnsitz in Neukölln, 1948 siebzehn Jahre alt. Minna und ihre Mutter wohnen gemeinsam in Friedrichshain. Niemand in der Familie hat einen dienstlichen Grenzausweis.');
  const nodes=[intro,figuren];
  if(Number.isInteger(chapter)) {
    const ids=Besuche[chapter].sources;
    records=Quellen.filter(src=>ids.includes(src.id));
    nodes.push(el('p','eyebrow',Besuche[chapter].date));
  }
  nodes.push(...sourceItems(records));
  if(Number.isInteger(chapter)) nodes.push(button('Alle Quellen ansehen','text-button',()=>showSources()));
  openPanel('Quellen zum Familienweg',nodes);
}
const bildtexte = {
  strasse:[
    'Lotte lächelt der jungen Frau am Kiosk zu. Neben der Theke steht die Obstkiste.',
    'Ruth sitzt bei Lotte am Kiosk. Ihre Tasse steht auf der alten Obstkiste.',
    'Neben Lottes Kiosk liest die inzwischen erwachsene Nichte einen Brief.',
    'Lotte schaut aus dem beleuchteten Kiosk. Gegenüber leuchtet ein Weihnachtsbaum.'
  ],
  kueche:[
    'Minna und ihre Nichte betrachten das geöffnete Nadelpäckchen neben der Tretmaschine.',
    'Auf hellem Stoff liegt ein Papierschnitt. Beide betrachten ihn am Nähtisch.',
    'Minna sitzt allein am Fenster vor einem aufgefalteten Brief. Sie erzählt aus ihrer Küche in Friedrichshain.',
    'Minna und ihre Nichte lächeln sich bei zwei brennenden Kerzen an.'
  ]
};
function albumBilder() {
  const events=[...state.events,{scene:state.scene,chapter:state.chapter}];
  const options=[];
  for(const [kind,captions] of Object.entries(bildtexte)) {
    const seen=new Set(events.filter(e=>Szenen[e.scene].art===kind).map(e=>e.chapter));
    for(const c of seen) options.push({kind,c,caption:captions[c]});
  }
  if(options.length===0) return null;
  const details=el('details','album-bilder');
  const label=el('label','name-label','Ansicht aus deinem Spielweg');
  const select=el('select','album-select');
  select.id='album-bildwahl';label.htmlFor=select.id;
  for(const [index,opt] of options.entries()){
    const item=el('option','',(opt.kind==='strasse'?'Am Kiosk':'In Minnas Küche')+' · '+Besuche[opt.c].year);
    item.value=String(index);select.append(item);
  }
  const figure=el('figure','album-plate');
  const caption=el('figcaption');
  caption.setAttribute('aria-live','polite');
  function choose(){
    const opt=options[select.selectedIndex];
    const img=el('img');
    img.src='bilder/'+opt.kind+'-'+Besuche[opt.c].year+'.webp';img.alt=opt.caption;
    if(figure.querySelector('img')) img.className='show-plate';
    figure.replaceChildren(img,caption);
    caption.textContent=opt.caption;
  }
  select.addEventListener('change',choose);
  choose();
  details.append(el('summary','','Straße und Küche wiedersehen'),label,select,figure);
  return details;
}
function keepsake(title,content) {
  const details=el('details','album-bilder');
  details.append(el('summary','',title),content);
  details.addEventListener('toggle',()=>{if(details.open) Klaenge.play('papier');});
  return details;
}
function askReplay(index) {
  const event=state.events[index];
  const earlier=Spiel.before(state,index);
  const scene=Szenen[earlier.scene];
  const resume=button('Hier neu entscheiden','primary',()=>{
    state=earlier;
    cover=false;
    previousArt='';
    panel.close();
    persist();
    render(true);
  });
  openPanel('Zu dieser Entscheidung zurück?',[
    el('p','eyebrow',Besuche[event.chapter].date),
    el('h3','replay-title',Spiel.value(scene.title,earlier)),
    el('blockquote','replay-choice',event.record),
    el('p','','Wenn du hier neu entscheidest, löschst du diese Wahl und alle späteren Einträge. Deine früheren Erinnerungen bleiben im Album.'),
    el('div','replay-actions')
  ]);
  const cancel=button('Zurück zum Album','text-button',()=>{
    showAlbum();
    panelBody.querySelector('[data-choice="'+index+'"]')?.focus();
  });
  panelBody.lastElementChild.append(resume,cancel);
  cancel.focus({preventScroll:true});
}
function showAlbum() {
  const notes=state?.events.filter(e=>e.record)||[];
  const nodes=[];
  if(!notes.length) nodes.push(el('p','','Hier bewahrst du auf, was du auf dem Weg zu Minna erlebst. Dein erster Eintrag entsteht am Kiosk.'));
  else {
    nodes.push(el('p','personal-line','Aus den Aufzeichnungen von '+state.name));
    const bilder=albumBilder();
    if(bilder) nodes.push(bilder);
    if(state.memory) nodes.push(keepsake('Unser erstes Schnittblatt · 1948',Werkbank.muster(state.memory)));
    if(notes.some(e=>e.id==='gelesen')) {
      nodes.push(keepsake('Minnas Brief · September 1961',Werkbank.briefblatt(state)));
    }
    if(state.chapter===3) {
      const card=minnaskarte(state);
      nodes.push(keepsake('Minnas Weihnachtskarte · 1963',el('p','album-card',card.text)));
    }
    for(const [chapter,visit] of Besuche.entries()){
      const items=notes.filter(e=>e.chapter===chapter);
      if(!items.length) continue;
      nodes.push(el('h3','album-year',visit.year+' · '+visit.title));
      const list=el('ul','album-notes');
      for (const item of items) {
        const row=el('li','',item.record);
        if(item.decision) {
          const index=state.events.indexOf(item);
          const change=button('Wahl ändern','text-button',()=>askReplay(index));
          change.dataset.choice=index;
          change.setAttribute('aria-label','Wahl ändern · '+item.record);
          row.append(change);
        }
        list.append(row);
      }
      nodes.push(list);
    }
  }
  openPanel('Deine Erinnerungen',nodes);
}
function showVisit(i) {
  const visit=Besuche[i];
  const text=[
    'Eine Nadel und ein Schlüssel. Beim ersten Besuch lernst du den Weg von Neukölln in Minnas Küche kennen.',
    'Du kehrst zur selben Tür zurück. Am Kiosk und in der Küche erinnert man sich an dein Versprechen.',
    'Am Kiosk ist der Weg für dich zu Ende. In einem Brief greift Minna euer altes Zeichen wieder auf.',
    'Für einen Weihnachtstag gibt es die Möglichkeit zu einem genehmigten Verwandtenbesuch in Ost-Berlin.'
  ][i];
  openPanel(visit.title,[el('p','eyebrow',visit.date),el('p','',text),button('Historische Belege zu diesem Tag','text-button',()=>showSources(i))]);
}
function timeline(current=-1) {
  const footer=el('section','timeline');
  const label=el('h2','timeline-label','Die vier Besuche');
  footer.append(label);
  const items=el('div','years');
  Besuche.forEach((v,i)=>{
    const b=button('','year'+(i===current?' active':''),()=>showVisit(i));
    if(i===current) b.setAttribute('aria-current','step');
    b.append(el('span','date-dot'),el('strong','',String(v.year)),el('span','year-desc',v.title));
    items.append(b);
  });
  footer.append(items);
  return footer;
}
function begin(name) {
  Klaenge.play('papier');
  state=Spiel.newGame(name);
  previousArt='';
  cover=false;
  persist();
  if(panel.open) panel.close();
  render(true);
}
function form() {
  const f=el('form','start-form');
  const label=el('label','name-label','Wie heißt deine Figur?');
  label.htmlFor='figur-name';
  const input=el('input','name-input');
  input.id='figur-name';input.name='figur';input.maxLength=32;input.value='Käthe';input.autocomplete='off';
  const submit=el('button','primary','Den ersten Besuch beginnen');
  submit.type='submit';submit.append(icon('arrow'));
  const line=el('div','start-row');
  line.append(input,submit); f.append(label,line);
  f.addEventListener('submit',e=>{e.preventDefault();begin(input.value);});
  return f;
}
function askRestart() {
  openPanel('Ein neues Familienalbum beginnen?',[
    el('p','','Ein neuer Durchgang ersetzt den gespeicherten Spielweg von '+state.name+' auf diesem Gerät.'),
    form(),button('Meinen Spielweg behalten','text-button',()=>panel.close())
  ]);
}
function coverPage() {
  const layout=el('section','cover-layout');
  const copy=el('div','cover-copy');
  const meta=el('p','cover-meta');
  meta.append(el('span','short-rule'),document.createTextNode('Berlin  ·  1948 — 1963'));
  const h=el('h1','cover-title');
  h.append(document.createTextNode('Der Schlüssel'),el('span','title-line'),document.createTextNode('zu '),el('em','','Minnas Tür'));
  h.tabIndex=-1;
  copy.append(meta,h,el('p','cover-deck','Eine Familie in der geteilten Stadt'),
    el('p','cover-intro','Zuerst bringst du deiner Tante nur eine Nadel. Fünfzehn Jahre später hast du noch immer ihren Schlüssel. Was brauchst du, um die Tür wieder zu erreichen?'));
  if(state){
    const row=el('div','resume');
    row.append(el('span','name-label','Familienalbum von '+state.name+' · '+Besuche[state.chapter].year));
    const resume=button(Szenen[state.scene].end?'Zum Schlussbild':'Spiel fortsetzen','primary',()=>{cover=false;render(true);});
    resume.append(icon('arrow'));row.append(resume,button('Neu beginnen','text-button',askRestart));copy.append(row);
  } else {
    copy.append(form());
    if(earlierAlbum) copy.append(el('p','legacy-note','Die vier neuen Besuche haben ein eigenes Album. Dein Spielstand der früheren Ausgabe bleibt im Browser gespeichert.'));
  }
  const frame=el('figure','cover-art');
  const img=el('img');img.src='bilder/umschlag.webp';img.alt='Ein alter Messingschlüssel am blauen Garn, Briefpapier und eine Nähmaschine.';img.width=1380;img.height=920;img.fetchPriority='high';
  const cap=el('figcaption','cover-caption');cap.append(el('span','object-rule'),el('span','','Minnas Wohnungsschlüssel'));
  frame.append(img,cap); layout.append(copy,frame);
  return [layout,timeline()];
}
const plateLabels={
  strasse:'Am Kiosk vor der Oberbaumbrücke',kueche:'Am Fenster in Minnas Küche',
  paeckchen:'Vaters Zettel und die beiden Nadeln im Päckchen',
  umschlag:'Der Schlüssel am blauen Garn',treppe:'Im Treppenhaus bei Minna',brief:'Der Brief auf dem Küchentisch'
};
function showPicture(img,label,caption) {
  const viewer=el('div','image-viewer');
  viewer.tabIndex=0;
  viewer.setAttribute('role','region');
  viewer.setAttribute('aria-label',label);
  const full=img.cloneNode();
  full.className='full';
  viewer.append(full);
  const size=button('Details ansehen','text-button',()=>{
    const zoomed=viewer.classList.toggle('magnified');
    size.textContent=zoomed?'Ganzes Bild ansehen':'Details ansehen';
    viewer.scrollLeft=(viewer.scrollWidth-viewer.clientWidth)/2;
    viewer.scrollTop=(viewer.scrollHeight-viewer.clientHeight)/2;
    if(zoomed) viewer.focus({preventScroll:true});
  });
  openPanel(label,[viewer,size,el('p','source-ref',caption)]);
}
function illustration(scene) {
  const type=scene.art;
  const dated=['strasse','kueche'].includes(type);
  const src='bilder/'+type+(dated?'-'+Besuche[state.chapter].year:'')+'.webp';
  const fig=el('figure','story-art');
  const img=el('img');img.src=src;img.alt=bildtexte[type]?.[state.chapter]||plateLabels[type];img.width=762;img.height=506;
  if(previousArt && previousArt!==src) img.className='show-plate';
  previousArt=src;
  const caption=el('figcaption','story-caption');
  const zoom=button('','zoom',()=>showPicture(img,plateLabels[type],scene.perspective||'Erzählerische Illustration · '+Besuche[state.chapter].date));
  zoom.setAttribute('aria-label','Illustration vergrößern');zoom.append(icon('zoom'));
  caption.append(el('span','',scene.perspective||plateLabels[type]),zoom);
  fig.prepend(img);fig.append(caption);
  return fig;
}
function stairs(scene,figure,copy,choices) {
  const steps=el('div','steps');
  steps.setAttribute('role','group');
  steps.setAttribute('aria-label','Die drei letzten Stufen');
  const feedback=el('div','step-result');
  feedback.setAttribute('role','status');
  feedback.setAttribute('aria-atomic','true');
  const continueButton=choices.firstElementChild;
  continueButton.hidden=true;
  const buttons=scene.steps.map((text,index)=>{
    const step=button(String(index+1),'step-pin',()=>{
      const creak=index===2;
      if(creak) Klaenge.play('stufe');
      feedback.replaceChildren(el('p','',text));
      if(creak && scene.greeting) feedback.append(el('p','',scene.greeting(state)));
      continueButton.hidden=!creak;
      for(const pin of buttons) pin.setAttribute('aria-pressed',String(pin===step));
    });
    step.setAttribute('aria-label','Stufe '+(index+1));
    step.setAttribute('aria-pressed','false');
    return step;
  });
  steps.append(...buttons);
  // Die Schaltflächen bleiben bei jeder Bildschirmbreite auf denselben Stufen.
  figure.classList.add('stair-plate');
  figure.insertBefore(steps,figure.querySelector('figcaption'));
  copy.append(feedback);
}
function renderScene(){
  const scene=Szenen[state.scene],visit=Besuche[state.chapter];
  const bar=el('div','visit-bar'), chapter=el('div','visit-mark');
  chapter.append(icon('book'),el('span','','Besuch '+String(state.chapter+1).padStart(2,'0')+' / 04'));
  bar.append(chapter,el('span','visit-date',visit.date));
  const grid=el('section','scene-layout'+(scene.map?' map-layout':'')+(scene.widget?' widget-layout':''));
  const copy=el('article','scene-copy');
  const place=el('p','scene-place');place.append(icon('pin'),document.createTextNode(scene.place));
  const title=el('h1','scene-title',Spiel.value(scene.title,state));title.tabIndex=-1;
  copy.append(place,title);
  for(const p of Spiel.value(scene.text,state)) copy.append(el('p','passage',p));
  if(scene.note) {
    const n=Spiel.value(scene.note,state),note=el('aside','paper-note');
    note.append(el('small','',n.label),el('p','',n.text));copy.append(note);
  }
  if(scene.map) {
    grid.append(copy,Familienkarte.render({chapter:state.chapter,step:scene.map,onChoose:go}));
  } else if(scene.widget) {
    const backdrop=el('div','scene-companion');backdrop.append(illustration(scene),copy);
    const task=el('div','task-panel');
    task.append(el('h2','task-title',scene.widget==='brief'?'Minnas Brief':'An der Werkbank'),Werkbank[scene.widget]({...state,onDone:()=>go(Spiel.choices(state)[0].id)}));
    grid.append(backdrop,task);
  } else {
    const options=el('div','choices');
    if(scene.end) {
      options.append(button('Mein Familienalbum ansehen','primary',showAlbum),button('Einen anderen Weg spielen','text-button',askRestart));
    } else for(const pick of Spiel.choices(state)) {
      const b=button(pick.label,'choice',()=>go(pick.id));b.append(icon('arrow'));options.append(b);
    }
    const picture=illustration(scene);
    if(scene.steps) {
      const actions=el('div','stair-actions');
      grid.classList.add('stair-layout');
      stairs(scene,picture,actions,options);
      actions.append(options);
      grid.append(copy,picture,actions);
    } else if(state.scene==='schluessel') {
      const left=el('div','pattern-companion');
      left.append(picture,Werkbank.muster(state.memory));
      grid.append(left,copy);
    } else grid.append(picture,copy);
    if(!scene.steps) copy.append(options);
  }
  const link=button('Belege zu diesem Besuch','text-button',()=>showSources(state.chapter));
  link.prepend(icon('archive'));const foot=el('div','scene-foot');foot.append(link);
  if(!storageAvailable) foot.append(el('span','','Der Browser kann diesen Spielweg nur für die laufende Sitzung halten.'));
  const nodes=[bar,grid,foot];
  if(scene.end)nodes.push(timeline(state.chapter));
  return nodes;
}
function render(focus=false){
  document.body.dataset.view=cover?'cover':'game';
  document.title=cover?'Der Schlüssel zu Minnas Tür · PyTales':Spiel.value(Szenen[state.scene].title,state)+' · Der Schlüssel zu Minnas Tür';
  game.replaceChildren(...(cover?coverPage():renderScene()));
  if(focus){window.scrollTo(0,0);game.querySelector('h1')?.focus({preventScroll:true});}
}
document.getElementById('book').prepend(icon('key'));
const soundButton=document.getElementById('sound');
function soundLabel() {
  const enabled=Klaenge.enabled;
  soundButton.setAttribute('aria-pressed',String(enabled));
  soundButton.title=enabled?'Geräusche ausschalten':'Geräusche einschalten';
  soundButton.replaceChildren(icon(enabled?'laut':'leise'));
}
soundButton.hidden=!(window.AudioContext||window.webkitAudioContext);
soundButton.addEventListener('click',()=>{
  if(Klaenge.toggle()) Klaenge.play('papier');
  soundLabel();
});
soundLabel();
document.getElementById('book').addEventListener('click',()=>{cover=true;render(true);});
document.getElementById('album').prepend(icon('book'));
document.getElementById('album').addEventListener('click',showAlbum);
document.getElementById('sources').prepend(icon('archive'));
document.getElementById('sources').addEventListener('click',()=>showSources());
panel.querySelector('.close').addEventListener('click',()=>panel.close());
render();
