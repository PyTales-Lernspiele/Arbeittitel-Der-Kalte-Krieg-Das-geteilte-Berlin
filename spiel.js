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
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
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
    localStorage.setItem(saveKey,JSON.stringify({edition:3,name:state.name,picks:state.events.map(e=>e.id)}));
  } catch {storageAvailable=false;}
}
try {
  state=Spiel.recover(JSON.parse(localStorage.getItem(saveKey)));
  earlierAlbum=Boolean(localStorage.getItem('pytales:Der Schlüssel zu Minnas Tür'));
} catch {storageAvailable=false;}
function go(id) {state=Spiel.advance(state,id);persist();render(true);}
function openPanel(title,nodes) {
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
    'Eine junge Frau trägt ihr Päckchen am grünen Kiosk vorbei.',
    'Am Kiosk stehen eine Frau und ein Radfahrer im Gespräch.',
    'Vor demselben Kiosk lesen Nachbarn auf der Kreuzberger Seite.',
    'Der Baum vor Lottes Kiosk ist kahl. Im Fenster gegenüber brennt Licht.'
  ],
  kueche:[
    'Neben der Tretmaschine halten Minna und ihre Nichte ein kleines Stück Stoff.',
    'Am selben Tisch breiten die beiden Frauen einen hellen Bogen Stoff aus.',
    'Minna sitzt allein am Fenster mit einem Brief. Diese Ansicht gehört zu ihrer Erzählung aus Friedrichshain.',
    'Zwei Frauen rücken am Nähtisch zusammen. Neben ihnen brennen zwei Kerzen.'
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
    const prev=figure.querySelector('img');
    if(prev && !matchMedia('(prefers-reduced-motion: reduce)').matches){
      prev.alt='';prev.className='album-fade';
      prev.addEventListener('animationend',()=>prev.remove(),{once:true});
      figure.querySelectorAll('.album-fade').forEach(old=>{if(old!==prev) old.remove();});
    } else if(prev) prev.remove();
    figure.prepend(img);
    caption.textContent=opt.caption;
  }
  select.addEventListener('change',choose);
  figure.append(caption);choose();
  details.append(el('summary','','Straße und Küche wiedersehen'),label,select,figure);
  return details;
}
function showAlbum() {
  const notes=state?.events.filter(e=>e.record)||[];
  const nodes=[];
  if(!notes.length) nodes.push(el('p','','Hier bewahrst du auf, was du auf dem Weg zu Minna erlebst. Dein erster Eintrag entsteht am Kiosk.'));
  else {
    nodes.push(el('p','personal-line','Aus den Aufzeichnungen von '+state.name));
    const bilder=albumBilder();
    if(bilder) nodes.push(bilder);
    for(const [chapter,visit] of Besuche.entries()){
      const items=notes.filter(e=>e.chapter===chapter);
      if(!items.length) continue;
      nodes.push(el('h3','album-year',String(visit.year)));
      const list=el('ul','album-notes');
      items.forEach(item=>list.append(el('li','',item.record)));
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
  umschlag:'Der Schlüssel am blauen Garn',treppe:'Im Treppenhaus bei Minna',brief:'Der Brief auf dem Küchentisch'
};
function illustration(scene) {
  const type=scene.art;
  const dated=['strasse','kueche'].includes(type);
  const src='bilder/'+type+(dated?'-'+Besuche[state.chapter].year:'')+'.webp';
  const fig=el('figure','story-art');
  const img=el('img');img.src=src;img.alt=bildtexte[type]?.[state.chapter]||plateLabels[type];img.width=762;img.height=506;
  if(previousArt && previousArt!==src && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const prev=el('img','plate-fade');prev.src=previousArt;prev.alt='';prev.setAttribute('aria-hidden','true');
    fig.append(prev);
    prev.addEventListener('animationend',()=>prev.remove(),{once:true});
  }
  previousArt=src;
  const caption=el('figcaption','story-caption');
  const zoom=button('','zoom',()=>{const full=img.cloneNode();full.className='full';openPanel(plateLabels[type],[full,el('p','',scene.perspective||'Erzählerische Illustration · '+Besuche[state.chapter].date)]);});
  zoom.setAttribute('aria-label','Illustration vergrößern');zoom.append(icon('zoom'));
  caption.append(el('span','',scene.perspective||plateLabels[type]),zoom);
  fig.prepend(img);fig.append(caption);
  return fig;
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
    copy.append(options);grid.append(illustration(scene),copy);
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
document.getElementById('book').addEventListener('click',()=>{cover=true;render(true);});
document.getElementById('album').prepend(icon('book'));
document.getElementById('album').addEventListener('click',showAlbum);
document.getElementById('sources').prepend(icon('archive'));
document.getElementById('sources').addEventListener('click',()=>showSources());
panel.querySelector('.close').addEventListener('click',()=>panel.close());
render();
