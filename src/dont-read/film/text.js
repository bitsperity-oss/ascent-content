// Every word of the film. In a paragraph the word between stars is torn open.
/** What the narrator speaks, in the order of the film. shared/together/speak.py makes the sound of each. */
export const told = ["page", "forget", "word", "flock", "reach", "radius", "better", "turn", "more", "nowhere", "ask", "line", "ascent", "stepOne", "stepTwo", "stepThree", "alone", "sky", "dark", "yours", "take", "next"];
export const spoken = {
  en: {
    title: "Reach In",
    page: "The man by the river opens his old schoolbook. This page describes how birds gather before they settle for the night.",
    forget: "He knows this flock from his window. One thing still puzzles him. How does a turn travel from one end to the other?",
    word: "Let’s stay with one word.",
    flock: "Starlings. A research team photographed real flocks over Rome from different angles and reconstructed the position of each bird in space.",
    reach: "Look at the bird in the light. Who’s flying close to it? Now the flock spreads out. How many neighbours does it keep?",
    radius: "Draw a fixed circle around it and soon only two birds are inside. Pick its seven nearest neighbours and the circle simply grows.",
    better: "A fixed number of neighbours fitted the Rome data better. Six or seven on average. For our model we choose exactly seven.",
    turn: "Too close? Move away. Then close the gap and match direction. Small corrections can add up to one wide turn.",
    more: "And now the sea. A beating heart. Letters circling a planet. Look at the inner ring. It gets around faster.",
    nowhere: "Every model invites the same question. What did someone observe? And which rules did they choose to represent it?",
    ask: "The man by the river writes a sentence. Behind the big rock the leaves float a little way upstream.",
    line: "One observation for others to check. Other people know things he’s never thought about.",
    ascent: "This is Ascent. Each light on the mountain stands for a work somebody shares.",
    stepOne: "The author signs the work. You can check the signature. Whether the explanation is right is a separate question.",
    stepTwo: "Ascent opens the work in its own isolated window. It can even compute an entire flock right here on your device.",
    stepThree: "If you learned something you can give the work a light. Or choose to support its author with a few sats.",
    alone: "If you find a better explanation, you can share a model of your own.",
    sky: "Every perspective changes the mountain a little.",
    dark: "One spot is still dark.",
    yours: "What do you see every day that someone else has yet to discover?",
    take: "A whole model might begin with one sentence by a river.",
    next: "And down in the valley, it’s almost light.",
    s1: "Sign a work", s2: "Open it in isolation", s3: "Give thanks",
    truth: [
      "Ballerini and colleagues reconstructed flocks of starlings above Rome in three dimensions. The patterns were more consistent with an average of six to seven neighbours than with one fixed distance. It is an inference from particular flocks.",
      "The circle is a separate, two-dimensional example. The centre bird is excluded from the count. The other birds move farther apart. Two remain inside the original circle. A circle reaching the seventh nearest bird grows.",
      "Your device computes the larger flock on the page. A bird avoids collisions, follows nearby motion and moves towards its neighbours. We also guide the flock over the page and let the birds carry letters. Those are choices for this film.",
      "The letters in orbit follow a simplified rule. Double the orbital radius and one revolution takes about 2.8 times as long. The rings and the ink are illustrations.",
      "The note about the stream is one observation in our story. A model could explain it. Other people can test the idea. The lights on the mountain represent works in Ascent.",
    ],
  },
  de: {
    title: "Greif hinein",
    page: "Der Mann vom Fluss schlägt sein altes Schulbuch auf. Hier steht, wie Vögel vor dem Schlafengehen zusammenfinden.",
    forget: "Er kennt den Schwarm von seinem Fenster aus. Eine Frage hat er bis heute. Wie kommt die Kurve von einem Ende ans andere?",
    word: "Bleiben wir bei einem Wort.",
    flock: "Stare. Ein Forschungsteam hat echte Schwärme über Rom aus mehreren Blickwinkeln aufgenommen und die Positionen der Vögel im Raum rekonstruiert.",
    reach: "Schau auf den Vogel im Licht. Wer fliegt in seiner Nähe? Jetzt zieht sich der Schwarm auseinander. Wie viele Nachbarn bleiben ihm?",
    radius: "Ziehen wir einen festen Kreis um ihn, bleiben bald nur zwei Vögel darin. Nehmen wir die sieben nächsten, wächst der Kreis einfach mit.",
    better: "Zu den Daten aus Rom passte eine feste Zahl von Nachbarn besser. Im Mittel sechs bis sieben. In unserem Modell wählen wir genau sieben.",
    turn: "Zu nah? Ausweichen. Dann wieder Anschluss finden und die Flugrichtung angleichen. So kann aus kleinen Korrekturen eine große Kurve werden.",
    more: "Und jetzt das Meer. Ein schlagendes Herz. Buchstaben, die einen Planeten umkreisen. Schau auf den inneren Ring. Er kommt schneller herum.",
    nowhere: "Bei jedem Modell lohnt dieselbe Frage. Was hat jemand beobachtet? Und welche Regeln hat er für die Darstellung gewählt?",
    ask: "Der Mann vom Fluss schreibt einen Satz auf. Hinter dem großen Felsen treiben die Blätter ein Stück flussaufwärts.",
    line: "Eine Beobachtung. Zum Nachprüfen. Andere Menschen kennen sich mit ganz anderen Dingen aus.",
    ascent: "Das ist Ascent. Jedes dieser Lichter am Berg steht für ein Werk, das jemand mit anderen teilt.",
    stepOne: "Wer ein Werk veröffentlicht, signiert es. Die Signatur lässt sich prüfen. Ob die Erklärung stimmt, bleibt eine eigene Frage.",
    stepTwo: "Ascent öffnet das Werk in einem eigenen, abgeschirmten Fenster. Es kann sogar hier auf deinem Gerät einen ganzen Schwarm berechnen.",
    stepThree: "Wer etwas gelernt hat, kann dem Werk ein Licht geben. Oder die Person dahinter freiwillig mit ein paar Sats unterstützen.",
    alone: "Und wer eine bessere Erklärung findet, kann ein eigenes Modell danebenstellen.",
    sky: "Mit jeder Perspektive verändert sich der Berg ein wenig.",
    dark: "Eine Stelle liegt noch im Dunkeln.",
    yours: "Was siehst du jeden Tag, das andere erst entdecken müssten?",
    take: "Vielleicht beginnt ein ganzes Modell mit einem Satz am Fluss.",
    next: "Und dort, im Tal, wird es langsam hell.",
    s1: "Ein Werk signieren", s2: "Geschützt öffnen", s3: "Freiwillig danken",
    truth: [
      "Ballerini und sein Team rekonstruierten die räumliche Verteilung von Staren über Rom. Die Muster passten besser zu durchschnittlich sechs bis sieben Nachbarn als zu einer festen Entfernung. Dieser Befund bezieht sich auf die untersuchten Schwärme.",
      "Der Kreis ist ein eigenes Beispiel in der Ebene. Der Vogel in der Mitte zählt nicht mit. Die Tiere rücken auseinander. Im ursprünglichen Kreis bleiben zwei andere. Soll der siebte Nachbar dazugehören, wächst der Kreis mit.",
      "Den großen Schwarm auf der Buchseite berechnet dein Gerät. Jeder Vogel weicht aus, gleicht seine Richtung an und sucht Anschluss. Zusätzlich halten wir den Schwarm im Bild und lassen die Tiere Buchstaben tragen. Das sind gestalterische Entscheidungen.",
      "Die Buchstaben im Ring folgen einer vereinfachten Regel. Bei doppeltem Bahnradius dauert ein Umlauf etwa 2,8-mal so lange. Ringe und Druckerschwärze sind Illustrationen.",
      "Der Satz über den Fluss ist eine Beobachtung in unserer Geschichte. Ein Modell könnte sie erklären. Andere können die Idee überprüfen. Die Lichter am Berg stehen für Werke in Ascent.",
    ],
  },
};

export const page = {
  en: {
    head: "Chapter 7. Nature.",
    text: [
      "Hold a cork in the *sea* and let it go. Watch a small wave pass. The cork rises and falls. Wind can give energy to waves, which carry that energy across the water. A wind-driven current can also take the cork far away.",
      "The *heart* is a muscle with four chambers. Blood flows from the right side to the lungs. From the lungs it returns to the left side, which sends it out to the body. Valves help keep the flow going in the right direction.",
      "As winter light fades, *starlings* gather in great flocks. A dark ribbon sweeps over the rooftops of Rome. Seen from the ground, two birds may seem very close together. How far apart are they really? What does each bird see?",
      "The *gravity* of Saturn holds many small pieces of ice and rock in orbit. They form a ring system. Imagine marking two pieces, one near the planet and one farther away. Which one completes a circle first?",
      "A cloud of gas can give birth to a *star*. Gravity draws the gas together. In a star like our Sun, hydrogen nuclei join to form helium in the hot core. This process, called nuclear fusion, releases energy that can reach us as light.",
      "Where does a plant begin? A bean *seed* already contains an embryo. If conditions are right, the seed absorbs water. A first root breaks through the coat and anchors the seedling. The shoot grows upward into the light.",
    ],
    ask: "Behind the big rock the leaves float a little way upstream.",
  },
  de: {
    head: "Kapitel 7. Natur.",
    text: [
      "Ein Korken schwimmt auf dem *Meer*. Eine kleine Welle hebt ihn an und lässt ihn wieder sinken. Der Wind kann Wellen in Bewegung setzen. Sie tragen Energie über das Wasser. Eine Strömung kann den Korken weit vom Ufer forttragen.",
      "Das *Herz* besteht aus Muskelgewebe. Rechts pumpt es Blut zur Lunge. Von dort fließt das Blut zur linken Seite zurück. Sie pumpt es in den Körper. Die Herzklappen helfen dabei, dass das Blut in die richtige Richtung fließt.",
      "In der Dämmerung sammeln sich *Stare* über den Dächern Roms. Ein dunkles Band schwingt durch den Himmel. Von der Straße aus sehen zwei Vögel wie Nachbarn aus. Wie weit sind sie wirklich voneinander entfernt? Was sieht der einzelne Vogel?",
      "Die *Schwerkraft* des Saturn hält unzählige Stücke aus Eis und Gestein auf ihren Bahnen. Zusammen bilden sie Ringe. Stell dir vor, du könntest zwei Stücke markieren, eines innen und eines außen. Welches kommt zuerst wieder bei dir vorbei?",
      "Aus einer Wolke aus Gas kann ein *Stern* entstehen. Die Schwerkraft zieht das Gas zusammen. Im heißen Kern unserer Sonne verschmelzen Wasserstoffkerne zu Helium. Diese Kernfusion setzt Energie frei, die uns als Licht erreichen kann.",
      "Wo beginnt eine Pflanze? Im *Samen* einer Bohne steckt schon ein Keimling. Wenn die Bedingungen stimmen, nimmt die Bohne Wasser auf. Eine erste Wurzel durchbricht die Schale. Sie gibt der jungen Pflanze Halt. Der Spross wächst zum Licht.",
    ],
    ask: "Hinter dem großen Felsen treiben die Blätter ein Stück flussaufwärts.",
  },
};

/** What the mountain is written with: things that somebody knows, mostly because somebody showed them. */
export const known = {
  en: `A loaf is done when it sounds hollow underneath.
Knock on a melon and listen for the low note.
Swallows fly low when the insects do.
If the knot slips, you made half of it in the wrong direction.
The dull knife is the one that cuts you.
Put the bass in first, then everybody knows where to stand.
A horse tells you with its ears.
Warm the pot before the tea goes in.
Some people can smell the snow coming.
The two end stars of the Plough point to the north.
Breathe slowly yourself, and the baby will follow.
Plane with the grain and the wood will sing.
Moss grows on every side of a tree if the wood is damp enough.
You hear the crack in a bell long before you see it.
Learn to fall first, then to skate.
Bees dance to say where the flowers are.
A scythe wants to be whetted every few minutes.
Dig where the nettles grow, the soil is rich there.
Count the seconds after the flash: three of them make a kilometre.
Leave the rice alone while it cooks.
Ask the second question. The first answer is only manners.
A boat that is no faster than the water cannot be steered.
When a little glue squeezes out, there is enough of it.
Look beside a faint star, not at it, and you will see it.
In the dark, wait twenty minutes. Your eyes are still arriving.
An oak gives its best wood to somebody who isn’t born yet.
My grandfather tied the same knot into every net, and I still can.
Water the roots, not the leaves.
Tune by the beats. When they stop, the two strings agree.
You can read the wind on the water: the dark patches are gusts.
A good sentence can be said in one breath.
To draw a hand, draw the air between the fingers.
Wet the brick, or it drinks the mortar dry.
Hold the chisel like a bird, so that it neither flies off nor chokes.
The dough is ready when a dent comes back slowly.
Step on the edge of the stair and it will not creak.
A dog that turns its head away is asking for peace.
Clay remembers how you touched it, even after the kiln.
Sew the button on over a match, so that it has room to breathe.
Rub the zip with a candle and it runs again.
The full moon rises when the sun goes down.
The lime trees bloom last and hum the loudest.
Cold hands make the better pastry.
An egg that floats is too old.
Say the name back to them and you will keep it.
The shortest pencil beats the longest memory.
A wall dries from the outside and lies about it.
Two thin coats are better than a thick one.
When she stops answering the phone, it is time to visit.
Let them win once, and never tell them.
On a swing, lean back on the way forward.
Compost should be as damp as a wrung-out sponge.
The yeast is alive. Be nice to it.
A photograph gets better when you take one step closer.
A cat that blinks at you slowly trusts you.
You don’t hold a tune, you lean on it.
Tap the lid all the way round and it gives up.
Before you solder, make it clean. Then make it clean again.
Ivy only borrows the tree. It drinks from its own roots.
An owl makes no sound, because its feathers are combed at the edge.
Read the last page of the contract first.
Rosemary likes to be forgotten.
The best seat in the theatre is wherever the lighting man sits.
Tell the joke to the one who isn’t laughing yet.
A spring that never freezes comes from deep down.
Ten minutes of scales, then play whatever you want.
If the soup is too salty, make more soup.
A swarm of bees is gentle. It has no home to defend.
Iron is ready when it has the colour of a ripe cherry.
Sit down with the old ones. They will start by themselves.
Children learn to whistle on a day when nobody is teaching them.
You find the hole in a tyre with a bowl of water.
A sail that flaps is asking to be pulled in.
Snow squeaks when it is colder than about ten below.
Grief comes in waves. You learn to float.
Write the letter tonight, post it in the morning.
To split a log, aim for the block underneath.
Nobody forgets how to ride a bicycle, and nobody can explain it.
My mother could tell by the footsteps which one of us was coming home.
The sourdough in our kitchen is older than I am.
When the crickets get slower, the night is getting colder.
A question mark is a hook. Hang something on it.
The first pancake is for the cook.
Olive trees forgive you almost anything.
If you want to hear the nightingale, go out when you can’t sleep.
The light is best in the hour before it is gone.
Lay the first course dead level, and the wall builds itself.
You can tell the depth of a well by counting after the stone.
Let the paint drip into the tin, not down your sleeve.
Sing it wrong and loud once, then you will find it.
A shy person talks best while washing up.
Somebody showed me this, so I am showing you.`,
  de: `Ein Brot ist fertig, wenn es unten hohl klingt.
Klopf an die Melone und hör auf den tiefen Ton.
Schwalben fliegen tief, wenn die Mücken tief fliegen.
Rutscht der Knoten, dann ging die zweite Hälfte falsch herum.
Man schneidet sich am stumpfen Messer.
Zuerst der Bass, dann wissen alle, wo sie stehen.
Ein Pferd sagt es dir mit den Ohren.
Wärm die Kanne an, bevor der Tee hineinkommt.
Manche Leute riechen den Schnee, bevor er fällt.
Die zwei hinteren Sterne im Großen Wagen zeigen nach Norden.
Atme selbst langsam, dann schläft das Kind mit ein.
Hoble mit der Faser, und das Holz singt.
Moos wächst rund um den Baum, wenn es nur feucht genug ist.
Den Sprung in der Glocke hört man lange, bevor man ihn sieht.
Lern zuerst fallen und dann Schlittschuh laufen.
Bienen tanzen, um zu sagen, wo die Blumen stehen.
Eine Sense will alle paar Minuten gewetzt werden.
Grab dort, wo die Brennnesseln stehen, da ist der Boden gut.
Zähl nach dem Blitz: Drei Sekunden sind ein Kilometer.
Lass den Reis in Ruhe, solange er kocht.
Stell die zweite Frage. Die erste Antwort ist nur Höflichkeit.
Ein Boot, das nicht schneller ist als das Wasser, lässt sich nicht steuern.
Quillt ein bisschen Leim heraus, dann war es genug.
Schau neben den schwachen Stern, dann siehst du ihn.
Wart im Dunkeln zwanzig Minuten. Deine Augen sind noch unterwegs.
Eine Eiche schenkt ihr bestes Holz jemandem, der noch nicht geboren ist.
Mein Großvater band denselben Knoten in jedes Netz, und ich kann ihn noch.
Gieß die Wurzeln, nicht die Blätter.
Hör auf die Schwebung. Wenn sie steht, sind sich zwei Saiten einig.
Den Wind liest man auf dem Wasser, die dunklen Flecken sind Böen.
Ein guter Satz passt in einen Atemzug.
Wer eine Hand zeichnen will, zeichnet die Luft zwischen den Fingern.
Mach den Ziegel nass, sonst trinkt er den Mörtel leer.
Halt das Stemmeisen wie einen Vogel, der nicht wegfliegen und nicht ersticken soll.
Der Teig ist so weit, wenn eine Delle langsam zurückkommt.
Tritt am Rand auf die Stufe, dann knarrt sie nicht.
Ein Hund, der den Kopf wegdreht, bittet um Frieden.
Ton merkt sich, wie man ihn angefasst hat, auch nach dem Brennen.
Näh den Knopf über einem Streichholz an, dann hat er Luft.
Reib den Reißverschluss mit einer Kerze ein, dann läuft er wieder.
Der Vollmond geht auf, wenn die Sonne untergeht.
Die Linden blühen zuletzt und summen am lautesten.
Kalte Hände machen den besseren Mürbteig.
Ein Ei, das schwimmt, ist zu alt.
Sag den Namen einmal zurück, dann behältst du ihn.
Der kürzeste Bleistift schlägt das längste Gedächtnis.
Eine Mauer trocknet von außen und flunkert dabei.
Zweimal dünn streichen ist besser als einmal dick.
Wenn sie nicht mehr ans Telefon geht, ist es Zeit für einen Besuch.
Lass sie einmal gewinnen und erzähl es ihnen nie.
Auf der Schaukel lehnt man sich beim Vorschwingen zurück.
Kompost soll so feucht sein wie ein ausgedrückter Schwamm.
Die Hefe lebt. Sei nett zu ihr.
Ein Foto wird besser, wenn du einen Schritt näher gehst.
Eine Katze, die dich langsam anblinzelt, vertraut dir.
Eine Melodie hält man nicht fest, man lehnt sich an.
Klopf den Deckel ringsum ab, dann gibt er auf.
Vor dem Löten putzen. Und dann noch einmal putzen.
Efeu leiht sich den Baum nur. Er trinkt aus eigenen Wurzeln.
Eulen hört man nicht, weil ihre Federn am Rand gekämmt sind.
Lies beim Vertrag zuerst die letzte Seite.
Rosmarin mag es, wenn man ihn vergisst.
Der beste Platz im Theater ist der neben dem Beleuchter.
Erzähl den Witz der Person, die noch nicht lacht.
Eine Quelle, die nie zufriert, kommt aus der Tiefe.
Zehn Minuten Tonleitern, dann spiel, was du willst.
Ist die Suppe versalzen, dann koch mehr Suppe.
Ein Bienenschwarm ist friedlich. Er hat kein Haus zu verteidigen.
Eisen ist so weit, wenn es aussieht wie eine reife Kirsche.
Setz dich zu den Alten. Sie fangen von selbst an.
Pfeifen lernen Kinder an einem Tag, an dem es ihnen keiner beibringt.
Das Loch im Schlauch findet man mit einer Schüssel Wasser.
Ein Segel, das flattert, will dichter geholt werden.
Schnee knirscht erst richtig, wenn es kälter ist als minus zehn.
Trauer kommt in Wellen. Man lernt, sich tragen zu lassen.
Schreib den Brief heute Abend und wirf ihn morgen ein.
Beim Holzspalten zielt man auf den Hackstock darunter.
Radfahren verlernt keiner, und erklären kann es auch keiner.
Meine Mutter hörte an den Schritten, wer von uns heimkam.
Der Sauerteig in unserer Küche ist älter als ich.
Wenn die Grillen langsamer werden, wird die Nacht kälter.
Ein Fragezeichen ist ein Haken. Häng etwas dran.
Der erste Pfannkuchen gehört dem Koch.
Olivenbäume verzeihen einem fast alles.
Wer die Nachtigall hören will, geht hinaus, wenn er nicht schlafen kann.
Das Licht ist am schönsten in der Stunde, bevor es geht.
Leg die erste Reihe genau waagrecht, dann baut sich die Mauer von selbst.
Wie tief der Brunnen ist, zählt man, bis der Stein ankommt.
Sing es einmal laut und falsch, dann findest du es.
Wer schüchtern ist, redet am besten beim Abwaschen.
Das hat mir jemand gezeigt, also zeig ich es dir.`,
};
