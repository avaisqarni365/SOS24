import type { DistrictPage } from "@/data/essen-districts";

export const BOCHUM_DISTRICTS: DistrictPage[] = [
  {
    slug: "wattenscheid",
    name: "Wattenscheid",
    plz: ["44866", "44867", "44869"],
    title: "Kellersanierung Bochum-Wattenscheid | Keller abdichten",
    metaDescription: "Kellersanierung in Bochum-Wattenscheid: Horizontalsperre für Altbauten, Rissverpressung nach Bergsenkungen, Innenabdichtung. Feuchtemessung kostenlos.",
    h1: "Kellersanierung in Bochum-Wattenscheid",
    lede: "Wattenscheid liegt direkt an der Essener Stadtgrenze und ist für uns Nachbarschaft. Im alten Stadtkern stehen Gründerzeithäuser, in Höntrop, Günnigfeld und Leithe Siedlungen aus der Bergbauzeit. Wir sanieren ihre Keller von innen.",
    geo: { lat: 51.481, lng: 7.132 },
    around: ["Höntrop", "Günnigfeld", "Leithe", "Westenfeld", "Eppendorf"],
    factors: [
      { name: "Alter Stadtkern", text: "Häuser aus der Zeit um 1900 mit Ziegelkellern ohne funktionierende Sperrschicht. Die Feuchte steigt im Mauerwerk auf." },
      { name: "Bergbau unter der Stadt", text: "Wattenscheid war Zechenstadt. Senkungen haben Risse in Wänden und Bodenplatten hinterlassen, durch die Wasser eindringt." },
      { name: "Lehm über dem Fels", text: "Der Boden lässt Regen schlecht versickern. Das Wasser staut sich in der Verfüllung an der Kellerwand." },
    ],
    sections: [
      {
        heading: "Eine eigene Stadt mit eigenem Altbaubestand",
        paragraphs: [
          "Wattenscheid war bis 1975 eine selbstständige Stadt und hat bis heute eine eigene Innenstadt. Rund um den alten Kern stehen drei- und viergeschossige Wohn- und Geschäftshäuser aus der Zeit um 1900. Ihre Keller sind aus Ziegel gemauert und waren als Lager für Kohle gedacht. Eine waagerechte Sperre gegen Bodenfeuchte fehlt oder ist zerfallen.",
          "Das Schadensbild ist immer ähnlich: ein feuchter Streifen am Wandfuß, mürber Putz, weiße Salzränder. Die Häuser stehen Wand an Wand, vor der Fassade liegen Gehweg und Leitungen. Wir setzen die Horizontalsperre deshalb von innen im Injektionsverfahren und ersetzen den salzbelasteten Putz durch einen Sanierputz.",
        ],
      },
      {
        heading: "Zechensiedlungen in Höntrop, Günnigfeld und Leithe",
        paragraphs: [
          "Außerhalb des Kerns prägen Siedlungshäuser das Bild, viele für die Bergleute der umliegenden Zechen gebaut. Unter ihnen wurde Kohle abgebaut, und das Gelände hat sich ungleichmäßig gesenkt. Im Keller zeigt sich das als schräger Riss in der Wand oder als Bruch in der Bodenplatte.",
          "Trockene Risse sind meist harmlos. Führt ein Riss Wasser, verpressen wir ihn mit einem Harz, das elastisch bleibt, und dichten danach die Fläche ab. Vermuten Sie einen Bergschaden, dokumentieren wir Verlauf, Breite und Feuchte der Risse so, dass Sie die Unterlagen für eine Meldung verwenden können.",
          "Dazu kommt der Boden. Über dem Fels liegt eine Lehmschicht, in der Regenwasser nur langsam versickert. Es sammelt sich in der lockeren Verfüllung rund ums Haus und drückt nach nassen Wochen gegen die Wand. Dagegen hilft eine mineralische Innenabdichtung mit Hohlkehle am Wandfuß.",
        ],
      },
      {
        heading: "Einfamilienhäuser der 1960er und 1970er Jahre",
        paragraphs: [
          "In Eppendorf und Westenfeld stehen viele Einfamilien- und Reihenhäuser aus der Nachkriegszeit. Ihre Kellerwände sind aus Beton oder Betonstein, außen mit Bitumen gestrichen. Dieser Anstrich ist nach fünfzig Jahren spröde. Undicht ist dann meist die Fuge zwischen Wand und Bodenplatte.",
          "Hier dichten wir gezielt die Fuge und die betroffenen Wandflächen ab, statt den ganzen Keller zu behandeln. Welche Wände betroffen sind, zeigt die kostenlose Messung.",
        ],
      },
    ],
    faqs: [
      { q: "Wie schnell sind Sie in Wattenscheid?", a: "Wattenscheid grenzt an Essen. Von unserem Betrieb in Essen-Frohnhausen ist es eine kurze Fahrt über die A40. Einen Termin für die kostenlose Feuchtemessung bekommen Sie in der Regel innerhalb von 24 bis 48 Stunden." },
      { q: "Sind Risse im Keller in Wattenscheid ein Bergschaden?", a: "Das ist möglich, entscheiden kann es nur der Bergbaubetreiber oder ein Sachverständiger. Wir dokumentieren die Risse und verpressen die wasserführenden. Die Dokumentation können Sie für Ihre Ansprüche nutzen." },
      { q: "Arbeiten Sie auch in Höntrop, Günnigfeld und Eppendorf?", a: "Ja, im gesamten Bezirk Wattenscheid und im übrigen Bochum. Die Messung ist kostenlos, das Angebot danach ein Festpreis." },
    ],
    nearby: ["ehrenfeld", "langendreer", "stiepel"],
  },
  {
    slug: "ehrenfeld",
    name: "Ehrenfeld",
    plz: ["44789"],
    title: "Kellersanierung Bochum-Ehrenfeld | Keller abdichten",
    metaDescription: "Kellersanierung in Bochum-Ehrenfeld: Horizontalsperre und Sanierputz für Gründerzeithäuser, von innen und ohne Aufgraben. Feuchtemessung kostenlos.",
    h1: "Kellersanierung in Bochum-Ehrenfeld",
    lede: "Ehrenfeld ist das Gründerzeitviertel südlich der Bochumer Innenstadt. Hohe Decken, Stuck und darunter ein Ziegelkeller, der Feuchte aus dem Boden zieht. Wir legen ihn von innen trocken, ohne den Gehweg zu öffnen.",
    geo: { lat: 51.47, lng: 7.214 },
    around: ["Bochum-Mitte", "Wiemelhausen", "Weitmar", "Altenbochum"],
    factors: [
      { name: "Gründerzeit um 1900", text: "Vollziegelkeller, deren Sperrschicht aus Teerpappe längst brüchig ist. Die Feuchte steigt bis etwa einen Meter hoch." },
      { name: "Salzbelastetes Mauerwerk", text: "Mit dem Wasser sind über Jahrzehnte Salze in die Wand gewandert. Sie sprengen Putz und Anstrich ab." },
      { name: "Dichte Blockbebauung", text: "Häuser direkt am Gehweg und Wand an Wand mit dem Nachbarn. Außen ist kein Platz für eine Aufgrabung." },
    ],
    sections: [
      {
        heading: "Altbaukeller im Ehrenfeld",
        paragraphs: [
          "Das Ehrenfeld entstand um die Jahrhundertwende als bürgerliches Wohnviertel und hat den Krieg besser überstanden als die Innenstadt. Rund um die Königsallee und in den Straßen zum Schauspielhaus stehen geschlossene Zeilen mit Häusern aus dieser Zeit. Viele sind aufwendig saniert, Wohnungen und Praxen sind begehrt.",
          "Der Keller ist dabei oft vergessen worden. Er ist aus Ziegel gemauert, der Boden manchmal noch gestampft oder mit Ziegeln ausgelegt. Eine Sperre gegen aufsteigende Feuchte gab es beim Bau nur als Lage Teerpappe, wenn überhaupt. Heute steigt das Wasser ungehindert im Mauerwerk auf.",
        ],
      },
      {
        heading: "Warum Streichen und Sperrputz nicht helfen",
        paragraphs: [
          "Viele Eigentümer haben es schon versucht: alter Putz ab, Sperrputz oder dichte Farbe drauf. Nach einem oder zwei Wintern wölbt sich die Fläche und fällt ab. Der Grund sind die Salze. Sie kristallisieren hinter der dichten Schicht und drücken sie von der Wand. Gleichzeitig steigt die Feuchte höher, weil sie unten nicht mehr verdunsten kann.",
          "Wir beginnen deshalb an der Ursache. Die Horizontalsperre wird von innen in das Mauerwerk injiziert und unterbricht den Weg des Wassers. Danach entfernen wir den Putz bis über die Salzgrenze und tragen einen Sanierputz auf, dessen Poren die Salze aufnehmen. Die Wand trocknet in den folgenden Monaten ab; das prüfen wir mit einer Kontrollmessung.",
        ],
      },
      {
        heading: "Wenn der Keller genutzt werden soll",
        paragraphs: [
          "Im Ehrenfeld ist Platz knapp. Fahrräder, Akten, Wein, eine Werkstatt oder der Lagerraum einer Praxis sollen im Keller unterkommen. Dafür muss nicht nur die Wand trocken sein, auch die Luft darf nicht zu feucht werden. Wir messen deshalb zusätzlich das Raumklima und sagen Ihnen, ob Klimaplatten oder eine einfache Lüftung sinnvoll sind.",
          "In Häusern mit mehreren Eigentümern erhalten Sie ein Messprotokoll und ein Festpreisangebot, in dem jede Wand einzeln aufgeführt ist. Das ist die Grundlage für den Beschluss in der Eigentümerversammlung.",
        ],
      },
    ],
    faqs: [
      { q: "Muss für die Horizontalsperre im Ehrenfeld der Gehweg aufgegraben werden?", a: "Nein. Die Sperre wird von innen durch Bohrlöcher in das Mauerwerk eingebracht. Das ist bei geschlossener Bebauung der einzige praktikable Weg." },
      { q: "Wie lange dauert es, bis die Wand nach der Sanierung trocken ist?", a: "Die Arbeiten dauern je Wand meist ein bis zwei Tage. Das Mauerwerk selbst trocknet danach über mehrere Monate ab, je nach Wanddicke. Der Sanierputz kann in dieser Zeit schon aufgebracht sein." },
      { q: "Arbeiten Sie auch in Wiemelhausen und Weitmar?", a: "Ja, in ganz Bochum. Die Feuchtemessung vor Ort ist kostenlos und unverbindlich." },
    ],
    nearby: ["wattenscheid", "stiepel", "langendreer"],
  },
  {
    slug: "langendreer",
    name: "Langendreer",
    plz: ["44892", "44894"],
    title: "Kellersanierung Bochum-Langendreer | Risse & Abdichtung",
    metaDescription: "Kellersanierung in Bochum-Langendreer und Werne: Rissverpressung nach Bergsenkungen, Innenabdichtung gegen Stauwasser, Horizontalsperre. Messung kostenlos.",
    h1: "Kellersanierung in Bochum-Langendreer",
    lede: "Langendreer und Werne im Bochumer Osten sind auf Bergbaugebiet gebaut. Risse in Wand und Bodenplatte und Lehmboden, der das Wasser hält, sind hier die häufigsten Ursachen für einen nassen Keller.",
    geo: { lat: 51.474, lng: 7.317 },
    around: ["Werne", "Laer", "Querenburg", "Somborn"],
    factors: [
      { name: "Bergsenkungen", text: "Der Abbau unter dem Stadtteil hat das Gelände gesenkt. Häuser wurden gezogen und gestaucht, Wände und Böden sind gerissen." },
      { name: "Lehmiger Boden", text: "Regenwasser versickert langsam und staut sich in der Verfüllung vor der Kellerwand." },
      { name: "Siedlungshäuser", text: "Einfach gebaute Häuser mit dünnen Kellerwänden aus Ziegel und niedrigem Sockel." },
    ],
    sections: [
      {
        heading: "Risse aus dem Bergbau",
        paragraphs: [
          "Langendreer gehört seit 1929 zu Bochum und war zuvor eine der großen Bergbaugemeinden der Gegend. Zechen und Bahnanlagen bestimmten den Ort, und für die Belegschaften entstanden Siedlungen, die bis heute das Bild prägen. Unter ihnen wurde über Jahrzehnte Kohle gefördert.",
          "Die Folge sind Senkungen, die nicht gleichmäßig verlaufen. Ein Haus, das auf der Kante einer Senkungsmulde steht, bekommt Zug auf der einen und Druck auf der anderen Seite. Im Keller reißt die Wand schräg, die Ecke öffnet sich, oder die Bodenplatte bricht. Viele dieser Risse sind alt und zur Ruhe gekommen, aber sie bleiben ein offener Weg für Wasser.",
          "Wir prüfen jeden Riss: Ist er feucht, führt er Wasser, bewegt er sich noch? Wasserführende Risse werden angebohrt und unter Druck mit Harz gefüllt. Erst danach ist eine Abdichtung der Fläche sinnvoll.",
        ],
      },
      {
        heading: "Stauwasser im Lehm",
        paragraphs: [
          "Der Boden im Bochumer Osten ist lehmig. Als die Häuser gebaut wurden, hat man die Baugrube mit lockerem Material verfüllt. Diese Verfüllung nimmt Regenwasser auf wie ein Schwamm, während der Lehm ringsum es nicht weiterlässt. Nach einigen nassen Wochen steht das Wasser an der Kellerwand, obwohl das Grundwasser tief liegt.",
          "Typisch ist ein Keller, der im Sommer trocken wirkt und im Winterhalbjahr feuchte Flecken bekommt, oft dort, wo ein Fallrohr oder eine gepflasterte Fläche Wasser ans Haus führt. Wir dichten die betroffenen Wände von innen mit mineralischer Dichtungsschlämme ab und bilden am Wandfuß eine Hohlkehle aus.",
        ],
      },
      {
        heading: "Siedlungshaus: zwei Ursachen zugleich",
        paragraphs: [
          "Im Siedlungshaus treffen wir oft auf eine Mischung. Unten steigt Feuchte im Ziegel auf, weil die Sperrschicht fehlt. Seitlich kommt Wasser durch Risse oder aus der Verfüllung. Wer nur eines davon behandelt, hat nach einem Jahr wieder einen feuchten Keller.",
          "Bei der Messung trennen wir die Ursachen: Feuchteprofil über die Wandhöhe, Salzbelastung, Zustand der Risse. Daraus ergibt sich die Reihenfolge der Arbeiten und ein Festpreis für genau die Wände, die es brauchen.",
        ],
      },
    ],
    faqs: [
      { q: "Mein Keller in Langendreer ist nur im Winter feucht. Warum?", a: "Das spricht für Stauwasser im lehmigen Boden. Regen versickert langsam und drückt zeitweise gegen die Wand. Wir messen am besten in oder nach einer nassen Phase; Fotos mit Datum helfen bei der Einordnung." },
      { q: "Kann ein Riss in der Bodenplatte abgedichtet werden?", a: "Ja. Risse im Boden werden wie Risse in der Wand verpresst. Kommt Wasser flächig durch die Platte, wird sie zusätzlich in die Innenabdichtung einbezogen." },
      { q: "Kommen Sie auch nach Werne und Laer?", a: "Ja, in den gesamten Bochumer Osten. Die Feuchtemessung ist kostenlos, einen Termin gibt es in der Regel innerhalb von 24 bis 48 Stunden." },
    ],
    nearby: ["wattenscheid", "ehrenfeld", "stiepel"],
  },
  {
    slug: "stiepel",
    name: "Stiepel",
    plz: ["44797"],
    title: "Kellersanierung Bochum-Stiepel | Keller abdichten",
    metaDescription: "Kellersanierung in Bochum-Stiepel: Innenabdichtung gegen Hangwasser über Ruhr und Kemnader See, Schimmelsanierung im Souterrain. Messung kostenlos.",
    h1: "Kellersanierung in Bochum-Stiepel",
    lede: "Stiepel liegt am Hang über der Ruhr und dem Kemnader See. Die Häuser haben oft ein ausgebautes Untergeschoss, dessen Rückwand im Berg steckt. Dort drückt Schichtenwasser gegen die Wand. Wir dichten von innen ab.",
    geo: { lat: 51.427, lng: 7.235 },
    around: ["Weitmar", "Querenburg", "Wiemelhausen", "Sundern"],
    factors: [
      { name: "Hanglage zum Ruhrtal", text: "Regenwasser läuft in den Bodenschichten talwärts und trifft auf die bergseitige Kellerwand." },
      { name: "Fels dicht unter dem Boden", text: "Über dem Sandstein liegt nur wenig Erde. Das Wasser fließt auf der Felsschicht entlang direkt zum Haus." },
      { name: "Ausgebaute Untergeschosse", text: "Gästezimmer, Büro oder Einliegerwohnung im Souterrain: Feuchte fällt hier sofort auf und führt schnell zu Schimmel." },
    ],
    sections: [
      {
        heading: "Schichtenwasser am Hang",
        paragraphs: [
          "Stiepel ist der grüne Süden von Bochum, mit der alten Dorfkirche, Feldern und Wohnstraßen, die sich zum Ruhrtal hinunterziehen. Gebaut wurde hier vor allem für Familien: frei stehende Häuser und Doppelhäuser, viele aus den 1960er bis 1980er Jahren, dazu einige alte Höfe und Kotten.",
          "Der Untergrund ist Sandstein mit einer dünnen Auflage aus Lehm. Regen, der oberhalb eines Hauses versickert, kommt nicht weit nach unten. Er läuft auf dem Fels den Hang hinab, bis er auf ein Hindernis trifft, und das ist die Kellerwand. Sie wird dann nicht gleichmäßig feucht, sondern in Streifen und Flecken, die nach Regen wachsen.",
        ],
      },
      {
        heading: "Nur die Wand abdichten, die Wasser bekommt",
        paragraphs: [
          "Am Hang ist das Schadensbild klar verteilt. Die Wand zum Berg ist nass, die Seitenwände im hinteren Teil feucht, die Talseite trocken. Eine Abdichtung aller Wände wäre unnötig. Wir messen jede Wand in mehreren Höhen und legen danach fest, wo abgedichtet wird.",
          "Die betroffenen Flächen erhalten von innen eine mehrlagige mineralische Dichtungsschlämme, am Übergang zum Boden eine Hohlkehle. Einzelne Stellen, an denen Wasser austritt, werden vorher verpresst. Garten, Terrasse und Hangbefestigung bleiben unberührt, weil außen nicht gegraben wird.",
        ],
      },
      {
        heading: "Schimmel im Souterrain",
        paragraphs: [
          "In Stiepel sind viele Untergeschosse zu Wohnräumen ausgebaut, oft mit Vorsatzschalen aus Gipskarton vor der Hangwand. Dahinter bleibt die Wand kalt und feucht. Der Schimmel wächst im Verborgenen, bis der Raum muffig riecht oder sich Flecken am Sockel zeigen.",
          "Wir öffnen die Verkleidung an den auffälligen Stellen und messen die Wand dahinter. Der Befall wird sporensicher entfernt, die Wand abgedichtet und mit Klimaplatten oder Sanierputz mineralisch neu aufgebaut, ohne Hohlraum. So bleibt der Raum auf Dauer bewohnbar.",
        ],
      },
    ],
    faqs: [
      { q: "Bei meinem Haus in Stiepel ist nur die Wand zum Hang nass. Reicht es, diese abzudichten?", a: "Meist ja. Wenn die Messung zeigt, dass die übrigen Wände trocken sind, dichten wir nur die bergseitige Wand und die angrenzenden Bereiche ab. Sie bezahlen nur für die Fläche, die es braucht." },
      { q: "Hilft eine Drainage am Hang besser als eine Innenabdichtung?", a: "Eine Drainage muss von außen bis unter die Kellersohle gegraben und dauerhaft gewartet werden. Am Hang mit Fels im Untergrund ist das aufwendig. Die Innenabdichtung kommt ohne Erdarbeiten aus und hält zeitweise drückendes Wasser zurück." },
      { q: "Es riecht im Untergeschoss muffig, aber die Wand sieht trocken aus. Was tun?", a: "Oft sitzt die Feuchte hinter einer Verkleidung. Wir messen durch kleine Öffnungen und prüfen das Raumklima. Die Messung ist kostenlos." },
    ],
    nearby: ["ehrenfeld", "langendreer", "wattenscheid"],
  },
];
