const story = {
  "title": "Der Schlüssel zu Minnas Tür",
  "subtitle": "Eine Familie in der geteilten Stadt",
  "period": "Berlin · 1948–1963",
  "role": "Berlin · 1948–1963 · Eine spielbare historische Erzählung",
  "intro": "Käthe trägt ein Ersatzteil durch Berlin, als wäre es der gewöhnlichste Familienbesuch der Welt. Fünfzehn Jahre später hat sie noch denselben Schlüssel. Ob sie damit zu Tante Minna kommt, bestimmen nun Menschen, die nie an der Nähmaschine saßen.",
  "images": [
    "Ein Flugzeug der Luftbrücke über Tempelhof.",
    "Eine Straßenbahn in der geteilten Stadt.",
    "Eine durch die Mauer unterbrochene Straße.",
    "Eine Familie am Fenster eines Berliner Hauses.",
    "Menschen mit Töpfen an einer Kochstelle.",
    "Ausladen am Flugplatz während der Luftbrücke.",
    "Eine Hausbewohnerin notiert Versorgungszeiten.",
    "Schneiderinnen an einer Tretmaschine.",
    "Stoffbahnen bei der Abrechnung.",
    "Eine Übergabe an einer Berliner Haltestelle.",
    "Käthe und Minna begutachten ein Maschinenteil.",
    "Gemeinsames Kochen während eines Stromausfalls.",
    "Eine unterbrochene Straße im August 1961.",
    "Zwei Frauen nähen beim Weihnachtsbesuch."
  ],
  "sources": [
    [
      "Stiftung Berliner Mauer",
      "Teilung Berlins und Grenzregime",
      "https://www.stiftung-berliner-mauer.de/",
      ""
    ],
    [
      "AlliiertenMuseum",
      "Besatzungszeit und Berliner Luftbrücke",
      "https://www.alliiertenmuseum.de/",
      ""
    ]
  ],
  "scenes": {
    "start-0": {
      "chapter": 1,
      "place": "Ein Paket auf der falschen Seite",
      "title": "Die Adresse aufsuchen",
      "art": 1,
      "text": "Der Mechaniker zeigt auf zwei ähnliche Greifer. Einer passt zu Minnas Maschine, der andere nur zu einem neueren Modell.",
      "note": "Berlin war seit 1945 in vier Besatzungssektoren geteilt. Die Sektorengrenzen waren 1948 noch keine Mauer.",
      "choices": [
        {
          "label": "Das alte Teil vergleichen",
          "result": "Der richtige Greifer landet in deiner Tasche.",
          "target": "weg-1"
        },
        {
          "label": "Eine Zeichnung für Minna mitnehmen",
          "result": "Sie kann am eigenen Tisch entscheiden, welches Stück sie braucht.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start-1": {
      "chapter": 1,
      "place": "Ein Paket auf der falschen Seite",
      "title": "Erst zu Minna fahren",
      "art": 1,
      "text": "In ihrer Küche liegen Aufträge aus drei Sektoren. Ein Kunde hat bereits Stoff gebracht und wartet auf eine Reparatur.",
      "note": "Berlin war seit 1945 in vier Besatzungssektoren geteilt. Die Sektorengrenzen waren 1948 noch keine Mauer.",
      "choices": [
        {
          "label": "Das Typenschild abschreiben",
          "result": "Mit der Nummer kann der Mechaniker die Teile unterscheiden.",
          "target": "weg-1"
        },
        {
          "label": "Minna um eine Probe bitten",
          "result": "Eine misslungene Naht zeigt, was an ihrer Maschine klemmt.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start": {
      "chapter": 1,
      "place": "Berlin",
      "title": "Ein Paket auf der falschen Seite",
      "art": 10,
      "text": "Berlin, Juni 1948. Du bist Käthe, siebzehn, und wohnst in Neukölln. Deine Tante Minna in Friedrichshain braucht das Ersatzteil für ihre Nähmaschine. Auf der Verpackung steht eine Adresse im britischen Sektor. Die Straßen gehören noch zur selben Stadt, die Verwaltung immer weniger.",
      "note": "Berlin war seit 1945 in vier Besatzungssektoren geteilt. Die Sektorengrenzen waren 1948 noch keine Mauer.",
      "choices": [
        {
          "label": "Die Adresse aufsuchen",
          "result": "",
          "target": "start-0",
          "immediate": true
        },
        {
          "label": "Erst zu Minna fahren",
          "result": "",
          "target": "start-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-1-0": {
      "chapter": 2,
      "place": "Zwei Preise in einem Fenster",
      "title": "Die Verkäuferin fragen",
      "art": 1,
      "text": "Sie zeigt auf das Datum am unteren Rand. Ein Zettel galt vor dem letzten Wechsel.",
      "note": "Die Währungsreformen im Juni 1948 verschärften den Konflikt um Berlin. In Berlin galten zeitweilig mehrere Zahlungsmittel und besondere Regeln.",
      "choices": [
        {
          "label": "Das Datum neben den Preis schreiben",
          "result": "Minna kann ihre Rechnung dem richtigen Zeitraum zuordnen.",
          "target": "weg-2"
        },
        {
          "label": "Eine Quittung erbitten",
          "result": "Der Beleg hält fest, was an diesem Tag tatsächlich angenommen wurde.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1-1": {
      "chapter": 2,
      "place": "Zwei Preise in einem Fenster",
      "title": "Die Werkstattkasse prüfen",
      "art": 1,
      "text": "Ein Kunde hat eine Anzahlung geleistet. Den Rest wollte er erst beim Abholen zahlen.",
      "note": "Die Währungsreformen im Juni 1948 verschärften den Konflikt um Berlin. In Berlin galten zeitweilig mehrere Zahlungsmittel und besondere Regeln.",
      "choices": [
        {
          "label": "Den alten Betrag getrennt vermerken",
          "result": "Die Anzahlung verschwindet beim Umrechnen nicht aus Minnas Buch.",
          "target": "weg-2"
        },
        {
          "label": "Den Kunden zum Gespräch bitten",
          "result": "Beide Seiten handeln aus, wie der Restbetrag abgegolten werden kann.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1": {
      "chapter": 2,
      "place": "Berlin",
      "title": "Zwei Preise in einem Fenster",
      "art": 1,
      "text": "Kurz vor Beginn der Blockade tauschen die Menschen in der Stadt Geld. Im Schaufenster hängen zwei Zettel, die beide wie ein verbindlicher Preis aussehen. Minna will wissen, welche Kasse welchen Schein annimmt.",
      "note": "Die Währungsreformen im Juni 1948 verschärften den Konflikt um Berlin. In Berlin galten zeitweilig mehrere Zahlungsmittel und besondere Regeln.",
      "choices": [
        {
          "label": "Die Verkäuferin fragen",
          "result": "",
          "target": "weg-1-0",
          "immediate": true
        },
        {
          "label": "Die Werkstattkasse prüfen",
          "result": "",
          "target": "weg-1-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-2-0": {
      "chapter": 3,
      "place": "Die Lichter gehen aus",
      "title": "Vater in Neukölln unterstützen",
      "art": 0,
      "text": "Ihr besitzt einen Ofen und einen kleinen Vorrat Kohle. Nebenan wohnt ein alter Mann im kalten Zimmer.",
      "note": "Die sowjetische Blockade der Land- und Wasserwege dauerte von Juni 1948 bis Mai 1949. Die Westalliierten versorgten die Westsektoren über die Luftbrücke.",
      "choices": [
        {
          "label": "Mit ihm eine Kochzeit teilen",
          "result": "Der Hausflur wird dein erster Ort für Absprachen in den Westsektoren.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        },
        {
          "label": "Die Stromzeiten anschreiben",
          "result": "Die Nachbarn kommen künftig zu dir, wenn die nächste Abschaltung angekündigt ist.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        }
      ],
      "recalls": {}
    },
    "weg-2-1": {
      "chapter": 3,
      "place": "Die Lichter gehen aus",
      "title": "Mit Minna im Osten arbeiten",
      "art": 0,
      "text": "Eine Kundin möchte in anderer Währung bezahlen als die vorige. Minna lässt das Kleid noch auf der Puppe.",
      "note": "Die sowjetische Blockade der Land- und Wasserwege dauerte von Juni 1948 bis Mai 1949. Die Westalliierten versorgten die Westsektoren über die Luftbrücke.",
      "choices": [
        {
          "label": "Für jede Währung eine Spalte führen",
          "result": "Die Werkstatt wird dein Ausgangspunkt für die nächsten Jahre.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        },
        {
          "label": "Die Kundin nach ihrem Arbeitsort fragen",
          "result": "Du lernst, wie viele Lebenswege täglich über Sektorengrenzen führen.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        }
      ],
      "recalls": {}
    },
    "weg-2": {
      "chapter": 3,
      "place": "Berlin",
      "title": "Die Lichter gehen aus",
      "art": 0,
      "text": "Mit der Blockade der Westsektoren fällt der Strom oft aus. Vater braucht Hilfe im westlichen Teil der Stadt. Minna könnte im Osten weiter nähen, braucht aber jemanden für Bestellungen und Rechnungen.",
      "note": "Die sowjetische Blockade der Land- und Wasserwege dauerte von Juni 1948 bis Mai 1949. Die Westalliierten versorgten die Westsektoren über die Luftbrücke.",
      "choices": [
        {
          "label": "Vater in Neukölln unterstützen",
          "result": "",
          "target": "weg-2-0",
          "immediate": true
        },
        {
          "label": "Mit Minna im Osten arbeiten",
          "result": "",
          "target": "weg-2-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-3-0": {
      "chapter": 12,
      "place": "Die Flugzeuge über dem Dach",
      "title": "Die Verteilung begleiten",
      "art": 0,
      "text": "Die Menge soll nach Haushalten aufgeteilt werden. Eine Familie ist gerade erst ins Haus gezogen.",
      "note": "Die Luftbrücke transportierte besonders große Mengen Kohle sowie Lebensmittel. Versorgung blieb für die Bevölkerung mit Einschränkungen verbunden.",
      "choices": [
        {
          "label": "Den neuen Haushalt eintragen",
          "result": "Die Familie wird bei dieser Verteilung berücksichtigt.",
          "target": "weg-4"
        },
        {
          "label": "Die Reste wiegen",
          "result": "Ihr erkennt, für welche Räume das Brennmaterial wirklich reicht.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3-1": {
      "chapter": 12,
      "place": "Die Flugzeuge über dem Dach",
      "title": "Mit dem Nachbarn kochen",
      "art": 0,
      "text": "Dein Vater hat Kartoffeln, der Nachbar einen heißen Ofen. Das Bombenloch im Hinterhaus lässt kalte Luft herein.",
      "note": "Die Luftbrücke transportierte besonders große Mengen Kohle sowie Lebensmittel. Versorgung blieb für die Bevölkerung mit Einschränkungen verbunden.",
      "choices": [
        {
          "label": "Die Mahlzeiten zusammenlegen",
          "result": "Ein Feuer reicht für zwei Töpfe.",
          "target": "weg-4"
        },
        {
          "label": "Das Zimmer abdichten",
          "result": "Eine Decke hält den größten Zug ab, verbraucht aber ein Stück eures Vorrats an Stoff.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3": {
      "chapter": 12,
      "place": "Berlin",
      "title": "Die Flugzeuge über dem Dach",
      "art": 0,
      "text": "Im Winter ist die tägliche Arbeit des Hofs noch wichtiger geworden. Der Weg der Kohle beginnt weit vor eurem Ausgabepunkt und endet in der Küche, aus der eure Briefe an Minna kommen. Jetzt kannst du sehen, wo der Anteil für euren Keller ankommt. Ein Foto der Flugzeuge allein erklärt diesen Weg nicht.",
      "note": "Die Luftbrücke transportierte besonders große Mengen Kohle sowie Lebensmittel. Versorgung blieb für die Bevölkerung mit Einschränkungen verbunden.",
      "choices": [
        {
          "label": "Die Verteilung begleiten",
          "result": "",
          "target": "weg-3-0",
          "immediate": true
        },
        {
          "label": "Mit dem Nachbarn kochen",
          "result": "",
          "target": "weg-3-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Du bewahrst die Spur eines ganz normalen Familienwegs auf.",
        "bogen-0-10:1": "Minna erfährt, dass hinter der kleinen Nachricht ein ganzer Hof stand."
      },
      "previousText": "Winter 1948/49. Die Flugzeuge über Tempelhof fliegen auch bei Kälte. Im Keller wird ein Teil der Lieferung an Hausgemeinschaften verteilt. Ein Foto der Maschinen erzählt wenig über den letzten Weg bis zum Ofen."
    },
    "weg-4-0": {
      "chapter": 13,
      "place": "Die Wahl des Arbeitswegs",
      "title": "Die Schicht mit ihr tauschen",
      "art": 1,
      "text": "Wenn sie später beginnt, musst du zuerst die Werkstatt öffnen. Vater braucht dich morgens für den Einkauf.",
      "note": "Viele Grenzgänger lebten und arbeiteten in verschiedenen Teilen Berlins. Die Berliner Sektorengrenze blieb bis August 1961 grundsätzlich passierbar.",
      "choices": [
        {
          "label": "Einen festen Wochentag vereinbaren",
          "result": "Die Kollegin hat wenigstens einmal pro Woche einen verlässlichen Anschluss.",
          "target": "weg-5"
        },
        {
          "label": "Mit der Meisterin die Anfangszeit prüfen",
          "result": "Eine Viertelstunde ändert für die Kollegin fast eine ganze Stunde Weg.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4-1": {
      "chapter": 13,
      "place": "Die Wahl des Arbeitswegs",
      "title": "Die Kundschaft nach Herkunft ordnen",
      "art": 1,
      "text": "Die Schneiderin wundert sich über ausbleibende Kunden. Ihre Hefte enthalten Straßen, aber keine Sektoren.",
      "note": "Viele Grenzgänger lebten und arbeiteten in verschiedenen Teilen Berlins. Die Berliner Sektorengrenze blieb bis August 1961 grundsätzlich passierbar.",
      "choices": [
        {
          "label": "Eine Karte zeichnen",
          "result": "Die längsten Wege werden sichtbar, ohne jemanden nach der Politik zu beurteilen.",
          "target": "weg-5"
        },
        {
          "label": "Lieferungen bündeln",
          "result": "Eine Fahrt kann mehrere fertige Stücke ins Nachbarviertel bringen.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4": {
      "chapter": 13,
      "place": "Berlin",
      "title": "Die Wahl des Arbeitswegs",
      "art": 1,
      "text": "1952 kannst du das, was du von Minna gelernt hast, im Westen zum Beruf machen. In der Werkstatt triffst du jemanden, für den der Weg durch die Sektoren jeden Morgen nötig ist. Eine Kollegin aus dem Osten braucht für die Fahrt einen bestimmten Anschluss. Der entscheidet, welche Schicht sie überhaupt annehmen kann.",
      "note": "Viele Grenzgänger lebten und arbeiteten in verschiedenen Teilen Berlins. Die Berliner Sektorengrenze blieb bis August 1961 grundsätzlich passierbar.",
      "choices": [
        {
          "label": "Die Schicht mit ihr tauschen",
          "result": "",
          "target": "weg-4-0",
          "immediate": true
        },
        {
          "label": "Die Kundschaft nach Herkunft ordnen",
          "result": "",
          "target": "weg-4-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "1952. Du kannst im Westteil bei einer Schneiderin anfangen. Eine Kollegin wohnt im Osten und fährt täglich über die Sektorengrenze. Ihre Fahrzeit hängt an einem knappen Anschluss."
    },
    "weg-5-0": {
      "chapter": 14,
      "place": "Eine Nachricht am Radio",
      "title": "Eine Nachricht aus dem Viertel abwarten",
      "art": 3,
      "text": "Eine Heimkehrerin hat Minna am Morgen gesehen. Mehr weiß sie nicht.",
      "note": "Aus Protesten gegen Normerhöhungen wurde ein Aufstand mit politischen Forderungen. Sowjetisches Militär und DDR-Sicherheitsorgane schlugen ihn nieder.",
      "choices": [
        {
          "label": "Den Zeitpunkt notieren",
          "result": "Ihr gebt die Beobachtung als Nachricht vom Morgen weiter.",
          "target": "weg-9"
        },
        {
          "label": "Die Verwandtschaft anrufen lassen",
          "result": "Eine zweite Nachricht vom Abend ergänzt die erste.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5-1": {
      "chapter": 14,
      "place": "Eine Nachricht am Radio",
      "title": "Die Ansagen vergleichen",
      "art": 3,
      "text": "In einem Bericht kommt ein Arbeiter zu Wort, im anderen nur die Regierung. Nicht jede Behauptung ist überprüfbar.",
      "note": "Aus Protesten gegen Normerhöhungen wurde ein Aufstand mit politischen Forderungen. Sowjetisches Militär und DDR-Sicherheitsorgane schlugen ihn nieder.",
      "choices": [
        {
          "label": "Die Herkunft dazuschreiben",
          "result": "Dein Vater erkennt, welche Meldung von welchem Sender stammt.",
          "target": "weg-9"
        },
        {
          "label": "Eine offene Frage festhalten",
          "result": "In eurem Brief an Minna steht eine Frage statt eines Gerüchts.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5": {
      "chapter": 14,
      "place": "Berlin",
      "title": "Eine Nachricht am Radio",
      "art": 3,
      "text": "1953 erreicht die Nachricht vom Aufstand eure Küche. Der vertraute Weg zu Minna ist ausgerechnet jetzt keine zuverlässige Quelle dafür, ob sie in Sicherheit ist. Der Rundfunk meldet Proteste. Ob Minna an diesem Morgen zur Werkstatt kam, kann euch kein Sender sagen.",
      "note": "Aus Protesten gegen Normerhöhungen wurde ein Aufstand mit politischen Forderungen. Sowjetisches Militär und DDR-Sicherheitsorgane schlugen ihn nieder.",
      "choices": [
        {
          "label": "Eine Nachricht aus dem Viertel abwarten",
          "result": "",
          "target": "weg-5-0",
          "immediate": true
        },
        {
          "label": "Die Ansagen vergleichen",
          "result": "",
          "target": "weg-5-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-3-0:0": "Die Familie wird bei dieser Verteilung berücksichtigt.",
        "weg-3-0:1": "Ihr erkennt, für welche Räume das Brennmaterial wirklich reicht.",
        "weg-3-1:0": "Ein Feuer reicht für zwei Töpfe.",
        "weg-3-1:1": "Eine Decke hält den größten Zug ab, verbraucht aber ein Stück eures Vorrats an Stoff."
      },
      "previousText": "Am 17. Juni 1953 hörst du Meldungen über Proteste im Osten. Dein Vater will sofort wissen, wie es Minna geht. Die verschiedenen Sender berichten sehr unterschiedlich."
    },
    "weg-6-0": {
      "chapter": 12,
      "place": "Ein zweites Geschäftsbuch",
      "title": "Das Futter der Jacke prüfen",
      "art": 1,
      "text": "Der Oberstoff liegt zugeschnitten bereit. Nur der Futterstoff fehlt.",
      "note": "Staatsgründungen 1949 vertieften die Teilung. Die Besatzungsmächte behielten besondere Rechte in Berlin.",
      "choices": [
        {
          "label": "Dem Kunden den Stand zeigen",
          "result": "Er versteht, warum ein scheinbar fertiger Auftrag noch Arbeit macht.",
          "target": "weg-7"
        },
        {
          "label": "Eine passende Restbahn anbieten",
          "result": "Er bekommt die Jacke früher, nimmt dafür ein anderes Futter in Kauf.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6-1": {
      "chapter": 12,
      "place": "Ein zweites Geschäftsbuch",
      "title": "Die Warteliste lesen",
      "art": 1,
      "text": "Neben seinem Namen steht ein zweiter mit gleichem Anfangsbuchstaben.",
      "note": "Staatsgründungen 1949 vertieften die Teilung. Die Besatzungsmächte behielten besondere Rechte in Berlin.",
      "choices": [
        {
          "label": "Die Belege vergleichen",
          "result": "Die fertige Jacke gehört tatsächlich einem anderen Mann.",
          "target": "weg-7"
        },
        {
          "label": "Künftig Maße ergänzen",
          "result": "Verwechslungen fallen bei den nächsten Bestellungen früher auf.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6": {
      "chapter": 12,
      "place": "Berlin",
      "title": "Ein zweites Geschäftsbuch",
      "art": 1,
      "text": "Nach der Gründung der DDR im Herbst 1949 hilft eure alte Rechnung bei einem neuen Missverständnis. Ein falscher Eintrag könnte aus einem Materialproblem einen Streit mit einem Kunden machen. Auf der Schneiderpuppe wartet eine Jacke ohne Futter. In der Liste stehen zwei fast gleiche Namen.",
      "note": "Staatsgründungen 1949 vertieften die Teilung. Die Besatzungsmächte behielten besondere Rechte in Berlin.",
      "choices": [
        {
          "label": "Das Futter der Jacke prüfen",
          "result": "",
          "target": "weg-6-0",
          "immediate": true
        },
        {
          "label": "Die Warteliste lesen",
          "result": "",
          "target": "weg-6-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Der spätere Briefweg ist vorbereitet, wenn eine persönliche Übergabe schwer wird.",
        "bogen-1-10:1": "Bei der nächsten Reparatur habt ihr auf beiden Seiten etwas zum Vergleichen."
      },
      "previousText": "Nach der Gründung der DDR 1949 führt Minna zwei Listen. Die eine verzeichnet Stoff, die andere Wartende. Am Telefon behauptet ein Kunde, seine Jacke liege schon seit Monaten fertig."
    },
    "weg-7-0": {
      "chapter": 13,
      "place": "Ein Auftrag für die Brigade",
      "title": "Den Umfang begrenzen",
      "art": 1,
      "text": "Nicht jede Jacke ist gleichermaßen zerrissen. Zwei brauchen nur neue Knöpfe.",
      "note": "Neben volkseigenen Betrieben gab es in der DDR weiterhin private Handwerksbetriebe unter wechselnden wirtschaftlichen Bedingungen.",
      "choices": [
        {
          "label": "Die dringendsten Stücke wählen",
          "result": "Die Brigade kann weiterarbeiten, ohne alle Aufträge der Nachbarschaft zu verdrängen.",
          "target": "weg-8"
        },
        {
          "label": "Eine feste Zahl pro Woche anbieten",
          "result": "Minna behält einen planbaren Nachmittag für ihre Stammkundschaft.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7-1": {
      "chapter": 13,
      "place": "Ein Auftrag für die Brigade",
      "title": "Die Nachbarinnen hinzuziehen",
      "art": 1,
      "text": "Eine Frau kann von Hand säumen, eine andere bringt Garn. Beide wollen fair bezahlt werden.",
      "note": "Neben volkseigenen Betrieben gab es in der DDR weiterhin private Handwerksbetriebe unter wechselnden wirtschaftlichen Bedingungen.",
      "choices": [
        {
          "label": "Lohn vorab vereinbaren",
          "result": "Die Helferinnen kennen ihren Anteil am Auftrag.",
          "target": "weg-8"
        },
        {
          "label": "Die Aufträge einzeln abrechnen",
          "result": "Die einfache und die aufwendige Arbeit werden unterschiedlich vergütet.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7": {
      "chapter": 13,
      "place": "Berlin",
      "title": "Ein Auftrag für die Brigade",
      "art": 1,
      "text": "1952 kommt ein größerer Auftrag. Die Werkstatt, deren einzelne Lieferwege ihr mühsam zusammengehalten habt, muss nun zwischen Betriebsauftrag und Nachbarschaft entscheiden. Für die Betriebsgruppe müssten viele Stücke in kurzer Zeit fertig werden. Gleichzeitig wartet eine Nachbarin auf ihren einzigen Mantel.",
      "note": "Neben volkseigenen Betrieben gab es in der DDR weiterhin private Handwerksbetriebe unter wechselnden wirtschaftlichen Bedingungen.",
      "choices": [
        {
          "label": "Den Umfang begrenzen",
          "result": "",
          "target": "weg-7-0",
          "immediate": true
        },
        {
          "label": "Die Nachbarinnen hinzuziehen",
          "result": "",
          "target": "weg-7-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "1952. Eine Betriebsgruppe braucht Reparaturen an Arbeitskleidung. Für Minna lohnt sich der Auftrag, aber er bindet die Maschine tagelang. Vor der Tür wartet schon eine Nachbarin."
    },
    "weg-8-0": {
      "chapter": 14,
      "place": "Die Straße vor der Werkstatt",
      "title": "Eine bekannte Nachbarin fragen",
      "art": 1,
      "text": "Sie war auf dem Arbeitsweg und hat Minnas Bruder am Morgen an der Haltestelle gesehen.",
      "note": "Der Aufstand umfasste viele Orte der DDR. Teilnehmende verbanden wirtschaftliche und politische Forderungen.",
      "choices": [
        {
          "label": "Nur das Beobachtete weitergeben",
          "result": "Minna erhält eine genaue, wenn auch unvollständige Nachricht.",
          "target": "weg-9"
        },
        {
          "label": "Eine spätere Rückmeldung vereinbaren",
          "result": "Ihr wisst wenigstens, wo eine verlässliche Nachricht ankommen kann.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8-1": {
      "chapter": 14,
      "place": "Die Straße vor der Werkstatt",
      "title": "Am Fenster die Durchsagen verfolgen",
      "art": 1,
      "text": "Die Anordnungen ändern den Tagesablauf. Mehrere Kunden können ihre fertigen Stücke nicht abholen.",
      "note": "Der Aufstand umfasste viele Orte der DDR. Teilnehmende verbanden wirtschaftliche und politische Forderungen.",
      "choices": [
        {
          "label": "Die Werkstatt früher schließen",
          "result": "Die fertigen Jacken hängen bis zum nächsten Tag sicher im Haus.",
          "target": "weg-9"
        },
        {
          "label": "Nachbarn über geänderte Zeiten informieren",
          "result": "Am nächsten Morgen steht niemand umsonst vor der Tür.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8": {
      "chapter": 14,
      "place": "Berlin",
      "title": "Die Straße vor der Werkstatt",
      "art": 1,
      "text": "Am 17. Juni 1953 kehrt sich der vertraute Weg für einen Tag um: Minna muss im Osten warten und hofft auf eine Nachricht von ihrem Bruder im Westen. Vor der Stube ziehen Menschen vorbei. Minna hat an diesem Tag noch keine Antwort ihres Bruders erhalten.",
      "note": "Der Aufstand umfasste viele Orte der DDR. Teilnehmende verbanden wirtschaftliche und politische Forderungen.",
      "choices": [
        {
          "label": "Eine bekannte Nachbarin fragen",
          "result": "",
          "target": "weg-8-0",
          "immediate": true
        },
        {
          "label": "Am Fenster die Durchsagen verfolgen",
          "result": "",
          "target": "weg-8-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-6-0:0": "Er versteht, warum ein scheinbar fertiger Auftrag noch Arbeit macht.",
        "weg-6-0:1": "Er bekommt die Jacke früher, nimmt dafür ein anderes Futter in Kauf.",
        "weg-6-1:0": "Die fertige Jacke gehört tatsächlich einem anderen Mann.",
        "weg-6-1:1": "Verwechslungen fallen bei den nächsten Bestellungen früher auf."
      },
      "previousText": "Am 17. Juni 1953 bleibt die Maschine stehen. Draußen ziehen Arbeiter vorbei. Minna will wissen, ob ihr Bruder sicher zu Hause angekommen ist. Das Telefon bleibt stumm."
    },
    "weg-9-0": {
      "chapter": 15,
      "place": "Der Sonntag im August",
      "title": "Zum Bahnhof gehen",
      "art": 2,
      "text": "Die Anzeige zeigt keine durchgehende Verbindung. Eine Frau neben dir wollte heute zur Arbeit.",
      "note": "Die DDR-Führung ließ die Grenze in Berlin abriegeln. Die Mauer entstand in Stufen. Bewegungsmöglichkeiten hingen stark von Wohnort, Status und Zeitpunkt ab.",
      "choices": [
        {
          "label": "Die Auskunft für Vater abschreiben",
          "result": "Er wartet zu Hause nicht mehr mit gedecktem Tisch auf Minna.",
          "target": "weg-10"
        },
        {
          "label": "Der Frau beim Verständigen helfen",
          "result": "Ihre Werkstatt erfährt, dass sie festgehalten und nicht freiwillig ferngeblieben ist.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9-1": {
      "chapter": 15,
      "place": "Der Sonntag im August",
      "title": "Einen Brief an Minna schreiben",
      "art": 2,
      "text": "Das Familienessen steht noch auf dem Herd. Dir fällt auf, wie selbstverständlich der gewöhnliche Sonntagsweg einmal war.",
      "note": "Die DDR-Führung ließ die Grenze in Berlin abriegeln. Die Mauer entstand in Stufen. Bewegungsmöglichkeiten hingen stark von Wohnort, Status und Zeitpunkt ab.",
      "choices": [
        {
          "label": "Den verpassten Sonntag beschreiben",
          "result": "Minna erfährt von euch mehr als aus einer politischen Schlagzeile.",
          "target": "weg-10"
        },
        {
          "label": "Die offenen Aufträge auflisten",
          "result": "Ihr könnt wenigstens gemeinsam klären, was mit den Kundensachen geschehen soll.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9": {
      "chapter": 15,
      "place": "Berlin",
      "title": "Der Sonntag im August",
      "art": 12,
      "text": "Acht Jahre lang blieben eure Wege trotz mancher Umwege möglich. Am Morgen des 13. August 1961 ist der gewohnte Besuch plötzlich grundsätzlich versperrt. Der Besuch zum Mittagessen ist verabredet. Am Bahnhof wirst du mit deiner gewöhnlichen Fahrkarte zurückgewiesen.",
      "note": "Die DDR-Führung ließ die Grenze in Berlin abriegeln. Die Mauer entstand in Stufen. Bewegungsmöglichkeiten hingen stark von Wohnort, Status und Zeitpunkt ab.",
      "choices": [
        {
          "label": "Zum Bahnhof gehen",
          "result": "",
          "target": "weg-9-0",
          "immediate": true
        },
        {
          "label": "Einen Brief an Minna schreiben",
          "result": "",
          "target": "weg-9-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Der Nachbar, mit dem ihr während der Blockade gekocht habt, erinnert sich gut an gemeinsame Termine. Auch er hatte für diesen Sonntag mit Besuch gerechnet.",
        "weg-2-0:1": "Anders als beim Stromplan von 1948 hilft heute keine veränderte Uhrzeit. Die gewohnte Verbindung fällt grundsätzlich aus.",
        "weg-2-1:0": "In Minnas Kasse konntest du Zahlungen aus verschiedenen Sektoren trennen. Jetzt kann nicht einmal eine fertige Jacke wie früher abgeholt werden.",
        "weg-2-1:1": "Du kennst die Wege der Grenzgänger aus ihren Bestellungen. Am Bahnhof hat der Abbruch dieser Wege sofort ein Gesicht."
      },
      "previousText": "Am 13. August 1961 erwachst du in Neukölln. Minna hatte dich zum Mittagessen eingeladen. An deiner üblichen Verbindung ist Schluss. Die Schienen liegen noch, doch Menschen werden zurückgewiesen."
    },
    "weg-10-0": {
      "chapter": 16,
      "place": "Der unbenutzte Schlüssel",
      "title": "Den alten Fahrplan zeigen",
      "art": 3,
      "text": "Die Stationen stehen noch in ihrer früheren Reihenfolge. Die gedruckte Verbindung entspricht keiner erlaubten Fahrt mehr.",
      "note": "Die Möglichkeiten des Grenzübertritts unterschieden sich nach Status, Wohnort und Zeitpunkt. Besonders West-Berliner konnten Verwandte im Osten nach dem Mauerbau zunächst kaum besuchen.",
      "choices": [
        {
          "label": "Das Druckjahr markieren",
          "result": "Der Besucher versteht, warum eine alte Karte für die Gegenwart täuschen kann.",
          "target": "weg-11"
        },
        {
          "label": "Die letzte gemeinsame Fahrt eintragen",
          "result": "Vater erinnert sich an den gewöhnlichen Weg vor der Abriegelung.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-1": {
      "chapter": 16,
      "place": "Der unbenutzte Schlüssel",
      "title": "Minna vom Schlüssel schreiben",
      "art": 3,
      "text": "Sie hat ihren eigenen Schlüssel. Eurer ist inzwischen eher eine Erinnerung als ein Werkzeug.",
      "note": "Die Möglichkeiten des Grenzübertritts unterschieden sich nach Status, Wohnort und Zeitpunkt. Besonders West-Berliner konnten Verwandte im Osten nach dem Mauerbau zunächst kaum besuchen.",
      "choices": [
        {
          "label": "Den Schlüssel für den Besuch aufheben",
          "result": "Er bleibt neben dem letzten gemeinsamen Familienfoto liegen.",
          "target": "weg-11"
        },
        {
          "label": "Sie um ein Bild der Werkstatt bitten",
          "result": "Eine Fotografie kann erzählen, was der Brief allein nicht zeigt.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-spur": {
      "chapter": 16,
      "place": "Der unbenutzte Schlüssel",
      "title": "Die alte Quittung zu Minnas Schlüssel legen",
      "art": 3,
      "text": "Neben der Quittung aus dem Sommer 1948 sieht der Schlüssel unscheinbar aus. Damals konnte man zwischen den Werkstätten fahren und über zwei Preise streiten. Heute fehlt der erlaubte Weg selbst.",
      "note": "Die Möglichkeiten des Grenzübertritts unterschieden sich nach Status, Wohnort und Zeitpunkt. Besonders West-Berliner konnten Verwandte im Osten nach dem Mauerbau zunächst kaum besuchen.",
      "choices": [
        {
          "label": "Beides für Minna abzeichnen",
          "result": "Ein Brief bringt die Erinnerung an einen gewöhnlichen Handel zurück.",
          "target": "weg-11"
        },
        {
          "label": "Vater den Unterschied erzählen lassen",
          "result": "Er beschreibt den Alltag vor der Mauer in eigenen Worten.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10": {
      "chapter": 16,
      "place": "Berlin",
      "title": "Der unbenutzte Schlüssel",
      "art": 3,
      "text": "Der Schlüssel passt noch. Erst seit der Abriegelung versteht Vater, wie wenig ein Schlüssel allein über Zugang entscheidet. Ein westlicher Besucher sieht den Schlüssel in der Schublade und fragt, warum Vater nicht einfach die Bahn nimmt.",
      "note": "Die Möglichkeiten des Grenzübertritts unterschieden sich nach Status, Wohnort und Zeitpunkt. Besonders West-Berliner konnten Verwandte im Osten nach dem Mauerbau zunächst kaum besuchen.",
      "choices": [
        {
          "label": "Den alten Fahrplan zeigen",
          "result": "",
          "target": "weg-10-0",
          "immediate": true
        },
        {
          "label": "Minna vom Schlüssel schreiben",
          "result": "",
          "target": "weg-10-1",
          "immediate": true
        },
        {
          "label": "Die alte Quittung zu Minnas Schlüssel legen",
          "result": "",
          "target": "weg-10-spur",
          "immediate": true,
          "requires": "weg-1-0"
        }
      ],
      "recalls": {},
      "previousText": "1962. In Vaters Schublade liegt noch ein Schlüssel zu Minnas Werkstatt. Die Tür gibt es weiterhin. Für Vater ist sie derzeit unerreichbar. Ein westlicher Besucher fragt, warum er nicht einfach mit der Bahn hinüberfährt."
    },
    "weg-11-0": {
      "chapter": 17,
      "place": "Ein Schein für Weihnachten",
      "title": "Die alte Zeichnung mitbringen",
      "art": 13,
      "text": "Minna legt die Zeichnung neben die Nähmaschine. Sie erkennt sofort den Greifer aus dem Sommer 1948.",
      "note": "Die Regelung ermöglichte West-Berlinern erstmals seit dem Mauerbau wieder in größerer Zahl Verwandtenbesuche in Ost-Berlin. Sie öffnete die Grenze nicht allgemein.",
      "choices": [
        {
          "label": "Die Familiengeschichte aufschreiben",
          "result": "Die Reparatur erzählt jetzt auch von fünfzehn Jahren getrennter Wege.",
          "target": "schluss-0"
        },
        {
          "label": "Gemeinsam ein Stück fertig nähen",
          "result": "Für einen Nachmittag gehört die Maschine wieder euch beiden.",
          "target": "schluss-0"
        }
      ],
      "recalls": {}
    },
    "weg-11-1": {
      "chapter": 17,
      "place": "Ein Schein für Weihnachten",
      "title": "Den Tag am Küchentisch lassen",
      "art": 13,
      "text": "Vor der Rückkehr bleibt nur wenig Zeit. Der nächste Besuch ist noch nicht sicher.",
      "note": "Die Regelung ermöglichte West-Berlinern erstmals seit dem Mauerbau wieder in größerer Zahl Verwandtenbesuche in Ost-Berlin. Sie öffnete die Grenze nicht allgemein.",
      "choices": [
        {
          "label": "Adressen und Termine vergleichen",
          "result": "Ihr trennt euch mit einer verlässlichen Möglichkeit für den nächsten Brief.",
          "target": "schluss-1"
        },
        {
          "label": "Eine Erinnerung für Vater mitnehmen",
          "result": "Eine kleine Stoffprobe gelangt dorthin, wohin Minna selbst nicht mitkommen kann.",
          "target": "schluss-1"
        }
      ],
      "recalls": {}
    },
    "weg-11": {
      "chapter": 17,
      "place": "Berlin",
      "title": "Ein Schein für Weihnachten",
      "art": 13,
      "text": "Im Dezember 1963 gibt es erstmals wieder eine Besuchsmöglichkeit für viele West-Berliner. Eure alte Verbindung aus Wegen, Adressen und Menschen hilft bei einem ganz neuen, zeitlich begrenzten Besuch. Der Passierschein gilt für einen Tag. Du kannst einen Gegenstand mitnehmen und den Rest der Zeit mit Minna verbringen.",
      "note": "Die Regelung ermöglichte West-Berlinern erstmals seit dem Mauerbau wieder in größerer Zahl Verwandtenbesuche in Ost-Berlin. Sie öffnete die Grenze nicht allgemein.",
      "choices": [
        {
          "label": "Die alte Zeichnung mitbringen",
          "result": "",
          "target": "weg-11-0",
          "immediate": true
        },
        {
          "label": "Den Tag am Küchentisch lassen",
          "result": "",
          "target": "weg-11-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Der Hausflur wird dein erster Ort für Absprachen in den Westsektoren.",
        "weg-2-0:1": "Die Nachbarn kommen künftig zu dir, wenn die nächste Abschaltung angekündigt ist.",
        "weg-2-1:0": "Die Werkstatt wird dein Ausgangspunkt für die nächsten Jahre.",
        "weg-2-1:1": "Du lernst, wie viele Lebenswege täglich über Sektorengrenzen führen."
      },
      "previousText": "Dezember 1963. Nach dem ersten Passierscheinabkommen kannst du als West-Berlinerin einen Besuch bei Verwandten im Osten beantragen. Der Schein gilt nur für einen bestimmten Tag. Minna hat eure alte Maschine behalten."
    },
    "bogen-0-0": {
      "chapter": 4,
      "art": 4,
      "note": "Die Blockade betraf Zugänge zu den Westsektoren aus den westlichen Besatzungszonen. Die innerstädtische Sektorengrenze war 1948 noch grundsätzlich passierbar.",
      "place": "Berlin",
      "title": "Der Stich ohne Licht",
      "text": "Neukölln, Sommer 1948. Minna hat Käthe einen Stoffstreifen mit einer schiefen Naht mitgegeben. Beim Licht der Küchenlampe könntest du den Fehler sofort erkennen. Doch der Strom ist weg. Vater sitzt vor einem kalten Topf. Bis morgen braucht er ein warmes Essen und Minna eine Antwort zur Maschine.",
      "choices": [
        {
          "label": "Den Topf zum Hof hinuntertragen",
          "result": "Im Hof gibt es einen Ofen, für den mehrere Haushalte Holz sammeln.",
          "target": "bogen-0-1"
        },
        {
          "label": "Die Stromankündigung im Haus suchen",
          "result": "Der Aushang verspricht Licht in einem Zeitfenster, das schon zweimal verschoben wurde.",
          "target": "bogen-0-1"
        }
      ],
      "recalls": {}
    },
    "bogen-0-1": {
      "chapter": 5,
      "art": 4,
      "note": "Die Blockade betraf Zugänge zu den Westsektoren aus den westlichen Besatzungszonen. Die innerstädtische Sektorengrenze war 1948 noch grundsätzlich passierbar.",
      "place": "Berlin",
      "title": "Der Hof oder der Ladeplatz",
      "text": "Vater kann am Ausgabepunkt auf Kohlen warten. Eine Nachbarin, Frau Wolff, schlägt vor, stattdessen den Küchenofen gemeinsam zu betreiben. Bei der Ausgabe erfährst du etwas über den langen Weg der Brennstoffe. Am Hof entscheidet sich, wer heute überhaupt warm isst.",
      "choices": [
        {
          "label": "Vater zur Ausgabe begleiten",
          "result": "Er gibt dir die Haushaltskarte und zieht den kleinen Wagen hinter sich her.",
          "target": "bogen-0-2"
        },
        {
          "label": "Mit Frau Wolff den Ofen teilen",
          "result": "Sie legt zwei Holzreste neben die leere Herdplatte.",
          "target": "bogen-0-5"
        }
      ],
      "recalls": {}
    },
    "bogen-0-2": {
      "chapter": 6,
      "art": 4,
      "note": "Die Blockade betraf Zugänge zu den Westsektoren aus den westlichen Besatzungszonen. Die innerstädtische Sektorengrenze war 1948 noch grundsätzlich passierbar.",
      "place": "Berlin",
      "title": "Die verschwundene Nummer",
      "text": "Am Ausgabepunkt stimmen die Hausnummern in zwei Listen nicht überein. Das Hinterhaus hat denselben Eingang wie das Vorderhaus, aber einen eigenen Keller. Der Verteiler will nicht doppelt zuteilen. Dein Vater braucht vor allem, dass der Hof als bewohnt gilt.",
      "choices": [
        {
          "label": "Die Haushalte mit Adresse unterscheiden",
          "result": "Die Liste bekommt einen Vermerk zum hinteren Eingang.",
          "target": "bogen-0-3"
        },
        {
          "label": "Eine Hausbewohnerin als Zeugin holen",
          "result": "Frau Wolff bestätigt, welche Küchen tatsächlich im Hof liegen.",
          "target": "bogen-0-3"
        }
      ],
      "recalls": {}
    },
    "bogen-0-3": {
      "chapter": 7,
      "art": 5,
      "note": "Die Blockade betraf Zugänge zu den Westsektoren aus den westlichen Besatzungszonen. Die innerstädtische Sektorengrenze war 1948 noch grundsätzlich passierbar.",
      "place": "Berlin",
      "title": "Das Gewicht im Wagen",
      "text": "Ein Sack Kohle ist feucht und schwer. Ein anderer bröselt schon beim Anheben. Das Gewicht allein sagt wenig darüber, wie viele Herdstunden euch bleiben. Wer die schlechteren Stücke erhält, braucht Unterstützung beim Trocknen.",
      "choices": [
        {
          "label": "Die Lieferung vor dem Teilen mischen",
          "result": "Jeder Haushalt bekommt einen Anteil der guten und der feuchten Stücke.",
          "target": "bogen-0-4"
        },
        {
          "label": "Einen trockenen Lagerplatz organisieren",
          "result": "Der schwere Sack kann erst später verheizt werden, bleibt aber für den Hof erhalten.",
          "target": "bogen-0-4"
        }
      ],
      "recalls": {}
    },
    "bogen-0-4": {
      "chapter": 8,
      "art": 5,
      "note": "Die Blockade betraf Zugänge zu den Westsektoren aus den westlichen Besatzungszonen. Die innerstädtische Sektorengrenze war 1948 noch grundsätzlich passierbar.",
      "place": "Berlin",
      "title": "Der Mann am Rollfeld",
      "text": "Vom Weg aus siehst du ein Flugzeug sinken. Ein Arbeiter sagt, die Lieferung sei mit einer früheren Maschine gekommen. Vater möchte Minna genau schreiben, wie die Kohle zu euch gelangt. Du weißt nur, welchen letzten Wagen du selbst gesehen hast.",
      "choices": [
        {
          "label": "Den beobachteten Weg beschreiben",
          "result": "Im Brief steht eine genaue Strecke vom Ausgabepunkt bis zur Küche.",
          "target": "bogen-0-8"
        },
        {
          "label": "Nach dem Lieferschein fragen",
          "result": "Du kannst zwischen der Herkunft des Vorrats und einer einzelnen Maschine unterscheiden.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-5": {
      "chapter": 6,
      "art": 4,
      "note": "Während der Blockade blieben Energie und Lebensmittel knapp. Auch bei funktionierender Luftbrücke musste die Ware vom Flugfeld bis zum Haushalt gelangen.",
      "place": "Berlin",
      "title": "Der Topf mit dem Sprung",
      "text": "Frau Wolffs großer Topf hat einen feinen Riss. Auf dem warmen Herd beginnt er zu tropfen. Für alle Kartoffeln zugleich reicht nur dieser Topf. Wollt ihr kleinere Gefäße füllen, braucht ihr länger und verliert Wärme. Nebenan steht ein alter Waschkessel.",
      "choices": [
        {
          "label": "Die Nachbarn um einen Speisekessel bitten",
          "result": "Eine Familie leiht ihren Kochtopf gegen eine feste Rückgabe am Abend.",
          "target": "bogen-0-6"
        },
        {
          "label": "In kleinen Portionen kochen",
          "result": "Wer früh zur Arbeit muss, bekommt die erste Portion; der Rest wartet länger.",
          "target": "bogen-0-6"
        }
      ],
      "recalls": {}
    },
    "bogen-0-6": {
      "chapter": 7,
      "art": 4,
      "note": "Während der Blockade blieben Energie und Lebensmittel knapp. Auch bei funktionierender Luftbrücke musste die Ware vom Flugfeld bis zum Haushalt gelangen.",
      "place": "Berlin",
      "title": "Die Frau im Dachzimmer",
      "text": "Ein Platz im Hof bleibt leer. Die alte Frau aus dem Dachzimmer kann die Treppe kaum bewältigen. Ihre Kartoffeln liegen noch auf dem Tisch oben. Niemand möchte sie übergehen, doch das Feuer wird bald herunterbrennen.",
      "choices": [
        {
          "label": "Die Portion nach oben tragen",
          "result": "Sie kann heute mitessen und gibt dir ihre Kartoffeln für den nächsten Tag mit.",
          "target": "bogen-0-7"
        },
        {
          "label": "Einen festen Bringdienst vereinbaren",
          "result": "Die Nachbarn teilen den Weg zur Dachwohnung auf mehrere Schultern.",
          "target": "bogen-0-7"
        }
      ],
      "recalls": {}
    },
    "bogen-0-7": {
      "chapter": 8,
      "art": 6,
      "note": "Während der Blockade blieben Energie und Lebensmittel knapp. Auch bei funktionierender Luftbrücke musste die Ware vom Flugfeld bis zum Haushalt gelangen.",
      "place": "Berlin",
      "title": "Ein Fenster lang Strom",
      "text": "Die Lampe springt unerwartet an. Vater möchte sein Werkzeug prüfen, die Nachbarin Wäsche ausbessern. Du wolltest Minna den Fehler auf dem Probestück beschreiben. Das Zeitfenster ist zu kurz, um alles bis morgen aufzuschieben.",
      "choices": [
        {
          "label": "Die dringenden Arbeiten gemeinsam ordnen",
          "result": "Vater hält dir den Stoff ins Licht. Die Nachbarin näht anschließend ihre Naht.",
          "target": "bogen-0-8"
        },
        {
          "label": "Deine Probe bei Tageslicht prüfen",
          "result": "Die anderen nutzen die kurze Stromzeit. Minna erhält deine Antwort erst am Morgen.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-8": {
      "chapter": 9,
      "art": 11,
      "note": "Die Blockade betraf Zugänge zu den Westsektoren aus den westlichen Besatzungszonen. Die innerstädtische Sektorengrenze war 1948 noch grundsätzlich passierbar.",
      "place": "Berlin",
      "title": "Die Nachricht für Minna",
      "text": "Am nächsten Tag ist die Suppe gegessen. Der Brief an Minna liegt noch auf dem Tisch. Ein Freund fährt in ihren Sektor, kann aber keine schweren Gegenstände mitnehmen. Gibst du die kleine Stoffprobe mit oder die genaue Zeichnung des Fehlers?",
      "choices": [
        {
          "label": "Die Probe mitschicken",
          "result": "Minna kann die Naht selbst in die Hand nehmen.",
          "target": "bogen-0-9"
        },
        {
          "label": "Den Verlauf der Naht zeichnen",
          "result": "Das Original bleibt für den Vergleich nach der nächsten Reparatur bei Vater.",
          "target": "bogen-0-9"
        }
      ],
      "recalls": {
        "bogen-0-4:0": "Im Brief steht eine genaue Strecke vom Ausgabepunkt bis zur Küche.",
        "bogen-0-4:1": "Du kannst zwischen der Herkunft des Vorrats und einer einzelnen Maschine unterscheiden.",
        "bogen-0-7:0": "Vater hält dir den Stoff ins Licht. Die Nachbarin näht anschließend ihre Naht.",
        "bogen-0-7:1": "Die anderen nutzen die kurze Stromzeit. Minna erhält deine Antwort erst am Morgen."
      }
    },
    "bogen-0-9": {
      "chapter": 10,
      "art": 6,
      "note": "Die Blockade betraf Zugänge zu den Westsektoren aus den westlichen Besatzungszonen. Die innerstädtische Sektorengrenze war 1948 noch grundsätzlich passierbar.",
      "place": "Berlin",
      "title": "Ein Zettel gegen die Ungewissheit",
      "text": "Der Bote kehrt ohne Antwort zurück. Minna war bei einer Kundin. Vater deutet das Schweigen sofort als schlechte Nachricht. Du kennst inzwischen die vielen ganz gewöhnlichen Gründe, warum ein Weg durch die Stadt länger dauert.",
      "choices": [
        {
          "label": "Einen festen nächsten Kontaktort vereinbaren",
          "result": "Die nächste Nachricht wartet beim Händler an der Haltestelle.",
          "target": "bogen-0-10"
        },
        {
          "label": "Eine Antwortkarte beilegen",
          "result": "Minna kann kurz melden, dass sie eure Nachricht erhalten hat.",
          "target": "bogen-0-10"
        }
      ],
      "recalls": {}
    },
    "bogen-0-10": {
      "chapter": 11,
      "art": 10,
      "note": "Die Blockade betraf Zugänge zu den Westsektoren aus den westlichen Besatzungszonen. Die innerstädtische Sektorengrenze war 1948 noch grundsätzlich passierbar.",
      "place": "Berlin",
      "title": "Das wiederkehrende Licht",
      "text": "Als das Licht erneut angeht, holt Vater den Schlüssel zu Minnas Werkstatt hervor. Er passt immer noch. „Wir können doch jederzeit hinfahren“, sagt er. In diesem Sommer scheint das selbstverständlich. Was möchtest du von diesem Weg für später festhalten?",
      "choices": [
        {
          "label": "Die Haltestellen auf der Zeichnung markieren",
          "result": "Du bewahrst die Spur eines ganz normalen Familienwegs auf.",
          "target": "weg-3"
        },
        {
          "label": "Frau Wolffs Anteil am Paket notieren",
          "result": "Minna erfährt, dass hinter der kleinen Nachricht ein ganzer Hof stand.",
          "target": "weg-3"
        }
      ],
      "recalls": {}
    },
    "ausklang-0": {
      "chapter": 18,
      "art": 13,
      "note": "Die Blockade betraf Zugänge zu den Westsektoren aus den westlichen Besatzungszonen. Die innerstädtische Sektorengrenze war 1948 noch grundsätzlich passierbar.",
      "place": "Der Weg zur Nähstube",
      "title": "Die Kohle und das Nadelöhr",
      "text": "Beim Weihnachtsbesuch 1963 liegt Vaters alte Zeichnung auf Minnas Tisch. Vom Kohlensack 1948 bis zur Werkstatt heute waren Menschen nötig, die den kurzen Familienweg offenhielten. Der Passierschein gilt nur für diesen Tag. Was soll Käthe mit über die Grenze zurücknehmen?",
      "choices": [
        {
          "label": "Ein gemeinsames Probestück fertigstellen",
          "result": "",
          "target": "epilog-0-0",
          "immediateEnd": true
        },
        {
          "label": "Eine genaue Nachricht für den Hof aufschreiben",
          "result": "",
          "target": "epilog-0-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Du bewahrst die Spur eines ganz normalen Familienwegs auf.",
        "bogen-0-10:1": "Minna erfährt, dass hinter der kleinen Nachricht ein ganzer Hof stand."
      }
    },
    "ausklang-1": {
      "chapter": 18,
      "art": 13,
      "note": "Während der Blockade blieben Energie und Lebensmittel knapp. Auch bei funktionierender Luftbrücke musste die Ware vom Flugfeld bis zum Haushalt gelangen.",
      "place": "Der Weg zur Nähstube",
      "title": "Frau Wolffs Stoffstreifen",
      "text": "Minna hat den Stoffstreifen aus der Zeit der gemeinsamen Hofküche wiedergefunden. Als du ihn damals geschickt hast, konntet ihr selbstverständlich noch über den Weg zwischen zwei Sektoren streiten. Heute läuft die Zeit deines Besuchs ab. Du kannst ihn teilen oder unverändert weitergeben.",
      "choices": [
        {
          "label": "Je eine Hälfte behalten",
          "result": "",
          "target": "epilog-1-0",
          "immediateEnd": true
        },
        {
          "label": "Den ganzen Streifen Vater bringen",
          "result": "",
          "target": "epilog-1-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Du bewahrst die Spur eines ganz normalen Familienwegs auf.",
        "bogen-0-10:1": "Minna erfährt, dass hinter der kleinen Nachricht ein ganzer Hof stand."
      }
    },
    "bogen-1-0": {
      "chapter": 4,
      "art": 7,
      "note": "In Berlin lebten, arbeiteten und kauften Menschen über Sektorengrenzen hinweg ein. Eine Staatsgrenze wie nach dem August 1961 bestand hier 1948 nicht.",
      "place": "Berlin",
      "title": "Der Stoff aus dem Westen",
      "text": "In Minnas Nähstube hängt ein halbfertiger Mantel. Die Kundin wohnt westlich der Sektorengrenze. Das Futter liegt bei Vater in Neukölln. Seit der Blockade sind viele Wege schwerer geworden. Bis zur Anprobe müsst ihr herausfinden, welcher Weg innerhalb Berlins noch funktioniert.",
      "choices": [
        {
          "label": "Die Straßenbahnverbindung prüfen",
          "result": "Du findest eine Verbindung mit Umstieg und genügend Zeit für die Rückfahrt.",
          "target": "bogen-1-1"
        },
        {
          "label": "Die Kundin nach ihrem Arbeitsweg fragen",
          "result": "Sie kommt regelmäßig durch zwei Sektoren und könnte eine kleine Probe mitnehmen.",
          "target": "bogen-1-1"
        }
      ],
      "recalls": {}
    },
    "bogen-1-1": {
      "chapter": 5,
      "art": 7,
      "note": "In Berlin lebten, arbeiteten und kauften Menschen über Sektorengrenzen hinweg ein. Eine Staatsgrenze wie nach dem August 1961 bestand hier 1948 nicht.",
      "place": "Berlin",
      "title": "Der Mantel oder die Kasse",
      "text": "Minna hat den Mantel für eine kranke Kundin versprochen. Eine Stoffhändlerin wartet gleichzeitig auf Bezahlung für das Futter. Wenn ihr die Kasse nicht ordnet, gibt es bald kein Material; wenn ihr nur rechnet, bekommt die Kundin ihr Stück nicht.",
      "choices": [
        {
          "label": "Die Anprobe und Lieferung übernehmen",
          "result": "Minna steckt deinen Namen zum Mantel an die Schneiderpuppe.",
          "target": "bogen-1-2"
        },
        {
          "label": "Mit der Händlerin die offenen Beträge klären",
          "result": "Du setzt dich mit dem Kassenbuch auf die Bank unter dem Fenster.",
          "target": "bogen-1-5"
        }
      ],
      "recalls": {}
    },
    "bogen-1-2": {
      "chapter": 6,
      "art": 7,
      "note": "In Berlin lebten, arbeiteten und kauften Menschen über Sektorengrenzen hinweg ein. Eine Staatsgrenze wie nach dem August 1961 bestand hier 1948 nicht.",
      "place": "Berlin",
      "title": "Die vertauschten Ärmel",
      "text": "Der Mantel wirkt auf der Puppe fertig, doch die Kundin kann einen Arm nur eingeschränkt bewegen. Die alte Zeichnung zeigt zwei verschiedene Ärmellängen. Käthe hat diese Besonderheit bei der ersten Übertragung übersehen. Eine neue Anprobe kostet einen halben Tag.",
      "choices": [
        {
          "label": "Mit einer Probe zur Kundin fahren",
          "result": "Die Kundin kann die Bewegung selbst vorführen.",
          "target": "bogen-1-3"
        },
        {
          "label": "Das alte Kleid zum Vergleich erbitten",
          "result": "Minna erkennt den richtigen Schnitt, ohne die Kundin noch einmal in die Werkstatt zu bitten.",
          "target": "bogen-1-3"
        }
      ],
      "recalls": {}
    },
    "bogen-1-3": {
      "chapter": 7,
      "art": 9,
      "note": "In Berlin lebten, arbeiteten und kauften Menschen über Sektorengrenzen hinweg ein. Eine Staatsgrenze wie nach dem August 1961 bestand hier 1948 nicht.",
      "place": "Berlin",
      "title": "Der verpasste Anschluss",
      "text": "Am Umstieg ist der Wagen gerade abgefahren. Du trägst die Probe schon unter dem Mantel, damit sie trocken bleibt. Eine Frau erkennt das Werkstattzeichen und bietet an, sie mitzunehmen. Du kennst ihre Adresse nicht. Minna muss nachverfolgen können, wo das Stück bleibt.",
      "choices": [
        {
          "label": "Gemeinsam einen Empfangszettel schreiben",
          "result": "Der Weg der Probe bleibt nachvollziehbar, auch wenn ihr getrennt weiterfahrt.",
          "target": "bogen-1-4"
        },
        {
          "label": "Auf den nächsten Wagen warten",
          "result": "Du behältst den Stoff bei dir, die Anprobe beginnt später.",
          "target": "bogen-1-4"
        }
      ],
      "recalls": {}
    },
    "bogen-1-4": {
      "chapter": 8,
      "art": 7,
      "note": "In Berlin lebten, arbeiteten und kauften Menschen über Sektorengrenzen hinweg ein. Eine Staatsgrenze wie nach dem August 1961 bestand hier 1948 nicht.",
      "place": "Berlin",
      "title": "Die Tasche der Kundin",
      "text": "Endlich sitzt der Ärmel. Die Kundin bekommt schlecht Luft, wenn sie lange steht. In der Tasche ihres alten Mantels steckt eine Adresskarte. Sie möchte sie auch beim neuen Kleidungsstück schnell erreichen. Ein kleiner Wunsch verändert die letzte Naht.",
      "choices": [
        {
          "label": "Die Tasche anpassen lassen",
          "result": "Die Kundin kann ihre Karte später im Sitzen hervorholen.",
          "target": "bogen-1-8"
        },
        {
          "label": "Eine zweite kleine Innentasche vorschlagen",
          "result": "Minna hat mehr Arbeit, aber die übrige Tasche bleibt für Einkäufe frei.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-5": {
      "chapter": 6,
      "art": 8,
      "note": "Die Währungsreformen und besonderen Berliner Verhältnisse erschwerten Abrechnung und Alltag. Das Werkstattbuch ist eine erzählerische Rekonstruktion.",
      "place": "Berlin",
      "title": "Die Anzahlung im falschen Buch",
      "text": "Die Händlerin hat eine ältere Zahlung in anderer Währung notiert. In Minnas Kasse sieht es so aus, als habe sie gar nichts bezahlt. Gerade diese Kundin arbeitet in beiden Stadthälften. Eine vorschnelle Mahnung würde sie für die Wirren der Stadt bestrafen.",
      "choices": [
        {
          "label": "Die Originalquittung heranziehen",
          "result": "Das Zahlungsdatum bestätigt die erste Summe.",
          "target": "bogen-1-6"
        },
        {
          "label": "Die Händlerin ihre Rechnung erklären lassen",
          "result": "Ihr entdeckt den Eintrag unter dem früheren Namen der Kundin.",
          "target": "bogen-1-6"
        }
      ],
      "recalls": {}
    },
    "bogen-1-6": {
      "chapter": 7,
      "art": 8,
      "note": "Die Währungsreformen und besonderen Berliner Verhältnisse erschwerten Abrechnung und Alltag. Das Werkstattbuch ist eine erzählerische Rekonstruktion.",
      "place": "Berlin",
      "title": "Die Rechnung vor der Tür",
      "text": "Während ihr rechnet, hört eine wartende Kundin jedes Wort mit. Die Händlerin möchte ihre knappe Kasse nicht im Viertel besprochen wissen. Zugleich braucht Minna eine überprüfbare Abrede, ehe der nächste Stoff bestellt wird.",
      "choices": [
        {
          "label": "Im Hinterzimmer eine Abschrift anlegen",
          "result": "Beide Seiten bekommen denselben Betrag, die übrige Kundschaft keine privaten Angaben.",
          "target": "bogen-1-7"
        },
        {
          "label": "Einen eigenen Zahlungstermin vereinbaren",
          "result": "Die Kundin wird zuerst bedient. Die Rechnung bleibt bis zum Abend offen.",
          "target": "bogen-1-7"
        }
      ],
      "recalls": {}
    },
    "bogen-1-7": {
      "chapter": 8,
      "art": 8,
      "note": "Die Währungsreformen und besonderen Berliner Verhältnisse erschwerten Abrechnung und Alltag. Das Werkstattbuch ist eine erzählerische Rekonstruktion.",
      "place": "Berlin",
      "title": "Der zugesagte Stoff",
      "text": "Die Händlerin hält noch ein kleines Stück Futter zurück. Gegen sofortigen Ausgleich könnte Minna es mitnehmen. Dann reicht das Geld kaum bis zur nächsten Woche. Eine Teilzahlung würde den halben Stoff sichern. Wie viel braucht der Mantel bei einem sparsamen Schnitt?",
      "choices": [
        {
          "label": "Mit dem Schnittmuster nachmessen",
          "result": "Die tatsächlich nötige Länge ist kleiner als die angebotene ganze Bahn.",
          "target": "bogen-1-8"
        },
        {
          "label": "Die Reststücke aus der Werkstatt vergleichen",
          "result": "Ein passender Rest reicht für die Tasche und vermindert den Zukauf.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-8": {
      "chapter": 9,
      "art": 10,
      "note": "In Berlin lebten, arbeiteten und kauften Menschen über Sektorengrenzen hinweg ein. Eine Staatsgrenze wie nach dem August 1961 bestand hier 1948 nicht.",
      "place": "Berlin",
      "title": "Ein Stich für Vater",
      "text": "Als der Mantel auf der Puppe hängt, lässt Minna dich ein Probestück auf der Maschine nähen. Der Fehler vom Sommer zeigt sich nur an einer dicken Kante. Eine glatte Probe hätte Vater glauben lassen, die Reparatur sei längst gelungen.",
      "choices": [
        {
          "label": "Beide Nahtarten für ihn markieren",
          "result": "Vater kann den Fehler im Westteil der Stadt nachvollziehen.",
          "target": "bogen-1-9"
        },
        {
          "label": "Die schwierige Stelle mit Minna zeichnen",
          "result": "Das Werkstück kann bei der Kundin bleiben, während eine Zeichnung reist.",
          "target": "bogen-1-9"
        }
      ],
      "recalls": {
        "bogen-1-4:0": "Die Kundin kann ihre Karte später im Sitzen hervorholen.",
        "bogen-1-4:1": "Minna hat mehr Arbeit, aber die übrige Tasche bleibt für Einkäufe frei.",
        "bogen-1-7:0": "Die tatsächlich nötige Länge ist kleiner als die angebotene ganze Bahn.",
        "bogen-1-7:1": "Ein passender Rest reicht für die Tasche und vermindert den Zukauf."
      }
    },
    "bogen-1-9": {
      "chapter": 10,
      "art": 9,
      "note": "In Berlin lebten, arbeiteten und kauften Menschen über Sektorengrenzen hinweg ein. Eine Staatsgrenze wie nach dem August 1961 bestand hier 1948 nicht.",
      "place": "Berlin",
      "title": "Der Wagen am Abend",
      "text": "Eine Nachbarin bringt die Stoffprobe zur Haltestelle. Obwohl die Stadt geteilt verwaltet wird, helfen sich die Menschen auf ihrem Arbeitsweg. Minna möchte für den nächsten Auftrag einen verlässlichen Kontakt. Er darf nicht allein von dir abhängen.",
      "choices": [
        {
          "label": "Eine zweite Übergabestelle vereinbaren",
          "result": "Wenn du fehlst, kann die Nachbarin die Stoffprobe abgeben.",
          "target": "bogen-1-10"
        },
        {
          "label": "Einen wöchentlichen Familienbrief einführen",
          "result": "Ihr seid weniger von zufälligen Begegnungen abhängig.",
          "target": "bogen-1-10"
        }
      ],
      "recalls": {}
    },
    "bogen-1-10": {
      "chapter": 11,
      "art": 7,
      "note": "In Berlin lebten, arbeiteten und kauften Menschen über Sektorengrenzen hinweg ein. Eine Staatsgrenze wie nach dem August 1961 bestand hier 1948 nicht.",
      "place": "Berlin",
      "title": "Der Schlüssel unter dem Garn",
      "text": "Minna steckt ihren Ersatzschlüssel in eine leere Garnschachtel. Wenn du das nächste Mal kommst, kannst du auch bei geschlossener Werkstatt eine Nachricht hinterlegen. Heute wirkt der Schlüssel wie eine Lösung für fast jedes Hindernis. Was verknüpfst du mit ihm?",
      "choices": [
        {
          "label": "Die Adressen beider Häuser dazulegen",
          "result": "Der spätere Briefweg ist vorbereitet, wenn eine persönliche Übergabe schwer wird.",
          "target": "weg-6"
        },
        {
          "label": "Den ersten Probestreifen bei Vater lassen",
          "result": "Bei der nächsten Reparatur habt ihr auf beiden Seiten etwas zum Vergleichen.",
          "target": "weg-6"
        }
      ],
      "recalls": {}
    },
    "ausklang-2": {
      "chapter": 18,
      "art": 13,
      "note": "In Berlin lebten, arbeiteten und kauften Menschen über Sektorengrenzen hinweg ein. Eine Staatsgrenze wie nach dem August 1961 bestand hier 1948 nicht.",
      "place": "Der Weg zur Nähstube",
      "title": "Die Tasche am Mantel",
      "text": "In der Werkstatt zeigt Minna dir den alten Schnitt für die leicht erreichbare Tasche. Die Kundin hat damals mehr über ihren Alltag verraten, als ein Maßband zeigen konnte. Nun fragt Minna, was sie für Vaters Alltag im Westen nähen soll. Bis zur Rückfahrt bleibt eine Stunde.",
      "choices": [
        {
          "label": "Für Vater eine kleine Schlüsseltasche nähen",
          "result": "",
          "target": "epilog-2-0",
          "immediateEnd": true
        },
        {
          "label": "Die Zeichnung mit einer Nachricht ergänzen",
          "result": "",
          "target": "epilog-2-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Der spätere Briefweg ist vorbereitet, wenn eine persönliche Übergabe schwer wird.",
        "bogen-1-10:1": "Bei der nächsten Reparatur habt ihr auf beiden Seiten etwas zum Vergleichen."
      }
    },
    "ausklang-3": {
      "chapter": 18,
      "art": 13,
      "note": "Die Währungsreformen und besonderen Berliner Verhältnisse erschwerten Abrechnung und Alltag. Das Werkstattbuch ist eine erzählerische Rekonstruktion.",
      "place": "Der Weg zur Nähstube",
      "title": "Die doppelte Buchseite",
      "text": "Minna klappt beim Besuch das Kassenbuch auf. Damals ließen sich zwei Währungen mit getrennten Spalten ordnen. Die Trennung von Menschen lässt sich nicht so leicht berechnen. Für die letzte Viertelstunde schiebt sie die Rechnungen zur Seite.",
      "choices": [
        {
          "label": "Gemeinsam einen nächsten Brief verabreden",
          "result": "",
          "target": "epilog-3-0",
          "immediateEnd": true
        },
        {
          "label": "Den alten Empfangszettel für Vater einpacken",
          "result": "",
          "target": "epilog-3-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Der spätere Briefweg ist vorbereitet, wenn eine persönliche Übergabe schwer wird.",
        "bogen-1-10:1": "Bei der nächsten Reparatur habt ihr auf beiden Seiten etwas zum Vergleichen."
      }
    }
  },
  "endings": {
    "ende-0": {
      "title": "Eine Naht über die Jahre",
      "text": "Minna führt deine Hand zur richtigen Stelle der Maschine. Als du abends in den Westen zurückkehrst, bleiben ein fertiges Stück und eine begrenzte Besuchserlaubnis."
    },
    "ende-1": {
      "title": "Die Rückfahrt",
      "text": "Von der Luftbrücke bis zum Passierschein hast du Grenzen am Esstisch erlebt. Ihr kennt jetzt den nächsten Briefweg. Der nächste Besuch bleibt ungewiss."
    },
    "ende-2": {
      "title": "Der vertraute Werkstatttisch",
      "text": "An den alten Kassenbüchern erkennst du eure Schrift. Die Jahre der Trennung haben das gemeinsame Handwerk unterbrochen, aber nicht aus dem Gedächtnis gelöscht."
    },
    "ende-3": {
      "title": "Post aus zwei Küchen",
      "text": "Auf beiden Seiten der Mauer wird genäht und gekocht. Ein Schlüssel und zwei Adressen halten den Familienkontakt aufrecht, während die Grenze weiterbesteht."
    },
    "epilog-0-0": {
      "title": "Die Naht auf zwei Seiten",
      "text": "Minna näht bis zur Hälfte, du nähst weiter. Vater erhält ein Stück, an dem er mit den Fingern fühlen kann, dass ihr am selben Tisch wart."
    },
    "epilog-0-1": {
      "title": "Post für den Hintereingang",
      "text": "Frau Wolff und Vater bekommen Minnas eigene Worte. Der nächste Besuch bleibt ungewiss, aber die Nachricht hat diesmal einen sicheren Empfänger."
    },
    "epilog-1-0": {
      "title": "Die geteilte Naht",
      "text": "Beim Abschied hat jede Küche ein Stück derselben Arbeit. Die Grenze bleibt, und das nächste gemeinsame Essen ist nicht frei planbar."
    },
    "epilog-1-1": {
      "title": "Die Probe aus dem Hof",
      "text": "Vater legt die Probe neben den Schlüssel. Die Nachricht an Frau Wolff erzählt von einem wirklichen Besuch, dessen gewöhnliche Wiederholung ihr nicht versprechen könnt."
    },
    "epilog-2-0": {
      "title": "Die Tasche für einen Besuch",
      "text": "Vater kann den alten Schlüssel bei sich tragen. Käthe weiß jetzt, dass sein Besitz allein keinen Zugang schafft. Der gemeinsam genähte Stoff hat die Grenze an diesem Tag überquert."
    },
    "epilog-2-1": {
      "title": "Der Schnitt im Brief",
      "text": "Minna kann später eine weitere Zeichnung schicken, selbst wenn kein neuer Passierschein kommt. Die Arbeit an derselben Familie setzt sich auf Papier fort."
    },
    "epilog-3-0": {
      "title": "Ein Datum für den Brief",
      "text": "Der nächste Kontakt hängt an einer verabredeten Nachricht, nicht an der Hoffnung auf einen jederzeit möglichen Besuch. Minna hat ihren Gruß selbst formuliert."
    },
    "epilog-3-1": {
      "title": "Die quittierte Übergabe",
      "text": "Auf der Rückseite steht nun der Besuchstag. Vater hält das Papier mit zwei Geschichten in der Hand: einer Warenlieferung und einem begrenzten Wiedersehen."
    }
  },
  "afterword": {},
  "color": "#3a535c",
  "foil": "#f3b77f",
  "chapters": 18,
  "endingRouteScene": "weg-2-1",
  "endArt": 13,
  "theme": "Der Weg zur Nähstube",
  "goal": "Den Kontakt zwischen Vaters Küche und Minnas Werkstatt über die Teilung hinweg erhalten.",
  "coverArt": 10,
  "acts": [
    "Der Weg zur Werkstatt",
    "Vaters Küche im Westen",
    "Minnas Nähstube im Osten",
    "Zwei Hälften einer Stadt",
    "Der abgeschnittene Weg",
    "Ein Besuchstag"
  ],
  "routeEndings": {
    "bogen-0-2": "ausklang-0",
    "bogen-0-5": "ausklang-1",
    "bogen-1-2": "ausklang-2",
    "bogen-1-5": "ausklang-3"
  }
};
