const story = {
  "title": "Der Schlüssel zu Minnas Tür",
  "subtitle": "Eine Familie in der geteilten Stadt",
  "period": "Berlin · 1948–1963",
  "role": "Du spielst Käthe. Ein gewöhnlicher Weg zur Nähstube deiner Tante wird über fünfzehn Jahre zu einer Reise, für die du schließlich einen Passierschein brauchst.",
  "intro": "Berlin, Juni 1948. Du bist Käthe, siebzehn, und wohnst in Neukölln. Deine Tante Minna in Friedrichshain braucht das Ersatzteil für ihre Nähmaschine. Auf der Verpackung steht eine Adresse im britischen Sektor. Die Straßen gehören noch zur selben Stadt, die Verwaltung immer weniger.",
  "images": [
    "Ein Flugzeug der Luftbrücke über Tempelhof.",
    "Eine Straßenbahn in der geteilten Stadt.",
    "Eine durch die Mauer unterbrochene Straße.",
    "Eine Familie am Fenster eines Berliner Hauses."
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
      "art": 1,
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
          "target": "weg-3"
        },
        {
          "label": "Die Stromzeiten anschreiben",
          "result": "Die Nachbarn kommen künftig zu dir, wenn die nächste Abschaltung angekündigt ist.",
          "target": "weg-3"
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
          "target": "weg-6"
        },
        {
          "label": "Die Kundin nach ihrem Arbeitsort fragen",
          "result": "Du lernst, wie viele Lebenswege täglich über Sektorengrenzen führen.",
          "target": "weg-6"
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
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Berlin",
      "title": "Die Flugzeuge über dem Dach",
      "art": 0,
      "text": "Winter 1948/49. Die Flugzeuge über Tempelhof fliegen auch bei Kälte. Im Keller wird ein Teil der Lieferung an Hausgemeinschaften verteilt. Ein Foto der Maschinen erzählt wenig über den letzten Weg bis zum Ofen.",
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
      "recalls": {}
    },
    "weg-4-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Berlin",
      "title": "Die Wahl des Arbeitswegs",
      "art": 1,
      "text": "1952. Du kannst im Westteil bei einer Schneiderin anfangen. Eine Kollegin wohnt im Osten und fährt täglich über die Sektorengrenze. Ihre Fahrzeit hängt an einem knappen Anschluss.",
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
      "recalls": {}
    },
    "weg-5-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Berlin",
      "title": "Eine Nachricht am Radio",
      "art": 3,
      "text": "Am 17. Juni 1953 hörst du Meldungen über Proteste im Osten. Dein Vater will sofort wissen, wie es Minna geht. Die verschiedenen Sender berichten sehr unterschiedlich.",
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
      }
    },
    "weg-6-0": {
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Berlin",
      "title": "Ein zweites Geschäftsbuch",
      "art": 1,
      "text": "Nach der Gründung der DDR 1949 führt Minna zwei Listen. Die eine verzeichnet Stoff, die andere Wartende. Am Telefon behauptet ein Kunde, seine Jacke liege schon seit Monaten fertig.",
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
      "recalls": {}
    },
    "weg-7-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Berlin",
      "title": "Ein Auftrag für die Brigade",
      "art": 1,
      "text": "1952. Eine Betriebsgruppe braucht Reparaturen an Arbeitskleidung. Für Minna lohnt sich der Auftrag, aber er bindet die Maschine tagelang. Vor der Tür wartet schon eine Nachbarin.",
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
      "recalls": {}
    },
    "weg-8-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Berlin",
      "title": "Die Straße vor der Werkstatt",
      "art": 1,
      "text": "Am 17. Juni 1953 bleibt die Maschine stehen. Draußen ziehen Arbeiter vorbei. Minna will wissen, ob ihr Bruder sicher zu Hause angekommen ist. Das Telefon bleibt stumm.",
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
      }
    },
    "weg-9-0": {
      "chapter": 7,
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
      "chapter": 7,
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
      "chapter": 7,
      "place": "Berlin",
      "title": "Der Sonntag im August",
      "art": 2,
      "text": "Am 13. August 1961 erwachst du in Neukölln. Minna hatte dich zum Mittagessen eingeladen. An deiner üblichen Verbindung ist Schluss. Die Schienen liegen noch, doch Menschen werden zurückgewiesen.",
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
      }
    },
    "weg-10-0": {
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
      "place": "Berlin",
      "title": "Der unbenutzte Schlüssel",
      "art": 3,
      "text": "1962. In Vaters Schublade liegt noch ein Schlüssel zu Minnas Werkstatt. Die Tür gibt es weiterhin. Für Vater ist sie derzeit unerreichbar. Ein westlicher Besucher fragt, warum er nicht einfach mit der Bahn hinüberfährt.",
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
      "recalls": {}
    },
    "weg-11-0": {
      "chapter": 9,
      "place": "Ein Schein für Weihnachten",
      "title": "Die alte Zeichnung mitbringen",
      "art": 3,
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
      "chapter": 9,
      "place": "Ein Schein für Weihnachten",
      "title": "Den Tag am Küchentisch lassen",
      "art": 3,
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
      "chapter": 9,
      "place": "Berlin",
      "title": "Ein Schein für Weihnachten",
      "art": 3,
      "text": "Dezember 1963. Nach dem ersten Passierscheinabkommen kannst du als West-Berlinerin einen Besuch bei Verwandten im Osten beantragen. Der Schein gilt nur für einen bestimmten Tag. Minna hat eure alte Maschine behalten.",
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
    }
  },
  "afterword": {},
  "color": "#3a535c",
  "foil": "#f3b77f",
  "chapters": 9,
  "endingRouteScene": "weg-2-1",
  "endArt": 3
};
