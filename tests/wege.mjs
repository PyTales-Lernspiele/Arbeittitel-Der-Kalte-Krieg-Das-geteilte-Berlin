import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const sandbox = vm.createContext({});
const evaluate = (source, filename) => vm.runInContext(source, sandbox, {filename});
for (const file of ['quellen-karten.js', 'quellen-grenze.js', 'quellen.js', 'story.js', 'spielmodell.js', 'familienkarte.js']) {
  evaluate(read(file), file);
}

const {Spiel, Szenen, Besuche, Quellen, Familienkarte} =
  evaluate('({Spiel, Szenen, Besuche, Quellen, Familienkarte})', 'Spieldaten');

const dates = ['12. Juni 1948', '15. Juni 1957', '16. September 1961', '25. Dezember 1963'];
const sourceIds = new Set(Quellen.map(source => source.id));
assert.equal(sourceIds.size, Quellen.length, 'Eindeutige Quellenkennungen');
Besuche.forEach((visit, index) => {
  assert.ok(visit.date.endsWith(dates[index]), visit.date);
  assert.ok(visit.sources.length > 0);
  for (const id of visit.sources) assert.ok(sourceIds.has(id), 'Fehlender Beleg ' + id);
});

const expectedEndings = {
  menschen: {'ende-brief':'Vier Handschriften an einem Tisch', 'ende-besuch':'Zwei Stimmen für Lotte'},
  arbeit: {'ende-brief':'Ein Schnitt passt in einen Umschlag', 'ende-besuch':'Zwei Sätze Schnittblätter'},
};
const promises = {menschen:['lied','rezept'], arbeit:['band','pfeil']};
const counts = new Map();
const paths = new Set();
const scenesReached = new Set();
let statesChecked = 0;

function checkMap(chapter, step, actions) {
  let allowed;
  if (step === 'west') allowed = ['kiosk'];
  else if (step === 'bridge') allowed = [['kitchen'], ['kitchen'], ['letter'], ['kitchen','stay']][chapter];
  else {
    assert.equal(step, 'return');
    assert.equal(chapter, 3, 'Rückweg mit Passierschein erst Weihnachten 1963');
    allowed = ['home'];
  }
  assert.deepEqual(Array.from(Familienkarte.destinations(chapter, step)), allowed);
  assert.deepEqual(Array.from(actions, action => action.id), allowed);
}

function checkEnding(state, title) {
  const {route, kiosk, promise, memory, scene, events} = state;
  assert.equal(title, expectedEndings[route][scene]);
  assert.ok(promises[route].includes(promise));
  const signature = [route, kiosk, promise, memory, scene].join('/');
  assert.ok(!paths.has(signature), 'Unerwartet gleicher Verlauf: ' + signature);
  paths.add(signature);
  counts.set(title, (counts.get(title) || 0) + 1);

  const visits = events.filter(event => event.chapter === 3);
  const journey = visits.filter(event => Szenen[event.scene].map);
  if (scene === 'ende-besuch') {
    assert.deepEqual(Array.from(journey, event => event.id), ['kiosk','kitchen','home']);
    assert.ok(visits.some(event => event.scene === 'besuch63'));
    assert.equal(visits.at(-1).scene, 'rueckkarte');
  } else {
    assert.deepEqual(Array.from(journey, event => event.id), ['kiosk','stay']);
    assert.ok(visits.every(event => event.scene !== 'besuch63' && event.scene !== 'rueckkarte'));
  }
  const september = events.filter(event => event.chapter === 2);
  assert.deepEqual(Array.from(september.filter(event => Szenen[event.scene].map), event => event.id), ['kiosk','letter']);
  assert.ok(september.some(event => event.scene === 'brief61'));
  assert.ok(september.every(event => /^(Neukölln|Kreuzberg|Am Hermannplatz|Am westlichen Brückenkopf)/.test(Szenen[event.scene].place)),
    'Im September 1961 bleibt die West-Berliner Spielfigur westlich der Grenze');
}

function walk(state) {
  const {chapter, scene, events} = state;
  assert.ok(events.length < 65, 'Kapitelpfad muss enden');
  const current = Szenen[scene];
  const actions = Spiel.choices(state);
  const title = Spiel.value(current.title, state);
  const paragraphs = Spiel.value(current.text, state);
  assert.ok(title && paragraphs.every(text => typeof text === 'string' && text.trim()));
  assert.ok(paragraphs.every(text => !text.includes('undefined')));
  scenesReached.add(scene);
  statesChecked++;

  const save = {name:state.name, edition:3, picks:events.map(event => event.id)};
  assert.deepEqual(Spiel.recover(save), state, 'Fortsetzen in ' + scene);
  assert.throws(() => Spiel.advance(state, 'unbegehbar'), /nicht erreichbar/);
  if (current.map) checkMap(chapter, current.map, actions);
  if (scene === 'kiosk1') assert.match(paragraphs.join(' '), state.kiosk === 'tasse' ? /Henkel nach links/ : /Pappstück/);
  if (chapter > 0) {
    assert.ok(['tasche','saum'].includes(state.memory));
    assert.ok(Object.hasOwn(promises, state.route));
  }
  if (chapter > 1) assert.ok(promises[state.route].includes(state.promise));
  if (scene === 'morgen63') assert.match(paragraphs.join(' '), /Passierschein.*Großmutter/s);
  if (current.end) {
    assert.equal(actions.length, 0);
    checkEnding(state, title);
    return;
  }
  assert.ok(actions.length);
  for (const action of actions) {
    const next = Spiel.advance(state, action.id);
    assert.ok(next.chapter === chapter || next.chapter === chapter + 1, 'Chronologie ' + scene);
    walk(next);
  }
}

assert.equal(Spiel.newGame(' ').name, 'Käthe');
assert.equal(Spiel.recover({name:'Lene', edition:3, picks:['kitchen']}), null);
assert.equal(Spiel.recover({name:'Lene', edition:2, picks:[]}), null);
for (const chapter of [-1, 0, 1, 2, 4]) assert.equal(Familienkarte.destinations(chapter, 'return').length, 0);
walk(Spiel.newGame('Lene & Ute'));
assert.deepEqual([...scenesReached].sort(), Object.keys(Szenen).sort(), 'Jede Szene erreichbar');
assert.equal(paths.size, 32);
assert.equal(counts.size, 4);
for (const count of counts.values()) assert.equal(count, 8);
console.log(statesChecked + ' Spielzustände, 32 vollständige Wege, vier Schlussszenen geprüft:');
for (const [title, count] of counts) console.log('  ' + count + ' × ' + title);
