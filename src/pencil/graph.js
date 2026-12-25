// Who needs what. Every line was written by hand: a thing or a person, its picture, its name in both languages, and what it could not be without.
// name | picture, colour | English | German | needs, the first ones first
// A picture that begins with @ is a person: hat, tool, what they do, colour of the coat.
const LIST = `
wood | part | cedar wood | Zedernholz | lorry saw cedar feller gluemaker
core | part | graphite | Graphit | miner graphite clay kiln ship
lacquer | part | yellow lacquer | gelber Lack | painter pigment castor tin cotton
ferrule | part | brass ring | Messingring | pressman copper zinc press
rubber | part | eraser | Radiergummi | mixer rapeseed sulphur pumice

cedar | cedar | cedar | Zeder | forester rain sun
feller | @helmet axe strike b5533c | lumberjack | Holzfäller | boots axe bread coffee gloves
gluemaker | @chef ladle stir a8553c | glue maker | Leimkocherin | glue pot firewood soup
saw | saw | saw | Säge | steel sawsmith file oak
lorry | lorry c9452f | lorry | Lastwagen | driver diesel tyre road engine
mill | mill | sawmill | Sägewerk | sawyer blade electricity cedar
sawyer | @cap - strike 4c6b7a | sawyer | Sägerin | earmuffs soup house
forester | @straw stick look 5d7a4a | forester | Försterin | seamap boots dog
driver | @cap cup idle 3f6b7a | driver | Fahrer | coffee radio road bed letter
coffee | cup f3ead9 | coffee | Kaffee | farmer ship sack coffeebush water
farmer | @straw basket strike c98f3a | coffee farmer | Kaffeebäuerin | coffeebush hat school spade
coffeebush | bush b8432e | coffee bush | Kaffeestrauch | rain farmer sun
sack | sack 8a5a34 | jute sack | Jutesack | weaver jute
ship | ship 2f5a68 | ship | Schiff | coffee captain welder harbour lighthouse
captain | @captain - look 2c3e50 | captain | Kapitänin | chart compass weather soup
lighthouse | light | lighthouse | Leuchtturm | keeper lens stone electricity
keeper | @wool lantern look c9762f | lighthouse keeper | Leuchtturmwärter | soup boat book coat
soup | bowl c9684a | soup | Suppe | cook onions salt pot bowl
cook | @chef ladle stir f0e6d2 | cook | Köchin | knife stove onions apron
onions | veg c98a3e | onions | Zwiebeln | gardener spade rain
gardener | @straw spade strike 6a8a55 | gardener | Gärtner | seeds spade boots
salt | pile f0ebe0 | salt | Salz | saltworker sea sun
saltworker | @straw spade strike b9a27a | salt worker | Salzbäuerin | hat boots water
pot | pot b8432e | pot | Topf | steel enamel foundryman
bowl | bowl 7c9aa0 | bowl | Schüssel | potter clay kiln
potter | @bun - stir 9a6a4c | potter | Töpferin | clay kiln water

miner | @helmet pick strike d08a2e | graphite miner | Graphitkumpel | helmet lamp boots bread hoist
graphite | mine 3a3a3e | graphite mine | Graphitmine | hoist pump timber miner
clay | pile b98a62 | clay | Ton | claydigger water spade
claydigger | @cap spade strike 8a6a4a | clay digger | Tongräber | spade boots bread
kiln | furnace | kiln | Brennofen | bricks stoker gas
stoker | @cap spade strike 6a4a3a | stoker | Ofenmann | gloves water bread
helmet | helmet e8a41c | helmet | Helm | plastic moulder
lamp | lamp | lamp | Lampe | glassblower brass oil wick
hoist | gear | winding gear | Fördermaschine | rope steel mechanic
rope | rope | rope | Seil | ropemaker hemp
ropemaker | @cap - stir a5845a | rope maker | Seilerin | hemp gloves music
hemp | plant 6f9150 | hemp | Hanf | rain farmhand
timber | crate c69a68 | pit timber | Grubenholz | feller saw lorry
pump | pump 3f6d8a | pump | Pumpe | mechanic castiron electricity

painter | @wool brush stir d9a02e | lacquerer | Lackiererin | brush mask pigment bicycle
pigment | pile e8a41c | yellow pigment | gelbes Pigment | chemist kiln iron
chemist | @- book stir f2ece0 | chemist | Chemikerin | glasses glass school
castor | plant 8a4a3a | castor plant | Rizinus | castorfarmer rain sun
castorfarmer | @scarf basket strike b5643a | castor grower | Rizinusbauer | sack ox spade
tin | tin e8a41c | tin | Lackdose | tinsmith steel printer
tinsmith | @cap hammer strike 5a6a72 | tinsmith | Blechnerin | hammer gloves radio
cotton | bush f7f2e8 | cotton | Baumwolle | cottonfarmer rain sun
cottonfarmer | @scarf basket strike 7a5a8a | cotton farmer | Baumwollbauer | sack bicycle water
brush | brush e8a41c | brush | Pinsel | brushmaker bristles oak
brushmaker | @bun - stir 8a5a4a | brush maker | Pinselmacherin | bristles glue thread lamp
bristles | pig | hog bristles | Schweineborsten | farmhand grain
mask | crate dfe4e2 | mask | Maske | seamstress cotton
bicycle | bike 2f6a68 | bicycle | Fahrrad | mechanic tyre steel oil

pressman | @cap wrench strike 3e5a72 | press operator | Presserin | earmuffs coffee press
copper | mine b5673a | copper mine | Kupfermine | digger excavator pylon water
digger | @helmet pick strike c9762f | copper miner | Kupferkumpel | bread helmet letter
zinc | ingot a9b3ba | zinc | Zink | smelter ore electricity
smelter | @helmet - strike 7a4a3a | smelter | Hüttenarbeiter | gloves coal water
ore | pile 8a7a6a | ore | Erz | digger train explosives
press | press 3f6d6a | press | Presse | toolmaker steel oil
toolmaker | @- wrench stir 4a5a6a | toolmaker | Werkzeugmacherin | micrometer glasses steel
brass | ingot d9a95a | brass | Messing | copper zinc smelter

mixer | @wool stick stir b86a5a | rubber mixer | Gummimischer | rapeseed gloves recipe
rapeseed | bush f0c22e | rapeseed | Raps | beekeeper tractor rain
sulphur | pile e6cf3e | sulphur | Schwefel | refiner ship
pumice | pile d8d2c8 | pumice | Bimsstein | quarryman volcano ship
quarryman | @straw hammer strike 9a8a72 | quarryman | Steinbrecherin | hammer water bread
volcano | pile 5a4a44 | volcano | Vulkan | -
beekeeper | @straw jar idle e0b04a | beekeeper | Imkerin | hive jar flowers
hive | hive | beehive | Bienenstock | flowers oak beekeeper
flowers | plant d86a4a | flowers | Blumen | gardener rain sun
recipe | letter | recipe | Rezept | paper ink chemist

steel | ingot b9bcc0 | steel | Stahl | steelworker ore coal kiln
steelworker | @helmet stick strike b5533c | steelworker | Stahlkocher | helmet bread coat
coal | pile 2c2a2a | coal | Kohle | miner train lamp
sawsmith | @- hammer strike 6a5a4a | saw smith | Sägenschmied | file steel lamp
file | knife | file | Feile | steel toolmaker
oak | tree | oak | Eiche | forester rain sun jay
jay | hen | jay that buries acorns | Häher, der Eicheln vergräbt | oak
axe | axe | axe | Axt | smith steel ash
smith | @cap hammer strike 5a4638 | blacksmith | Schmiedin | hammer coal water
ash | tree | ash tree | Esche | rain forester
hammer | hammer | hammer | Hammer | smith ash steel
blade | saw | saw blade | Sägeblatt | steel sawsmith oil
boots | boots | boots | Stiefel | shoemaker leather thread nails
shoemaker | @bun hammer strike 8a4a2c | shoemaker | Schusterin | needle leather lamp
leather | coat 8a5a34 | leather | Leder | tanner cow bark
tanner | @scarf stick stir 7a5a3a | tanner | Gerber | water bark gloves
cow | cow | cow | Kuh | grass farmhand vet
vet | @long case idle 4f7a72 | vet | Tierärztin | school car medicine
grass | plant 7a9a4e | grass | Gras | farmhand rain sun
bark | tree | oak bark | Eichenrinde | tanner oak knife
thread | spool d8c9a4 | thread | Garn | spinner cotton
spinner | @scarf - stir 9a5a6a | spinner | Spinnerin | cotton music lamp
needle | spool b8432e | needle | Nadel | steel toolmaker
nails | bolt | nails | Nägel | smith steel
gloves | glove c98f4a | gloves | Handschuhe | seamstress leather thread
seamstress | @bun - stir 6a5a8a | seamstress | Näherin | needle sewing light
sewing | press 2c2a2a | sewing machine | Nähmaschine | mechanic castiron needle
light | lamp | light | Licht | linewoman electricity glass
earmuffs | radio 4a6a72 | ear protection | Gehörschutz | plastic moulder
hat | coat d9b870 | straw hat | Strohhut | straw weaver
straw | wheat d9b24e | straw | Stroh | farmhand sun
bread | bread | bread | Brot | baker flour salt oven
baker | @chef basket stir f2e6cf | baker | Bäckerin | flour oven alarm
flour | sack f4ecdc | flour | Mehl | miller grain
miller | @cap sack idle e6dcc6 | miller | Müllerin | millstone river
millstone | gear | millstone | Mühlstein | stonemason stone
grain | wheat d6a640 | grain | Getreide | farmhand tractor rain
farmhand | @straw spade strike 5a7a9a | farmer | Bauer | boots tractor bread
tractor | tractor 3f7a4a | tractor | Traktor | mechanic diesel tyre
oven | stove | oven | Ofen | bricks firewood stovebuilder
stovebuilder | @cap trowel strike a8553c | stove builder | Ofensetzerin | bricks clay
alarm | clock b8432e | alarm clock | Wecker | watchmaker brass
watchmaker | @- - stir 3c4a5a | watchmaker | Uhrmacherin | glasses light patience
patience | chair_ | patience | Geduld | bed

diesel | barrel 3f6d6a | diesel | Diesel | refiner oil ship
refiner | @helmet wrench look c9762f | refinery worker | Raffineriearbeiterin | helmet valve coffee
oil | barrel 2c2a2a | oil | Öl | driller steel pump
driller | @helmet wrench strike 4a6a72 | driller | Bohrarbeiter | gloves letter supply
supply | ship d9782e | supply boat | Versorgungsschiff | captain diesel steel
valve | gear | valve | Ventil | castiron toolmaker
tyre | tyre | tyre | Reifen | tapper sulphur tyremaker
tapper | @straw knife strike 6a8a55 | rubber tapper | Kautschukzapfer | rubbertree knife jar
rubbertree | tree | rubber tree | Kautschukbaum | tapper rain sun
tyremaker | @cap - strike 4a4a52 | tyre maker | Reifenmacherin | tapper steel coffee
road | bricks | road | Straße | roadworker stone bitumen
roadworker | @helmet spade strike e07a2e | road worker | Straßenarbeiter | shovelful bread water
shovelful | spade | shovel | Schaufel | smith steel ash
bitumen | barrel 2c2a2a | bitumen | Bitumen | refiner oil
engine | engine 5a6a72 | engine | Motor | mechanic castiron bolts
mechanic | @cap wrench stir 3f5a7a | mechanic | Mechanikerin | wrench coffee school
wrench | bolt | wrench | Schraubenschlüssel | steel smith
bolts | bolt | bolts | Schrauben | steel toolmaker
castiron | pot 4a4a4e | cast iron | Gusseisen | foundryman ore coal
foundryman | @helmet stick strike 8a4a34 | foundry worker | Gießerin | gloves sand water
sand | pile e0c79a | sand | Sand | claydigger river
radio | radio b8432e | radio | Radio | radiomaker copperwire singer
radiomaker | @long - stir 5a6a4a | radio builder | Radiobauer | solder glasses
solder | coil b9bcc0 | solder | Lötzinn | smelter
copperwire | coil c9743e | copper wire | Kupferdraht | copper wiredrawer
wiredrawer | @cap - strike 7a5a4a | wire drawer | Drahtzieher | oil gloves
singer | @long - wave b5432e | singer | Sängerin | music water friends
music | fiddle | a song | ein Lied | fiddler violin
fiddler | @cap - stir 5a4a6a | fiddler | Geiger | violin friends
violin | fiddle | violin | Geige | violinmaker spruce strings
violinmaker | @- knife stir 8a5a3a | violin maker | Geigenbauerin | spruce glue patience
spruce | cedar | spruce | Fichte | forester rain sun
strings | coil d9d2c4 | strings | Saiten | shepherd wool steel
friends | bell | friends | Freunde | singer bread music
bed | bed 7c9aa0 | bed | Bett | carpenter wool cotton
carpenter | @cap hammer strike 9a7a4a | carpenter | Tischler | oak nails pencil
pencil | brush e8a41c | another pencil | noch ein Bleistift | sawyer cedar graphite
wool | sheep | wool | Wolle | shepherd grass
shepherd | @wool stick look 7a6a5a | shepherd | Schäferin | dog coat bread
dog | dog | dog | Hund | shepherd bread
letter | letter | a letter from home | ein Brief von daheim | postwoman paper ink
postwoman | @captain case walk d9a02e | postwoman | Postbotin | bicycle boots shoes
shoes | boots | good shoes | gute Schuhe | shoemaker

water | drop | water | Wasser | rain plumber
rain | rain | rain | Regen | sea
sea | drop | the sea | das Meer | rain
sun | sunny | sun | Sonne | -
river | drop | river | Fluss | rain
plumber | @cap wrench stir 4a7a8a | plumber | Installateurin | copper wrench
school | school f0e0bc | school | Schule | teacher chalk books
teacher | @bun book look 4a5a7a | teacher | Lehrerin | book glasses coffee
chalk | board | blackboard | Tafel | quarryman paint
books | book 2f5a68 | books | Bücher | writer printer paper
book | book b8432e | book | Buch | writer printer paper
writer | @long pencil stir 6a4a5a | writer | Schriftsteller | pencil coffee window
window | pane | window | Fenster | glass carpenter
printer | @cap - strike 4a4a52 | printer | Druckerin | ink paper press
ink | bottle 2a3a5a | ink | Tinte | chemist water
paper | paper | paper | Papier | papermaker spruce water
papermaker | @cap stick stir 8a9a8a | paper maker | Papiermacher | water spruce boots
spade | spade | spade | Spaten | smith ash
seeds | sack c9a24a | seeds | Saatgut | gardener letter
jute | plant 8a9a4e | jute | Jute | farmhand rain river
weaver | @scarf - stir a8553c | weaver | Weberin | loom jute music
loom | press a8683c | loom | Webstuhl | carpenter thread

welder | @helmet lantern stir 3f5a6a | welder | Schweißerin | gloves mask steel gas
gas | barrel c9c2b4 | gas | Gas | refiner valve
harbour | crane d9782e | harbour crane | Hafenkran | docker steel electricity
docker | @cap sack walk 5a6a72 | docker | Hafenarbeiter | gloves bread boots
seamap | map | map | Landkarte | surveyor printer
chart | map | sea chart | Seekarte | surveyor printer
surveyor | @straw stick look 6a7a8a | surveyor | Vermesserin | boat compass pencil
compass | clock d9a95a | compass | Kompass | watchmaker magnetite brass glass
magnetite | pile 4a4a4e | magnetite | Magnetstein | digger
weather | radio 2f6a68 | weather report | Wetterbericht | meteorologist radio
meteorologist | @long book look 7a8aa0 | meteorologist | Meteorologe | balloon school coffee
balloon | bottle d9e4e2 | weather balloon | Wetterballon | tapper gas
boat | ship b8432e | boat | Boot | boatbuilder rope
boatbuilder | @wool hammer strike 6a8a92 | boat builder | Bootsbauerin | oak nails tar
tar | barrel 2c2a2a | tar | Teer | spruce stoker
lens | pane | lens | Linse | glassblower sand
glassblower | @- stick stir c97a4a | glassblower | Glasbläser | kiln sand water
glass | bottle 9ab8a8 | glass | Glas | glassblower sand kiln
stone | bricks | stone | Stein | stonemason quarryman
stonemason | @cap hammer strike 8a8a82 | stonemason | Steinmetz | hammer bread
electricity | pylon | electricity | Strom | linewoman turbine copperwire
linewoman | @helmet wrench look e8a41c | line worker | Freileitungsmonteurin | rope gloves helmet
turbine | turbine | wind turbine | Windrad | engineer steel copperwire
engineer | @long book look 4f6a8a | engineer | Ingenieurin | pencil school coffee
pencilmaker | @bun wrench stir c98f3a | pencil maker | Bleistiftmacherin | press gloves coffee
finder | @straw lantern look 4f7a72 | mine owner | Minenbesitzerin | seamap boots lamp
coat | coat 2f5a68 | coat | Mantel | tailor wool buttons
tailor | @- - stir 5a4a5a | tailor | Schneiderin | needle thread light
buttons | bolt | buttons | Knöpfe | pressman brass
house | house f0e2c4 | a warm house | ein warmes Haus | bricklayer carpenter roof window
bricklayer | @helmet trowel strike b5643a | bricklayer | Maurerin | bricks trowel bread
bricks | bricks | bricks | Ziegel | clay kiln brickmaker
brickmaker | @scarf - strike a8553c | brick maker | Zieglerin | clay water
trowel | bricks | trowel | Kelle | smith steel ash
roof | house b8432e | roof | Dach | roofer tiles
roofer | @helmet hammer strike 7a5a4a | roofer | Dachdecker | ladder rope
ladder | ladder | ladder | Leiter | carpenter ash
tiles | bricks | tiles | Dachziegel | brickmaker clay kiln
firewood | stove | firewood | Brennholz | axe feller
stove | stove | stove | Herd | foundryman castiron coal
knife | knife | knife | Messer | cutler steel
cutler | @cap - strike 5a5a62 | cutler | Messermacherin | millstone steel
apron | coat f0e6d2 | apron | Schürze | seamstress cotton
enamel | jar dfe8e6 | enamel | Emaille | glass chemist
plastic | crate e8a41c | plastic | Kunststoff | chemist oil
moulder | @wool - strike 6a7a5a | moulder | Kunststoffformerin | plastic coffee
wick | rope | wick | Docht | spinner cotton
glasses | glasses | glasses | Brille | optician glass
optician | @bun - stir 3f6a6a | optician | Optikerin | lens patience
micrometer | gear | micrometer | Messschraube | toolmaker
iron | pile a8553c | iron ore | Eisenerz | digger train
ox | cow | ox | Ochse | farmhand grass
glue | jar c98f3a | glue | Leim | chemist water
excavator | tractor e8a41c | excavator | Bagger | mechanic diesel steel
pylon | pylon | power line | Stromleitung | linewoman steel
train | train 2f5a68 | train | Eisenbahn | traindriver rails coal
traindriver | @captain lantern look 3a4a5a | train driver | Lokführerin | clock coffee signals
rails | train 8a4a34 | rails | Schienen | steel roadworker
clock | clock 2f6a68 | clock | Uhr | watchmaker brass
signals | lamp | signals | Signale | linewoman electricity glass
explosives | crate b8432e | blasting charge | Sprengladung | chemist paper
medicine | bottle 8a5a34 | medicine | Medizin | chemist glass
car | lorry 7c9aa0 | car | Auto | mechanic engine tyre
jar | jar e0a83a | honey | Honig | beekeeper glass
paint | tin 2f4a41 | paint | Farbe | chemist
`;

export const NODES = new Map();
for (const line of LIST.trim().split("\n")) {
  if (!line.trim()) continue;
  const [id, picture, en, de, needs] = line.split("|").map((text) => text.trim());
  const isPerson = picture.startsWith("@");
  const [first, ...rest] = (isPerson ? picture.slice(1) : picture).split(" ");
  NODES.set(id, {
    id, en, de, isPerson,
    needs: needs === "-" ? [] : needs.split(" "),
    ...(isPerson ? { hat: first, tool: rest[0], act: rest[1], hue: `#${rest[2]}` } : { model: first === "chair_" ? "clock" : first, hue: `#${rest[0] ?? "ffffff"}` }),
  });
}
for (const { id, needs } of NODES.values()) for (const need of needs) if (!NODES.has(need)) throw new Error(`${id} needs ${need}, and nobody wrote it down`);

/** The five parts of a pencil, and around which angle their world grows. */
export const PARTS = ["wood", "core", "lacquer", "ferrule", "rubber"];

/** The way that is walked first, so that all of it is really there: from the graphite of a pencil to the coffee of a crew. */
const TRAIL = ["core", "ship", "coffee", "farmer"];
/** Who stands next to whom around a part, so that those the film speaks of are neighbours. */
const ORDER = ["lorry", "saw", "cedar", "feller", "gluemaker", "miner", "graphite", "kiln", "clay", "ship"];

/**
 * The graph goes in circles (the driver needs coffee, coffee needs a ship, a ship needs steel, steel needs a train, the train needs a driver who
 * needs coffee), so it is walked from the pencil outwards. Everybody comes once before anybody comes twice.
 */
export function unroll(most) {
  const used = new Map();
  const all = [];
  const add = (id, parent) => {
    const one = { ...NODES.get(id), i: all.length, parent, children: [], depth: parent ? parent.depth + 1 : 1 };
    used.set(id, (used.get(id) ?? 0) + 1);
    all.push(one);
    parent?.children.push(one);
    return one;
  };
  const grow = (one) => {
    const above = new Set();
    let isTrail = true;
    for (let up = one; up; up = up.parent) {
      above.add(up.id);
      isTrail &&= TRAIL[up.depth - 1] === up.id;
    }
    const next = isTrail ? TRAIL[one.depth] : undefined;
    const room = one.depth === 1 ? 5 : isTrail ? 4 : one.depth === 2 ? 4 : one.depth === 3 ? 3 : 2;
    // A thing without a person behind it comes from nowhere, so its person always comes along.
    const wanted = one.needs.filter((id) => !above.has(id)).map((id, k) => ({ id, worth: k * 0.3 + (used.get(id) ?? 0) * 3 - (NODES.get(id).isPerson && !one.isPerson ? 6 : 0) - (id === next ? 20 : 0) }));
    wanted.sort((a, b) => a.worth - b.worth);
    for (const { id } of wanted.slice(0, room)) add(id, one);
    one.isGrown = true;
    return next && one.children.find(({ id }) => id === next);
  };
  for (const id of PARTS) add(id);
  for (let one = all[0]; one; ) one = grow(one);
  for (let i = 0; i < all.length && all.length < most; i++) if (!all[i].isGrown) grow(all[i]);
  return all;
}

const BASE = [168, 238, 312, 22, 95]; // where the five parts lie around the middle, in degrees clockwise from the right
const FAR = [0, 17, 33, 49, 65, 80, 95, 109, 122, 134, 145, 155, 164, 172, 180];
/** Gives everybody a place on the paper: x, z. Branches keep together, nobody stands on anybody's foot. */
export function layout(all) {
  const leaves = (one) => (one.leaves = one.children.length ? one.children.reduce((sum, child) => sum + leaves(child), 0) : 1);
  const spread = (one, from, to) => {
    one.angle = (from + to) / 2;
    let at = from;
    if (one.depth === 1 && one.children.every(({ id }) => ORDER.includes(id))) one.children.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
    for (const child of one.children) {
      const wide = ((to - from) * child.leaves ** 0.75) / one.children.reduce((sum, { leaves }) => sum + leaves ** 0.75, 0);
      spread(child, at, at + wide);
      at += wide;
    }
  };
  const parts = all.filter(({ depth }) => depth === 1);
  parts.forEach((one, i) => {
    leaves(one);
    const turn = (degrees) => (degrees * Math.PI) / 180;
    const [before, after] = [BASE[(i + 4) % 5] - (BASE[(i + 4) % 5] > BASE[i] ? 360 : 0), BASE[(i + 1) % 5] + (BASE[(i + 1) % 5] < BASE[i] ? 360 : 0)];
    spread(one, turn((before + BASE[i]) / 2), turn((after + BASE[i]) / 2));
    one.angle = turn(BASE[i]);
  });
  let seed = 3;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const one of all) {
    const r = FAR[one.depth] * (0.94 + random() * 0.12);
    one.x = Math.cos(one.angle) * r;
    one.z = Math.sin(one.angle) * r;
    one.room = one.depth === 1 ? 5.2 : one.isPerson ? 2.2 : 3.3;
    if (one.depth === 2) one.room += 0.9;
  }
  for (let round = 0; round < 260; round++) {
    const heat = 1 - round / 300;
    for (let i = 0; i < all.length; i++) {
      const a = all[i];
      for (let j = i + 1; j < all.length; j++) {
        const b = all[j];
        const [dx, dz] = [b.x - a.x, b.z - a.z];
        const near = a.room + b.room + 0.7;
        const d2 = dx * dx + dz * dz;
        if (d2 >= near * near) continue;
        const d = Math.sqrt(d2) || 0.01;
        const push = ((near - d) / d) * 0.32;
        const [ka, kb] = [a.depth === 1 ? 0 : b.depth === 1 ? 2 : 1, b.depth === 1 ? 0 : a.depth === 1 ? 2 : 1];
        a.x -= dx * push * ka;
        a.z -= dz * push * ka;
        b.x += dx * push * kb;
        b.z += dz * push * kb;
      }
      if (a.parent) {
        const [dx, dz] = [a.parent.x - a.x, a.parent.z - a.z];
        const d = Math.hypot(dx, dz) || 1;
        const pull = Math.max(0, d - (a.room + a.parent.room + 3.2)) * 0.1 * heat;
        a.x += (dx / d) * pull;
        a.z += (dz / d) * pull;
        // Nobody stands nearer to the middle than those they belong to. The middle itself stays free.
        const r = Math.hypot(a.x, a.z) || 1;
        const least = FAR[a.depth] * 0.88;
        if (r < least) {
          a.x *= least / r;
          a.z *= least / r;
        }
      }
    }
  }
  // Those the film speaks of stand close to their part, so that they can be seen from near.
  for (const [ids, x, z] of NEAR) Object.assign(all.find((one) => one.id === ids[0] && one.parent?.id === ids[1]), { x, z, isTold: true });
  return all;
}
const NEAR = [
  [["feller", "wood"], -24.2, -1.6], [["cedar", "wood"], -26, 5.6], [["gluemaker", "wood"], -19.2, -6.2], [["miner", "core"], -18, -13.4], [["graphite", "core"], -14.6, -20.6], [["saw", "wood"], -13.5, 10], [["sawsmith", "saw"], -20.5, 11.4],
  [["ship", "core"], 0.4, -23.6], [["captain", "ship"], 6.2, -21.6], [["coffee", "ship"], -6.4, -25.4], [["farmer", "coffee"], -7.6, -31], [["clay", "core"], -13.2, -29],
];
