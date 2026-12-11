/* Der Familienweg ist für jeden Spieltag festgelegt. Karte und Liste teilen
   sich die Ortsauswahl, die Erklärungen und dieselben Weiterwege. */
(() => {
  'use strict';

  const dates = ['12. Juni 1948', '15. Juni 1957', '16. September 1961', '25. Dezember 1963'];
  const places = [
    {id: 'home', title: 'Hermannplatz', district: 'Neukölln', mark: '1', x: 139, y: 272},
    {id: 'kiosk', title: 'Kiosk am Schlesischen Tor', district: 'Kreuzberg', mark: '2', x: 323, y: 163},
    {id: 'bridge', title: 'Oberbaumbrücke', district: 'An der Spree', mark: '3', x: 421, y: 129},
    {id: 'kitchen', title: 'Minnas Küche', district: 'Friedrichshain', mark: '4', x: 500, y: 53},
  ];

  // Der konkrete Dezemberübergang ist nicht im geographischen Plan verortet.
  const permit = {id: 'permit', title: 'Übergang auf deinem Passierschein'};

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
    'Früherer Weg · für dich gesperrt', 'Früherer Fußweg · seit 1961 unterbrochen'];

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

  // Die Skizze verdichtet den Weg zu vier Haltepunkten. Nur der Familienweg
  // wird als begehbare Verbindung gezeichnet. Der Fluss läuft NW–SO.
  function drawPlan(canvas, chapter) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.fillStyle = '#ede7d2';
    ctx.fillRect(0, 0, 660, 315);

    function path(d, fill, stroke, width = 1, dash = []) {
      const line = new Path2D(d);
      if (fill) { ctx.fillStyle = fill; ctx.fill(line); }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.setLineDash(dash);
        ctx.stroke(line);
        ctx.setLineDash([]);
      }
    }

    // Leichtes Kartenraster und zurückhaltende Flächenschraffur.
    ctx.save();
    ctx.strokeStyle = 'rgba(107,100,77,.12)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    for (let x = 15; x < 660; x += 42) { ctx.moveTo(x, 0); ctx.lineTo(x, 315); }
    for (let y = 16; y < 315; y += 42) { ctx.moveTo(0, y); ctx.lineTo(660, y); }
    ctx.stroke();
    ctx.restore();

    const blocks = [
      '23,94 72,82 89,121 34,132', '106,77 145,65 160,113 123,124',
      '173,69 218,72 218,116 174,117', '234,64 269,61 280,115 241,119',
      '30,185 67,179 77,213 36,223', '55,235 87,222 100,252 67,266',
      '156,181 191,171 202,212 169,226', '214,174 260,168 264,200 223,210',
      '198,237 249,222 264,258 218,276', '280,189 312,184 322,215 288,224',
      '357,215 397,204 416,231 375,246', '391,263 429,242 452,272 413,294',
      '509,79 535,58 557,79 534,101', '557,42 585,23 608,54 582,70',
      '578,97 616,69 638,95 598,124', '525,133 553,111 577,142 545,157',
      '603,150 632,128 652,154 622,176',
    ];
    for (const shape of blocks) {
      path('M' + shape.split(' ').join(' L') + ' Z', 'rgba(140,126,93,.12)', 'rgba(129,116,82,.23)');
    }

    const northBank = 'M348 -10 C360 36 391 82 436 115 S540 192 578 208 S635 234 672 234';
    const southBank = 'M317 -10 C330 41 369 96 410 142 S515 219 563 236 S630 258 672 263';
    path(northBank + ' L672 263 C630 258 606 250 563 236 S451 188 410 142 S330 41 317 -10 Z',
      '#aecac1', '#788f81', 1);
    path(southBank, null, '#8a806b', 1.5, [3, 5]);
    path('M329 0 Q350 58 391 99 M473 172 Q518 205 560 220 M590 228 L630 243', null, '#d9e3cf', 1.2);

    const westWay = 'M139 272 L114 224 L94 166 Q93 156 104 154 L193 147 L267 153 L323 163 L357 170 L404 141';
    const eastWay = 'M404 141 L441 117 L470 92 L500 53';
    path(westWay, null, '#faf4dc', 7);
    path(westWay, null, '#38665d', 3.8);
    path(eastWay, null, '#faf4dc', 7);
    const split = chapter >= 2;
    path(eastWay, null, split ? '#866d63' : '#38665d', 3.8, split ? [4, 6] : []);
    if (split) {
      path('M400 134 L409 148 M396 138 L405 152', null, '#883e34', 3);
    }

    function label(value, x, y, font, color, angle = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.font = font;
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.fillText(value, 0, 0);
      ctx.restore();
    }
    label('KREUZBERG', 173, 100, 'bold 15px Georgia, serif', '#5f675a');
    label('FRIEDRICHSHAIN', 546, 27, 'bold 14px Georgia, serif', '#5f675a');
    label('NEUKÖLLN', 247, 295, 'bold 14px Georgia, serif', '#5f675a');
    label('Hermannplatz', 112, 304, 'bold 14px Georgia, serif', '#374c41');
    label('Schlesisches Tor', 310, 199, 'bold 14px Georgia, serif', '#374c41');
    label('Oberbaumbrücke', 366, 100, 'bold 14px Georgia, serif', '#374c41');
    label('Minnas Küche', 555, 77, 'bold 14px Georgia, serif', '#374c41');
    label('Spree', 502, 185, 'italic 16px Georgia, serif', '#355e5a', 0.58);
    label('N', 31, 25, 'bold 13px Georgia, serif', '#41564c');
    path('M31 31 L25 51 L31 47 L37 51 Z', '#4b5e52');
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

  function render({chapter, step, onChoose, date}) {
    const allowed = destinations(chapter, step);
    if (!allowed.length) throw new RangeError('Unbekannter Tag oder Abschnitt des Familienwegs.');
    let shownChapter = chapter;
    let selected = step === 'west' ? 'kiosk' : chapter === 3 ? 'permit' : 'bridge';
    const map = element('section', 'map-module');
    map.setAttribute('aria-label', 'Interaktiver Familienweg');
    map.dataset.period = chapter;
    const bar = element('div', 'map-head');
    const caption = element('div', 'map-heading');
    caption.append(element('h3', 'map-title', 'Der Familienweg'));
    const dateLine = element('p', 'map-date', date || dates[chapter]);
    caption.append(dateLine);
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
    canvas.height = 630;
    canvas.setAttribute('aria-hidden', 'true');
    drawPlan(canvas, chapter);
    plan.append(canvas);
    const list = element('div', 'map-list');
    list.hidden = true;
    const controls = [];
    const permitButton = element('button', 'map-permit');
    permitButton.type = 'button';
    permitButton.dataset.place = permit.id;
    permitButton.setAttribute('aria-label', permit.title + ' erkunden');
    permitButton.append(element('strong', '', permit.title),
      element('span', '', 'Zwischen West-Berlin und Friedrichshain · außerhalb der Wegskizze'));
    permitButton.hidden = chapter !== 3;
    permitButton.addEventListener('click', () => show(permit));
    controls.push(permitButton);
    const detail = element('div', 'map-detail');
    const explanation = element('div', 'map-explanation');
    explanation.setAttribute('aria-live', 'polite');
    explanation.setAttribute('aria-atomic', 'true');
    const actionRow = element('div', 'map-actions');
    detail.append(explanation, actionRow);
    const key = element('div', 'map-key');
    const keyLabel = element('span', '', legend[chapter]);
    key.append(element('span', 'map-sample'), keyLabel,
      element('span', 'map-scale', 'Wegskizze · unmaßstäblich'));

    function changePeriod(period) {
      shownChapter = period;
      timeSelect.value = String(period);
      map.dataset.period = period;
      drawPlan(canvas, period);
      keyLabel.textContent = legend[period];
      dateLine.textContent = period === chapter ? (date || dates[chapter]) : 'Rückblick · ' + dates[period];
      permitButton.hidden = period !== 3;
      if (period < 3 && selected === 'permit') selected = 'bridge';
      if (period === 3 && selected === 'bridge' && step !== 'west') selected = 'permit';
      show(selected === 'permit' ? permit : places.find(place => place.id === selected));
    }
    timeSelect?.addEventListener('change', () => changePeriod(Number(timeSelect.value)));

    function show(place) {
      selected = place.id;
      for (const control of controls) {
        control.setAttribute('aria-pressed', String(control.dataset.place === selected));
      }
      explanation.replaceChildren(element('h4', 'map-place-title', place.title),
        element('p', 'map-description', describe(selected, shownChapter, shownChapter === chapter ? step : 'memory')));
      actionRow.replaceChildren();
      if (shownChapter !== chapter) {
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
    }

    for (const place of places) {
      const marker = element('button', 'map-pin');
      marker.style.left = (place.x / 660 * 100) + '%';
      marker.style.top = (place.y / 315 * 100) + '%';
      marker.append(element('span', 'map-number', place.mark));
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
    for (const [label, asList] of [['Karte', false], ['Liste', true]]) {
      const tab = element('button', 'map-toggle', label);
      tab.type = 'button';
      tab.setAttribute('aria-pressed', String(!asList));
      tab.addEventListener('click', () => {
        plan.hidden = asList;
        list.hidden = !asList;
        for (const child of switcher.children) child.setAttribute('aria-pressed', String(child === tab));
      });
      switcher.append(tab);
    }
    map.append(plan, list, key, permitButton, detail);
    show(selected === 'permit' ? permit : places.find(place => place.id === selected));
    return map;
  }

  globalThis.Familienkarte = Object.freeze({render, destinations});
})();
