import type { DistrictPage } from "@/data/essen-districts";

export const DUISBURG_DISTRICTS: DistrictPage[] = [
  {
    slug: "hamborn",
    name: "Hamborn",
    plz: ["47166", "47167", "47169"],
    title: "Kellersanierung Duisburg-Hamborn | Keller abdichten",
    metaDescription: "Kellersanierung in Duisburg-Hamborn und Marxloh: Horizontalsperre für Arbeiterhäuser, Rissverpressung nach Bergsenkungen. Feuchtemessung kostenlos.",
    h1: "Kellersanierung in Duisburg-Hamborn",
    lede: "Hamborn ist mit Zechen und Hütten groß geworden. Die Arbeiter- und Bürgerhäuser aus dieser Zeit haben Ziegelkeller ohne Sperrschicht, und der Bergbau hat Risse hinterlassen. Wir sanieren von innen.",
    geo: { lat: 51.492, lng: 6.763 },
    around: ["Marxloh", "Obermarxloh", "Neumühl", "Röttgersbach", "Alt-Hamborn"],
    factors: [
      { name: "Häuser der Industriezeit", text: "Zwischen 1890 und 1930 schnell und in großer Zahl gebaut, mit Ziegelkellern ohne dauerhafte Sperre gegen Bodenfeuchte." },
      { name: "Bergsenkungen", text: "Unter Hamborn wurde Kohle abgebaut. Das Gelände hat sich gesenkt, Wände und Bodenplatten sind gerissen." },
      { name: "Hoher Wasserstand", text: "In abgesenkten Lagen nahe Rhein und Emscher liegt das Grundwasser dicht unter der Kellersohle." },
    ],
    sections: [
      {
        heading: "Vom Dorf zur Großstadt in dreißig Jahren",
        paragraphs: [
          "Hamborn wuchs um 1900 in wenigen Jahrzehnten vom Dorf zur Großstadt und kam 1929 zu Duisburg. Für die Belegschaften der Zechen und Hüttenwerke wurden ganze Viertel hochgezogen: Mietshäuser in geschlossenen Zeilen, Kolonien mit Siedlungshäusern, dazwischen die Häuser der Kaufleute und Beamten.",
          "Gebaut wurde solide, aber ohne viel Aufwand im Keller. Die Wände sind aus Ziegel, die Sperre gegen aufsteigende Feuchte bestand aus Teerpappe oder fehlte. Nach hundert Jahren steigt die Feuchte im Mauerwerk auf, und die Salze aus dem Boden haben sich in der Wand angesammelt.",
        ],
      },
      {
        heading: "Aufsteigende Feuchte im Mietshaus",
        paragraphs: [
          "In den Mietshäusern von Alt-Hamborn und Marxloh liegen im Keller Mieterabteile und Waschküchen. Feuchte Wände lassen dort Kartons und Möbel schimmeln, und die Luft im Treppenhaus riecht muffig. Die Häuser stehen Wand an Wand, vor der Tür liegt der Gehweg. Von außen kommt man an die Kellerwand nicht heran.",
          "Wir bringen die Horizontalsperre deshalb von innen ein: Bohrlöcher knapp über dem Boden, in die ein Wirkstoff injiziert wird, der die Poren des Ziegels verschließt. Danach wird der salzbelastete Putz entfernt und durch Sanierputz ersetzt. In bewohnten Häusern arbeiten wir Abschnitt für Abschnitt, damit die Abteile nutzbar bleiben.",
        ],
      },
      {
        heading: "Risse und Wasser von unten",
        paragraphs: [
          "Der Bergbau hat das Gelände im Duisburger Norden um mehrere Meter abgesenkt. Wo ein Haus ungleichmäßig mitgegangen ist, sind Risse entstanden. Gleichzeitig liegt der Keller heute näher am Grundwasser als beim Bau. Nach langem Regen oder hohem Rheinpegel kommt Wasser am Wandfuß und durch die Risse.",
          "Dann reicht eine Horizontalsperre nicht. Wir verpressen die wasserführenden Risse mit elastischem Harz und dichten Wand und Wandfuß mit mineralischer Dichtungsschlämme und Hohlkehle ab. Welche Ursache bei Ihnen überwiegt, zeigt die Messung, und danach richtet sich das Festpreisangebot.",
        ],
      },
    ],
    faqs: [
      { q: "Arbeiten Sie auch in Marxloh, Neumühl und Röttgersbach?", a: "Ja, im gesamten Bezirk Hamborn und im übrigen Duisburg. Die Feuchtemessung ist kostenlos, einen Termin gibt es in der Regel innerhalb von 24 bis 48 Stunden." },
      { q: "Wir sind Vermieter. Bekommen wir Unterlagen über den Zustand des Kellers?", a: "Ja. Sie erhalten ein schriftliches Messprotokoll mit den Werten jeder Wand und ein Festpreisangebot. Das Protokoll ist auch eine sachliche Grundlage im Gespräch mit Mietern." },
      { q: "Nach Regen steht Wasser am Wandfuß. Ist das aufsteigende Feuchte?", a: "Eher nicht. Stehendes Wasser am Übergang zwischen Wand und Boden spricht für drückendes Grundwasser. Dann braucht der Keller eine Innenabdichtung mit Hohlkehle, nicht nur eine Horizontalsperre." },
    ],
    nearby: ["neudorf", "rheinhausen", "huckingen"],
  },
  {
    slug: "neudorf",
    name: "Neudorf",
    plz: ["47057"],
    title: "Kellersanierung Duisburg-Neudorf | Keller abdichten",
    metaDescription: "Kellersanierung in Duisburg-Neudorf und Duissern: Horizontalsperre und Sanierputz für Altbaukeller, Schimmelsanierung, ohne Aufgraben. Messung kostenlos.",
    h1: "Kellersanierung in Duisburg-Neudorf",
    lede: "Neudorf liegt zwischen Hauptbahnhof, Universität und Stadtwald. Altbauten und Häuser des Wiederaufbaus stehen dicht an dicht. Ihre Keller sind feucht, weil die Sperrschicht im Mauerwerk fehlt. Wir sanieren von innen.",
    geo: { lat: 51.428, lng: 6.79 },
    around: ["Duissern", "Dellviertel", "Hochfeld", "Wanheimerort"],
    factors: [
      { name: "Altbau und Wiederaufbau gemischt", text: "Gründerzeithäuser neben Bauten der 1950er Jahre, viele auf alten Kellern. Beiden fehlt eine wirksame Sperre gegen Bodenfeuchte." },
      { name: "Sand und Kies im Untergrund", text: "Die Rheinterrasse lässt Wasser gut durch. Regen versickert schnell, aber der Boden bleibt bis an die Wand feucht." },
      { name: "Vermietete Häuser", text: "Viele Wohnungen sind an Studierende und Familien vermietet. Kellerräume werden als Abstellraum und Waschküche gebraucht." },
    ],
    sections: [
      {
        heading: "Ein dichtes Wohnviertel am Rand der Innenstadt",
        paragraphs: [
          "Neudorf entstand im 19. Jahrhundert als Erweiterung der Stadt nach Osten und wurde im Krieg stark beschädigt. Heute stehen dort erhaltene Häuser aus der Zeit um 1900 neben Mehrfamilienhäusern aus den 1950er und 1960er Jahren. Die Nähe zur Universität macht das Viertel beliebt, die Häuser sind gut vermietet.",
          "Im Keller sieht man den Unterschied der Baujahre kaum. Die Wände sind aus Ziegel, im Wiederaufbau oft aus wiederverwendeten Steinen. Eine Sperrschicht ist selten intakt. Die Feuchte steigt auf, der Putz am Wandfuß ist mürbe, und in den Ecken riecht es muffig.",
        ],
      },
      {
        heading: "Horizontalsperre und Sanierputz",
        paragraphs: [
          "Gegen aufsteigende Feuchte hilft nur, den Weg des Wassers im Mauerwerk zu unterbrechen. Wir bohren von innen eine Lochreihe knapp über dem Kellerboden und injizieren einen Wirkstoff, der die Poren verschließt. Das geht ohne Aufgraben und ohne das Haus zu räumen.",
          "Danach kommt der alte Putz ab, bis über die Höhe, in der Salze sitzen. Der neue Sanierputz lässt die Restfeuchte verdunsten und nimmt Salze auf, ohne abzuplatzen. Nach einigen Monaten prüfen wir mit einer Kontrollmessung, wie weit die Wand abgetrocknet ist.",
        ],
      },
      {
        heading: "Schimmel in Waschküche und Abstellraum",
        paragraphs: [
          "In vermieteten Häusern wird der Keller intensiv genutzt. In der Waschküche läuft die Maschine, im Trockenraum hängt Wäsche, in den Abteilen stehen Kartons an der Außenwand. Im Sommer wird gelüftet, wenn es draußen warm und schwül ist. Dann schlägt sich die Feuchte der Luft an den kalten Wänden nieder.",
          "Schimmel im Keller ist deshalb nicht immer ein Zeichen für eine undichte Wand. Wir messen die Feuchte im Mauerwerk und das Raumklima und sagen Ihnen, was davon aus der Wand kommt und was aus der Nutzung. Für Vermieter ist das Protokoll die Grundlage, um mit den Mietern sachlich über Lüften und Lagern zu sprechen.",
        ],
      },
    ],
    faqs: [
      { q: "Mein Mieter in Neudorf meldet Schimmel im Keller. Was ist der erste Schritt?", a: "Die Ursache messen. Wir prüfen kostenlos, ob die Wand nass ist oder ob Kondensat die Ursache ist. Mit dem Messprotokoll wissen Sie, ob das Haus saniert werden muss oder ob anders gelüftet werden sollte." },
      { q: "Können Sie arbeiten, während das Haus bewohnt ist?", a: "Ja. Die Arbeiten finden nur im Keller statt. Wir arbeiten abschnittsweise und halten Staub mit Absaugung vom Treppenhaus fern." },
      { q: "Arbeiten Sie auch in Duissern und im Dellviertel?", a: "Ja, in der gesamten Duisburger Innenstadt und in allen Bezirken. Die Feuchtemessung ist kostenlos und unverbindlich." },
    ],
    nearby: ["hamborn", "huckingen", "rheinhausen"],
  },
  {
    slug: "rheinhausen",
    name: "Rheinhausen",
    plz: ["47226", "47228", "47229", "47239"],
    title: "Kellersanierung Duisburg-Rheinhausen | Keller abdichten",
    metaDescription: "Kellersanierung in Duisburg-Rheinhausen: Innenabdichtung gegen Grundwasser, Rissverpressung nach Bergsenkungen, Horizontalsperre. Messung kostenlos.",
    h1: "Kellersanierung in Duisburg-Rheinhausen",
    lede: "Rheinhausen liegt links des Rheins auf Gelände, das sich durch den Bergbau gesenkt hat. Das Grundwasser wird dort dauerhaft gepumpt und steht trotzdem dicht unter den Kellern. Wir dichten Wand und Boden von innen ab.",
    geo: { lat: 51.405, lng: 6.713 },
    around: ["Hochemmerich", "Friemersheim", "Bergheim", "Rumeln-Kaldenhausen", "Homberg"],
    factors: [
      { name: "Abgesenktes Gelände", text: "Der Kohleabbau hat die Oberfläche tiefer gelegt. Viele Keller liegen heute näher am Grundwasser als bei ihrem Bau." },
      { name: "Gepumptes Grundwasser", text: "Pumpwerke halten den Wasserstand. Nach nassen Wochen und bei hohem Rhein steigt er dennoch an." },
      { name: "Setzungsrisse", text: "Ungleichmäßige Senkungen haben Wände und Bodenplatten reißen lassen. Durch die Risse kommt das Wasser zuerst." },
    ],
    sections: [
      {
        heading: "Zwischen Rhein und Bergbau",
        paragraphs: [
          "Rheinhausen war bis 1975 eine eigene Stadt und lebte vom Hüttenwerk und von den Zechen der Umgebung. Für die Beschäftigten entstanden Siedlungen in Hochemmerich, Friemersheim und Bergheim, später kamen viele Eigenheime dazu. Unter weiten Teilen des Gebiets wurde Kohle abgebaut.",
          "Die Oberfläche ist dadurch gesunken, an manchen Stellen um mehrere Meter. Damit das Gebiet nicht vernässt, wird das Grundwasser seit Jahrzehnten abgepumpt. Für die Keller bedeutet das: Der Wasserstand ist geregelt, aber hoch. Nach viel Regen oder bei Rheinhochwasser reicht er bis an die Bodenplatte.",
        ],
      },
      {
        heading: "Wasser am Wandfuß und durch den Boden",
        paragraphs: [
          "Typisch für Rheinhausen ist ein Keller, in dem das Wasser unten kommt: ein feuchter Rand am Übergang von Wand und Boden, dunkle Stellen im Estrich, manchmal eine Pfütze nach nassen Wochen. Die Wand weiter oben ist trocken. Das ist keine aufsteigende Feuchte, sondern Druck von unten.",
          "Eine Horizontalsperre allein hilft dagegen nicht. Die Abdichtung muss Wand, Wandfuß und, wenn nötig, den Boden als eine Fläche erfassen. Wir arbeiten mit mehrlagiger mineralischer Dichtungsschlämme und einer ausgerundeten Hohlkehle. Wie weit der Boden einbezogen werden muss, zeigt die Messung.",
        ],
      },
      {
        heading: "Erst die Risse, dann die Fläche",
        paragraphs: [
          "Wo sich der Boden ungleichmäßig gesenkt hat, sind die Häuser gerissen. Ein Riss, der durch die Wand geht, ist für drückendes Wasser der leichteste Weg. Wir verpressen solche Risse vor der Abdichtung mit einem Harz, das elastisch bleibt und kleine Bewegungen mitmacht.",
          "Wenn Sie einen Bergschaden vermuten, halten wir Lage, Breite und Feuchte der Risse mit Fotos und Maßen fest. Ob ein Anspruch besteht, entscheidet der Bergbaubetreiber oder ein Sachverständiger; die Dokumentation können Sie dafür verwenden.",
        ],
      },
    ],
    faqs: [
      { q: "Mein Keller in Rheinhausen wird bei Rheinhochwasser feucht. Lässt sich das abdichten?", a: "Gegen Grundwasser, das von unten und von der Seite drückt, ja, mit einer Innenabdichtung, die Wand und Boden verbindet. Gegen Wasser, das über Lichtschächte oder Türen einläuft, braucht es zusätzlichen baulichen Schutz." },
      { q: "Reicht eine Horizontalsperre in Rheinhausen aus?", a: "Nur, wenn die Messung aufsteigende Feuchte im Mauerwerk zeigt. Kommt das Wasser am Wandfuß oder durch den Boden, ist eine Innenabdichtung nötig. Oft braucht ein Haus beides an verschiedenen Wänden." },
      { q: "Arbeiten Sie auch in Homberg, Baerl und Rumeln-Kaldenhausen?", a: "Ja, im gesamten linksrheinischen Duisburg. Die Feuchtemessung ist kostenlos, das Angebot danach ein Festpreis." },
    ],
    nearby: ["huckingen", "neudorf", "hamborn"],
  },
  {
    slug: "huckingen",
    name: "Huckingen",
    plz: ["47259"],
    title: "Kellersanierung Duisburg-Huckingen | Keller abdichten",
    metaDescription: "Kellersanierung in Duisburg-Huckingen, Buchholz und Großenbaum: Innenabdichtung für Einfamilienhäuser, Schimmelsanierung im Hobbykeller. Messung kostenlos.",
    h1: "Kellersanierung in Duisburg-Huckingen",
    lede: "Im Duisburger Süden stehen Einfamilien- und Doppelhäuser mit Kellern, die als Hobbyraum, Büro oder Gästezimmer genutzt werden. Der Boden ist kiesig, das Grundwasser nah. Wir dichten von innen ab, Garten und Terrasse bleiben.",
    geo: { lat: 51.362, lng: 6.75 },
    around: ["Buchholz", "Großenbaum", "Mündelheim", "Ungelsheim", "Hüttenheim"],
    factors: [
      { name: "Kies und Sand der Rheinebene", text: "Der Boden leitet Wasser gut. Der Grundwasserspiegel folgt dem Rhein und reagiert schnell auf nasse Wochen." },
      { name: "Keller der 1950er bis 1980er Jahre", text: "Betonwände mit Bitumenanstrich, der spröde geworden ist. Undicht sind Fugen, Rohrdurchführungen und Lichtschächte." },
      { name: "Ausgebaute Keller", text: "Bewohnte und beheizte Räume im Untergeschoss, in denen Feuchte schnell zu Schimmel führt." },
    ],
    sections: [
      {
        heading: "Einfamilienhäuser in der Rheinebene",
        paragraphs: [
          "Huckingen, Buchholz und Großenbaum sind die Wohngegenden des Duisburger Südens. Rund um die alten Ortskerne sind seit den 1950er Jahren Siedlungen mit Einfamilien-, Doppel- und Reihenhäusern entstanden. Die meisten haben einen vollen Keller, und viele Eigentümer haben ihn ausgebaut.",
          "Der Untergrund besteht aus Kies und Sand, die der Rhein abgelagert hat. Das Grundwasser liegt nicht tief und steigt, wenn der Fluss Hochwasser führt, mit einigen Tagen Verzögerung. Ein Keller, der dreißig Jahre trocken war, kann nach einem nassen Winter plötzlich feuchte Stellen am Boden haben.",
        ],
      },
      {
        heading: "Wo diese Keller undicht werden",
        paragraphs: [
          "Die Wände dieser Häuser sind aus Beton oder Betonstein und selbst recht dicht. Die Schwachstellen liegen an den Übergängen: die Fuge zwischen Bodenplatte und Wand, die Stellen, an denen Rohre und Kabel durch die Wand gehen, die Anschlüsse der Lichtschächte. Dort hat der alte Bitumenanstrich nachgegeben.",
          "Wir suchen diese Stellen bei der Messung gezielt und dichten sie von innen ab: Hohlkehle und Dichtungsschlämme am Wandfuß, Verpressung an Rissen und Durchführungen, flächige Abdichtung nur dort, wo die Wand selbst Wasser zieht. Draußen bleiben Terrasse, Einfahrt und Bepflanzung, wie sie sind.",
        ],
      },
      {
        heading: "Hobbykeller und Schimmel",
        paragraphs: [
          "Ein ausgebauter Keller hat Tapete, Laminat und Möbel an der Außenwand. Dahinter kann die Luft nicht zirkulieren, die Wand bleibt kalt, und schon wenig Feuchte reicht für Schimmel. Oft kommt beides zusammen: etwas Wasser von außen und Kondensat aus der Raumluft.",
          "Wir entfernen den Befall sporensicher, beseitigen die Ursache und bauen die Wand mineralisch neu auf, auf Wunsch mit Klimaplatten, die Feuchte aus der Luft puffern. Vor dem Angebot wissen Sie aus dem Messprotokoll, welcher Anteil aus der Wand kommt.",
        ],
      },
    ],
    faqs: [
      { q: "Mein Keller in Huckingen war jahrelang trocken und ist jetzt feucht. Woran liegt das?", a: "Häufig am Grundwasser, das nach nassen Monaten oder Rheinhochwasser höher steht, zusammen mit einer gealterten Fuge am Wandfuß. Wir messen, wo das Wasser eintritt, und dichten diese Stellen ab." },
      { q: "Muss für die Abdichtung die Terrasse aufgenommen werden?", a: "Nein. Wir arbeiten von innen. Außenanlagen bleiben unberührt." },
      { q: "Arbeiten Sie auch in Buchholz, Großenbaum und Mündelheim?", a: "Ja, im gesamten Duisburger Süden. Die Feuchtemessung vor Ort ist kostenlos, einen Termin gibt es in der Regel innerhalb von 24 bis 48 Stunden." },
    ],
    nearby: ["neudorf", "rheinhausen", "hamborn"],
  },
];
