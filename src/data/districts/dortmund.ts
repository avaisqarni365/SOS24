import type { DistrictPage } from "@/data/essen-districts";

export const DORTMUND_DISTRICTS: DistrictPage[] = [
  {
    slug: "kreuzviertel",
    name: "Kreuzviertel",
    plz: ["44137", "44139"],
    title: "Kellersanierung Dortmund-Kreuzviertel | Keller abdichten",
    metaDescription: "Kellersanierung im Dortmunder Kreuzviertel: Horizontalsperre und Sanierputz für Gründerzeitkeller, von innen und ohne Aufgraben. Messung kostenlos.",
    h1: "Kellersanierung im Dortmunder Kreuzviertel",
    lede: "Das Kreuzviertel ist Dortmunds beliebtestes Altbauviertel. Hinter den Fassaden aus der Zeit um 1900 liegen Ziegelkeller, in denen die Feuchte aufsteigt. Wir legen sie von innen trocken, ohne Gehweg und Vorgarten anzufassen.",
    geo: { lat: 51.503, lng: 7.452 },
    around: ["Innenstadt-West", "Klinikviertel", "Saarlandstraßenviertel", "Südweststadt"],
    factors: [
      { name: "Gründerzeit und Jugendstil", text: "Vollziegelkeller aus der Zeit um 1900. Die ursprüngliche Sperrschicht ist brüchig oder fehlt." },
      { name: "Salze im Mauerwerk", text: "Über hundert Jahre aufsteigende Feuchte haben Salze in die Wand gebracht, die jeden dichten Anstrich absprengen." },
      { name: "Geschlossene Blockränder", text: "Die Häuser stehen direkt am Gehweg und teilen sich die Seitenwände. Eine Aufgrabung ist praktisch ausgeschlossen." },
    ],
    sections: [
      {
        heading: "Schöne Fassaden, feuchte Keller",
        paragraphs: [
          "Das Kreuzviertel südwestlich der Innenstadt wurde um 1900 für Beamte und Angestellte gebaut und ist weitgehend erhalten geblieben. Die Wohnungen sind gefragt, viele Häuser wurden in Eigentumswohnungen aufgeteilt und oben aufwendig saniert.",
          "Im Keller ist die Zeit oft stehen geblieben. Die Wände sind aus Ziegel, der Putz ist bis in Kniehöhe abgefallen, und an der Oberfläche stehen weiße Salzkrusten. Ursache ist aufsteigende Feuchte: Das Mauerwerk steht ohne wirksame Sperre im feuchten Boden und saugt das Wasser nach oben.",
        ],
      },
      {
        heading: "Sanierung in der Eigentümergemeinschaft",
        paragraphs: [
          "In einem Haus mit acht oder zehn Eigentümern ist der Keller Gemeinschaftseigentum. Eine Sanierung muss in der Versammlung beschlossen werden, und dafür braucht es mehr als den Satz „der Keller ist feucht“. Wir messen die Feuchte jeder Wand in mehreren Höhen und die Salzbelastung und geben Ihnen die Werte schriftlich.",
          "Das Angebot nennt jede Wand einzeln, mit Verfahren und Festpreis. So kann die Gemeinschaft entscheiden, ob alles auf einmal oder in Abschnitten saniert wird. Auf Wunsch erläutern wir das Ergebnis der Verwaltung oder dem Beirat.",
        ],
      },
      {
        heading: "So wird der Altbaukeller trocken",
        paragraphs: [
          "Die Horizontalsperre wird von innen eingebracht. In eine Lochreihe knapp über dem Boden injizieren wir einen Wirkstoff, der sich im Mauerwerk verteilt und die Poren gegen Wasser verschließt. Bei dicken Wänden wird von beiden Seiten oder in zwei Reihen gebohrt.",
          "Anschließend entfernen wir den alten Putz bis über die Salzgrenze und bringen einen Sanierputz auf. Wo Kellerräume als Fahrradkeller, Werkstatt oder Lager dienen sollen, prüfen wir zusätzlich das Raumklima. Die Arbeiten sind laut, aber kurz; je Wand rechnen wir mit ein bis zwei Tagen.",
        ],
      },
    ],
    faqs: [
      { q: "Wer bezahlt die Kellersanierung in einem Haus mit Eigentumswohnungen?", a: "Kellerwände gehören in der Regel zum Gemeinschaftseigentum, die Kosten trägt also die Gemeinschaft nach ihrem Verteilungsschlüssel. Genaues regelt Ihre Teilungserklärung. Wir liefern Messprotokoll und Festpreisangebot als Grundlage für den Beschluss." },
      { q: "Lässt sich ein Altbaukeller im Kreuzviertel als Hobbyraum nutzen?", a: "Oft ja, wenn die Ursache der Feuchte beseitigt ist. Nach Horizontalsperre und Sanierputz ist die Wand trocken; für beheizte Räume empfehlen wir je nach Messung zusätzlich Klimaplatten." },
      { q: "Wie schnell bekommen wir in Dortmund einen Termin?", a: "Die kostenlose Feuchtemessung findet in der Regel innerhalb von 24 bis 48 Stunden statt." },
    ],
    nearby: ["hoerde", "aplerbeck", "eving"],
  },
  {
    slug: "hoerde",
    name: "Hörde",
    plz: ["44263"],
    title: "Kellersanierung Dortmund-Hörde | Keller abdichten",
    metaDescription: "Kellersanierung in Dortmund-Hörde: Innenabdichtung gegen Sickerwasser am Hang und an der Emscher, Horizontalsperre für Altbauten. Messung kostenlos.",
    h1: "Kellersanierung in Dortmund-Hörde",
    lede: "Hörde hat sich vom Stahlstandort zum Wohnort am Phoenix-See gewandelt. Die alten Häuser rund um den Ortskern sind geblieben, mit Ziegelkellern am Hang und in der Niederung der Emscher. Wir dichten sie von innen ab.",
    geo: { lat: 51.489, lng: 7.502 },
    around: ["Phoenix-See", "Schüren", "Berghofen", "Benninghofen", "Wellinghofen"],
    factors: [
      { name: "Hang und Niederung", text: "Der Ort liegt im Tal der Emscher, die Wohnstraßen ziehen sich die Hänge hinauf. Oben drückt Sickerwasser, unten steht das Grundwasser hoch." },
      { name: "Altbauten der Stahlzeit", text: "Arbeiter- und Bürgerhäuser aus der Zeit vor 1914 mit Kellern ohne Sperrschicht." },
      { name: "Höhere Ansprüche", text: "Seit dem Umbau des Stadtteils werden viele Häuser modernisiert, und der Keller soll mitgenutzt werden." },
    ],
    sections: [
      {
        heading: "Eine alte Stadt im Emschertal",
        paragraphs: [
          "Hörde war bis 1928 eine eigene Stadt mit Burg, Marktplatz und großem Hüttenwerk. Wo früher Stahl gekocht wurde, liegt seit 2011 der Phoenix-See. Um den See herum ist neu gebaut worden, aber der größere Teil von Hörde besteht weiter aus Häusern, die hundert Jahre und älter sind.",
          "Diese Häuser stehen im Tal und an den Hängen zu Berghofen und Wellinghofen. Ihre Keller sind aus Ziegel, manche aus Bruchstein, und wurden ohne dauerhafte Abdichtung gebaut. Was beim Bau niemanden störte, fällt heute auf, weil die Häuser saniert und die Keller gebraucht werden.",
        ],
      },
      {
        heading: "Sickerwasser am Hang",
        paragraphs: [
          "An den Hängen sickert Regen im Boden talwärts und staut sich an der Kellerwand, die zum Berg zeigt. Sie ist nach nassen Tagen sichtbar feuchter als die übrigen Wände. Der Lehm im Dortmunder Süden hält das Wasser zusätzlich fest.",
          "Wir dichten die betroffene Wand von innen mit mehrlagiger mineralischer Dichtungsschlämme ab und formen am Wandfuß eine Hohlkehle. Die trockenen Wände bleiben unberührt. Eine Aufgrabung am Hang mit Stützmauern und Treppen wäre ein Vielfaches an Aufwand.",
        ],
      },
      {
        heading: "Niederung und aufsteigende Feuchte",
        paragraphs: [
          "Im Tal liegt das Grundwasser höher. Die Feuchte kommt dort von unten in das Mauerwerk und steigt in den Ziegeln auf. Typisch sind ein gleichmäßig feuchter Wandfuß an allen Wänden und Salzränder in etwa gleicher Höhe.",
          "Hier ist die Horizontalsperre im Injektionsverfahren der richtige Weg, gefolgt von einem Sanierputz. Wo zusätzlich Wasser am Übergang zum Boden eintritt, kombinieren wir beides mit einer Abdichtung des Wandfußes. Die Messung zeigt, welche Wand welches Verfahren braucht.",
        ],
      },
    ],
    faqs: [
      { q: "Hat der Phoenix-See den Grundwasserstand in Hörde verändert?", a: "Das können wir für Ihr Grundstück nicht pauschal sagen. Entscheidend ist, was an Ihrer Wand ankommt, und das messen wir: Feuchte in mehreren Höhen und am Wandfuß. Danach richtet sich das Verfahren." },
      { q: "Mein Haus am Hang hat nur eine nasse Wand. Muss alles abgedichtet werden?", a: "Nein. Zeigt die Messung, dass nur die bergseitige Wand betroffen ist, dichten wir nur diese ab." },
      { q: "Arbeiten Sie auch in Berghofen, Schüren und Wellinghofen?", a: "Ja, im gesamten Dortmunder Süden. Die Feuchtemessung ist kostenlos, das Angebot danach ein Festpreis." },
    ],
    nearby: ["aplerbeck", "kreuzviertel", "eving"],
  },
  {
    slug: "eving",
    name: "Eving",
    plz: ["44339"],
    title: "Kellersanierung Dortmund-Eving | Risse & Abdichtung",
    metaDescription: "Kellersanierung in Dortmund-Eving: Rissverpressung in Zechenhäusern, Innenabdichtung gegen Wasser im Lehm, Horizontalsperre. Feuchtemessung kostenlos.",
    h1: "Kellersanierung in Dortmund-Eving",
    lede: "Eving ist ein Stadtteil der Zechensiedlungen. Die Häuser stehen auf Gelände, das der Bergbau bewegt hat, und auf Lehm, der das Wasser hält. Wir verpressen Risse und dichten die Keller von innen ab.",
    geo: { lat: 51.553, lng: 7.468 },
    around: ["Lindenhorst", "Brechten", "Kemminghausen", "Holthausen", "Nordstadt"],
    factors: [
      { name: "Zechenkolonien", text: "Siedlungshäuser mit niedrigen Ziegelkellern, gebaut für die Bergleute, ohne Sperrschicht im Mauerwerk." },
      { name: "Bergsenkungen", text: "Der Abbau unter Eving hat Setzungen verursacht. Risse in Wand und Bodenplatte sind die Folge." },
      { name: "Lehm und Mergel", text: "Der Boden im Dortmunder Norden lässt Wasser kaum versickern. Es steht nach Regen lange an der Wand." },
    ],
    sections: [
      {
        heading: "Siedlungen der Bergbauzeit",
        paragraphs: [
          "Eving ist mit der Zeche Minister Stein gewachsen, die bis 1987 förderte. Für die Bergleute entstanden Kolonien mit Doppel- und Reihenhäusern, Gärten und Ställen. Die Alte Kolonie steht heute unter Denkmalschutz. Viele dieser Häuser sind inzwischen Eigentum der Bewohner und werden Stück für Stück modernisiert.",
          "Die Keller sind niedrig und einfach: Ziegelwände direkt auf dem Fundament, ein Estrich oder Ziegelpflaster als Boden. Eine waagerechte Sperre gab es selten. Wer heute Heizung, Waschmaschine und Vorräte dort unterbringt, merkt schnell, dass die Wände feucht sind.",
        ],
      },
      {
        heading: "Risse richtig einschätzen",
        paragraphs: [
          "Unter Eving wurde über ein Jahrhundert Kohle abgebaut. Das Gelände ist dabei ungleichmäßig nachgesackt. In den Kellern sieht man die Spuren: treppenförmige Risse in den Fugen der Ziegel, senkrechte Risse an den Ecken, Brüche im Boden.",
          "Wir prüfen, ob ein Riss feucht ist und ob er sich noch bewegt. Wasserführende Risse verpressen wir mit einem elastischen Harz. Bei denkmalgeschützten Häusern arbeiten wir von innen und mit mineralischen Materialien, sodass die Fassade unverändert bleibt. Wenn Sie einen Bergschaden melden möchten, erhalten Sie von uns eine Dokumentation der Risse.",
        ],
      },
      {
        heading: "Wasser, das im Lehm stehen bleibt",
        paragraphs: [
          "Der Boden im Norden von Dortmund ist schwer und lehmig. Regenwasser läuft nicht ab, sondern sammelt sich in der aufgelockerten Erde rund um das Haus. Nach einem nassen Herbst drückt es wochenlang gegen die Kellerwand.",
          "Dagegen hilft eine Innenabdichtung der betroffenen Wände mit Dichtungsschlämme und Hohlkehle. Steigt zusätzlich Feuchte im Mauerwerk auf, kommt die Horizontalsperre dazu. Beides lässt sich in einem Zug ausführen; die Messung legt fest, an welchen Wänden.",
        ],
      },
    ],
    faqs: [
      { q: "Darf ich an einem denkmalgeschützten Zechenhaus den Keller sanieren?", a: "In der Regel ja, weil von innen gearbeitet wird und das Äußere unverändert bleibt. Ob eine Erlaubnis nötig ist, klären Sie als Eigentümer mit der Denkmalbehörde; die technische Beschreibung bekommen Sie von uns." },
      { q: "Sind die Risse in meinem Keller in Eving gefährlich?", a: "Meist nicht für die Standsicherheit, aber sie lassen Wasser ein. Wir prüfen Breite, Verlauf und Feuchte. Bei Rissen, die sich deutlich bewegen, empfehlen wir offen eine statische Prüfung." },
      { q: "Arbeiten Sie auch in Brechten und Lindenhorst?", a: "Ja, im gesamten Dortmunder Norden. Die Feuchtemessung ist kostenlos und unverbindlich." },
    ],
    nearby: ["kreuzviertel", "hoerde", "aplerbeck"],
  },
  {
    slug: "aplerbeck",
    name: "Aplerbeck",
    plz: ["44287"],
    title: "Kellersanierung Dortmund-Aplerbeck | Keller abdichten",
    metaDescription: "Kellersanierung in Dortmund-Aplerbeck: Innenabdichtung für Einfamilienhäuser, Schimmelsanierung im Hobbykeller, Horizontalsperre. Messung kostenlos.",
    h1: "Kellersanierung in Dortmund-Aplerbeck",
    lede: "Aplerbeck im Dortmunder Südosten ist ein Stadtteil der Einfamilienhäuser, mit einem alten Ortskern an der Emscher. Wir dichten Keller von innen ab, die als Hobbyraum und Lager genutzt werden und nach Regen feucht sind.",
    geo: { lat: 51.492, lng: 7.559 },
    around: ["Berghofen", "Schüren", "Sölde", "Sölderholz"],
    factors: [
      { name: "Einfamilienhäuser ab 1950", text: "Betonkeller mit gealtertem Bitumenanstrich. Undicht sind vor allem die Fuge am Wandfuß und die Lichtschächte." },
      { name: "Die Emscher im Ortskern", text: "In der Niederung liegt das Grundwasser höher; nach Starkregen steigt es schnell." },
      { name: "Lehmiger Boden am Hang", text: "Zum Ardey hin steigen die Grundstücke an. Wasser staut sich an der bergseitigen Wand." },
    ],
    sections: [
      {
        heading: "Wohnen im Dortmunder Südosten",
        paragraphs: [
          "Aplerbeck gehört seit 1929 zu Dortmund. Um den alten Kern mit dem Wasserschloss Haus Rodenberg sind seit den 1950er Jahren große Wohngebiete entstanden, überwiegend mit Einfamilien-, Doppel- und Reihenhäusern. Der Stadtteil reicht vom Tal der Emscher bis an die Höhen von Sölderholz.",
          "Fast alle diese Häuser haben einen Keller, und fast alle Eigentümer nutzen ihn: Werkraum, Fitness, Partykeller, Büro. Dafür war er beim Bau nicht gedacht. Die Abdichtung bestand aus einem Anstrich auf der Außenseite, der nach Jahrzehnten im Boden nicht mehr dicht ist.",
        ],
      },
      {
        heading: "Die typischen undichten Stellen",
        paragraphs: [
          "Bei Betonkellern kommt das Wasser selten durch die Wandfläche. Es kommt an den Übergängen: zwischen Bodenplatte und Wand, an den Arbeitsfugen im Beton, an Rohrdurchführungen, an schlecht entwässerten Lichtschächten. Nach Starkregen zeigt sich dort ein nasser Rand oder ein Rinnsal.",
          "Wir finden diese Stellen mit der Messung und dichten sie gezielt von innen ab. Fugen und Risse werden verpresst, der Wandfuß erhält eine Hohlkehle und eine mineralische Abdichtung. Die Einfahrt, die Terrasse und der Garten bleiben, wie sie sind.",
        ],
      },
      {
        heading: "Feuchte hinter Verkleidungen",
        paragraphs: [
          "Viele Hobbykeller sind mit Holz, Gipskarton oder Styroportapete verkleidet. Das sieht wohnlich aus, verdeckt aber die Wand. Dahinter sammelt sich Feuchte, und Schimmel wächst unbemerkt. Erst der Geruch verrät ihn.",
          "Bei Verdacht messen wir durch kleine Öffnungen hinter der Verkleidung. Ist die Wand nass, wird sie freigelegt, der Befall sporensicher entfernt, die Ursache beseitigt und die Oberfläche mineralisch neu aufgebaut. Ist nur die Luft zu feucht, genügen oft Klimaplatten und eine bessere Lüftung.",
        ],
      },
    ],
    faqs: [
      { q: "Nach Starkregen ist mein Keller in Aplerbeck an einer Stelle nass. Was ist die Ursache?", a: "Meist eine undichte Fuge, eine Rohrdurchführung oder ein Lichtschacht. Wir messen und prüfen die Stelle vor Ort. Einzelne Leckstellen lassen sich gezielt verpressen, ohne den ganzen Keller abzudichten." },
      { q: "Kann die Holzverkleidung im Hobbykeller bleiben?", a: "Nur, wenn die Wand dahinter trocken ist. Das prüfen wir durch kleine Öffnungen. Ist die Wand feucht, muss die Verkleidung an dieser Wand entfernt werden." },
      { q: "Arbeiten Sie auch in Sölde und Berghofen?", a: "Ja, im gesamten Dortmunder Südosten. Die Feuchtemessung ist kostenlos, einen Termin gibt es in der Regel innerhalb von 24 bis 48 Stunden." },
    ],
    nearby: ["hoerde", "kreuzviertel", "eving"],
  },
];
