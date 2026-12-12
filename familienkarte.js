/* Der Familienweg ist für jeden Spieltag festgelegt. Karte und Liste teilen
   sich die Ortsauswahl, die Erklärungen und dieselben Weiterwege. */
(() => {
  'use strict';

  const dates = ['12. Juni 1948', '15. Juni 1957', '16. September 1961', '25. Dezember 1963'];
  const places = [
    {id: 'home', title: 'Hermannplatz', district: 'Neukölln', mark: '1', label: 'Hermannplatz', x: 125, y: 288},
    {id: 'kiosk', title: 'Kiosk am Schlesischen Tor', district: 'Kreuzberg', mark: '2', label: 'Kiosk', x: 300, y: 189},
    {id: 'bridge', title: 'Oberbaumbrücke', district: 'An der Spree', mark: '3', label: 'Oberbaumbrücke', x: 432, y: 132},
    {id: 'kitchen', title: 'Minnas Küche', district: 'Friedrichshain', mark: '4', label: 'Minnas Küche', x: 544, y: 57},
  ];

  // Der konkrete Dezemberübergang ist nicht im geographischen Plan verortet.
  const permit = {id: 'permit', label: 'Passierschein', title: 'Übergang auf deinem Passierschein'};

  function destinations(chapter, step) {
    if (!Number.isInteger(chapter) || chapter < 0 || chapter >= dates.length) return [];
    if (step === 'west') return ['kiosk'];
    if (step === 'return' && chapter === 3) return ['home'];
    if (step !== 'bridge') return [];
    if (chapter === 2) return ['letter'];
    return chapter === 3 ? ['kitchen', 'stay'] : ['kitchen'];
  }

  const crossing = [
    'Die Oberbaumbrücke verbindet Kreuzberg im amerikanischen Sektor mit Friedrichshain im sowjetischen Sektor. Du kannst sie für diesen Familienbesuch zu Fuß überqueren.',
    'Von der Kreuzberger Seite gelangst du zu Fuß über die Oberbaumbrücke nach Friedrichshain. Die Sektorengrenze liegt auf deinem vertrauten Familienweg.',
    'Am 13. August 1961 begannen die Grenzsperren. Am 23. August blieben für Berliner nur sieben Übergänge. Spätestens am 28. August waren die Ausgabestellen im Westen für die nötige Besuchsgenehmigung geschlossen. Im September kannst du Minna schreiben.',
    'Seit den Grenzsperren vom 13. August 1961 kannst du den früheren Familienweg nicht mehr frei gehen. Heute bestimmt der Eintrag auf deinem Passierschein, wo du die Grenze überqueren darfst.',
  ];
  const legend = ['Fußweg über die Sektorengrenze', 'Fußweg über die Sektorengrenze',
    'Seit August 1961 für dich gesperrt', 'Seit August 1961 kein freier Fußweg'];

  const actions = {
    kiosk: 'Zum Kiosk gehen',
    kitchen: 'Über die Brücke zu Minna gehen',
    letter: 'Auf der Kreuzberger Seite schreiben',
    stay: 'Hierbleiben und Minna schreiben',
    home: 'Über den Übergang nach Hause gehen',
  };

  function element(tag, className, label) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (label) node.textContent = label;
    return node;
  }

  // Gleiche Grundzeichnung für alle Spieltage. Die beiden Ufer verlaufen
  // von Nordwesten nach Südosten. Der Dezemberübergang hat hier keine Lage.
  function drawPlan(canvas, chapter, step) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.fillStyle = '#ede7d2';
    ctx.fillRect(0, 0, 660, 350);

    function path(d, stroke, width = 1, fill = null, dash = []) {
      const line = new Path2D(d);
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill(line);
      }
      if (!stroke) return;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.setLineDash(dash);
      ctx.stroke(line);
      ctx.setLineDash([]);
    }

    // Gezeichnete Baublöcke mit Innenhöfen und schmalen Seitenstraßen.
    // Sie geben der Wegskizze Struktur, ohne einzelne Häuser zu kartieren.
    const blocks = [
      'M-12 0 L58 -8 L73 58 L-8 71 Z M11 22 L41 18 L46 41 L15 46 Z',
      'M-4 86 L75 72 L86 118 L5 138 Z M15 99 L60 89 L63 108 L18 118 Z',
      'M68 -6 L119 -15 L139 43 L84 55 Z M90 8 L110 3 L119 30 L97 36 Z',
      'M138 -10 L220 -10 L229 25 L153 42 Z M161 1 L199 -4 L204 15 L169 21 Z',
      'M88 69 L144 57 L160 110 L102 117 Z M106 79 L135 72 L142 96 L113 101 Z',
      'M162 54 L235 39 L248 94 L180 108 Z M181 65 L223 57 L229 82 L191 89 Z',
      'M259 -8 L316 -8 L330 57 L270 70 Z M278 8 L306 2 L313 43 L285 49 Z',
      'M271 85 L335 71 L362 117 L296 133 Z M298 94 L329 87 L339 104 L309 110 Z',
      'M3 154 L88 135 L101 160 L16 184 Z M122 131 L178 120 L184 149 L139 155 Z',
      'M193 117 L251 107 L272 143 L198 148 Z M211 128 L242 121 L246 132 L214 136 Z',
      'M-6 202 L62 188 L81 231 L8 254 Z M13 211 L51 205 L58 224 L21 232 Z',
      'M-7 269 L87 245 L99 280 L15 311 Z M53 312 L104 295 L122 358 L57 356 Z',
      'M115 188 L201 173 L211 218 L132 239 Z M145 201 L187 191 L192 207 L150 220 Z',
      'M225 175 L268 179 L279 228 L234 217 Z M261 198 L242 195 L243 206 L262 209 Z',
      'M140 255 L215 235 L224 275 L157 303 Z M164 262 L201 250 L205 268 L171 281 Z',
      'M170 316 L236 297 L256 356 L188 365 Z M181 327 L223 313 L231 349 L194 359 Z',
      'M236 234 L283 245 L308 296 L245 270 Z M264 278 L313 309 L322 354 L294 361 Z',
      'M311 225 L368 242 L353 288 L331 280 Z M386 252 L447 275 L418 324 L361 302 Z',
      'M416 216 L465 229 L447 260 L392 238 Z M474 261 L554 292 L524 337 L441 318 Z',
      'M574 304 L634 318 L626 361 L552 359 Z M586 325 L618 334 L613 350 L578 347 Z',
      'M368 -14 L450 -11 L466 21 L407 58 Z M400 1 L440 -1 L443 16 L411 37 Z',
      'M412 69 L478 27 L495 60 L442 106 Z M434 75 L468 52 L476 61 L446 85 Z',
      'M477 -9 L541 -8 L513 43 Z M566 -18 L633 -9 L596 34 L554 22 Z',
      'M564 37 L639 55 L627 94 L546 72 Z M570 52 L621 65 L617 79 L566 63 Z',
      'M531 88 L597 110 L582 158 L497 123 Z M538 107 L577 120 L573 136 L522 119 Z',
      'M484 135 L557 167 L536 207 L454 163 Z M485 155 L537 176 L530 188 L477 161 Z',
      'M615 114 L666 101 L667 183 L595 162 Z M628 127 L652 126 L654 165 L618 153 Z',
      'M577 173 L666 206 L665 237 L552 212 Z M587 190 L644 213 L641 220 L578 204 Z'
    ];
    ctx.fillStyle = '#dcd4b9';
    ctx.strokeStyle = '#cec4a6';
    ctx.lineWidth = .85;
    for (const shape of blocks) {
      const block = new Path2D(shape);
      ctx.fill(block, 'evenodd');
      ctx.stroke(block);
    }
    for (let x = 14; x < 660; x += 56) path('M' + x + ' 0v350', '#9c916434', .75);
    for (let y = 16; y < 350; y += 56) path('M0 ' + y + 'h660', '#9c916434', .75);

    const northBank = 'M332 -10 C354 52 398 86 447 117 S557 228 670 253';
    const southBank = 'M303 -10 C324 61 378 114 417 150 S536 260 670 285';
    path(northBank + ' L670 285 C536 260 456 186 417 150 S324 61 303 -10 Z', '#759d96', 1.4, '#a3c4bd');
    path(southBank, '#78674e', 2, null, [4, 5]);
    path('M317 2 Q335 48 386 92 M479 175 Q519 218 563 234 M609 251 L649 265', '#e9e9cf', 1.5);
    // Zwei kurze Striche markieren die Brückenenden.
    path('M396 154 L449 104 L464 121 L411 167 Z', '#927f5c', 1.6, '#eee3c5');
    path('M397 149 L417 171 M445 99 L469 124', '#927f5c', 3);

    const approach = 'M125 288 L100 226 L82 178 Q80 169 91 167 L191 155 L260 162 L300 189';
    const westBank = 'M300 189 L357 197 L391 172';
    const across = 'M391 172 L432 132 L483 91 L544 57';
    const closed = chapter >= 2;
    const westActive = step === 'west';
    const eastActive = step === 'bridge' && !closed;
    function route(line, active, interrupted = false) {
      path(line, '#fbf6df', active ? 10 : 8);
      path(line, interrupted ? '#984727' : '#305e51', active ? 6 : 3.5, null, interrupted ? [7, 7] : []);
    }
    route(approach, westActive);
    route(westBank, eastActive);
    route(across, eastActive, closed);
    if (closed) {
      path('M381 160 L402 183 M387 154 L408 177', '#fbf6df', 8);
      path('M381 160 L402 183 M387 154 L408 177', '#9b442e', 4);
    }
    if (westActive || eastActive) {
      const arrow = westActive ? 'M174 146 L190 155 L176 166' : 'M473 90 L489 86 L480 102';
      path(arrow, '#fbf6df', 9);
      path(arrow, '#305e51', 5);
    }

    // Nordpfeil mit kleiner Windrose im Kartenrand.
    ctx.fillStyle = '#405950';
    ctx.font = 'bold 18px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('N', 38, 29);
    path('M38 31 L29 62 L38 57 L47 62 Z', '#405950', 1.5, '#fff8e4');
    path('M38 31 L29 62 L38 57 Z', null, 0, '#405950');
    path('M38 57 L38 70 M23 53 L53 53', '#405950', .8);
  }

  function describe(place, chapter, step) {
    const before = step === 'west';
    const returning = step === 'return';
    const descriptions = {
      home: returning
        ? 'Der Heimweg führt von Minnas Küche zu Fuß über denselben Übergang zurück nach West-Berlin. Für den Heimweg hast du dir den frühen Abend freigehalten.'
        : 'Du wohnst in Neukölln. Von hier führt dein Weg durch Kreuzberg zum Kiosk am Schlesischen Tor.',
      kiosk: chapter === 2
        ? 'Der Kiosk liegt auf der Kreuzberger Seite. Bis hierher kannst du wie früher gehen. Der vertraute Weg zu Minna ist unterbrochen.'
        : 'Der Kiosk liegt auf der Kreuzberger Seite der Spree. Hier endet der erste Teil deines Fußwegs.',
      bridge: crossing[chapter],
      permit: returning
        ? 'Nach dem Abschied gehst du zurück zum eingetragenen Übergang. Dort zeigst du deine Papiere. Noch am selben Abend bist du wieder in West-Berlin.'
        : 'Das Passierscheinprotokoll vom 17. Dezember 1963 ermöglicht den heutigen Verwandtenbesuch. Auf deinem Passierschein stehen der Besuchstag und der Übergang. Über diesen Übergang gelangst du zur Familie nach Friedrichshain.',
      kitchen: chapter === 2
        ? 'Minna wohnt weiter nahe der Warschauer Straße in Friedrichshain. Für dich ist ihre Küche heute nur in der Erinnerung erreichbar.'
        : returning ? 'Minna bleibt in Friedrichshain. Dein Tagesbesuch geht zu Ende.'
        : 'In einer Seitenstraße nahe der Warschauer Straße steht Minnas Nähmaschine am Küchenfenster.',
    };
    if (place === 'kiosk') {
      const rail = [
        'Über euch liegen die Gleise nach Warschauer Brücke. So heißt die Hochbahnstation auf der anderen Seite.',
        'Die Hochbahn verbindet Schlesisches Tor und Warschauer Brücke. Für den Besuch geht ihr den Weg zu Fuß.',
        'Mit der Abriegelung wurde auch die Hochbahn unterbrochen. Die Züge aus Westen enden jetzt am Schlesischen Tor.',
        'Am Schlesischen Tor ist die Hochbahn weiterhin zu Ende. Ein Passierschein öffnet die Bahnstrecke nicht.'
      ];
      return descriptions.kiosk + ' ' + rail[chapter];
    }
    if (before && place === 'kitchen') return descriptions.kitchen + ' Dein erster Halt ist der Kiosk.';
    return descriptions[place];
  }

  // Am gleichen Ort vor und nach der Abriegelung darf man nachsehen,
  // Zeitvergleiche dürfen die Reiseentscheidung aber nie freischalten.
  function compare(chapter, earlier, place) {
    if (chapter === 1) return 'Wie 1948 kannst du auch 1957 zu Fuß über die Brücke gehen.';
    if (earlier === 2) return 'Im September 1961 blieb dir der Brief. Weihnachten 1963 kannst du mit deinem genehmigten Passierschein reisen.';
    if (place === 'kiosk') return 'Damals fuhr die Hochbahn weiter über die Spree. An deinem Spieltag ist am Schlesischen Tor Endstation.';
    if (chapter === 2) return 'Damals konntest du zu Fuß hinüber. Seit den Grenzsperren im August 1961 endet dein Weg am Westufer.';
    return 'Damals konntest du frei hinüber. Weihnachten 1963 gilt nur der Übergang auf deinem Passierschein.';
  }

  function itinerary(chapter, step) {
    if (step === 'west') return {current: 'home', next: 'kiosk', goal: 'Zum Kiosk'};
    if (step === 'return') return {current: 'kitchen', next: 'permit', goal: 'Nach Hause'};
    if (chapter === 3) return {current: 'kiosk', next: 'permit', goal: 'Zur Familie'};
    if (chapter === 2) return {current: 'kiosk', next: 'bridge', goal: 'Am Westufer'};
    return {current: 'kiosk', next: 'bridge', goal: 'Zu Minna'};
  }

  // Die Bedienpräferenz gilt auch für das nächste Kartenblatt.
  const preference = 'pytales:minnas-tuer:kartenansicht';
  let preferList = false;
  try {
    preferList = localStorage.getItem(preference) === 'liste';
  } catch { /* Bei gesperrtem Speicher genügt die laufende Sitzung. */ }

  function render({chapter, step, onChoose, date}) {
    const allowed = destinations(chapter, step);
    if (!allowed.length) throw new RangeError('Unbekannter Tag oder Abschnitt des Familienwegs.');
    const {current, next, goal} = itinerary(chapter, step);
    const station = id => id === 'permit' ? permit : places.find(place => place.id === id);
    let shownChapter = chapter;
    let selected = next;
    let liveSelection = next;
    const map = element('section', 'map-module');
    map.setAttribute('aria-label', 'Interaktiver Familienweg');
    map.dataset.period = chapter;
    const bar = element('div', 'map-head');
    const caption = element('div', 'map-heading');
    const heading = element('h3', 'map-title', goal);
    const position = element('p', 'map-location', 'Standort · ' + station(current).label);
    caption.append(position, heading);
    const switcher = element('div', 'map-switch');
    switcher.setAttribute('role', 'group');
    switcher.setAttribute('aria-label', 'Ansicht wählen');
    bar.append(caption, switcher);
    map.append(bar);

    let timeSelect;
    if (chapter > 0) {
      const field = element('label', 'map-dates', 'Kartenstand');
      timeSelect = element('select', 'map-time-select');
      dates.slice(0, chapter + 1).forEach((value, index) => {
        const option = element('option', '', value + (index === chapter ? ' · Spieltag' : ''));
        option.value = String(index);
        option.selected = index === chapter;
        timeSelect.append(option);
      });
      field.append(timeSelect);
      map.append(field);
    }

    const plan = element('div', 'map-plan');
    const canvas = element('canvas', 'map-canvas');
    canvas.width = 1320;
    canvas.height = 700;
    canvas.setAttribute('aria-hidden', 'true');
    drawPlan(canvas, chapter, step);
    plan.append(canvas);
    for (const [location, label] of [['west','Kreuzberg'], ['east','Friedrichshain'], ['south','Neukölln'], ['water','Spree']]) {
      plan.append(element('span', 'map-label map-' + location, label));
    }

    const list = element('div', 'map-list');
    const controls = [];
    const permitButton = element('button', 'map-permit');
    permitButton.type = 'button';
    permitButton.dataset.place = permit.id;
    permitButton.setAttribute('aria-label', permit.title + ' erkunden');
    permitButton.append(element('strong', '', permit.title),
      element('span', '', 'Außerhalb der Wegskizze'));
    permitButton.hidden = chapter !== 3;
    permitButton.addEventListener('click', () => show(permit));
    controls.push(permitButton);

    const detail = element('div', 'map-detail');
    const explanation = element('div', 'map-explanation');
    explanation.setAttribute('aria-live', 'polite');
    explanation.setAttribute('aria-atomic', 'true');
    const actionRow = element('div', 'map-actions');
    const guidance = element('button', 'map-guidance', {
      kiosk: 'Weiter beim Kiosk', bridge: 'Weiter an der Oberbaumbrücke', permit: 'Weiter mit dem Passierschein'
    }[next]);
    guidance.type = 'button';
    guidance.addEventListener('click', () => {
      show(station(next));
      actionRow.querySelector('button').focus();
    });
    detail.append(explanation, guidance, actionRow);
    const key = element('div', 'map-key');
    const keyLabel = element('span', '', legend[chapter]);
    key.append(element('span', 'map-sample'), keyLabel,
      element('span', 'map-scale', 'Wegskizze · unmaßstäblich'));

    function changePeriod(period) {
      const historical = period !== chapter;
      shownChapter = period;
      timeSelect.value = String(period);
      map.dataset.period = period;
      map.classList.toggle('map-compare', historical);
      drawPlan(canvas, period, historical ? 'memory' : step);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        canvas.animate?.([{opacity: .6}, {opacity: 1}], {duration: 230, easing: 'ease-out'});
      }
      keyLabel.textContent = legend[period];
      heading.textContent = historical ? 'Rückblick' : goal;
      position.textContent = historical ? 'Spieltag · ' + (date || dates[chapter]) : 'Standort · ' + station(current).label;
      permitButton.hidden = period !== 3;
      if (historical && selected === 'permit') selected = 'bridge';
      show(station(historical ? selected : liveSelection));
    }
    timeSelect?.addEventListener('change', () => changePeriod(Number(timeSelect.value)));

    function show(place) {
      const historical = shownChapter !== chapter;
      selected = place.id;
      if (!historical) liveSelection = selected;
      for (const control of controls) {
        control.setAttribute('aria-pressed', String(control.dataset.place === selected));
        control.setAttribute('aria-current', !historical && control.dataset.place === current ? 'location' : 'false');
      }
      const title = place === permit
        ? (step === 'return' ? 'Noch am selben Abend' : 'Ein Besuch zu Weihnachten')
        : place.title;
      explanation.replaceChildren(element('h4', 'map-place-title', title),
        element('p', 'map-description', describe(selected, shownChapter, historical ? 'memory' : step)));
      actionRow.replaceChildren();
      guidance.hidden = true;
      if (historical) {
        explanation.append(element('p', 'map-difference', compare(chapter, shownChapter, selected)));
        const back = element('button', 'map-secondary', 'Zum Spieltag zurück');
        back.type = 'button';
        back.addEventListener('click', () => {
          changePeriod(chapter);
          timeSelect.focus();
        });
        actionRow.append(back);
        return;
      }

      for (const action of allowed) {
        const relevant = {
          kiosk: ['kiosk'], home: ['permit'],
          kitchen: chapter === 3 ? ['permit'] : ['bridge', 'kitchen'],
          letter: ['bridge', 'kiosk', 'kitchen'], stay: ['bridge', 'kiosk', 'permit'],
        }[action];
        if (!relevant.includes(selected)) continue;
        const label = chapter === 3 && action === 'kitchen' ? 'Am eingetragenen Übergang die Papiere zeigen' : actions[action];
        const button = element('button', action === 'stay' ? 'map-secondary' : 'map-primary', label);
        button.type = 'button';
        button.addEventListener('click', () => onChoose(action));
        actionRow.append(button);
      }
      guidance.hidden = Boolean(actionRow.querySelector('.map-primary'));
    }

    for (const place of places) {
      const marker = element('button', 'map-pin');
      marker.style.left = (place.x / 660 * 100) + '%';
      marker.style.top = (place.y / 350 * 100) + '%';
      marker.append(element('span', 'map-number', place.mark), element('span', 'map-pin-name', place.label));
      const row = element('button', 'map-row');
      row.append(element('span', 'map-number', place.mark), element('span', 'map-place-name', place.title),
        element('small', 'map-district', place.district));
      for (const control of [marker, row]) {
        control.type = 'button';
        control.dataset.place = place.id;
        control.setAttribute('aria-label', place.mark + '. ' + place.title + ' erkunden');
        control.title = place.title;
        control.addEventListener('click', () => show(place));
        controls.push(control);
      }
      plan.append(marker);
      list.append(row);
    }
    function setView(asList) {
      plan.hidden = asList;
      list.hidden = !asList;
      for (const tab of switcher.children) {
        tab.setAttribute('aria-pressed', String(tab.dataset.view === (asList ? 'liste' : 'karte')));
      }
    }
    for (const [label, asList] of [['Karte', false], ['Liste', true]]) {
      const tab = element('button', 'map-toggle', label);
      tab.type = 'button';
      tab.dataset.view = asList ? 'liste' : 'karte';
      tab.addEventListener('click', () => {
        preferList = asList;
        setView(preferList);
        try {
          localStorage.setItem(preference, tab.dataset.view);
        } catch { /* Die Ansicht gilt bis zum Schließen der Seite. */ }
      });
      switcher.append(tab);
    }
    map.append(plan, list, key, permitButton, detail);
    setView(preferList);
    show(station(next));
    return map;
  }

  globalThis.Familienkarte = Object.freeze({render, destinations});
})();
