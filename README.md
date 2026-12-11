# Der Schlüssel zu Minnas Tür

[Das Spiel auf GitHub Pages öffnen](https://pytales-lernspiele.github.io/Arbeittitel-Der-Kalte-Krieg-Das-geteilte-Berlin/)

Eine Nadel für Tante Minna führt eine Siebzehnjährige im Juni 1948 von Neukölln nach Friedrichshain. In vier Kapiteln kehrt sie an dieselben Orte zurück. Ihr Name, das gemeinsam gewählte Schnittzeichen und ihre Versprechen bleiben Teil der Geschichte. Der Spielstand liegt im Browser auf dem jeweiligen Gerät.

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

Mit `node tests/wege.mjs` werden alle 32 vollständigen Entscheidungsverläufe durchlaufen. Der Test prüft die erlaubten Wege pro Spieltag, Wiederaufnahme, Quellenverweise und alle vier Schlüsse. Er verlangt für jeden Besuch im Dezember den Rückweg und schließt im September den Eintritt in Minnas Wohnung aus. Historische Vergleichsansichten der Karte dienen nur zum Nachsehen. Mit Karte und Ortsliste lassen sich dieselben Aufgaben per Tastatur lösen.

Der Browsertest benötigt Python mit Playwright und Chromium. Bei laufendem lokalem Server spielt `python3 tests/browser.py http://localhost:3000` alle 32 Verläufe über die sichtbaren Bedienelemente. Er wechselt zwischen Karte und Liste, prüft Fehlversuche an Nadel und Brief sowie Spielstand, Fokus und Darstellung bei Breiten von 320 bis 1280 Pixeln.
