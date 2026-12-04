// The offline word list: common English words the game accepts. Kept to words of 3 to 7
// letters — the lengths a lane-defence word can actually use. The wave builder also draws
// its target words from this list, so every letter on the field can be part of a real word.
const WORD_TEXT = `
able about above act add age ago air all also always am an and ant any ape apple
apply area arm army art ask ate away baby back bad bag ball band bank bar bare bark
base bat bath bay be beach beam bear beat bed bee beef beer bell belt bend best bet
big bill bird bit bite black blade blame blank blast blaze blend bless blind block blood
blow blue board boat body boil bold bolt bond bone book boost boot born boss both
bottle bottom bow bowl box boy brain branch brave bread break breath breeze brick
bridge bright bring broad broke brook broom brother brown brush bubble bucket budget
build bulk bull bump bunch burn burst bury bus bush busy but buy by cabin cage cake
call calm came camp can canal cancel cancer candle cap cape car card care career
careful carry cart case cash cast cat catch cattle cause cave cease cell cent center
chain chair chalk chance change chaos chap charge charm chart chase cheap check cheek
cheese chef chest chicken chief child chip choice choose chop church circle cite city
civil claim class claw clay clean clear clerk clever click cliff climb clock close cloth
cloud club clue coach coast coat code coffee coin cold collar collect college color
comb come comfort comic common company compare complete concern concert condition
conduct cone connect consider consist constant contact contain content contest control
cook cool cope copy core corn corner correct cost cotton couch could count county
couple course court cousin cover crack craft crash crazy cream create credit creek
crew crime crisis crisp cross crowd crown crude cruel cry cup cure curious current
curtain curve custom cut cute cycle dad daily dairy damage damp dance danger dare
dark data date dawn day dead deal dear death debate debt decade decide deck declare
deep deer defeat defend define degree delay deliver demand demo dense deny depend
depth deputy derive desk despite detail detect develop device devil diagram dial
diamond diary die diet differ difficult dig digital dim dinner direct dirt dirty
discover discuss disease dish dismiss display distance distinct dive divide do dock
doctor dog doll domain donate done door dot double doubt down dozen draft drag drain
drama draw dream dress drift drink drive drop drum dry duck due dull dump dust duty
each eager eagle ear early earn earth ease east easy eat echo edge edit effect effort
egg eight either elbow elder elect elegant element elephant else email embark emerge
empty end enemy energy engage engine enjoy enough enter entire entry equal error escape
even event every exact exam example exceed except exchange excite excuse exercise
exist exit expect explain explore export expose express extend extra eye face fact fail
fair faith fall false family famous fancy far farm fashion fast fat fate father fault
fear feather feature fee feed feel feet fell fellow fence fever few field fierce fight
figure file fill film final find fine finger finish fire firm first fish fit fix flag
flame flash flat flavor flee fleet flesh flex flight float flood floor flour flow flower
fluid fly focus fog fold folk follow food fool foot for force forest forget form formal
former forth fortune forward found four frame free freeze fresh friend from front frost
fruit fuel full fun fund funny fur future gain game gap garden gas gate gather gave
gear gem general gentle get ghost giant gift girl give glad glass gleam glide global
glory glove glow goal goat god gold golf good got govern grab grace grade grain grand
grant grape graph grasp grass grateful grave gray great green greet grief grin grip
ground group grow growth guard guess guest guide guilt guitar gun guy habit hair half
hall hand handle hang happen happy hard harm harvest hat hate have hawk head heal
health hear heart heat heavy heel height held hell help hen her here hero hidden high
hill hint hire his history hit hobby hold hole holiday hollow home honest honor hope
horn horse host hot hotel hour house how huge human humor hunt hurry hurt husband
ice idea ideal if ignore ill image imagine impact imply import impose improve inch
income indeed index indoor industry infant info initial injury inner input inquiry
insect inside insight insist inspire install instance instead instrument insult intact
intend intense interest internal into invent invest invite involve iron island issue
it item its itself jacket jam jar jaw jazz jeans jet job join joint joke journal
journey joy judge juice jump jungle junior junk just keen keep key kick kid kill kind
king kiss kit kitchen knee knew knife knock know lab lack ladder lady lake lamp land
lane language lap large last late laugh law lawn layer lazy lead leaf league lean learn
least leather leave left leg legal lemon lend length lens less lesson let level liar
liberty library lid life lift light like likely limb limit line link lion lip liquid
list listen little live load loan local lock log lonely long look loose lose loss lost
lot loud love low lower luck lunch lung machine mad magic mail main major make male
mall man manage manner many map march mark market marriage married marry mask mass
master match mate math matter may maybe mayor meal mean measure meat media meet
melt member memory mention menu mere merit mess metal method middle might mild mile
milk mill mind mine minor minute mirror miss mission mistake mix mode model modern
mom moment money monitor month mood moon moral more morning most mother motion motor
mount mouse mouth move movie much mud multiple muscle music must mutual my nail name
narrow nation native nature near neat neck need needle negative neglect neighbor
neither nerve nest net network neutral never new news next nice night nine no noble
noise none nor normal north nose note nothing notice notion novel now number nurse nut
oak object observe obtain obvious occasion ocean odd of off offer office officer often
oh oil old on once one only onto open opera opinion oppose option or orange order
organ origin other our out outer output outside over own owner pace pack page pain
paint pair palace pale palm pan panel panic paper parent park part party pass past path
patient pattern pay peace peak pen pencil people pepper per perfect perform perhaps
period permanent permit person pet phase phone photo phrase physical piano pick picnic
picture piece pig pile pilot pin pink pipe pitch place plain plan plane planet plant
plastic plate platform play pleasant please pleasure plenty plot plus pocket poem poet
point polar police policy polite pool poor pop popular port pose position positive
possess possible post pot potato pound pour powder power praise pray precise predict
prefer prepare present president press pressure pretty prevent price pride priest prime
print prior prison private prize probably problem proceed process produce product
profile profit program progress project promise prompt proof proper property propose
protect proud prove provide public pull pulse pump punch punish pupil pure purple
purpose push put quality quarter queen question quick quiet quit quite quote race radio
rail rain raise rally ram random range rank rapid rare rate rather raw reach react read
ready real reason rebel recall receive recent recipe record red reduce refer reflect
reform refuse regard region regret regular relate release relief rely remain remember
remind remote remove rent repair repeat replace reply report represent require rescue
research reserve resist resolve resort resource respect respond rest result retire
return reveal review reward rice rich ride right ring rise risk river road roar roast
rock role roll roof room root rope rose rough round route row royal rub rude rule run
rural rush rust sad safe sail salad sale salt same sample sand sang sat save say scale
scan scare scene school science scope score scout scrap screen screw sea seal search
season seat second secret section sector secure see seed seek seem segment seize
select self sell send sense sent series serious serve session set settle seven several
severe shade shadow shake shall shame shape share sharp she sheep sheet shelf shell
shift shine ship shirt shock shoe shoot shop shore short shot should shoulder shout
show shower shut shy sick side sigh sight sign signal silent silk silly silver similar
simple since sing single sink sir sister sit site six size ski skill skin skirt sky
sleep slice slide slight slim slip slope slow small smart smell smile smoke smooth
snake snap snow so soap soccer social sock soft soil solar sold sole solid solve some
son song soon sorry sort soul sound soup source south space spare speak special speed
spell spend sphere spill spin spirit split spoke sport spot spray spread spring square
stable staff stage stain stair stand star stare start state station stay steady steak
steal steam steel steep steer stem step stick still sting stir stock stomach stone
stood stop store storm story stove straight strain strange stream street stress stretch
strict strike string strip strong struggle student studio study stuff style subject
submit such sudden suffer sugar suggest suit sum summer sun super supply support
sure surface surge surprise surround survey survive suspect sweet swim swing switch
symbol system table tackle tail take tale talent talk tall tank tap tape target task
taste tax tea teach team tear tech tell ten tend tennis tent term test text than thank
that the their them then theory there these they thick thin thing think third this
those though thought thousand threat three throat through throw thumb thus ticket tide
tie tight time tin tiny tip tire title to today toe together toilet token told tomato
tomorrow ton tone tongue tonight too tool tooth top topic total touch tough tour toward
towel tower town toy trace track trade trail train trait travel treat tree trend trial
tribe trick tried trip troop trouble truck true trust truth try tube tune turn twelve
twenty twice twin two type ugly ultimate unable uncle under union unit unite universe
unless until up upon upper upset urban urge us use used useful user usual vacation
valid valley value van various vary vast vegetable vehicle vendor venture verb very
veteran via victim victory video view village visit visual vital vivid voice volume
vote voyage wage wait wake walk wall want war warm warn wash waste watch water wave
way weak wealth weapon wear weather web wedding week weird welcome well west wet what
wheel when where which while white who whole why wide wife wild will win wind window
wine wing winner winter wipe wire wisdom wise wish with within without witness wolf
woman wonder wood wool word work world worry worth would wound wrap wrist write wrong
yard year yell yellow yes yet yield you young your youth zero zone zoo
castle siege attack battle knight dragon sword shield wizard archer warrior kingdom
quest legend letter tower crown throne hero enemy storm flame frost thunder forest
mountain river ocean desert island bridge wall gate king queen prince royal noble
brave bold glory honor valor blade arrow bow helm armor forge anvil magic defend
witch ghost demon angel demon pirate sailor captain soldier guard hunter ranger
palace temple garden meadow valley cliff cave mine gold silver copper bronze iron
steel chain rope ladder window door floor roof stair tower bell drum horn flute
violin piano guitar song dance party feast bread cheese butter honey milk cream
apple grape lemon peach cherry berry melon banana orange mango fruit flower rose
tulip daisy lily grass leaf tree bush root seed plant garden farmer hunter fisher
eagle hawk owl wolf bear lion tiger horse deer rabbit mouse snake frog fish bird
shark whale dolphin octopus crab shrimp turtle lizard monkey elephant giraffe zebra
panda koala kangaroo penguin ostrich peacock swan goose duck chicken pig cow sheep
goat horse donkey camel camel desert oasis mirage storm thunder lightning rainbow
cloud fog mist rain snow hail sleet frost ice glacier volcano lava ash smoke fire
ember spark blaze inferno torch candle lantern lamp light dark shadow ghost spirit
soul mind brain thought dream sleep wake night dawn dusk noon midnight morning
evening afternoon today tomorrow yesterday weekend holiday birthday wedding party
friend family parent child baby brother sister cousin uncle aunt nephew niece grand
mother father daughter son husband wife lover partner companion teammate rival hero
villain monster beast creature human alien robot machine engine rocket satellite
planet comet asteroid galaxy universe cosmos star moon sun earth mars venus jupiter
saturn mercury neptune pluto orbit rocket launch pilot driver sailor captain crew
voyage journey travel adventure explore discover mystery secret puzzle riddle clue
answer question problem solution idea theory science math history art music poetry
story novel drama comedy tragedy opera ballet theater cinema film actor singer dancer
painter sculptor writer poet author reader book page chapter verse rhyme rhythm
melody harmony chorus verse bridge chorus song sing hum whistle chant cheer shout
whisper murmur silence noise sound voice tone echo wave tide current surf beach sand
shell coral pearl treasure chest map compass north south east west left right up down
high low deep shallow wide narrow long short tall big small huge tiny giant dwarf
strong weak fast slow quick rapid swift sudden instant eternal forever always never
sometimes often rarely seldom usually generally normally basically actually really
truly surely certainly probably possibly maybe perhaps almost nearly quite rather
pretty fairly mostly mainly chiefly primarily especially particularly specifically
generally commonly usually ordinarily naturally obviously clearly plainly simply
merely barely hardly scarcely just only even still yet already also too either
neither both each every all any some none one two three four five six seven eight
nine ten first second third fourth fifth sixth seventh eighth ninth tenth hundred
thousand million billion dozen couple pair single double triple half quarter whole
part piece bit chunk slice lump block brick stone rock pebble sand dust dirt mud
clay soil grass weed flower fruit vegetable potato tomato carrot onion garlic pepper
salt sugar coffee tea milk juice water wine beer bread cake pie soup salad pizza
pasta rice noodle meat beef pork chicken fish shrimp egg cheese butter jam honey
breakfast lunch dinner snack feast banquet picnic barbecue grill oven stove pot pan
plate bowl cup glass bottle knife fork spoon napkin table chair sofa bed desk lamp
clock watch phone computer keyboard mouse screen printer paper pen pencil book bag
shoe shirt pants dress coat hat glove scarf boot sock belt tie ring necklace earring
bracelet watch glasses mirror comb brush soap towel tooth brush paste shampoo shower
bath toilet sink mirror window door wall floor ceiling roof attic basement garage
garden yard fence gate path road street avenue boulevard highway bridge tunnel subway
train bus car truck taxi bike motorcycle boat ship plane helicopter rocket balloon
kite parachute anchor sail oar paddle rudder deck cabin mast flag sail wind storm
rain snow hail thunder lightning rainbow cloud sky moon star sun planet comet
`;
export const WORDS = new Set(WORD_TEXT.split(/\s+/).filter(Boolean));

/** Is `word` (any case) a word the game accepts? Words are 3 to 7 letters. */
export function isWord(word) {
  return typeof word === 'string' && word.length >= 3 && WORDS.has(word.toLowerCase());
}

/** A word of `length` the waves can build letters from. */
export function randomWord(random, minLength, maxLength) {
  const pool = WORDS_LIST.filter((w) => w.length >= minLength && w.length <= maxLength);
  return pool[Math.floor(random() * pool.length)];
}

/**
 * `count` words of the given lengths that share no letter with each other (a word may
 * repeat a letter within itself). A wave built from disjoint words has no stranded
 * letters: every letter on the field belongs to exactly one word the player can spell.
 * Returns fewer than `count` when the pool runs out of disjoint words.
 */
export function randomDisjointWords(random, count, minLength, maxLength) {
  const pool = WORDS_LIST.filter((w) => w.length >= minLength && w.length <= maxLength);
  // Greedy: walk the pool in random order, taking a word only when none of its letters
  // is already used by a word taken for this wave.
  const order = [];
  const seen = new Set();
  while (order.length < pool.length) {
    const index = Math.floor(random() * pool.length);
    if (!seen.has(index)) {
      seen.add(index);
      order.push(pool[index]);
    }
  }
  const used = new Set();
  const picked = [];
  for (const word of order) {
    if (picked.length >= count) break;
    let clash = false;
    for (const ch of word) {
      if (used.has(ch)) {
        clash = true;
        break;
      }
    }
    if (clash) continue;
    for (const ch of word) used.add(ch);
    picked.push(word);
  }
  return picked;
}

const WORDS_LIST = [...WORDS];
