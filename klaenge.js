'use strict';

globalThis.Klaenge = (() => {
  const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
  const key = 'pytales:minnas-tuer:klang';
  let enabled = false;
  let context;
  let current;
  try {
    enabled = Boolean(Audio) && localStorage.getItem(key) === 'an';
  } catch { /* Die Einstellung gilt nur für diese Sitzung. */ }

  // Kurze, weich ein- und ausklingende Impulse. Ein tiefer Anschlag trägt
  // das Geräusch, ein kurzer Oberton gibt Holz und Metall ihre Farbe.
  function sound(name) {
    const rate = 24000;
    const buffer = context.createBuffer(1, rate, rate);
    const samples = buffer.getChannelData(0);

    function knock(start, duration, frequency, volume) {
      const offset = Math.round(start * rate);
      for (let i = 0; i < duration * rate; i++) {
        const t = i / rate;
        const phase = 2 * Math.PI * frequency * t;
        const envelope = Math.min(t / .003, 1) * Math.exp(-7 * t / duration);
        samples[offset + i] += volume * envelope * (Math.sin(phase) + .36 * Math.sin(2.42 * phase));
      }
    }

    function friction(start, duration, brightness, volume) {
      const offset = Math.round(start * rate);
      let grain = 0;
      let low = 0;
      for (let i = 0; i < duration * rate; i++) {
        grain += brightness * (Math.random() * 2 - 1 - grain);
        low += .12 * (grain - low);
        const envelope = Math.sin(Math.PI * i / (duration * rate));
        samples[offset + i] += volume * envelope * (grain - low);
      }
    }

    if (name === 'stufe') {
      knock(0, .34, 128, .11);
      friction(.03, .55, .19, .085);
      for (let i = 0; i < 13; i++) {
        const load = Math.sin(i * Math.PI / 13);
        knock(.07 + .032 * i + .003 * Math.sin(i), .16, 236 + 96 * load, .06 * load);
      }
      knock(.5, .26, 154, .065);
    } else if (name === 'schluessel') {
      knock(0, .29, 1280, .037);
      knock(.04, .23, 1640, .021);
      friction(.09, .18, .4, .11);
      knock(.23, .1, 675, .069);
      knock(.32, .21, 230, .11);
    } else if (name === 'maschine') {
      for (const t of [0, .21, .39, .58]) {
        knock(t, .11, 455, .064);
        friction(t, .07, .49, .08);
        knock(t + .08, .14, 162, .093);
      }
    } else if (name === 'papier') {
      friction(0, .28, .32, .1);
      friction(.09, .09, .56, .055);
      friction(.23, .32, .48, .09);
      friction(.29, .12, .23, .13);
    } else if (name === 'stift') {
      for (const t of [0, .19, .32]) {
        friction(t, .12, .52, .064);
        friction(t + .044, .07, .28, .055);
      }
    }
    return buffer;
  }

  function stop() {
    if (!current) return;
    const {source, gain} = current;
    current = null;
    const now = context.currentTime;
    gain.gain.setValueAtTime(1, now);
    gain.gain.linearRampToValueAtTime(0, now + .015);
    source.stop(now + .015);
  }

  function play(name) {
    if (!enabled || document.hidden || navigator.userActivation?.isActive === false) return;
    try {
      context ??= new Audio();
      if (context.state !== 'running') context.resume().catch(stop);
      stop();
      const source = context.createBufferSource();
      source.buffer = sound(name);
      const gain = context.createGain();
      source.connect(gain).connect(context.destination);
      source.onended = () => {
        if (current?.source === source) current = null;
      };
      source.start();
      current = {source, gain};
    } catch { /* Das Spiel funktioniert auch bei gesperrter Audioausgabe. */ }
  }

  function toggle() {
    enabled = Boolean(Audio) && !enabled;
    if (!enabled) stop();
    try {
      localStorage.setItem(key, enabled ? 'an' : 'aus');
    } catch { /* Die Einstellung gilt nur für diese Sitzung. */ }
    return enabled;
  }

  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  window.addEventListener('pagehide', stop);
  return Object.freeze({play, toggle, get enabled() { return enabled; }});
})();
