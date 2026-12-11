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

  function brief({name, memory, route, onDone}) {
    const note = memories[memory];
    const box = region('Minnas Anspielung im Brief verstehen');
    const sheet = el('div', 'werk-letter');
    sheet.append(el('p', 'werk-letter-date', 'Friedrichshain · September 1961'),
      el('p', 'werk-letter-greeting', 'Liebe ' + name + ','),
      el('p', '', note.line + ' Weißt du noch, weshalb wir das so gemacht haben? Ich würde es gern jemandem erklären.'),
      el('p', 'werk-signature', 'Deine Minna'));
    const fold = el('details', 'werk-fold');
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
        return;
      }
      feedback.textContent = 'Jetzt weißt du, was Minna meinte.';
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
      done.focus({preventScroll:true});
    }
    controls.append(action('An das zu kurz gewordene Kleid', () => write('saum')),
      action('An Ruths Griff zum Taschentuch', () => write('tasche')));
    answer.hidden = true;
    done.hidden = true;
    box.append(sheet, fold, prompt, controls, feedback, answer, done);
    return box;
  }

  globalThis.Werkbank = Object.freeze({reparatur, brief});
})();
