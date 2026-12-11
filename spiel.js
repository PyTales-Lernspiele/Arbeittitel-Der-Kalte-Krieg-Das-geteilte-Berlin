'use strict';

const game = document.querySelector('#game');
const panel = document.querySelector('#panel');
const saveKey = 'pytales:' + story.title;
let history = [];
let view = 'cover';
let earlierEdition = false;
let previousPicture;
let previousChapter;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(label, style, action) {
  const node = element('button', label, style);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function heading(tag, text) {
  const title = element(tag, text);
  title.tabIndex = -1;
  return title;
}

function destination(choice, path) {
  if (earlierEdition && choice.previousTarget) return choice.previousTarget;
  if (!choice.target.startsWith('schluss-')) return choice.target;
  const branch = path.find(item => story.routeEndings[item.scene]);
  if (branch) return story.routeEndings[branch.scene];
  const secondLife = path.some(item => item.scene === story.endingRouteScene);
  return 'ende-' + ((secondLife ? 2 : 0) + Number(choice.target.slice(-1)));
}

function available(choice, path) {
  return !choice.requires || path.some(item => item.scene === choice.requires);
}

function currentKey() {
  const last = history.at(-1);
  if (!last || view === 'result') return last?.scene || 'start';
  return destination(story.scenes[last.scene].choices[last.pick], history);
}

function persist() {
  try { localStorage.setItem(saveKey, JSON.stringify({history, view, edition: 2, earlierEdition})); } catch { /* Play continues without storage. */ }
}

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey));
    if (!saved || !['scene', 'result', 'ending'].includes(saved.view) || !Array.isArray(saved.history)) return;
    const oldBranchVisited = saved.history.some(item => /^weg-(?:[3-9]|1[01])(?:-|$)/.test(item?.scene));
    earlierEdition = saved.earlierEdition === true || (!saved.edition && oldBranchVisited);
    let key = 'start';
    const prior = [];
    for (const item of saved.history) {
      if (item.scene !== key || !Number.isInteger(item.pick)) return;
      const choice = story.scenes[key]?.choices[item.pick];
      if (!choice || !available(choice, prior)) return;
      prior.push(item);
      key = destination(choice, prior);
    }
    if (saved.view === 'result' && !saved.history.length) return;
    if (saved.view === 'ending' && !story.endings[key]) {
      if (!story.scenes[key]) return;
      saved.view = 'scene'; // Earlier releases ended at what is now the second act.
    }
    if (saved.view === 'scene' && !story.scenes[key]) return;
    history = saved.history;
    view = saved.view;
  } catch { /* Missing or obsolete save. */ }
}

function openPanel(title, content) {
  panel.querySelector('h2').textContent = title;
  panel.querySelector('#panelBody').replaceChildren(...content);
  if (!panel.open) panel.showModal();
}

function showSources() {
  const entries = story.sources.map(([publisher,title,url,note]) => {
    const row = element('li');
    const link = element('a', publisher + ' · ' + title);
    link.href = url;
    row.append(link, element('p', note));
    return row;
  });
  const list = element('ul');
  list.append(...entries);
  openPanel('Quellen & Spielwelt', [element('p', story.role), element('p','Die Figuren und ihre Gespräche sind erfunden. Die eigens illustrierten Szenen sind Rekonstruktionen.'),list]);
}

function journal() {
  const list = element('ol');
  for (const item of history) {
    const scene = story.scenes[item.scene];
    const choice = scene.choices[item.pick];
    const row = element('li');
    row.append(element('strong',choice.label), element('p',choice.result || story.scenes[choice.target]?.text || story.endings[choice.target]?.text));
    list.append(row);
  }
  if (!history.length) return element('p','Deine erste Entscheidung steht noch aus.');
  return list;
}

function plate(index, animatePicture) {
  const figure = element('figure', '', 'plate');
  const img = element('img');
  img.src = 'bilder/szene-' + index + '.webp';
  img.alt = story.images[index];
  img.width = 512;
  img.height = 512;
  img.className = 'illustration';
  const caption = element('figcaption');
  caption.append(element('span', story.images[index]));
  const enlarge = button('Vergrößern', 'picture-button', () => {
    const full = img.cloneNode();
    full.className = 'full-picture';
    openPanel('Szenenbild', [full, element('p', story.images[index])]);
  });
  caption.append(enlarge);
  figure.append(img, caption);
  if (animatePicture && previousPicture !== undefined && previousPicture !== index && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const previous = element('img', '', 'previous-picture');
    previous.alt = '';
    previous.setAttribute('aria-hidden', 'true');
    previous.src = 'bilder/szene-' + previousPicture + '.webp';
    figure.append(previous);
    previous.addEventListener('animationend', () => previous.remove(), {once:true});
  }
  previousPicture = index;
  return figure;
}

function go(next) {
  view = next;
  persist();
  render(true);
}

function actTitle(chapter) {
  if (chapter <= 2 || (chapter === 3 && !history.some(item => item.scene === 'weg-2'))) return story.acts[0];
  const second = history.some(item => item.scene === story.endingRouteScene);
  if (chapter <= 11) return story.acts[second ? 2 : 1];
  if (chapter <= 14) return story.acts[3];
  return story.acts[chapter <= 16 ? 4 : 5];
}

function chapterCount() { return earlierEdition ? 9 : story.chapters; }

function showJournal() {
  const subject = element('p',story.goal,'journal-goal');
  const log = journal();
  const content = [subject,log];
  if (earlierEdition) {
    content.push(button('Am früheren Abzweig weiterspielen', 'primary', () => {
      const gate = history.findIndex(item => story.scenes[item.scene]?.choices[item.pick].previousTarget);
      if (gate < 0) return;
      openConfirmation(gate);
    }));
  }
  openPanel('Dein Spielweg',content);
}

function openConfirmation(gate) {
  const body = panel.querySelector('#panelBody');
  body.replaceChildren(element('p','Deine bisherigen Entscheidungen bis zur Wahl des Lebenswegs bleiben erhalten. Die späteren Kapitel spielst du in der erweiterten Fassung erneut.'),
    button('Erweiterte Kapitel beginnen','primary',()=>{
      history = history.slice(0,gate+1);
      earlierEdition = false;
      panel.close();
      go('scene');
    }),button('Zurück zum Spielweg','quiet',showJournal));
}

function toolbar(chapter) {
  const bar = element('div','','toolbar');
  const progress = element('div','','progress');
  progress.setAttribute('aria-label','Kapitel ' + chapter + ' von ' + chapterCount());
  for (let i=1; i<=chapterCount(); i++) progress.append(element('span','',i<=chapter?'on':''));
  bar.append(progress,button('Dein Spielweg','quiet',showJournal));
  return bar;
}

function recall(scene) {
  const before = view === 'result' ? history.slice(0,-1) : history;
  for (const item of before.slice().reverse()) {
    const memory = scene.recalls[item.scene + ':' + item.pick];
    if (memory) return memory;
  }
}

function barTitle(body, title, chapter) {
  const subtitle = element('p', actTitle(chapter), 'story-act');
  body.insertBefore(subtitle,title);
}

function render(focus = false) {
  game.replaceChildren();
  const layout = element('div','','layout');
  const body = element('article');
  let art = 0;
  let title;
  let chapter;
  if (view === 'cover') {
    art = story.coverArt;
    layout.classList.add('hero');
    title = heading('h1',story.title);
    body.append(element('p',story.period,'kicker'),title,element('p',story.subtitle,'subtitle'),
      element('p',story.intro,'copy'),element('p',story.goal,'role'),button('Spiel beginnen →','primary',()=>go('scene')));
  } else if (view === 'ending') {
    art = story.endArt;
    const ending = story.endings[currentKey()];
    title = heading('h1', ending.title);
    body.append(element('p',story.title + ' · Epilog','kicker'),title,element('p',ending.text,'copy'));
    for (const item of history) {
      const echo = story.afterword?.[item.scene + ':' + item.pick];
      if (echo) body.append(element('p',echo,'context'));
    }
    const log = element('details');
    log.append(element('summary','Deinen Weg nachlesen'),journal());
    body.append(log,button('Anderen Weg spielen →','primary',()=>{history=[]; earlierEdition=false; go('scene');}));
  } else {
    const key = currentKey();
    const scene = story.scenes[key];
    chapter = earlierEdition && scene.chapter > 11 ? scene.chapter-8 : scene.chapter;
    game.append(toolbar(chapter));
    art = scene.art;
    title = heading('h1',scene.title);
    body.append(element('p','Kapitel ' + chapter + ' / ' + chapterCount() + ' · ' + scene.place,'kicker'),title);
    if (!earlierEdition) barTitle(body, title, chapter);
    const memory = recall(scene);
    if (memory) {
      const previous = element('aside','','memory');
      previous.append(element('small','Aus deinem Spielweg'),element('p',memory));
      body.append(previous);
    }
    body.append(element('p',(earlierEdition && scene.previousText) || scene.text,'copy'));
    if (view === 'scene') {
      scene.choices.forEach((choice,pick)=>{
        if (!available(choice,history)) return;
        const option = button(choice.label,'choice',()=>{
          history.push({scene:key,pick});
          go(choice.immediateEnd ? 'ending' : choice.immediate ? 'scene' : 'result');
        });
        if (choice.requires) option.title = 'Durch deine frühere Entscheidung verfügbar';
        const arrow = element('span','→','arrow');
        arrow.setAttribute('aria-hidden','true');
        option.append(arrow);
        body.append(option);
      });
    } else {
      const chosen = scene.choices[history.at(-1).pick];
      const result = element('div','','result');
      const motif = element('span','','outcome-object');
      motif.setAttribute('aria-hidden','true');
      result.append(motif,element('strong',chosen.label),element('p',chosen.result));
      const isEnd = Boolean(story.endings[destination(chosen,history)]);
      body.append(result,button(isEnd?'Zum Epilog →':'Weiter →','primary',()=>go(isEnd?'ending':'scene')));
    }
    const note = element('details');
    note.append(element('summary','Historischer Hintergrund'),element('p',scene.note));
    body.append(note);
  }
  layout.dataset.stage = view;
  if (chapter && chapter !== previousChapter) layout.classList.add('chapter-arrival');
  previousChapter = chapter;
  layout.append(plate(art, view === 'scene'),body);
  game.append(layout);
  if (focus) {
    window.scrollTo(0,0);
    const target = view === 'result' ? body.querySelector('.result') : title;
    target.tabIndex = -1;
    target.focus({preventScroll:true});
    if (view === 'result') target.scrollIntoView({block:'nearest'});
  }
}

document.querySelector('#sources').addEventListener('click',showSources);
panel.querySelector('.close').addEventListener('click',()=>panel.close());
restore();
render();
