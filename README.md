# Der Schlüssel zu Minnas Tür

[Das Spiel auf GitHub Pages öffnen](https://pytales-lernspiele.github.io/Arbeittitel-Der-Kalte-Krieg-Das-geteilte-Berlin/)

Eine Nadel für Tante Minna führt eine Siebzehnjährige im Juni 1948 von Neukölln nach Friedrichshain. In vier Kapiteln kehrt sie an dieselben Orte zurück. Ihr Name, das gemeinsam gewählte Schnittzeichen und ihre Versprechen bleiben Teil der Geschichte. Der Spielstand liegt im Browser auf dem jeweiligen Gerät.

## Unterwegs mit Minna

Auf dem ersten Weg lernst du Lotte und Ruth kennen. Im Treppenhaus verrät dich eine knarrende Stufe. Bei Minna setzt du die neue Nadel ein und entwirfst mit ihr eine Jacke. Schau dir eure erste Zeichnung genau an. Der Ausschnitt in Minnas Brief von 1961 wird dir bekannt vorkommen.

Bleibst du am Kiosk, um Lotte abzulösen, oder entwickelst du mit Minna Schnittblätter für die Nachbarschaft? Auch die Antwort auf ihren Brief verändert den letzten Spieltag. Die Verabredung für die Samstage taucht in Minnas Weihnachtskarte und im Schlussbild wieder auf.

Im Menü **Erinnerungen** kannst du die Küche und den Kiosk über die Jahre vergleichen, das Schnittblatt ausprobieren und Minnas Post nachlesen. Mit **Wahl ändern** kehrst du nach einer Bestätigung zu einer Entscheidung zurück. Dabei bleiben alle Einträge vor dieser Wahl erhalten. Spielstände der bisherigen Fassung mit vier Besuchen lassen sich fortsetzen.

Die Lupe unter einer Szene öffnet das ganze Bild. Nach **Details ansehen** kannst du den Ausschnitt mit den Pfeiltasten oder durch Wischen verschieben. Über das Lautsprechersymbol kannst du die Geräusche von Papier, Stift, Treppe, Schlüssel und Nähmaschine einschalten. Alle Aufgaben sind auch ohne Ton lösbar.

## Die vier Spieltage

| Datum | Was auf dem Familienweg möglich ist |
| --- | --- |
| 12. Juni 1948 | Ein privater Fußweg vom Hermannplatz über Schlesisches Tor und Oberbaumbrücke. Minna und ihre Mutter wohnen nahe der Warschauer Straße. |
| 15. Juni 1957 | Der private Fußweg ist weiterhin möglich. Ruth kommt aus Friedrichshain zum Kiosk. Die Hochbahn verbindet die beiden Ufer. |
| 16. September 1961 | Die ostwärts reisende West-Berlinerin kann für einen gewöhnlichen Familienbesuch keine Genehmigung bekommen. Ruth und Minna können nicht wie früher nach Westen gehen. Die Erzählung bleibt mit der Spielerin am Westufer und verbindet die beiden Küchentische über die Post. |
| 25. Dezember 1963 | Mit vorher bewilligtem Tagesschein kann die West-Berlinerin ihre Großmutter besuchen. Minna gehört zum selben Haushalt. Die Spielerin kann auch in West-Berlin bleiben. Ein Besuch endet am selben Abend mit der Rückkehr. |

Die Karte unterscheidet den bekannten Fußweg von einem amtlich zugelassenen Übergang. Der genehmigte Übergang im Dezember hat in der Wegskizze einen eigenen Eintrag. Aus den benutzten Belegen ergibt sich keine sichere namentliche Zuweisung für diese Neuköllner Besucherin. Die Stationen sind schematisch gesetzt. Kiosk, Wohnung, Personen, Briefe und private Termine sind erfunden. Die tägliche Beschaffenheit des Gehwegs im Juni 1948 ist aus den Karten nicht ablesbar.

## Quellen im Spiel

Jeder Besuch hat einen eigenen Quellenknopf. Die Einträge führen unter anderem zum Berliner Kartenblatt 10465.1 von 1946, zum Kartenausschnitt an der Oberbaumbrücke von 1947, zur Ausgabe K 10/57 des Taschenplans, zu erschlossenen BVG-Fahrplanbüchern und zur JRO-Sonderkarte von 1962. Die Spieltage nach dem Mauerbau stützen sich zusätzlich auf diplomatische Berichte, erschlossene Originalfotografien, Parlamentsprotokolle und den Nachweis des Passierscheinprotokolls vom 17. Dezember 1963 mit Anlage in *Dokumente zur Deutschlandpolitik*, IV. Reihe, Bd. 9, 2. Halbband, S. 1023–1027.

Die historischen Belegstellen mit Blatt, Ausgabe, Seite oder Dokumentnummer sind in [den Karten- und Verkehrsnachweisen](quellen-karten.js) und [den Nachweisen zu Grenze, Post und Passierscheinen](quellen-grenze.js) verlinkt. Die Bilder im Familienalbum sind erzählerische Illustrationen. Die mitgelieferten Schriften tragen eigene Lizenzen im Verzeichnis [schriften](schriften).

## Lokal spielen und prüfen

Die Website braucht keinen Build. Im Repository startet `python3 -m http.server 3000` einen lokalen Webserver. Danach lässt sich das Spiel unter `http://localhost:3000` öffnen. Die veröffentlichte Fassung liegt im Stammverzeichnis von `gh-pages`.

Mit `node tests/wege.mjs` werden 575 Spielzustände auf allen 96 vollständigen Wegen geprüft. Der Test kontrolliert die erlaubten Wege pro Spieltag, das Fortsetzen älterer Spielstände, die Zuordnung der Quellen und alle vier Schlüsse. Er verlangt für jeden der 64 Besuche im Dezember den Rückweg und schließt im September den Eintritt in Minnas Wohnung aus. Die übrigen 32 Wege enden mit einem Weihnachtsbrief. Historische Vergleichsansichten der Karte dienen nur zum Nachsehen. Mit Karte und Ortsliste lassen sich dieselben Aufgaben per Tastatur lösen.

Der Browsertest benötigt Python mit Playwright und Chromium. Bei laufendem lokalem Server spielt `python3 tests/browser.py http://localhost:3000` alle 96 Verläufe über die sichtbaren Bedienelemente. Er wechselt zwischen Karte und Liste und prüft das Treppenhaus, Fehlversuche an Nadel und Brief sowie die Rückkehr zu früheren Entscheidungen. Außerdem kontrolliert er Bildausschnitte und Tastaturfokus bei Breiten von 320 bis 1280 Pixeln.
