import type { Faq, LayerNote, PageSection } from "@/data/seo-pages";

/**
 * One page per Essen district (/kellersanierung/essen/<slug>/). Each text is written for
 * that district: its building stock, its ground and its water. No invented jobs or
 * customer quotes; photos and references are added only from real work there.
 */
export interface DistrictPage {
  slug: string;
  name: string;
  plz: string[];
  title: string;
  metaDescription: string;
  h1: string;
  lede: string;
  geo: { lat: number; lng: number };
  /** neighbouring quarters named on the page */
  around: string[];
  factors: LayerNote[];
  sections: PageSection[];
  faqs: Faq[];
  /** slugs of other district pages */
  nearby: string[];
}

export const ESSEN_DISTRICTS: DistrictPage[] = [
  {
    slug: "frohnhausen",
    name: "Frohnhausen",
    plz: ["45144", "45145"],
    title: "Kellersanierung Essen-Frohnhausen | Keller abdichten",
    metaDescription: "Kellersanierung in Essen-Frohnhausen vom Betrieb im Stadtteil, Niebuhrstraße 46: Horizontalsperre, Innenabdichtung, Schimmelsanierung. Messung kostenlos.",
    h1: "Kellersanierung in Essen-Frohnhausen",
    lede: "Frohnhausen ist unser eigener Stadtteil: sos-abdichtung sitzt in der Niebuhrstraße 46. Wir sanieren feuchte Keller in den Mehrfamilienhäusern und Reihenhäusern rund um den Frohnhauser Markt von innen, ohne Aufgraben und zum Festpreis.",
    geo: { lat: 51.447, lng: 6.975 },
    around: ["Holsterhausen", "Altendorf", "Fulerum", "Margarethenhöhe"],
    factors: [
      { name: "Wiederaufbau der 1950er Jahre", text: "Viele Häuser wurden nach dem Krieg schnell und mit knappem Material wieder aufgebaut, oft auf den alten Kellern. Eine Sperrschicht im Mauerwerk fehlt häufig." },
      { name: "Geschlossene Blockbebauung", text: "Die Häuser stehen Wand an Wand und direkt am Gehweg. Von außen ist kein Platz zum Aufgraben, die Sanierung muss von innen erfolgen." },
      { name: "Alte Keller unter neuen Häusern", text: "Unter manchem Nachkriegshaus liegt ein Keller aus der Zeit um 1900 aus Ziegel oder Mischmauerwerk, der Feuchte und Salze aus dem Boden zieht." },
    ],
    sections: [
      {
        heading: "Warum Keller in Frohnhausen feucht werden",
        paragraphs: [
          "Frohnhausen ist um 1900 mit den Krupp-Werken gewachsen und war dicht mit Arbeiter- und Bürgerhäusern bebaut. Im Zweiten Weltkrieg wurde der Stadtteil schwer getroffen. Beim Wiederaufbau in den 1950er Jahren zählte vor allem, schnell Wohnraum zu schaffen. Viele Häuser stehen deshalb auf den erhaltenen Kellern der Vorgängerbauten, und beim Neubau wurde an der Abdichtung gespart.",
          "Das Ergebnis sehen wir heute bei fast jeder Messung im Stadtteil: Die waagerechte Sperrschicht im Mauerwerk fehlt oder ist nach siebzig Jahren zerfallen. Die Feuchte steigt aus dem Fundament in die Wand. Am Wandfuß bildet sich ein dunkler Streifen, der Putz wird mürbe, und weiße Salzränder zeigen, wie hoch das Wasser steigt.",
        ],
      },
      {
        heading: "Sanierung von innen, weil außen kein Platz ist",
        paragraphs: [
          "In den Straßen zwischen Frohnhauser Markt, Gervinusstraße und Berliner Straße stehen die Häuser in geschlossenen Reihen. Vorn liegt der Gehweg mit Leitungen, hinten oft ein schmaler Hof, seitlich der Nachbar. Eine Abdichtung von außen mit Bagger ist hier selten möglich und für Eigentümergemeinschaften kaum zu beschließen.",
          "Wir setzen deshalb die Horizontalsperre von innen im Injektionsverfahren: Bohrlöcher im Abstand von etwa zehn Zentimetern, in die ein Wirkstoff eingebracht wird, der die Poren des Mauerwerks verschließt. Danach wird der salzbelastete Putz entfernt und durch einen Sanierputz ersetzt. Wo eine Wand zusätzlich von der Seite nass wird, kommt eine mineralische Innenabdichtung dazu.",
          "In Mehrfamilienhäusern stimmen wir die Arbeiten mit der Hausverwaltung ab und arbeiten Kellerraum für Kellerraum, damit die Mieter ihre Abteile weiter nutzen können.",
        ],
      },
      {
        heading: "Schimmel in Kellern und Souterrainwohnungen",
        paragraphs: [
          "In Frohnhausen werden viele Kellerräume als Waschküche, Trockenraum oder Abstellraum genutzt, manche Souterrainräume auch zum Wohnen. Wird dort Wäsche getrocknet und im Sommer bei warmem Wetter gelüftet, schlägt sich die Feuchte der Luft an den kalten Wänden nieder. Schimmel in Ecken und hinter Regalen ist dann oft Kondensat und keine undichte Wand.",
          "Deshalb messen wir vor jeder Schimmelsanierung die Feuchte in der Wand und das Raumklima. Erst danach steht fest, ob eine Abdichtung nötig ist oder ob Klimaplatten und richtiges Lüften genügen.",
        ],
      },
    ],
    faqs: [
      { q: "Wie schnell sind Sie in Frohnhausen bei mir?", a: "Unser Betrieb liegt in der Niebuhrstraße 46 mitten in Frohnhausen. Einen Termin für die kostenlose Feuchtemessung bekommen Sie in der Regel innerhalb von 24 Stunden, oft noch am selben Tag." },
      { q: "Mein Haus in Frohnhausen ist aus den 1950er Jahren. Hat es eine Horizontalsperre?", a: "Häufig nicht, oder nur eine Lage Bitumenpappe, die inzwischen spröde ist. Das lässt sich messen: Wir prüfen die Feuchte in der Wand in mehreren Höhen. Nimmt sie nach oben hin ab, steigt sie aus dem Fundament auf, und eine nachträgliche Horizontalsperre ist der richtige Weg." },
      { q: "Wir sind eine Eigentümergemeinschaft. Bekommen wir Unterlagen für die Versammlung?", a: "Ja. Nach der Messung erhalten Sie ein schriftliches Protokoll mit den Messwerten und ein Festpreisangebot, in dem jede Wand einzeln aufgeführt ist. Damit kann die Versammlung sachlich entscheiden." },
    ],
    nearby: ["holsterhausen", "ruettenscheid", "borbeck"],
  },
  {
    slug: "ruettenscheid",
    name: "Rüttenscheid",
    plz: ["45130", "45131"],
    title: "Kellersanierung Essen-Rüttenscheid | Keller abdichten",
    metaDescription: "Kellersanierung in Essen-Rüttenscheid: Horizontalsperre und Innenabdichtung für Gründerzeithäuser, von innen und ohne Aufgraben. Feuchtemessung kostenlos.",
    h1: "Kellersanierung in Essen-Rüttenscheid",
    lede: "In Rüttenscheid stehen ganze Straßenzüge aus der Zeit um 1900. Ihre Keller wurden als Lager für Kohle und Kartoffeln gebaut und sollen heute trocken sein. Wir sanieren sie von innen, ohne den Gehweg aufzugraben.",
    geo: { lat: 51.432, lng: 7.004 },
    around: ["Südviertel", "Holsterhausen", "Bredeney", "Bergerhausen"],
    factors: [
      { name: "Gründerzeithäuser um 1900", text: "Keller aus Ziegel oder Mischmauerwerk, meist ohne funktionierende Sperrschicht. Die Feuchte steigt im Mauerwerk auf." },
      { name: "Salze im alten Mauerwerk", text: "Nach über hundert Jahren sitzen Salze tief in der Wand. Sie ziehen Feuchte aus der Luft an und sprengen jeden normalen Putz ab." },
      { name: "Keller, die heute genutzt werden", text: "Hobbyraum, Praxis, Lager für ein Geschäft oder ein Lokal an der Rüttenscheider Straße: Die Ansprüche an den Keller sind höher als beim Bau." },
    ],
    sections: [
      {
        heading: "Aufsteigende Feuchte im Rüttenscheider Altbau",
        paragraphs: [
          "Rüttenscheid kam 1905 zu Essen und wurde in den Jahren davor und danach dicht bebaut. Die Häuser zwischen Rüttenscheider Straße, Alfredstraße und Girardetstraße haben hohe Decken und Stuck, und darunter einen Keller, an den damals niemand hohe Ansprüche stellte. Er durfte feucht sein, denn dort lagen Kohlen.",
          "Eine waagerechte Sperre im Mauerwerk gibt es in diesen Häusern selten. Wo sie eingebaut wurde, besteht sie aus Teerpappe oder einer Schieferlage und ist heute brüchig. Das Wasser aus dem Boden steigt in den Poren der Ziegel nach oben. Typisch ist ein feuchter Streifen bis etwa einen Meter Höhe, darüber ist die Wand trocken.",
        ],
      },
      {
        heading: "Warum ein neuer Anstrich hier nicht hält",
        paragraphs: [
          "Mit der Feuchte wandern Salze in die Wand. Wenn das Wasser an der Oberfläche verdunstet, bleiben sie zurück, kristallisieren und drücken Putz und Farbe ab. Viele Eigentümer in Rüttenscheid haben ihren Keller schon zwei- oder dreimal gestrichen oder mit Sperrputz versehen, und nach einem Winter sieht die Wand wieder aus wie vorher.",
          "Wir messen deshalb nicht nur die Feuchte, sondern auch die Salzbelastung. Nach der Horizontalsperre im Injektionsverfahren wird der alte Putz bis über die Salzgrenze entfernt und ein Sanierputz aufgebracht. Er hat große Poren, in denen die Salze Platz finden, ohne die Oberfläche zu zerstören.",
        ],
      },
      {
        heading: "Arbeiten im dicht bebauten Viertel",
        paragraphs: [
          "Rüttenscheid ist eng: Die Häuser stehen direkt am Gehweg, Parkplätze sind knapp, und in vielen Erdgeschossen sind Läden und Gastronomie. Eine Aufgrabung von außen würde Gehweg, Leitungen und oft auch den Betrieb im Erdgeschoss treffen.",
          "Die Sanierung von innen kommt ohne das aus. Material und Geräte tragen wir durch das Treppenhaus oder den Kellerabgang, die Bohrarbeiten dauern je Wand meist einen Tag. Für Geschäftsräume legen wir laute Arbeiten auf Wunsch auf Zeiten außerhalb der Öffnungszeiten.",
        ],
      },
    ],
    faqs: [
      { q: "Kann ich den Keller meines Altbaus in Rüttenscheid als Hobbyraum nutzen?", a: "Oft ja, wenn zuerst die Ursache der Feuchte beseitigt wird. Nach Horizontalsperre und Sanierputz ist die Wand trocken. Für einen beheizten Raum prüfen wir zusätzlich, ob die Wand von der Seite Wasser bekommt und ob Klimaplatten gegen Kondensat sinnvoll sind." },
      { q: "Der Putz in meinem Keller blüht weiß aus. Ist das Schimmel?", a: "Meist nicht. Weiße, kristalline Ränder sind Salze, die mit der aufsteigenden Feuchte in die Wand gekommen sind. Schimmel ist eher fleckig, grau, grün oder schwarz. Bei der kostenlosen Messung klären wir beides." },
      { q: "Muss für die Abdichtung der Gehweg vor dem Haus aufgegraben werden?", a: "Nein. Wir arbeiten von innen. Das ist in Rüttenscheid fast immer der einzige praktikable Weg, weil die Häuser direkt am Gehweg und Wand an Wand stehen." },
    ],
    nearby: ["holsterhausen", "frohnhausen", "werden"],
  },
  {
    slug: "holsterhausen",
    name: "Holsterhausen",
    plz: ["45145", "45147"],
    title: "Kellersanierung Essen-Holsterhausen | Keller abdichten",
    metaDescription: "Kellersanierung in Essen-Holsterhausen: feuchte Keller in Mehrfamilienhäusern von innen abdichten, Horizontalsperre, Schimmelsanierung. Messung kostenlos.",
    h1: "Kellersanierung in Essen-Holsterhausen",
    lede: "Holsterhausen besteht vor allem aus Mehrfamilienhäusern des Wiederaufbaus, dazwischen erhaltene Altbauten. Wir machen feuchte Kellerwände, Waschküchen und Mieterkeller von innen trocken, abgestimmt mit Eigentümern und Verwaltung.",
    geo: { lat: 51.441, lng: 6.99 },
    around: ["Frohnhausen", "Rüttenscheid", "Südviertel", "Margarethenhöhe"],
    factors: [
      { name: "Mehrfamilienhäuser der 1950er Jahre", text: "Schnell gebaut, mit dünnen Kellerwänden und einfacher oder fehlender Sperrschicht. Nach Jahrzehnten steigt die Feuchte auf." },
      { name: "Gemeinschaftskeller", text: "Waschküche, Trockenraum und Mieterabteile liegen nebeneinander. Feuchte aus der Wäsche und aus der Wand kommen zusammen." },
      { name: "Geteiltes Eigentum", text: "Viele Häuser gehören Eigentümergemeinschaften oder werden verwaltet. Eine Sanierung braucht klare Unterlagen und einen festen Preis." },
    ],
    sections: [
      {
        heading: "Wiederaufbau mit einfachen Mitteln",
        paragraphs: [
          "Holsterhausen liegt zwischen der Innenstadt und dem Universitätsklinikum und war vor dem Krieg ein dicht bebautes Wohnviertel. Große Teile wurden zerstört. In den 1950er Jahren entstanden entlang der Gemarkenstraße, der Holsterhauser Straße und in den Seitenstraßen neue Mehrfamilienhäuser, oft auf den alten Fundamenten.",
          "Gebaut wurde mit dem, was verfügbar war. Kellerwände aus Ziegel oder Trümmersteinen, außen ein einfacher Bitumenanstrich, im Mauerwerk eine Lage Pappe als Sperre. Nach rund siebzig Jahren ist davon wenig übrig. Die Wände ziehen Feuchte aus dem Boden, und an der Außenwand zur Straße dringt nach starkem Regen Wasser seitlich ein.",
        ],
      },
      {
        heading: "Feuchte Mieterkeller und Waschküchen",
        paragraphs: [
          "In einem Mehrfamilienhaus hat der Keller mehrere Nutzer. In den Abteilen lagern Kartons, Möbel und Kleidung, die bei feuchter Luft muffig werden und schimmeln. In der Waschküche und im Trockenraum entsteht zusätzlich viel Wasserdampf. Mieter melden den Schaden der Verwaltung, und die Frage ist dann, ob das Haus undicht ist oder ob falsch gelüftet wird.",
          "Diese Frage beantwortet die Messung. Wir messen die Feuchte in der Wand in mehreren Höhen und Tiefen, die Temperatur der Wandoberfläche und die Luftfeuchte im Raum. Daraus ergibt sich, an welchen Wänden Wasser aus dem Boden oder von außen kommt und wo nur Kondensat sitzt. Sie erhalten die Werte schriftlich.",
        ],
      },
      {
        heading: "Sanierung im bewohnten Haus",
        paragraphs: [
          "Wir arbeiten abschnittsweise, damit Waschküche und Abteile nutzbar bleiben. Die Horizontalsperre wird von innen injiziert, nasse Außenwände erhalten eine mineralische Abdichtung mit Hohlkehle am Boden. Staub halten wir mit Absaugung und Folienschleusen aus dem Treppenhaus fern.",
          "Vor Beginn bekommen die Bewohner einen Aushang mit den Arbeitstagen und den Räumen, die jeweils frei sein müssen. Nach Abschluss messen wir nach und übergeben das Protokoll an Eigentümer oder Verwaltung.",
        ],
      },
    ],
    faqs: [
      { q: "Wer muss in einem Mietshaus in Holsterhausen die Kellersanierung beauftragen?", a: "Der Eigentümer oder die Hausverwaltung. Als Mieter können Sie den Schaden melden. Wir kommen gern zu einem gemeinsamen Termin mit der Verwaltung und messen kostenlos, damit eine sachliche Grundlage vorliegt." },
      { q: "Unsere Waschküche schimmelt. Ist die Wand undicht?", a: "Nicht unbedingt. In Waschküchen und Trockenräumen ist Kondensat die häufigste Ursache. Wir messen, ob die Wand selbst nass ist. Wenn nicht, helfen eine bessere Lüftung und eine schimmelhemmende mineralische Oberfläche, und eine Abdichtung ist nicht nötig." },
      { q: "Können die Mieter ihre Kellerabteile während der Arbeiten benutzen?", a: "Ja, bis auf die Abteile an der Wand, an der gerade gearbeitet wird. Diese müssen für wenige Tage etwa einen Meter von der Wand frei geräumt sein. Den Ablauf stimmen wir vorher ab." },
    ],
    nearby: ["frohnhausen", "ruettenscheid", "borbeck"],
  },
  {
    slug: "altenessen",
    name: "Altenessen",
    plz: ["45326", "45329"],
    title: "Kellersanierung Essen-Altenessen | Risse & Abdichtung",
    metaDescription: "Kellersanierung in Essen-Altenessen: Rissverpressung nach Bergsenkungen, Innenabdichtung gegen Grundwasser, Horizontalsperre. Feuchtemessung kostenlos.",
    h1: "Kellersanierung in Essen-Altenessen",
    lede: "Altenessen ist Bergbauland. Der Boden hat sich über Jahrzehnte gesenkt, und das Grundwasser steht hoch. Wir verpressen wasserführende Risse und dichten Kellerwand und Bodenplatte von innen ab.",
    geo: { lat: 51.489, lng: 7.01 },
    around: ["Karnap", "Vogelheim", "Stoppenberg", "Katernberg"],
    factors: [
      { name: "Bergsenkungen", text: "Unter dem Stadtteil wurde über Generationen Kohle abgebaut. Das Gelände hat sich ungleichmäßig gesenkt; Wände und Bodenplatten sind gerissen." },
      { name: "Hohes Grundwasser", text: "Im Emschergebiet liegt der Wasserspiegel dicht unter den Kellern. Nach langem Regen drückt Wasser von unten und durch die Fuge zwischen Wand und Boden." },
      { name: "Zechenhäuser und Siedlungen", text: "Einfach gebaute Häuser mit flach gegründeten Kellern aus Ziegel, oft ohne jede Sperrschicht." },
    ],
    sections: [
      {
        heading: "Risse im Keller: die Folge des Bergbaus",
        paragraphs: [
          "Altenessen kam 1915 zu Essen und war da längst von den Zechen geprägt. Die Zeche Carl, heute ein Kulturzentrum, erinnert daran. Wo unter Tage Kohle gefördert wurde, sackte die Oberfläche nach, nicht gleichmäßig, sondern in Mulden. Häuser am Rand einer solchen Mulde wurden gezogen und gestaucht.",
          "Im Keller zeigt sich das als Riss, der schräg durch die Wand läuft, als offene Fuge in der Ecke oder als Bruch in der Bodenplatte. Viele dieser Risse sind alt und bewegen sich nicht mehr. Zum Problem werden sie, wenn Wasser davorsteht. Dann ist der Riss der kürzeste Weg ins Haus.",
          "Wir prüfen zuerst, ob ein Riss Wasser führt und ob er noch arbeitet. Wasserführende Risse werden mit Injektionspackern angebohrt und mit einem Harz verpresst, das den Riss bis in die Tiefe füllt und elastisch bleibt.",
        ],
      },
      {
        heading: "Wasser von unten: Wand, Boden und die Fuge dazwischen",
        paragraphs: [
          "Durch die Senkungen liegt mancher Keller in Altenessen heute tiefer zum Grundwasser als beim Bau. In Teilen des Essener Nordens wird der Wasserstand dauerhaft durch Pumpwerke gehalten. Nach nassen Wochen steigt er trotzdem, und das Wasser kommt nicht durch die Wandfläche, sondern am Übergang zwischen Wand und Bodenplatte.",
          "Eine Horizontalsperre allein hilft hier nicht. Die Abdichtung muss wie eine Wanne wirken: mehrlagige mineralische Dichtungsschlämme an den Wänden, eine ausgerundete Hohlkehle am Wandfuß und, wenn nötig, eine Abdichtung der Bodenplatte. Welche Flächen wirklich betroffen sind, zeigt die Messung; abgedichtet wird nur dort.",
        ],
      },
      {
        heading: "Zechenhäuser richtig sanieren",
        paragraphs: [
          "Die Siedlungshäuser im Stadtteil sind solide, aber einfach gebaut. Ihre Keller sind niedrig, die Wände dünn, und der Sockel liegt oft nur knapp über dem Gelände. Hier kommen häufig zwei Ursachen zusammen: aufsteigende Feuchte im Mauerwerk und Spritzwasser am Sockel.",
          "Wir trennen die Ursachen bei der Messung und sanieren in der richtigen Reihenfolge: erst Risse, dann Sperrschicht, dann die Fläche. Wenn Sie einen Bergschaden vermuten, dokumentieren wir Lage, Breite und Feuchte der Risse mit Fotos und Maßen, damit Sie die Unterlagen für Ihre Ansprüche verwenden können.",
        ],
      },
    ],
    faqs: [
      { q: "Sind die Risse in meinem Keller in Altenessen ein Bergschaden?", a: "Das ist möglich, entscheiden kann es aber nur der zuständige Bergbaubetreiber oder ein Sachverständiger. Wir dokumentieren die Risse mit Verlauf, Breite und Feuchte und verpressen die wasserführenden. Die Dokumentation können Sie für eine Meldung verwenden." },
      { q: "Nach starkem Regen steht Wasser auf dem Kellerboden. Was hilft?", a: "Wenn das Wasser am Wandfuß oder durch die Bodenplatte kommt, drückt Grundwasser. Dann braucht der Keller eine Innenabdichtung mit Hohlkehle, die Wand und Boden verbindet, und verpresste Risse. Eine Horizontalsperre allein reicht in diesem Fall nicht." },
      { q: "Hält eine Rissverpressung, wenn sich das Haus noch bewegt?", a: "Wir verwenden für wasserführende Risse ein Harz, das elastisch bleibt und kleine Bewegungen mitmacht. Ob ein Riss noch arbeitet, prüfen wir vorher. Bei deutlicher Bewegung sagen wir Ihnen das offen und empfehlen eine statische Prüfung." },
    ],
    nearby: ["borbeck", "steele", "frohnhausen"],
  },
  {
    slug: "borbeck",
    name: "Borbeck",
    plz: ["45355", "45356", "45357", "45359"],
    title: "Kellersanierung Essen-Borbeck | Keller abdichten",
    metaDescription: "Kellersanierung in Essen-Borbeck, Bedingrade, Frintrop und Dellwig: Horizontalsperre, Innenabdichtung und Schimmelsanierung von innen. Messung kostenlos.",
    h1: "Kellersanierung in Essen-Borbeck",
    lede: "Rund um Schloss Borbeck steht alles nebeneinander: Altbauten im Ortskern, Siedlungshäuser und Einfamilienhäuser aus den 1950er bis 1970er Jahren. Jeder Haustyp wird anders feucht. Wir messen zuerst und sanieren dann von innen.",
    geo: { lat: 51.474, lng: 6.951 },
    around: ["Bedingrade", "Schönebeck", "Frintrop", "Dellwig", "Gerschede", "Bergeborbeck"],
    factors: [
      { name: "Gemischter Hausbestand", text: "Altbau, Siedlungshaus und Einfamilienhaus der Nachkriegszeit stehen oft in derselben Straße und haben verschiedene Schwachstellen." },
      { name: "Lehmige Böden", text: "Der Boden lässt Regenwasser nur langsam versickern. Es staut sich vor der Kellerwand und drückt gegen sie." },
      { name: "Anschluss von Wand und Bodenplatte", text: "Bei Häusern der 1950er bis 1970er Jahre ist die Fuge am Wandfuß die häufigste undichte Stelle." },
    ],
    sections: [
      {
        heading: "Ein Stadtteil, drei Haustypen",
        paragraphs: [
          "Borbeck gehört seit 1915 zu Essen und war vorher eine der größten Landgemeinden Preußens. Entsprechend verschieden ist die Bebauung. Im Ortskern und an den alten Straßen stehen Häuser aus der Zeit um 1900 mit Kellern aus Ziegel. In Bedingrade, Schönebeck und Frintrop kamen nach dem Krieg Siedlungen und viele Einfamilienhäuser dazu, in Dellwig und Gerschede Häuser aus der Bergbauzeit.",
          "Im Altbau steigt die Feuchte meist im Mauerwerk auf. Im Einfamilienhaus der 1960er Jahre ist die Wand oft aus Beton oder Betonstein und selbst dicht, aber die Fuge zur Bodenplatte und die alte Außenabdichtung aus Bitumen haben nachgelassen. In den Bergbausiedlungen kommen Risse dazu.",
        ],
      },
      {
        heading: "Stauwasser im lehmigen Boden",
        paragraphs: [
          "In weiten Teilen des Essener Westens ist der Boden lehmig. Regenwasser versickert langsam und sammelt sich in der lockeren Verfüllung rund um das Haus wie in einer Wanne. Nach nassen Wochen steht es dann vor der Kellerwand, auch wenn das Grundwasser tief liegt.",
          "Typisch ist eine Wand, die nur zeitweise nass wird, meist im Winterhalbjahr und meist an der Wetterseite oder dort, wo ein Fallrohr oder eine Terrasse Wasser ans Haus führt. Wir prüfen deshalb auch, wohin das Regenwasser läuft. Manchmal ist ein defekter Anschluss am Fallrohr die halbe Ursache.",
        ],
      },
      {
        heading: "Von innen abdichten, Garten und Terrasse bleiben",
        paragraphs: [
          "Im Einfamilienhaus liegt vor der nassen Wand oft das, was am teuersten wiederherzustellen ist: die Terrasse, die gepflasterte Einfahrt, der Wintergarten oder die Garage. Eine Aufgrabung würde all das zerstören.",
          "Die Innenabdichtung mit mineralischer Dichtungsschlämme und Hohlkehle hält zeitweise drückendes Wasser zurück, ohne dass außen etwas angefasst wird. Im Altbau kommt die Horizontalsperre im Injektionsverfahren dazu. Nach der Arbeit kann der Keller wieder verputzt und als Hobby- oder Lagerraum genutzt werden.",
        ],
      },
    ],
    faqs: [
      { q: "Arbeiten Sie auch in Bedingrade, Frintrop, Dellwig und Gerschede?", a: "Ja, im gesamten Bezirk Borbeck, also auch in Schönebeck und Bergeborbeck. Von unserem Standort in Frohnhausen sind wir in wenigen Minuten dort. Die Feuchtemessung ist kostenlos." },
      { q: "Mein Keller in Borbeck ist nur im Winter feucht. Woran liegt das?", a: "Das spricht für Stauwasser: Regen versickert im lehmigen Boden langsam und drückt zeitweise gegen die Wand. Wir messen am besten in oder kurz nach einer nassen Phase. Fotos vom Schaden mit Datum helfen bei der Einordnung." },
      { q: "Mein Haus ist aus den 1960er Jahren und hat Betonwände. Kann es trotzdem undicht sein?", a: "Ja. Die Wandfläche ist meist dicht, undicht sind die Fuge zwischen Wand und Bodenplatte, Rohrdurchführungen und Risse. Diese Stellen dichten wir gezielt ab, statt den ganzen Keller zu behandeln." },
    ],
    nearby: ["frohnhausen", "altenessen", "holsterhausen"],
  },
  {
    slug: "steele",
    name: "Steele",
    plz: ["45276"],
    title: "Kellersanierung Essen-Steele | Keller abdichten",
    metaDescription: "Kellersanierung in Essen-Steele, Horst und Freisenbruch: Innenabdichtung gegen Hangwasser, Horizontalsperre, Rissverpressung. Feuchtemessung kostenlos.",
    h1: "Kellersanierung in Essen-Steele",
    lede: "Steele liegt an der Ruhr und zieht sich den Hang hinauf nach Horst und Freisenbruch. Unten bestimmt der Fluss den Wasserstand, oben drückt Sickerwasser gegen die bergseitige Kellerwand. Wir dichten von innen ab.",
    geo: { lat: 51.447, lng: 7.076 },
    around: ["Horst", "Freisenbruch", "Kray", "Überruhr", "Huttrop"],
    factors: [
      { name: "Hanglage über der Ruhr", text: "Regenwasser sickert im Hang talwärts und staut sich an der Kellerwand, die zum Berg zeigt." },
      { name: "Nähe zum Fluss", text: "In den tiefen Lagen folgt das Grundwasser dem Pegel der Ruhr und steigt nach langem Regen." },
      { name: "Altbau neben Neubau", text: "Erhaltene alte Häuser stehen neben Bauten der Stadterneuerung der 1960er und 1970er Jahre, jeweils mit eigenen Schwachstellen." },
    ],
    sections: [
      {
        heading: "Eine alte Stadt am Fluss",
        paragraphs: [
          "Steele war bis 1929 eine eigene Stadt und hat bis heute einen eigenen Kern rund um den Kaiser-Otto-Platz. In den 1960er und 1970er Jahren wurde die Altstadt großflächig erneuert; viele alte Häuser wichen Neubauten. In den Randlagen und an den Hängen stehen aber weiterhin Häuser aus der Zeit um 1900 und aus den 1920er Jahren.",
          "Für die Kellersanierung heißt das: Im Altbau finden wir Ziegel- und Bruchsteinmauerwerk ohne Sperrschicht, in den Bauten der Stadterneuerung Betonkeller mit gealterten Fugen und Abdichtungen. Beides lässt sich von innen sanieren, aber mit verschiedenen Verfahren.",
        ],
      },
      {
        heading: "Hangwasser: wenn nur eine Wand nass ist",
        paragraphs: [
          "Vom Ruhrufer steigt das Gelände nach Norden an. Häuser am Hang haben eine Kellerwand, die tief im Erdreich steckt, und eine, die fast frei steht. Regen, der oberhalb versickert, läuft in den Bodenschichten abwärts und trifft auf die bergseitige Wand. Sie ist dann deutlich feuchter als die anderen drei.",
          "Dieses Bild ist eindeutig und lässt sich gut messen. Wir dichten die betroffene Wand von innen mit mehrlagiger mineralischer Dichtungsschlämme ab und bilden am Wandfuß eine Hohlkehle aus. Die übrigen Wände bleiben, wie sie sind, wenn sie trocken sind. So bezahlen Sie nur für die Fläche, die es braucht.",
        ],
      },
      {
        heading: "Tiefe Lagen an der Ruhr",
        paragraphs: [
          "In Flussnähe steigt das Grundwasser mit dem Pegel der Ruhr. Das Hochwasser im Juli 2021 hat im Ruhrtal viele Keller getroffen. Eine Innenabdichtung schützt gegen zeitweise drückendes Wasser aus dem Boden, sie ist aber kein Hochwasserschutz gegen Wasser, das durch Fenster und Türen eindringt. Das sagen wir bei der Beratung offen.",
          "Nach einem Wasserschaden prüfen wir, wie tief das Mauerwerk durchfeuchtet ist, und legen fest, was getrocknet, was abgedichtet und welcher Putz ersetzt werden muss. In Kray und Leithe kommen Risse aus Bergsenkungen dazu, die wir vor der Abdichtung verpressen.",
        ],
      },
    ],
    faqs: [
      { q: "Bei meinem Haus am Hang in Steele ist nur die Wand zum Berg feucht. Muss der ganze Keller saniert werden?", a: "Nein. Wenn die Messung zeigt, dass nur die bergseitige Wand Wasser bekommt, dichten wir nur diese Wand und den Übergang zum Boden ab. Die trockenen Wände bleiben unberührt." },
      { q: "Schützt eine Innenabdichtung meinen Keller bei Ruhrhochwasser?", a: "Sie hält Wasser zurück, das aus dem Boden gegen Wand und Bodenplatte drückt. Gegen Wasser, das über Lichtschächte, Fenster oder Türen einläuft, hilft sie nicht. Dafür braucht es zusätzlich baulichen Hochwasserschutz." },
      { q: "Kommen Sie auch nach Horst, Freisenbruch, Kray und Überruhr?", a: "Ja. Wir arbeiten im gesamten Essener Osten. Die Feuchtemessung vor Ort ist kostenlos, und Sie erhalten danach ein Festpreisangebot." },
    ],
    nearby: ["werden", "altenessen", "ruettenscheid"],
  },
  {
    slug: "werden",
    name: "Werden",
    plz: ["45239"],
    title: "Kellersanierung Essen-Werden | Keller abdichten",
    metaDescription: "Kellersanierung in Essen-Werden, Heidhausen und Fischlaken: Innenabdichtung für Bruchsteinkeller am Hang und an der Ruhr. Feuchtemessung kostenlos.",
    h1: "Kellersanierung in Essen-Werden",
    lede: "Werden ist eine der ältesten Siedlungen an der Ruhr. Viele Keller sind aus Bruchstein gemauert und stehen am Hang oder nah am Fluss. Wir dichten sie von innen ab, mit Verfahren, die zu altem Mauerwerk passen.",
    geo: { lat: 51.388, lng: 7.003 },
    around: ["Heidhausen", "Fischlaken", "Bredeney", "Kettwig"],
    factors: [
      { name: "Bruchsteinmauerwerk", text: "Alte Keller aus Ruhrsandstein mit breiten, weichen Fugen. Das Wasser wandert durch die Fugen, nicht durch den Stein." },
      { name: "Steile Hanglagen", text: "Zwischen Ruhr und den Höhen von Heidhausen und Fischlaken drückt Sickerwasser gegen die bergseitigen Wände." },
      { name: "Die Ruhr", text: "In der Altstadt und am Ufer folgt das Grundwasser dem Fluss. Nach langem Regen steigt es bis an die Kellersohle." },
    ],
    sections: [
      {
        heading: "Keller aus Bruchstein: anders als Ziegel",
        paragraphs: [
          "Werden ist um das Kloster gewachsen, das hier vor über 1.200 Jahren gegründet wurde, und kam 1929 zu Essen. In der Altstadt und an den alten Wegen stehen Fachwerk- und Steinhäuser, deren Keller aus dem Sandstein der Umgebung gemauert sind. Die Wände sind dick, unregelmäßig und mit Kalk- oder Lehmmörtel gefügt.",
          "So ein Mauerwerk verhält sich anders als eine Ziegelwand. Der Stein selbst nimmt wenig Wasser auf, die Fugen dagegen viel. Im Inneren der Wand gibt es Hohlräume. Eine Horizontalsperre per Injektion ist möglich, braucht aber ein anderes Bohrbild und oft erst eine Verfüllung der Hohlräume, damit der Wirkstoff dort bleibt, wo er wirken soll.",
          "Wir prüfen deshalb vor dem Angebot mit Probebohrungen, wie die Wand aufgebaut ist. Ein Verfahren von der Stange wäre hier Geldverschwendung.",
        ],
      },
      {
        heading: "Am Hang: Wasser von der Bergseite",
        paragraphs: [
          "Vom Ruhrufer geht es in Werden steil nach oben. Häuser an der Hangseite haben oft ein Untergeschoss, das hinten ganz im Erdreich steckt und vorn ebenerdig ist. Die hintere Wand bekommt das Wasser, das im Hang abwärts sickert, und ist nach Regen sichtbar nass, manchmal mit kleinen Rinnsalen aus den Fugen.",
          "Hier dichten wir flächig von innen ab: Fugen ausräumen und schließen, Ausgleichsputz, dann mehrlagige mineralische Dichtungsschlämme mit Hohlkehle am Boden. Einzelne Wasseraustritte werden vorher mit schnell bindendem Mörtel gestoppt oder verpresst. Wird der Raum bewohnt, kommen Klimaplatten dazu, damit die kalte Wand kein Kondensat zieht.",
        ],
      },
      {
        heading: "Am Fluss: ehrlich über Hochwasser",
        paragraphs: [
          "Im Juli 2021 stand die Ruhr in Werden so hoch wie seit Jahrzehnten nicht. Wer am Ufer oder in der tiefen Altstadt wohnt, kennt das Risiko. Eine Innenabdichtung hält Grundwasser zurück, das von außen gegen Wand und Boden drückt. Sie ersetzt keinen Hochwasserschutz an Türen, Fenstern und Lichtschächten.",
          "Bei denkmalgeschützten Häusern stimmen wir die Arbeiten so ab, dass die Substanz erhalten bleibt: mineralische Materialien, keine Sperrfolien und keine Verkleidungen, hinter denen die Wand weiter nass bleibt.",
        ],
      },
    ],
    faqs: [
      { q: "Kann man einen Bruchsteinkeller in Werden nachträglich abdichten?", a: "Ja, von innen. Entscheidend ist, die Fugen und Hohlräume im Mauerwerk vorher zu schließen. Danach hält eine mineralische Innenabdichtung auch auf unregelmäßigem Stein. Den Aufbau der Wand prüfen wir vor dem Angebot." },
      { q: "Mein Haus steht unter Denkmalschutz. Ist eine Kellersanierung erlaubt?", a: "In der Regel ja, weil von innen und mit mineralischen Materialien gearbeitet wird, die zum alten Mauerwerk passen. Ob eine Erlaubnis der Denkmalbehörde nötig ist, klären Sie als Eigentümer vorab; die technische Beschreibung dafür erhalten Sie von uns." },
      { q: "Arbeiten Sie auch in Heidhausen und Fischlaken?", a: "Ja, ebenso in Bredeney und Kettwig. Die Feuchtemessung vor Ort ist kostenlos, einen Termin gibt es in der Regel innerhalb von 24 Stunden." },
    ],
    nearby: ["kettwig", "ruettenscheid", "steele"],
  },
  {
    slug: "kettwig",
    name: "Kettwig",
    plz: ["45219"],
    title: "Kellersanierung Essen-Kettwig | Keller abdichten",
    metaDescription: "Kellersanierung in Essen-Kettwig: Innenabdichtung für Altstadthäuser und Hanglagen an der Ruhr, Horizontalsperre, Schimmelsanierung. Messung kostenlos.",
    h1: "Kellersanierung in Essen-Kettwig",
    lede: "Kettwig hat eine erhaltene Altstadt direkt an der Ruhr und Wohnlagen an den Hängen darüber. Unten kommt das Wasser vom Fluss, oben aus dem Hang. Wir messen, woher es kommt, und dichten von innen ab.",
    geo: { lat: 51.362, lng: 6.94 },
    around: ["Kettwig vor der Brücke", "Ickten", "Werden", "Schuir"],
    factors: [
      { name: "Altstadt am Wasser", text: "Fachwerk- und Steinhäuser stehen wenige Meter von Ruhr und Mühlengraben. Das Grundwasser steigt mit dem Fluss." },
      { name: "Hänge über dem Ruhrtal", text: "Einfamilienhäuser und Villen am Hang haben bergseitige Kellerwände, gegen die Sickerwasser drückt." },
      { name: "Sehr altes Mauerwerk", text: "Bruchstein und alte Ziegel mit weichen Fugen, oft mehrfach umgebaut und ohne jede Sperrschicht." },
    ],
    sections: [
      {
        heading: "Die Altstadt: Keller wenige Meter vom Fluss",
        paragraphs: [
          "Kettwig gehört erst seit 1975 zu Essen und hat sein eigenes Gesicht behalten. Die Altstadt mit ihren engen Gassen und Fachwerkhäusern liegt unmittelbar an der Ruhr und am Mühlengraben. Die Keller dort sind klein, niedrig und aus Bruchstein, manche mit Gewölbe.",
          "So nah am Wasser liegt der Grundwasserspiegel nur wenig unter dem Kellerboden. Steigt die Ruhr, steigt er mit. Dann wird der Boden feucht, und am Wandfuß tritt Wasser aus den Fugen. Beim Hochwasser im Juli 2021 liefen in Kettwig Keller voll.",
          "In diesen Häusern dichten wir Wand und Boden von innen als zusammenhängende Fläche ab und schließen vorher die Fugen des Bruchsteins. Wo ein Gewölbe oder ein Stampflehmboden erhalten bleiben soll, besprechen wir, wie weit eine Abdichtung sinnvoll ist. Nicht jeder Altstadtkeller muss ein trockener Wohnraum werden.",
        ],
      },
      {
        heading: "Die Hänge: nasse Wand zur Bergseite",
        paragraphs: [
          "Oberhalb der Altstadt und auf der anderen Ruhrseite in Kettwig vor der Brücke stehen Einfamilienhäuser aus allen Jahrzehnten am Hang. Ihr Untergeschoss ist oft ausgebaut: Gästezimmer, Büro, Sauna. Die Wand zum Berg steckt bis zur Decke im Erdreich und bekommt das Wasser ab, das im Hang nach unten läuft.",
          "Typisch sind feuchte Flecken, die nach Regen größer werden, abgeplatzte Farbe hinter Möbeln und ein muffiger Geruch im ausgebauten Raum. Wir dichten die bergseitige Wand von innen mit mineralischer Dichtungsschlämme und Hohlkehle ab. Danach wird sie mit Klimaplatten oder einem Sanierputz so aufgebaut, dass der Raum wieder bewohnt werden kann.",
        ],
      },
      {
        heading: "Schimmel im ausgebauten Untergeschoss",
        paragraphs: [
          "In ausgebauten Hangkellern sitzt der Schimmel oft hinter Verkleidungen aus Gipskarton oder hinter Einbauschränken. Dahinter ist die Wand kalt und feucht, und niemand sieht es, bis es riecht. Wird nur der Schimmel entfernt und neu verkleidet, ist er nach einem Jahr wieder da.",
          "Wir öffnen die Verkleidung an den auffälligen Stellen, messen die Feuchte in der Wand und entscheiden dann. Der Befall wird sporensicher entfernt, die Ursache beseitigt und die Wand mineralisch neu aufgebaut, ohne Hohlräume, in denen sich wieder Feuchte sammelt.",
        ],
      },
    ],
    faqs: [
      { q: "Mein Keller in der Kettwiger Altstadt wird feucht, wenn die Ruhr hoch steht. Lässt sich das abdichten?", a: "Gegen Grundwasser, das von unten und von der Seite drückt, ja: mit einer Innenabdichtung, die Wand und Boden verbindet. Gegen Wasser, das bei Hochwasser über Türen oder Kellerfenster einläuft, braucht es zusätzlichen baulichen Schutz." },
      { q: "Im ausgebauten Untergeschoss riecht es muffig, aber ich sehe keinen Schaden. Was tun?", a: "Oft sitzt die Feuchte hinter einer Verkleidung. Wir messen durch kleine Öffnungen an der Wand dahinter und prüfen das Raumklima. Die Messung ist kostenlos, und Sie wissen danach, ob und wo saniert werden muss." },
      { q: "Wie lange dauert die Anfahrt nach Kettwig?", a: "Kettwig gehört zu Essen und zu unserem festen Einsatzgebiet. Einen Termin für die Feuchtemessung erhalten Sie in der Regel innerhalb von 24 Stunden." },
    ],
    nearby: ["werden", "ruettenscheid", "steele"],
  },
];

export const essenDistrict = (slug: string) => ESSEN_DISTRICTS.find((d) => d.slug === slug);
