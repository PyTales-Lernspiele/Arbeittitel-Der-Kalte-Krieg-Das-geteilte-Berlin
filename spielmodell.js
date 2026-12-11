'use strict';

const Spiel = (() => {
  function nameFor(value) {
    return Array.from(String(value ?? '').replace(/[\p{C}]/gu,'').trim()).slice(0,32).join('') || 'Käthe';
  }
  function newGame(name) {
    return {name:nameFor(name), chapter:0, scene:'zettel', route:null, kiosk:null, memory:null, promise:null, events:[]};
  }
  function value(part, state) { return typeof part === 'function' ? part(state) : part; }
  function choices(state) { return value(Szenen[state.scene].choices,state) || []; }
  function advance(state,id) {
    const action = choices(state).find(item => item.id === id);
    if (!action) throw new RangeError('Dieser Weg ist an diesem Spieltag nicht erreichbar.');
    const node = Szenen[action.to];
    const event = {id,scene:state.scene,chapter:state.chapter,record:action.record};
    return {...state,...action.set,scene:action.to,chapter:node.c ?? state.chapter,events:[...state.events,event]};
  }
  function recover(save) {
    if (save?.edition !== 3 || typeof save.name !== 'string' || !Array.isArray(save.picks) || save.picks.length>80) return null;
    try { return save.picks.reduce(advance,newGame(save.name)); } catch { return null; }
  }
  return {newGame,nameFor,value,choices,advance,recover};
})();
