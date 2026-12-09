import type { DistrictPage } from "@/data/essen-districts";

export const DUESSELDORF_DISTRICTS: DistrictPage[] = [
  {
    slug: "oberkassel",
    name: "Oberkassel",
    plz: ["40545", "40547", "40549"],
    title: "Kellersanierung Düsseldorf-Oberkassel | Keller abdichten",
    metaDescription: "Kellersanierung in Düsseldorf-Oberkassel: Innenabdichtung gegen drückendes Grundwasser am Rhein, Horizontalsperre für Altbauten. Messung kostenlos.",
    h1: "Kellersanierung in Düsseldorf-Oberkassel",
    lede: "Oberkassel liegt in der Rheinschleife, wenige hundert Meter vom Strom. Steigt der Rhein, steigt das Grundwasser unter den Altbauten mit. Wir dichten Keller und Souterrains von innen gegen drückendes Wasser ab.",
    geo: { lat: 51.231, lng: 6.749 },
    around: ["Niederkassel", "Lörick", "Heerdt"],
    factors: [
      { name: "Der Rhein vor der Tür", text: "Kies und Sand leiten das Flusswasser unter dem Deich hindurch. Das Grundwasser folgt dem Pegel mit wenigen Tagen Verzögerung." },
      { name: "Altbauten um 1900", text: "Stadthäuser mit Ziegelkellern, die nie gegen drückendes Wasser gebaut wurden." },
      { name: "Genutzte Souterrains", text: "Praxen, Büros, Wohnräume und Weinkeller im Untergeschoss, in denen Feuchte teure Schäden verursacht." },
    ],
    sections: [
      {
        heading: "Wohnen in der Rheinschleife",
        paragraphs: [
          "Oberkassel kam 1909 zu Düsseldorf und wurde in den Jahren um die Jahrhundertwende planmäßig bebaut. Die Straßenzüge mit ihren Jugendstilfassaden sind weitgehend erhalten und gehören zu den begehrtesten Lagen der Stadt. Der Rhein umfließt den Stadtteil an drei Seiten.",
          "Das prägt die Keller. Der Untergrund besteht aus Kies und Sand, durch die das Wasser fast ungehindert fließt. Führt der Rhein Hochwasser, drückt es unter dem Deich hindurch ins Hinterland. Der Grundwasserspiegel steigt dann innerhalb von Tagen um Meter, und er bleibt oben, solange der Pegel hoch steht.",
        ],
      },
      {
        heading: "Wasser von unten: was dagegen hilft",
        paragraphs: [
          "Ein Keller in Oberkassel wird deshalb nicht in erster Linie von der Seite nass, sondern von unten. Das Wasser tritt am Übergang zwischen Wand und Boden aus, durch Risse im Estrich und an Rohrdurchführungen. Oft geschieht das erst, wenn der Pegel schon wieder fällt, weil das Grundwasser verzögert reagiert.",
          "Eine Horizontalsperre richtet dagegen nichts aus. Nötig ist eine Abdichtung, die Wand und Boden als geschlossene Fläche erfasst: mehrlagige mineralische Dichtungsschlämme, Hohlkehle am Wandfuß, verpresste Risse und Durchführungen. Wie hoch die Abdichtung reichen muss, legen wir nach der Messung und nach den bekannten Wasserständen fest.",
          "Was wir offen sagen: Bei extremem Hochwasser entsteht unter der Bodenplatte ein Druck, den ein alter Kellerboden nicht aufnehmen kann. Ob Ihr Keller dafür ausgelegt werden kann, klären wir im Einzelfall.",
        ],
      },
      {
        heading: "Souterrain als Praxis oder Wohnraum",
        paragraphs: [
          "Viele Untergeschosse in Oberkassel sind hochwertig ausgebaut. Dort kommt zur Feuchte von außen das Kondensat: Die Wand ist kalt, die Raumluft warm, und hinter Möbeln und Verkleidungen schlägt sich Wasser nieder.",
          "Nach der Abdichtung bauen wir die Wand mineralisch auf, mit Sanierputz oder Klimaplatten, die Feuchte aus der Luft aufnehmen und wieder abgeben. Vorsatzschalen mit Hohlraum empfehlen wir im Souterrain nicht, weil dahinter Schimmel entsteht.",
        ],
      },
    ],
    faqs: [
      { q: "Mein Keller in Oberkassel wird erst feucht, wenn das Hochwasser schon zurückgeht. Warum?", a: "Das Grundwasser folgt dem Rheinpegel mit Verzögerung. Es erreicht seinen Höchststand oft Tage nach dem Fluss. Das ist ein typisches Zeichen für drückendes Grundwasser." },
      { q: "Hält eine Innenabdichtung bei Rheinhochwasser?", a: "Gegen Grundwasser, das gegen Wand und Wandfuß drückt, ja. Bei sehr hohen Wasserständen kommt es zusätzlich auf die Bodenplatte an. Das beurteilen wir vor Ort und sagen Ihnen ehrlich, was erreichbar ist." },
      { q: "Arbeiten Sie auch in Niederkassel, Lörick und Heerdt?", a: "Ja, im gesamten linksrheinischen Düsseldorf. Die Feuchtemessung ist kostenlos, einen Termin gibt es in der Regel innerhalb von 24 bis 48 Stunden." },
    ],
    nearby: ["pempelfort", "benrath", "gerresheim"],
  },
  {
    slug: "pempelfort",
    name: "Pempelfort",
    plz: ["40477", "40479"],
    title: "Kellersanierung Düsseldorf-Pempelfort | Keller abdichten",
    metaDescription: "Kellersanierung in Düsseldorf-Pempelfort und Derendorf: Horizontalsperre und Sanierputz für Altbaukeller, Schimmelsanierung im Souterrain. Messung kostenlos.",
    h1: "Kellersanierung in Düsseldorf-Pempelfort",
    lede: "Pempelfort ist dichtes Düsseldorfer Altbaugebiet nördlich des Hofgartens. In den Kellern der Gründerzeithäuser steigt die Feuchte im Ziegel auf, und Souterrains werden als Wohnung oder Laden genutzt. Wir sanieren von innen.",
    geo: { lat: 51.238, lng: 6.783 },
    around: ["Derendorf", "Golzheim", "Düsseltal", "Stadtmitte"],
    factors: [
      { name: "Gründerzeithäuser", text: "Vier- und fünfgeschossige Häuser aus der Zeit um 1900 mit Ziegelkellern ohne wirksame Sperrschicht." },
      { name: "Bewohnte Souterrains", text: "Halb im Boden liegende Wohnungen und Läden. Feuchte und Kondensat zeigen sich hier sofort." },
      { name: "Kein Platz außen", text: "Geschlossene Bebauung, Gehweg und Leitungen direkt an der Fassade. Gearbeitet werden kann nur von innen." },
    ],
    sections: [
      {
        heading: "Altbau in bester Lage",
        paragraphs: [
          "Pempelfort gehört zu den am dichtesten bewohnten Vierteln der Stadt. Zwischen Hofgarten, Nordstraße und den Bahngleisen stehen geschlossene Blöcke aus der Gründerzeit, dazwischen Häuser aus dem Wiederaufbau. Wohnungen sind teuer, und jeder Quadratmeter wird genutzt, auch im Untergeschoss.",
          "Die Keller dieser Häuser sind aus Ziegel gemauert. Eine dauerhafte Sperre gegen Bodenfeuchte gab es beim Bau nicht. Das Wasser steigt im Mauerwerk auf und bringt Salze mit. Am Wandfuß fällt der Putz ab, Farbe hält nicht, und Regale an der Außenwand bekommen Stockflecken.",
        ],
      },
      {
        heading: "Aufsteigende Feuchte dauerhaft stoppen",
        paragraphs: [
          "Wir setzen die Horizontalsperre von innen im Injektionsverfahren. Dazu wird knapp über dem Kellerboden eine Reihe von Löchern gebohrt und ein Wirkstoff eingebracht, der die Poren des Ziegels verschließt. Das Wasser kann danach nicht mehr aufsteigen.",
          "Der alte, salzbelastete Putz wird entfernt und durch einen Sanierputz ersetzt. Bei Häusern mit mehreren Eigentümern erhalten Sie vorab ein Messprotokoll und ein Festpreisangebot je Wand, damit die Gemeinschaft entscheiden kann.",
        ],
      },
      {
        heading: "Souterrainwohnungen: Feuchte oder Kondensat?",
        paragraphs: [
          "In Pempelfort und Derendorf sind viele Souterrains vermietet. Mieter klagen über Schimmel in den Ecken und hinter dem Schrank. Die Ursache ist nicht immer die Wand. Ein Raum, der halb im Boden liegt, hat kalte Außenwände; wird wenig geheizt und viel gekocht oder Wäsche getrocknet, entsteht Kondensat.",
          "Wir messen beides: die Feuchte im Mauerwerk und Temperatur und Luftfeuchte im Raum. Ist die Wand nass, wird sie abgedichtet. Ist sie nur kalt, helfen Klimaplatten, die die Oberfläche wärmer machen und Feuchte puffern. Vermieter erhalten das Ergebnis schriftlich.",
        ],
      },
    ],
    faqs: [
      { q: "In meiner Souterrainwohnung in Pempelfort schimmelt es. Muss die Wand abgedichtet werden?", a: "Nur, wenn sie wirklich nass ist. Oft ist Kondensat die Ursache. Die kostenlose Messung zeigt, was vorliegt, und danach entscheidet sich, ob eine Abdichtung oder Klimaplatten sinnvoll sind." },
      { q: "Kann während der Arbeiten weiter im Haus gewohnt werden?", a: "Ja. Die Arbeiten betreffen nur den Keller oder das Souterrain. In bewohnten Souterrains stimmen wir die Termine mit Mietern und Eigentümern ab." },
      { q: "Arbeiten Sie auch in Derendorf, Golzheim und Düsseltal?", a: "Ja, im gesamten Düsseldorfer Norden und in der Innenstadt. Die Feuchtemessung ist kostenlos und unverbindlich." },
    ],
    nearby: ["oberkassel", "gerresheim", "benrath"],
  },
  {
    slug: "gerresheim",
    name: "Gerresheim",
    plz: ["40625"],
    title: "Kellersanierung Düsseldorf-Gerresheim | Keller abdichten",
    metaDescription: "Kellersanierung in Düsseldorf-Gerresheim: Innenabdichtung gegen Hangwasser, Horizontalsperre für Altbauten und Arbeiterhäuser. Feuchtemessung kostenlos.",
    h1: "Kellersanierung in Düsseldorf-Gerresheim",
    lede: "Gerresheim liegt am Fuß der Hügel im Düsseldorfer Osten. Vom alten Stadtkern bis zu den Wohnstraßen am Hang kommt Wasser hier nicht vom Rhein, sondern aus dem Berg. Wir dichten die betroffenen Kellerwände von innen ab.",
    geo: { lat: 51.236, lng: 6.864 },
    around: ["Grafenberg", "Ludenberg", "Hubbelrath", "Vennhausen", "Flingern"],
    factors: [
      { name: "Hanglage", text: "Die Grundstücke steigen zum Grafenberger und Gerresheimer Wald an. Sickerwasser drückt gegen die bergseitige Wand." },
      { name: "Lehm und Löss", text: "Anders als am Rhein liegt hier bindiger Boden, in dem sich Wasser staut statt abzufließen." },
      { name: "Alter Kern und Arbeiterhäuser", text: "Sehr alte Häuser rund um die Basilika und Siedlungshäuser der Glashütte, alle ohne Sperrschicht im Mauerwerk." },
    ],
    sections: [
      {
        heading: "Ein Stadtteil mit eigener Geschichte",
        paragraphs: [
          "Gerresheim ist viel älter als sein Platz im Stadtgebiet vermuten lässt. Der Ort entstand um ein Stift, hatte Stadtrechte und kam erst 1909 zu Düsseldorf. Rund um die Basilika stehen Häuser, deren Keller mehrere hundert Jahre alt sind. Im Süden baute die Glashütte Wohnhäuser für ihre Arbeiter, und an den Hängen kamen im 20. Jahrhundert Einfamilienhäuser dazu.",
          "So verschieden die Häuser sind, das Wasser kommt überall aus derselben Richtung: von oben, aus dem Hang. Die Hügel im Osten der Stadt bestehen aus Lehm, Löss und Sand in Schichten. Regen versickert, trifft auf eine dichte Schicht und läuft seitlich talwärts, bis er auf eine Kellerwand stößt.",
        ],
      },
      {
        heading: "Hangwasser gezielt abdichten",
        paragraphs: [
          "Das Schadensbild ist eindeutig. Die Wand zum Hang ist feucht bis nass, oft mit dunklen Flecken, die nach Regen größer werden. Die Wand zur Talseite ist trocken. Eine Sanierung des ganzen Kellers wäre hier übertrieben.",
          "Wir messen jede Wand und dichten nur die ab, die Wasser bekommt: mehrlagige mineralische Dichtungsschlämme auf der Innenseite, Hohlkehle am Übergang zum Boden, Verpressung an Stellen, an denen Wasser austritt. Am Hang ist das der wirtschaftliche Weg, weil eine Aufgrabung Stützmauern, Treppen und Terrassen treffen würde.",
        ],
      },
      {
        heading: "Sehr alte Keller behutsam sanieren",
        paragraphs: [
          "Im historischen Kern finden wir Keller aus Bruchstein und alten Ziegeln mit Kalkmörtel, manche mit Gewölbe. Solches Mauerwerk braucht mineralische Materialien, die Feuchte durchlassen und sich mit dem alten Mörtel vertragen. Zementputze und Kunststoffbeschichtungen schaden ihm.",
          "Vor dem Angebot prüfen wir den Aufbau der Wand. Bei Häusern unter Denkmalschutz erhalten Sie von uns eine technische Beschreibung der geplanten Arbeiten, die Sie der Behörde vorlegen können.",
        ],
      },
    ],
    faqs: [
      { q: "Kommt das Wasser in Gerresheim vom Rhein?", a: "Nein, der Rhein ist zu weit entfernt. In Gerresheim ist es fast immer Sickerwasser aus dem Hang oder aufsteigende Feuchte im alten Mauerwerk. Welche Ursache vorliegt, zeigt die Messung." },
      { q: "Mein Gewölbekeller ist feucht. Muss er ganz trocken werden?", a: "Nicht unbedingt. Ein Gewölbekeller als Lager darf eine gewisse Feuchte haben. Wir besprechen mit Ihnen, wie der Raum genutzt werden soll, und sanieren nur so weit, wie es dafür nötig ist." },
      { q: "Arbeiten Sie auch in Grafenberg, Ludenberg und Vennhausen?", a: "Ja, im gesamten Düsseldorfer Osten. Die Feuchtemessung ist kostenlos, das Angebot danach ein Festpreis." },
    ],
    nearby: ["pempelfort", "benrath", "oberkassel"],
  },
  {
    slug: "benrath",
    name: "Benrath",
    plz: ["40597"],
    title: "Kellersanierung Düsseldorf-Benrath | Keller abdichten",
    metaDescription: "Kellersanierung in Düsseldorf-Benrath und Urdenbach: Innenabdichtung gegen Grundwasser am Rhein, Horizontalsperre, Schimmelsanierung. Messung kostenlos.",
    h1: "Kellersanierung in Düsseldorf-Benrath",
    lede: "Benrath im Düsseldorfer Süden liegt nah am Rhein und an seinen alten Armen. Villen, Altbauten und Siedlungshäuser haben Keller, in denen das Grundwasser bei hohem Pegel bis an den Boden steigt. Wir dichten von innen ab.",
    geo: { lat: 51.162, lng: 6.871 },
    around: ["Urdenbach", "Garath", "Hassels", "Reisholz", "Holthausen"],
    factors: [
      { name: "Rheinnähe", text: "Der Strom und die Urdenbacher Kämpe liegen wenige hundert Meter entfernt. Das Grundwasser steigt mit dem Pegel." },
      { name: "Villen und Altbauten", text: "Häuser aus der Zeit um 1900 mit großen Ziegelkellern, ohne Sperrschicht und ohne Abdichtung gegen Druckwasser." },
      { name: "Siedlungen der Nachkriegszeit", text: "In Garath und Hassels Reihen- und Mehrfamilienhäuser mit gealterten Bitumenabdichtungen." },
    ],
    sections: [
      {
        heading: "Zwischen Schloss und Rhein",
        paragraphs: [
          "Benrath kam 1929 zu Düsseldorf und ist bis heute ein eigener Ort mit Schloss, Park, Fußgängerzone und Bahnhof. Um das Zentrum stehen Villen und Stadthäuser aus der Zeit, als die Industrie im Süden der Stadt wuchs. Richtung Urdenbach wird es dörflich, Richtung Garath und Hassels beginnen die Siedlungen der 1950er und 1960er Jahre.",
          "Der Rhein fließt in einem weiten Bogen am Ort vorbei. Die Urdenbacher Kämpe, eine der letzten Auen am Niederrhein, wird bei Hochwasser planmäßig überflutet. Der Boden besteht aus Kies und Sand. Das Grundwasser steht in normalen Zeiten einige Meter tief und steigt bei Hochwasser rasch an.",
        ],
      },
      {
        heading: "Zwei Ursachen, zwei Verfahren",
        paragraphs: [
          "In den Altbauten treffen wir meist auf aufsteigende Feuchte. Der Ziegel steht ohne Sperre im Boden und zieht ständig etwas Wasser. Das zeigt sich als feuchter Wandfuß mit Salzrändern, unabhängig vom Rheinpegel. Dagegen setzen wir eine Horizontalsperre im Injektionsverfahren.",
          "Kommt bei Hochwasser zusätzlich Wasser am Übergang von Wand und Boden, ist das Grundwasserdruck. Dann braucht der Keller eine Innenabdichtung mit Dichtungsschlämme und Hohlkehle. In Rheinnähe kombinieren wir oft beides. Welche Wände was brauchen, steht nach der Messung im Angebot.",
        ],
      },
      {
        heading: "Garath und Hassels: Keller der Siedlungshäuser",
        paragraphs: [
          "Die Siedlungen im Süden wurden in kurzer Zeit für viele Menschen gebaut. Die Keller haben Betonwände, die außen mit Bitumen gestrichen wurden. Nach sechzig Jahren im Erdreich ist dieser Schutz spröde. Feuchte dringt am Wandfuß und an den Fugen ein, und in den Mieterkellern riecht es muffig.",
          "Wir dichten die Fugen und die betroffenen Flächen von innen ab. Für Wohnungsunternehmen und Eigentümergemeinschaften arbeiten wir hausweise und liefern für jedes Haus ein eigenes Messprotokoll.",
        ],
      },
    ],
    faqs: [
      { q: "Mein Keller in Benrath ist immer leicht feucht, bei Hochwasser deutlich mehr. Was bedeutet das?", a: "Wahrscheinlich liegen zwei Ursachen vor: dauerhaft aufsteigende Feuchte im Mauerwerk und zeitweise drückendes Grundwasser. Wir messen beides und kombinieren Horizontalsperre und Innenabdichtung dort, wo es nötig ist." },
      { q: "Ist eine Kellersanierung in einer alten Villa von innen möglich?", a: "Ja. Gerade bei großen Altbauten mit Terrassen und altem Baumbestand ist die Sanierung von innen der schonende Weg, weil außen nichts aufgegraben wird." },
      { q: "Arbeiten Sie auch in Urdenbach, Garath und Hassels?", a: "Ja, im gesamten Düsseldorfer Süden. Die Feuchtemessung ist kostenlos, einen Termin gibt es in der Regel innerhalb von 24 bis 48 Stunden." },
    ],
    nearby: ["oberkassel", "pempelfort", "gerresheim"],
  },
];
