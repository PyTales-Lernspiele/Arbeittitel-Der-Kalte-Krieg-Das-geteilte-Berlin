'use strict';

const Besuche = [
  {year:1948, date:'Samstag, 12. Juni 1948', title:'Die erste Naht', short:'Ein Päckchen für Tante Minna', sources:['blatt47','karte48','verkehr48','fahrplan46','nadel']},
  {year:1957, date:'Samstag, 15. Juni 1957', title:'Was wir einander schulden', short:'Wieder über die Spree', sources:['karte57','verkehr57','bahn']},
  {year:1961, date:'Samstag, 16. September 1961', title:'Das andere Ufer', short:'Ein Besuch auf Briefpapier', sources:['karte62','sperre','westberlin','genehmigung','bruecke61','bahn','post']},
  {year:1963, date:'Mittwoch, 25. Dezember 1963', title:'Ein Tag im Dezember', short:'Die Adresse auf dem Schein', sources:['karte62','abkommen','besuch','tagesschein','brueckenfoto','weihnachtsfoto','bahn']}
];

const A = (id, label, to, set, record) => ({id, label, to, set, record});
const nachWeg = (s, menschen, arbeit) => s.route === 'menschen' ? menschen : arbeit;
const Zeichen = s => s.memory === 'tasche' ? 'die schräge Tasche' : 'den doppelten Saum';
function spaetereSpur(s) {
  return ({
    lied:'Lottes Liedblatt ist an einer Ecke durchsichtig geworden. Dort hat Ruth immer mitgezählt, wenn sie den Einsatz suchte.',
    rezept:'Auf Ruths Rezept steht noch immer »bis der Löffel steht«. Lotte hat jahrelang behauptet, ihr Löffel sei einfach zu schwer.',
    band:'Über die Schnur laufen drei Knoten. Den mittleren hast du damals geknüpft, während Minna den Ärmel glattstrich.',
    pfeil:'Die kleinen Pfeile stammen von dir. Minna hat alle nachgezogen, nur deinen schiefen ersten hat sie stehen lassen.'
  })[s.promise];
}

const Szenen = {
  zettel: {
    c:0, art:'umschlag', place:'Neukölln · Bei Vater', title:'Ein Päckchen, kaum länger als dein Finger',
    text:s=>['Dein Vater hat eine neue Nadel besorgt. Tante Minna hat ihm die alte zum Vergleich mitgegeben. Jetzt stecken beide zwischen zwei Lagen Pappe, die verbogene mit einem Kreuz daneben.',
      'Du bist siebzehn und wohnst mit deinem Vater beim Hermannplatz, auf der Neuköllner Seite. Seine Schwester Minna und deine Großmutter wohnen in Friedrichshain, ein Stück hinter der Oberbaumbrücke. Minna braucht die Maschine heute noch.'],
    note:s=>({label:'Auf dem Päckchen · Vaters Handschrift',text:'Für '+s.name+'. Bring beide Nadeln mit. Deine Tante will selbst sehen, welche sich verbogen hat.'}),
    choices:[A('los','Das Päckchen in die Manteltasche stecken','karte-west')]
  },
  'karte-west': {
    map:'west',place:'Am Hermannplatz',title:'Vom Hermannplatz zum Kiosk',
    text:s=>[[
      'Zu Fuß ist es ein gutes Stück. Du gehst den Kottbusser Damm entlang. Jenseits des Landwehrkanals folgst du der Kottbusser Straße bis zum Kottbusser Tor und biegst in die Skalitzer Straße ein. Das Päckchen knistert bei jedem zweiten Schritt.',
      'Deine Füße kennen die Abzweigung in die Skalitzer Straße. Heute trägst du etwas anderes mit dir als damals die zwei Nadeln.',
      'Du gehst den alten Weg bis zum Kiosk. Einen Umschlag von Minna hast du schon aus dem Briefkasten genommen. Du hebst ihn für Lotte auf.',
      'Du hast den Passierschein für heute und deinen West-Berliner Ausweis eingesteckt. Vor dem Besuch willst du noch zu Lottes Kiosk.'
    ][s.chapter]],choices:s=>[A('kiosk','Zum Kiosk','kiosk'+s.chapter)]
  },
  kiosk0:{
    c:0,art:'strasse',place:'Kreuzberg · Schlesisches Tor',title:'Lotte grüßt mit zwei Fingern',
    text:s=>['Vor ihrem Kiosk steht eine umgedrehte Obstkiste. »Na, '+s.name+'? Schon wieder Post für deine Tante?« Lotte tippt erst gegen die Stirn, dann gegen deine Manteltasche. Sie hat deinen Vater aufwachsen sehen.',
      'Ruth aus Minnas Haus lehnt am Fensterbrett. In der rechten Hand kann sie wenig halten. Lotte dreht ihr die Tasse so hin, dass der Henkel nach links zeigt. Als Ruth sie hinstellt, bleibt ein brauner Ring.'],
    choices:[A('tasse','Die Tasse für Ruth zurückstellen','karte-bruecke',{kiosk:'tasse'},'Lottes Kiosk · Der Henkel gehört nach links.'),A('kiste','Die wacklige Kiste für Lotte richten','karte-bruecke',{kiosk:'kiste'},'Lottes Kiosk · Unter dem kurzen Bein steckt ein Stück Pappe.')]
  },
  'karte-bruecke':{
    map:'bridge',place:'Am westlichen Brückenkopf',title:s=>s.chapter<2?'Hinüber nach Friedrichshain':s.chapter===2?'Bis hierher kennst du den Weg':'Eine Grenze auf dem Familienweg',
    text:s=>[[
      'Ruth geht ein Stück mit dir. Drüben führt die Warschauer Straße vom Wasser weg. Wo Rauch aus dem kleinen Hoffenster kommt, setzt deine Großmutter gerade den Kessel auf.',
      'Minna wartet mit dem Mittagessen. Das kurze Stück zwischen den beiden Ufern gehört längst zu eurem Samstag.',
      'Hinter dem Kiosk liegt die Brücke. Am 13. August standen hier Posten. Ende August waren auch die Ausgabestellen für Besuchsgenehmigungen im Westen geschlossen. Heute kannst du als West-Berlinerin keinen gewöhnlichen Besuch bei Minna machen.',
      'Der Schein gilt heute für deinen Besuch bei deiner Großmutter. Sie wohnt mit ihrer Tochter Minna zusammen. Nur über den vorgesehenen Übergang kannst du zur angegebenen Adresse gelangen.'
    ][s.chapter]],
    choices:s=>s.chapter<2?[A('kitchen','Zu Minnas Haus',s.chapter===0?'stufe':'kueche57')]:s.chapter===2?[A('letter','Bei Lotte den Brief öffnen','brief61')]:[A('kitchen','Mit dem bewilligten Schein zum Besuch','besuch63'),A('stay','Bei Vater bleiben und schreiben','bleiben63')]
  },
  stufe:{
    c:0,art:'treppe',place:'Friedrichshain · Im Hausflur',title:'Die dritte Stufe verrät dich',
    text:s=>['Es riecht nach feuchtem Stein. Die erste Stufe ist ausgetreten. Die zweite hat einen Farbfleck. Auf der dritten knarrt das Brett so vernehmlich, dass oben der Riegel zurückgeschoben wird.',
      '»Die dritte hat mir deinen Namen gesagt, '+s.name+'«, ruft Minna. Großmutter sitzt schon am Küchentisch und hat drei unterschiedliche Tassen hingestellt. Deine hat einen Sprung im Henkel.'],
    choices:[A('hinein','Das Päckchen auf Minnas Tisch legen','maschine',null,'Im Treppenhaus · Die dritte Stufe knarrt.')]
  },
  maschine:{
    c:0,art:'kueche',place:'Friedrichshain · Minnas Küche',title:'Zwei Nadeln auf der Untertasse',
    text:()=>['Minna schiebt die Tretmaschine vom Fenster ab. Neben dem Fuß liegt ein Probestück. »Die alte ist an einer dicken Naht krumm geworden. Magst du die neue einsetzen? Ich halte dir den Stoff.«'],
    widget:'reparatur',choices:[A('repariert','Die erste Probenaht','zeichen',null,'Minnas Küche · Gemeinsam die Nadel gewechselt.')]
  },
  zeichen:{
    c:0,art:'kueche',place:'Am Küchentisch',title:'Ein Zeichen, das nur ihr beide kennt',
    text:()=>['Minna schneidet die misslungene Naht heraus. »Ich will ein Heft für die Nachbarn machen. Schnitte, die man auch dann versteht, wenn ich nicht am Tisch sitze.« Sie zeichnet zwei Jacken auf Packpapier.',
      'Eine hat unten Platz zum Herauslassen. Die andere bekommt eine Tasche, in die Ruth bequem mit links greifen kann. Minna reicht dir den Stift. »Was zeichnen wir auf unser erstes Blatt?«'],
    choices:[A('saum','Einen doppelten Saum für wachsende Kinder','schluessel',{memory:'saum'},'Mit Minna vereinbart · Doppelter Saum: Platz zum Wachsen.'),A('tasche','Eine schräge Tasche für Ruths linke Hand','schluessel',{memory:'tasche'},'Mit Minna vereinbart · Schräge Tasche: Ruth kommt mit links ans Tuch.')]
  },
  schluessel:{
    c:0,art:'kueche',place:'An Minnas Tür',title:'Der Zweitschlüssel',
    text:s=>[s.memory==='tasche'?'Ruth ist mit heraufgekommen. Du legst die Tasche auf ihrer Jacke ein wenig schräg. »Probier mal«, sagt Minna und steckt Ruth das Taschentuch hinein. Ruth bekommt es mit der linken Hand beim ersten Griff zu fassen. Du hältst den Finger an die Öffnung. Minna zieht genau dort den Strich auf eurem Papier.':'Du faltest den unteren Rand des Papiers ein zweites Mal. Minna streicht mit dem Daumennagel über die Falte. »Und wenn das Kind wieder einen Kopf größer ist?« Du klappst den Rand auf. Eine ganze Handbreit kommt zum Vorschein. Minna führt deinen Finger an den beiden Linien entlang.',
      'Minna legt dir den Schlüssel in die Handfläche. »Behalte ihn. Wenn ich Stoff abhole und Mutter allein ist, braucht sie für dich nicht die Treppe hinunter.« Du fädelst ihn auf den Rest des blauen Garns.',
      'Auf der Fußmatte fragt Minna, was du beim nächsten Mal machen willst. Für beides reicht ein Samstag selten.'],
    choices:[A('menschen','Lotte und Ruth Zeit füreinander verschaffen','morgen57',{route:'menschen'},'Versprechen · Lotte am Kiosk ablösen und nach Ruth sehen.'),A('arbeit','Mit Minna das Schnittheft für das Haus anlegen','morgen57',{route:'arbeit'},'Versprechen · Mit Minna am Schnittheft für das Haus arbeiten.')]
  },
  morgen57:{
    c:1,art:'strasse',place:'Neukölln · Vor dem Aufbruch',title:s=>nachWeg(s,'Zwei Frauen haben auf dich gezählt','Das Heft ist dicker geworden'),
    text:s=>nachWeg(s,['Neun Jahre lang bist du diesen Weg gegangen. Manchmal hast du Lottes Laden gehütet, manchmal mit Ruth bei Großmutter gesessen. An diesem Samstag möchten beide etwas von dir.','Ruth wartet darauf, dass Lotte sich endlich wieder einmal neben sie setzt. Wer achtet in der Zwischenzeit auf den Kiosk?'],['Minna hat aus Packpapier ein ganzes Heft genäht. In neun Jahren sind etliche der Kinder aus den Sachen herausgewachsen, für die ihr die ersten Schnitte gemacht habt.','Dein Vorschlag für heute ist eine saubere Reinschrift. In ihrer Nachricht steht nur: »Bring deine Hände mit. Für Schönschrift ist dann immer noch Zeit.«']),
    choices:[A('aufbrechen','Den vertrauten Weg nehmen','karte-west')]
  },
  kiosk1:{
    c:1,art:'strasse',place:'Kreuzberg · Lottes Kiosk',title:s=>nachWeg(s,'Ein freier Stuhl für Lotte','Der Umschlag mit den Stoffresten'),
    text:s=>[s.kiosk==='tasse'?'Du stellst Ruths Tasse mit dem Henkel nach links. Lotte lächelt.':'Das Pappstück steckt noch immer unter dem kurzen Bein der Kiste. Nur das Papier ist neuer.',
      nachWeg(s,'Du übernimmst den Verkauf. Ruth ist aus Friedrichshain herübergekommen und zieht Lotte zu sich auf den zweiten Stuhl. Als du abgelöst wirst, gibt dir Lotte etwas für Minnas Küchentisch mit. Was möchtest du dort mit Ruth festhalten?','Lotte hat Enden von Bändern und ein paar Bögen Papier aufgehoben. »Mach der Minna doch ein richtiges Buch draus.« Du siehst es schon vor dir, mit einer glatten, geraden Kante.')],
    choices:s=>s.route==='menschen'?[A('lied','Lottes Lied mit Ruth zu Ende schreiben','karte-bruecke',{promise:'lied'},'1957 · Lottes Liedblatt für Ruth.'),A('rezept','Ruths Rezept für Lottes Kartoffelsuppe erbitten','karte-bruecke',{promise:'rezept'},'1957 · Ruths Rezept für Lotte.')]:[A('mitnehmen','Bänder und Packpapier unter den Arm nehmen','karte-bruecke')]
  },
  kueche57:{
    c:1,art:'kueche',place:'Friedrichshain · Minnas Küche',title:s=>nachWeg(s,'Ruth gibt den Ton an','Minna streicht die Reinschrift'),
    text:s=>nachWeg(s,[
      'Als die dritte Stufe knarrt, setzt Großmutter das Wasser auf. Diesmal schließt du selbst auf. Ruth kommt etwas später nach. Minna rückt ihr den besten Stuhl hin.',
      s.promise==='lied'?'Ruth singt das Ende anders als Lotte. »Die hohe Note war für meine Schwester. Ich bin immer schon früher runter.« Du schreibst beide Fassungen untereinander.':'Ruth diktiert ohne Gewichte. »Bis der Löffel steht«, sagt sie und führt deine Hand durch den Topf. Du schreibst es genauso auf.',
      'Du willst das Blatt ordentlich abschreiben. Minna faltet es einmal. »Lass Ruths Fingerabdruck drauf. Sonst sieht Lotte nie, wer hier mitgerührt hat.«'
    ],[
      'Die dritte Stufe knarrt. Du schließt auf. Minna hat den sauber kopierten Bogen an der Seitennaht aufgeschnitten. Du bleibst mit den Bändern in der Hand stehen.',
      '»Du möchtest ein schönes Buch. Ich möchte, dass man eine Seite herausnehmen und in die Nachbarküche tragen kann.« Sie legt einzelne Bögen auf den Tisch. »Wir probieren erst, ob jemand damit zurechtkommt.«'
    ]),
    choices:s=>s.route==='menschen'?[A('blatt','Das gefaltete Blatt für Lotte einstecken','morgen61')]:[A('band','Mit einer geknoteten Schnur die Ärmellänge festhalten','morgen61',{promise:'band'},'1957 · Ein loses Schnittblatt mit einer Maßschnur.'),A('pfeil','Die Handgriffe als Pfeile auf einen losen Bogen zeichnen','morgen61',{promise:'pfeil'},'1957 · Gezeichnete Handgriffe für das Schnittheft.')]
  },
  morgen61:{
    c:2,art:'strasse',place:'Neukölln · Bei Vater',title:'Der Schlüssel liegt neben der Post',
    text:s=>['Fünf Wochen nach der Abriegelung legst du beim Anziehen noch immer die Hand auf die Tasche mit dem Schlüssel. Heute liegt daneben ein Umschlag aus Friedrichshain. Vater erkennt Minnas Schrift von der anderen Seite des Tisches.',
      nachWeg(s,'Lotte wartet seit Tagen auf Nachricht von Ruth. Du versprichst, heute mit ihr zu lesen.', 'Du hast Minna angeboten, alle Schnitte bei dir im Westen zu verwahren. Auf dem Umschlag steht in ihrer eckigen Schrift: »Wegen unseres Hefts.«')],
    choices:[A('aufbrechen','Den Brief zum Kiosk tragen','karte-west')]
  },
  kiosk2:{
    c:2,art:'strasse',place:'Kreuzberg · Lottes Kiosk',title:s=>nachWeg(s,'Der Stuhl neben Lotte','Die Schere bleibt im Kiosk'),
    text:s=>[spaetereSpur(s),nachWeg(s,'Ruth kann aus ihrem Haus in Friedrichshain nicht mehr einfach herüberkommen. Du hilfst Lotte, den zweiten Stuhl hereinzutragen. »Lies mir vor, was die beiden machen.«','Lotte bietet ihre Schere an. »Falls die Minna wieder einen Bogen mitgeschickt hat.« Du legst den Brief auf das Brett, auf dem früher Ruths Tasse stand.')],
    choices:[A('sehen','Am Kiosk auf die Wegkarte schauen','karte-bruecke')]
  },
  brief61:{
    c:2,art:'kueche',perspective:'Minnas Küche, wie sie sie im Brief beschreibt',place:'Kreuzberg · Mit Minnas Brief',title:'Welche Linie meint Minna?',
    text:s=>['Minna hat sich den Küchentisch freigeräumt, schreibt sie. Du siehst den dunklen Ring auf der Platte beinahe vor dir. Im Umschlag steckt eine abgepauste Ecke von eurem ersten Blatt.'],
    widget:'brief',choices:[A('gelesen','Minnas Anspielung verstehen','antwort61',null,'September 1961 · Den Brief am Westufer mit Lotte gelesen.')]
  },
  antwort61:{
    c:2,art:'strasse',place:'Kreuzberg · Auf der Rückseite eines Bogens',title:s=>nachWeg(s,'Lottes Handschrift neben deiner','Eine zweite Werkbank auf Papier'),
    text:s=>[nachWeg(s,'Lotte möchte, dass du Ruth sofort eine Antwort schreibst. Du schiebst ihr den Bogen hin. »Schreib du den Gruß an Ruth.« Lotte braucht einen Augenblick, dann nimmt sie den Stift.',
      'Minna will die Originale bei den Leuten im Haus lassen. »Die Jacken werden hier zu klein, auch wenn du nicht kommst.« Du streichst deinen Vorschlag durch und schreibst, dass du auf deiner Seite einen zweiten Satz Zeichnungen anlegst.'),
      s.promise==='lied'?'Lotte setzt mit der tiefen Note ein. Diesmal steht sie gleich an der richtigen Stelle.':s.promise==='rezept'?'»Und mein Löffel steht doch«, beginnt Lotte. Den Rest des Bogens braucht sie ganz für sich.':s.promise==='band'?'Du zeichnest die Abstände der Knoten auf, damit Minna ihre Schnur behalten kann.':'Du zeichnest den ersten Pfeil wieder ein bisschen schief, damit Minna ihn erkennt.'],
    choices:[A('post','Den Antwortbrief in Neukölln einwerfen','morgen63',null,'1961 · Antwort auf dem Postweg. Der Schlüssel bleibt im Westen.')]
  },
  morgen63:{
    c:3,art:'strasse',place:'Neukölln · Erster Weihnachtsfeiertag',title:'Für einen einzigen Tag',
    text:s=>['Dein Vater hat heute einen schlechten Tag mit dem Knie. Er besteht darauf, dass du ohne ihn gehst. Den Passierschein hast du vor Weihnachten in einer West-Berliner Ausgabestelle beantragt und später dort abgeholt. Heute, am 25. Dezember, darfst du damit deine Großmutter in Ost-Berlin besuchen. Minna hat geschrieben, sie werde an diesem Tag bei ihrer Mutter sein.',
      nachWeg(s,'Lotte hat einen Gruß für Ruth auf die Innenseite einer gefalteten Karte geschrieben. Du hast versprochen, ihn auch dann auszurichten, wenn ihr euch nur schreiben könnt.','Minna möchte endlich sehen, was aus dem zweiten Satz Schnittblätter geworden ist. Du hast den Abend vorher mit einem Bleistift und den alten Zeichnungen verbracht.')],
    note:s=>({label:'Auf deinem Kalenderblatt',text:s.name+' · Mittwoch, 25. Dezember. Ausweis und Passierschein. Heute wieder zurück.'}),
    choices:[A('aufbrechen','Mit Ausweis und Passierschein aufbrechen','karte-west')]
  },
  kiosk3:{
    c:3,art:'strasse',place:'Kreuzberg · Lottes Kiosk',title:'Ein Gruß am geschlossenen Laden',
    text:s=>['Lotte räumt im Kiosk die letzten Münzen in die Blechdose. Sie schaut durch das Fenster und tippt mit zwei Fingern an die Stirn. '+(s.kiosk==='tasse'?'Der Tassenhenkel hinter der Scheibe zeigt nach links.':'Unter der Obstkiste ist ein frisches Stück Pappe zu sehen.'),
      'Du kannst den bewilligten Besuch machen. Du kannst auch zu Vater zurückgehen und den beiden Frauen schreiben. Morgen lässt sich der heutige Schein nicht nachholen.'],
    choices:[A('weiter','Den Weg für heute prüfen','karte-bruecke')]
  },
  besuch63:{
    c:3,art:'kueche',place:'Friedrichshain · Bei Großmutter und Minna',title:'Die dritte Stufe weiß es noch',
    text:s=>['Nach der Kontrolle und dem Weg zu Fuß stehst du endlich im Haus. Das Brett knarrt. »Das ist '+s.name+'«, hörst du deine Großmutter sagen. Diesmal hat Minna die Tür geöffnet, bevor du den Schlüssel herausbekommst.',
      nachWeg(s,s.promise==='lied'?'Ruth ist zu Großmutter herübergekommen. Ihr singt die zwei verschiedenen Enden des Liedes. Bei der tiefen Note lacht Ruth. Für Lotte schreibt sie den Text auf die Rückseite der Karte.':'Ruth hat Suppe für Großmutter gebracht. »Bis der Löffel steht«, sagst du. Ruth hört Lotte darin und diktiert ihr eine Antwort, solange die Teller noch warm sind.',
        s.promise==='band'?'Minna wickelt die alte Maßschnur von einem Schnittblatt. Du legst deine Zeichnung an die drei Knoten. Genau hier ist der Ärmel länger geworden.':'Minna breitet die Blätter aus. Man erkennt deine Hand an dem schiefen ersten Pfeil. Inzwischen hat auch Ruth einen eingezeichnet, der nach links weist.'),
      'Am frühen Abend küsst du Großmutter. Minna legt dir eine Hand auf die Schulter. »Geh rechtzeitig. Den Schlüssel kannst du trotzdem behalten.«'],
    choices:[A('rueckweg','Am selben Abend den Rückweg antreten','rueckkarte')]
  },
  rueckkarte:{
    c:3,map:'return',place:'Friedrichshain · Am Abend',title:'Noch heute zurück',
    text:()=>['Die Besuchszeit auf deinem Schein endet heute. Du gehst rechtzeitig zum für dich vorgesehenen Übergang. Vater wartet in Neukölln.'],
    choices:[A('home','Nach Hause','ende-besuch')]
  },
  bleiben63:{
    c:3,art:'brief',place:'Neukölln · Am Küchentisch des Vaters',title:'Vater rückt dir einen Stuhl hin',
    text:s=>['Du kehrst um. Vater sagt erst gar nichts. Dann holt er das gute Schreibpapier. Den Schein legt ihr beiseite. Morgen gilt er nicht mehr.',
      nachWeg(s,'Vater fügt unter Lottes Gruß einen eigenen Satz für seine Schwester hinzu. Du liest ihm die Zeile vor, damit er hört, wie sein Scherz auf Papier klingt.','Vater möchte Schönschrift über die Zeichnung setzen. Du erzählst ihm, warum Minna die Blätter damals auseinandergeschnitten hat. Er rückt die Lampe näher und hält dir das Papier fest.')],
    note:s=>({label:'Weihnachtsbrief aus Neukölln',text:'Liebe Minna, liebe Großmutter, heute sitze ich bei Vater. '+(s.route==='menschen'?'Lottes Gruß lege ich euch bei.':'Euer nächstes Blatt passt genau in diesen Umschlag.')+' Eure '+s.name}),
    choices:[A('umschlag','Den Weihnachtsbrief zukleben','ende-brief')]
  },
  'ende-besuch':{
    c:3,end:true,art:'umschlag',place:'Neukölln · Weihnachtsabend',title:s=>nachWeg(s,'Zwei Stimmen für Lotte','Zwei Sätze Schnittblätter'),
    text:s=>[nachWeg(s,'Wieder zu Hause schreibst du auf, wie Ruth den Gruß beantwortet hat. Als Lotte das nächste Mal die Klappe am Kiosk hochschiebt, kannst du ihr erzählen, wie Ruth dabei geschaut hat.',
      'Die Originale liegen wieder bei Minna. Du hast am Küchentisch gesehen, was die Nachbarinnen daran geändert haben. Auf deinem eigenen Blatt setzt du das erste Zeichen für die nächste Änderung.'),
      spaetereSpur(s),'Der Schlüssel hängt noch am blauen Garn. Für die Wohnung passt er. Wann es wieder einen Besuch geben wird, wisst ihr an diesem Abend nicht.']
  },
  'ende-brief':{
    c:3,end:true,art:'brief',place:'Neukölln · Weihnachtsabend',title:s=>nachWeg(s,'Vier Handschriften an einem Tisch','Ein Schnitt passt in einen Umschlag'),
    text:s=>[nachWeg(s,'Du hast Ruth heute nicht gesehen. Auf demselben Bogen stehen jetzt Lottes Gruß, Vaters Scherz und dein Name. In Gedanken lässt du unten schon Platz für Minnas Handschrift.',
      'Die Zeichnung geht mit der Post. Minna entscheidet drüben, welcher Schnitt als Nächstes gebraucht wird. Auf der freien Ecke hast du '+Zeichen(s)+' eingezeichnet. Mehr brauchst du ihr inzwischen nicht zu erklären.'),
      spaetereSpur(s),'Vater dreht den Schlüssel auf dem Tisch. »Die dritte Stufe«, sagt er. »Knarrt die noch?« Diesmal kennst du die Antwort nicht.']
  }
};
