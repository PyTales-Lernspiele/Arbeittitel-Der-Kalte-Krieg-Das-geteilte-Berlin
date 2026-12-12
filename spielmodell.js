'use strict';

const Spiel = (() => {
  function nameFor(value) {
    return Array.from(String(value ?? '').replace(/[\p{C}]/gu,'').trim()).slice(0,32).join('') || 'Käthe';
  }
  function newGame(name) {
    return {
      name:nameFor(name), chapter:0, scene:'zettel', route:null, kiosk:null,
      memory:null, promise:null, reply:null, arrival:null, events:[]
    };
  }
  function value(part, state) { return typeof part === 'function' ? part(state) : part; }
  function choices(state) { return value(Szenen[state.scene].choices,state) || []; }
  function advance(state,id) {
    const options = choices(state);
    const action = options.find(item => item.id === id);
    if (!action) throw new RangeError('Dieser Weg ist an diesem Spieltag nicht erreichbar.');
    const node = Szenen[action.to];
    const event = {id,scene:state.scene,chapter:state.chapter,record:action.record,decision:options.length>1};
    return {...state,...action.set,scene:action.to,chapter:node.c ?? state.chapter,events:[...state.events,event]};
  }
  function recover(save) {
    if (![3,4].includes(save?.edition) || typeof save.name !== 'string' ||
        !Array.isArray(save.picks) || save.picks.length>80) return null;
    try {
      let restored = newGame(save.name);
      for (const id of save.picks) {
        restored = advance(restored, id);
        // In der bisherigen Fassung kündigte die dritte Stufe jeden Besuch an.
        if (save.edition === 3 && restored.scene === 'stufe63') {
          restored = advance(restored, 'knarren');
        }
      }
      return restored;
    } catch { return null; }
  }
  function before(state, index) {
    return state.events.slice(0,index).reduce((prior,event)=>advance(prior,event.id),newGame(state.name));
  }
  return {newGame,nameFor,value,choices,advance,recover,before};
})();
