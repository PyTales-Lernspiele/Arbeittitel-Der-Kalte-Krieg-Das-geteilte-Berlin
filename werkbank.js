/* Bedienelemente für die beiden Gegenstände aus Minnas Küche. */
(() => {
  'use strict';

  let serial = 0;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function action(label, callback) {
    const node = el('button', 'werk-action', label);
    node.type = 'button';
    node.addEventListener('click', callback);
    return node;
  }

  function region(label) {
    const box = el('section', 'werk-box');
    box.setAttribute('aria-label', label);
    return box;
  }

  function status(initial) {
    const hint = el('p', 'werk-feedback', initial);
    hint.setAttribute('role', 'status');
    hint.setAttribute('aria-live', 'polite');
    hint.setAttribute('aria-atomic', 'true');
    return hint;
  }

  function machineDrawing(id) {
    const frame = el('div', 'werk-machine');
    // Detailzeichnung ohne Modellbezeichnung. Beide Schäfte werden im gleichen Schnitt gezeigt.
    frame.innerHTML = `<svg viewBox="0 0 430 206" width="430" height="206" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="${id}-hatch" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6 6 0" stroke="#a27e57" opacity=".17" stroke-width=".8"/></pattern>
        <pattern id="${id}-cloth" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#b9c9b8"/><path d="M0 2H7M2 0V7" stroke="#5c8078" stroke-opacity=".45" stroke-width=".7"/></pattern>
      </defs>
      <rect width="430" height="206" fill="#ede3c9"/>
      <rect width="430" height="206" fill="url(#${id}-hatch)"/>
      <g fill="#283c38" stroke="#24332d" stroke-width="2.5" stroke-linejoin="round">
        <path d="M96 -5h187c34 0 53 24 54 54l2 99 10 14-57 2c9-22 8-54 2-82-9-38-44-44-76-42l-66 6c-11 0-19 6-24 13H97c-8-7-10-47-1-64Z"/>
        <path d="M78 163h279l19 11v9H59v-10Z"/>
      </g>
      <g fill="none" stroke="#b89960" stroke-width="1.5" opacity=".83">
        <path d="M99 2c-4 18-3 39 0 49h22c8-11 15-13 30-15l66-5c45-3 76 8 86 43 9 27 9 55 5 78h17"/>
        <path d="M132 13c6-11 14-4 10 0s-10-1-5-5m6 8c14 2 17-11 29-8 9 2 10 11 4 11-7 0-5-9 5-10l13 1"/>
        <path d="M70 174h292"/>
      </g>
      <g class="werk-wheel" stroke="#3b4840" fill="none">
        <circle cx="347" cy="48" r="37" fill="#dacfae" stroke-width="5"/><circle cx="347" cy="48" r="31" stroke-width="1.5"/>
        <path d="M347 17v62m-27-47 54 32m-54 0 54-32" stroke-width="4"/><circle cx="347" cy="48" r="6" fill="#9a8358"/>
      </g>
      <path d="M143 44v46q0 11-8 14l-3 29h-10" fill="none" stroke="#66695b" stroke-width="5"/>
      <path d="M112 55v32" stroke="#8a8872" stroke-width="9"/><rect x="104.5" y="80" width="16" height="16" rx="3" fill="#646956" stroke="#2d3933" stroke-width="1.7"/>
      <g class="werk-screw"><circle cx="118" cy="88" r="5.2" fill="#dbc88f" stroke="#4c4a39"/><path d="m115 85 6 6" stroke="#55503f" stroke-width="1.5"/></g>
      <path d="M84 163h79l6 4H79Z" fill="#a2a292" stroke="#43534b"/>
      <g class="werk-cloth"><path d="m66 154 105-2 17 12-110 1Z" fill="url(#${id}-cloth)" stroke="#48665b" stroke-width="1.5"/><path class="werk-stitches" d="m111 160 50-1" stroke="#8b412e" fill="none" stroke-dasharray="3 2" stroke-width="2"/></g>
      <g class="werk-needle">
        <path d="M111 92h2v20l-1 28-1-27Z" fill="#999f93" stroke="#384840" stroke-width="1.35" stroke-linejoin="round"/>
        <path class="werk-thread" d="M107 74q-14 40 4 62l-12 9" fill="none" stroke="#a75b3e" stroke-width="1.5"/>
      </g>
      <g stroke="#967951" fill="none" stroke-width=".8"><path d="M33 87H95M60 140h40" stroke-dasharray="3 3"/></g>
    </svg>`;
    return frame;
  }

  function crossSection(label, isNew) {
    const sample = el('span', 'werk-sample');
    sample.append(el('span', '', label));
    const cut = el('span', 'werk-section' + (isNew ? ' werk-new-section' : ''));
    cut.setAttribute('aria-hidden', 'true');
    sample.append(cut);
    return sample;
  }

  function reparatur({name, onDone}) {
    const box = region('Minnas Nähmaschine reparieren');
    const drawing = machineDrawing('werk-' + (++serial));
    const bench = el('div', 'werk-bench');
    const samples = el('div', 'werk-samples');
    samples.setAttribute('aria-label', 'Vergleich der Nadelschäfte im Querschnitt');
    samples.append(crossSection('Alte Nadel', false), crossSection('Neue Nadel', true));
    const alignment = el('p', 'werk-alignment');
    const guide = el('p', 'werk-guide', 'Minna nimmt die alte Nadel von der Pappe. Sie hält sie neben das Futter, genau so, wie sie darin saß. »Siehst du die flache Seite?« Das Handrad steht still.');
    const hint = status('Die flachen Seiten der beiden Schäfte zeigen voneinander weg.');
    const controls = el('div', 'werk-controls');
    const rotate = action('Neue Nadel drehen', () => {
      aligned = !aligned;
      hint.textContent = aligned ? 'Die flachen Seiten zeigen jetzt in dieselbe Richtung. Schieb die neue Nadel bis zum Anschlag hoch.' : 'Die flachen Seiten zeigen voneinander weg. Die alte Nadel ist deine Vorlage.';
      sync();
    });
    const insert = action('Bis zum Anschlag einsetzen', () => {
      if (!aligned) {
        hint.textContent = 'Der Schaft sitzt so nicht richtig. Du nimmst die Nadel wieder herunter. Vergleiche die flache Seite mit Minnas alter Nadel.';
        return;
      }
      advance('loose', 'Der Schaft sitzt oben am Anschlag. Du hältst ihn dort mit zwei Fingern.');
    });
    const fasten = action('Klemmschraube anziehen', () => {
      advance('fixed', 'Die Nadel hält. Minna fädelt sie ein und gibt dir einen Rest Köperstoff.');
    });
    const cloth = action('Probelappen unterlegen', () => {
      advance('ready', 'Der Stoff liegt unter dem Fuß. Minna senkt ihn. Nun kannst du das Handrad langsam bewegen.');
    });
    const turn = action('Handrad langsam drehen', () => {
      if (stage === 'loose') {
        hint.textContent = 'Minna hält das Rad noch fest. „Erst die Schraube, sonst rutscht dir die Nadel heraus.“';
      } else if (stage === 'fixed') {
        hint.textContent = 'Du hältst inne. Der Fuß steht noch oben und auf der Stichplatte liegt kein Stoff. Minna reicht dir den Probelappen.';
      } else if (stage === 'ready') {
        globalThis.Klaenge?.play('maschine');
        advance('sewn', 'Der erste Stich greift. Minna übernimmt das Rad, du führst den Lappen. Auf der Rückseite sitzt jeder Stich. „' + name + ', die näht wieder!“');
      }
    });
    const done = action('Minna die Probe reichen', onDone);
    done.classList.add('werk-primary');
    const buttons = [rotate, insert, fasten, cloth, turn, done];
    const visible = {compare:[rotate,insert], loose:[fasten,turn], fixed:[cloth,turn], ready:[turn], sewn:[done]};
    let aligned = false;
    let stage = 'compare';
    function sync() {
      box.dataset.werkStage = stage;
      box.classList.toggle('werk-aligned', aligned);
      alignment.textContent = aligned ? 'Die flachen Seiten liegen gleich.' : 'Die flachen Seiten liegen entgegengesetzt.';
      for (const control of buttons) control.hidden = !visible[stage].includes(control);
    }
    function advance(next, feedback) {
      stage = next;
      hint.textContent = feedback;
      sync();
      visible[stage][0].focus({preventScroll:true});
    }
    controls.append(...buttons);
    bench.append(drawing, samples, alignment);
    box.append(bench, guide, hint, controls);
    sync();
    return box;
  }

  // Das abgepauste Stück im Brief zeigt nur die Bleistiftlinien von 1948.
  // Die vollständige Zeichnung lässt sich am Nähtisch und im Album ausprobieren.
  function schnittzeichnung(memory, fragment) {
    const pocket = memory === 'tasche';
    const id = 'schnitt-' + (++serial);
    const frame = el('div', fragment ? 'werk-fragment' : 'werk-pattern');
    const jacket = `<g stroke="#484e49" fill="#faf2dc" stroke-linejoin="round" stroke-width="1.5">
      <path d="M56 21 34 31 12 92l15 6 16-33-4 64h75l-4-64 16 33 15-6-22-61-22-10Z"/>
      <path d="m56 21 5-6h31l5 6-20 24Z" fill="#dfd5ba"/>
      <path d="M61 15 77 45 64 36l-9 4 1-19Z M92 15 77 45l12-9 9 4-1-19Z"/>
      <path d="M34 31q9 8 9 34 M119 31q-9 8-9 34 M77 45v84 M15 85l15 6m93 0 15-6" fill="none"/>
      <g fill="#4a6257" stroke-width=".7">
        <circle cx="72" cy="58" r="1.75"/><circle cx="72" cy="78" r="1.75"/><circle cx="72" cy="98" r="1.75"/>
      </g>
      <path d="M67 43v84M39 122h75" fill="none" stroke="#95866e" stroke-dasharray="2 2" stroke-width=".8"/>
    </g>`;
    const seam = `<g fill="none" stroke="#8a4932" stroke-width="2">
      <path d="M177 66h143M177 89h143"/>
      <path d="M171 62l11 8m133-8 11 8m-155 15 11 8m133-8 11 8" stroke-width="1.35"/>
    </g>`;
    const opening = `<g fill="none" stroke="#8a4932">
      <path d="M189 50l116 37" stroke-width="2.6"/>
      <path d="M186 57l116 37" stroke-dasharray="4 3" stroke-width="1.4"/>
      <path d="m191 46-4 12m119 25-4 12" stroke-width="2"/>
    </g>`;
    if (fragment) {
      frame.innerHTML = `<svg viewBox="196 27 103 83" aria-hidden="true" focusable="false">
        ${pocket ? opening : seam}
      </svg>`;
      return frame;
    }
    const detail = pocket ? `
      <path d="M84 75l20 7v17q0 3-3 3H87q-3 0-3-3Z" fill="#bdd1bf" stroke="#455d51" stroke-width="1.2"/>
      <path d="M84 75l20 7" fill="none" stroke="#8a4932" stroke-width="2"/>
      <path d="M176 18h144v121H176Z" fill="url(#${id})" stroke="#59786e"/>
      <path d="m189 50 116 37v30q0 15-15 15h-86q-15 0-15-15Z" fill="#40554a"/>
      <g class="werk-hanky" stroke="#4d6569" stroke-linejoin="round">
        <path d="m212 45 36-9 21 27 19-9 6 27-48 12-34-12Z" fill="#e1e9e3"/>
        <path d="m204 51 46-12 21 38-41 19Z" fill="#fffcf0" stroke-width="1.6"/>
        <path d="m208 55 39-10 18 32M212 59l33-9 15 29" stroke="#65879b" stroke-width="1" fill="none"/>
      </g>
      <path d="m189 50 116 37v30q0 15-15 15h-86q-15 0-15-15Z" fill="#adc4b7" stroke="#456256" stroke-width="1.5"/>
      <path d="M194 61v56q0 10 10 10h86q10 0 10-10V95" fill="none" stroke="#456256" stroke-dasharray="3 3" stroke-width="1.4"/>
      ${opening}` : `
      <g class="werk-coat-extension">
        <path d="M39 129h75l1 11H38Z" stroke="#484e49" fill="#f2e7cc" stroke-width="1.5"/>
        <path d="M38 135h77" stroke="#95866e" stroke-dasharray="3 2" fill="none"/>
      </g>
      <path d="M39 118h75v11H39Z" fill="#b9cbb9" stroke="#8a4932" stroke-width="1.6"/>
      <path d="M177 18h143v71H177Z" fill="url(#${id})" stroke="#59786e"/>
      <g class="werk-extra">
        <path d="M177 89h143v46H177Z" fill="url(#${id})" stroke="#59786e"/>
        <path d="M177 112h143" stroke="#59786e" stroke-dasharray="4 3"/>
        <path d="M184 129h129" stroke="#8a4932" stroke-dasharray="3 3"/>
      </g>
      <path d="M177 66h143v23H177Z" fill="#90aa9b" class="werk-hem"/>
      <path d="M184 72h129" stroke="#456256" stroke-dasharray="3 3"/>
      ${seam}`;
    const leader = pocket ? 'M108 74 172 20m-64 84 64 36' : 'M116 116 174 18m-58 112 58 7';
    frame.innerHTML = `<svg viewBox="0 0 352 156" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#dce4d3"/>
          <path d="M0 4h12M4 0v12" fill="none" stroke="#a9beb0" stroke-width="3" opacity=".66"/>
        </pattern>
      </defs>
      <path d="${leader}" class="werk-leader"/>
      ${jacket}
      ${detail}
    </svg>`;
    return frame;
  }

  function muster(memory) {
    const pocket = memory === 'tasche';
    const card = el('figure', 'werk-box werk-muster');
    const drawing = schnittzeichnung(memory, false);
    const caption = el('figcaption', 'werk-muster-result');
    caption.setAttribute('aria-live', 'polite');
    const toggle = action('', () => {
      globalThis.Klaenge?.play('papier');
      const open = card.classList.toggle('werk-open');
      update(open);
    });
    function update(open) {
      if (pocket) {
        toggle.textContent = open ? 'Tuch einstecken' : 'Tuch herausziehen';
        caption.textContent = open ? 'Ruth kann das Tuch mit links greifen.' : 'Das Tuch schaut aus der schrägen Tasche.';
      } else {
        toggle.textContent = open ? 'Saum zurückfalten' : 'Saum aufklappen';
        caption.textContent = open ? 'Die Jacke ist eine Handbreit länger.' : 'Die beiden Falten liegen übereinander.';
      }
    }
    update(false);
    card.append(drawing, toggle, caption);
    return card;
  }

  const memories = {
    saum: {
      recollection: 'Du hast den unteren Rand des Papiers ein zweites Mal gefaltet. Minna hat an der Falte entlanggestrichen. Wenn ein Kind wuchs, konnte man den Saum wieder auslassen.',
      wrong: 'Du denkst an Ruths linke Hand. Aber wo lag Minnas Finger damals, als ihr am Schnitt saßt?',
      reply: 'Lass unten eine Handbreit stehen. Wenn die Kinder bis zum Frühjahr wieder gewachsen sind, können wir den Saum auslassen.',
      line: 'Am Rand sind noch zwei dünne Striche zu sehen. Einen wollte ich heute schon wegschneiden. Da fiel mir deine Hand auf dem Papier ein.'
    },
    tasche: {
      recollection: 'Du hast die Tasche auf Ruths Jacke schräg gelegt. Minna bat Ruth, mit der linken Hand nach dem Taschentuch zu greifen. Erst als es klappte, habt ihr die Linie aufs Papier gezeichnet.',
      wrong: 'Du denkst ans Wachsen und ans Auslassen. Aber was hat Ruth damals an eurem Stück Stoff selbst ausprobiert?',
      reply: 'Lass die Öffnung schräg. Ruth soll ihr Taschentuch mit der linken Hand erreichen können.',
      line: 'Die schräge Linie auf unserem Papier ist noch da. Heute wollte ich sie gerade ziehen. Da fiel mir deine Hand auf dem Papier ein.'
    }
  };

  function briefblatt({name, memory}) {
    const note = memories[memory];
    const sheet = el('div', 'werk-letter');
    sheet.append(el('p', 'werk-letter-date', 'Friedrichshain · September 1961'),
      el('p', 'werk-letter-greeting', 'Liebe ' + name + ','),
      el('p', '', note.line + ' Weißt du noch, weshalb wir das so gemacht haben? Ich würde es gern jemandem erklären.'),
      schnittzeichnung(memory, true),
      el('p', 'werk-signature', 'Deine Minna'));
    return sheet;
  }

  function brief({name, memory, route, onDone}) {
    const note = memories[memory];
    const box = region('Minnas Anspielung im Brief verstehen');
    const sheet = briefblatt({name, memory});
    const fold = el('details', 'werk-fold');
    fold.hidden = true;
    fold.append(el('summary', '', 'An unseren Schnitt in Minnas Küche denken'), el('p', '', note.recollection));
    const prompt = el('p', 'werk-guide', 'Du legst ein Blatt neben ihren Brief. Woran willst du Minna in deiner Antwort erinnern?');
    const controls = el('div', 'werk-controls');
    const feedback = status('');
    const answer = el('div', 'werk-reply');
    const done = action('Meine Zeilen auf den Antwortbogen schreiben', onDone);
    done.classList.add('werk-primary');
    function write(choice) {
      if (choice !== memory) {
        feedback.textContent = note.wrong;
        fold.hidden = false;
        fold.scrollIntoView({block:'nearest'});
        return;
      }
      feedback.textContent = 'Jetzt weißt du, was Minna meinte.';
      fold.hidden = true;
      const promise = route === 'menschen'
        ? 'Lotte sitzt neben mir. Sie schreibt euch gleich selbst ein paar Zeilen.'
        : 'Ich zeichne die Änderung auf meine Kopie. Dann können wir an beiden Tischen denselben Schnitt weiterführen.';
      answer.append(el('p', 'werk-letter-greeting', 'Liebe Minna,'),
        el('p', '', note.reply + ' ' + promise),
        el('p', 'werk-signature', 'Deine ' + name));
      controls.hidden = true;
      prompt.hidden = true;
      answer.hidden = false;
      done.hidden = false;
      done.focus();
    }
    controls.append(action('An die zu kurz gewordene Jacke', () => write('saum')),
      action('An Ruths Griff zum Taschentuch', () => write('tasche')));
    answer.hidden = true;
    done.hidden = true;
    box.append(sheet, prompt, controls, feedback, fold, answer, done);
    return box;
  }

  globalThis.Werkbank = Object.freeze({reparatur, brief, briefblatt, muster});
})();
