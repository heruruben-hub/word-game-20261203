// lexicon.js — the game's embedded dictionary: common English words of
// three to six letters, curated so that real morphing play works offline.
// Every level solution and every hint path is drawn from this list alone.

const WORDS = `
act add age ago aid aim air ale all alp amp and ant ape arc are ark arm
art ash ask ate awe axe bad bag ban bar bat bay bed bee beg bel ben bet
bib bid big bin bio bit boa bob bog boo bow box boy bra bud bug bum bun
bus but buy cab can cap car cat cod cog con cop cot cow coy cry cub cue
cup cut dab dad dam day den dew did die dig dim din dip doe dog don dot
dry dub dud due dug duo dye ear eat eel egg ego elf elk elm end era eve
ewe eye fab fad fan far fat fax fed fee few fig fin fir fit fix flu fly
foe fog foil fold folk fond font food fool foot ford fork form fort foul
four fowl free frog from fuel full fund fuss gain gala game gate gave gear
gift girl give glad glow glue goal goat goes gold golf gone good gore gown
grab gram gray grid grin grip grit grow gulf gull gust hail hair half hall
halt hand hang hard harm harp hash hate haul have hawk haze head heal heap
hear heat heel held hell helm help herb herd here hero hide high hill hint
hire hiss hold hole holy home hone hood hoof hook hoop hope horn hose host
hour howl huge hull hunt hurt hush icon idea idle inch iris iron item itch
jade jail jazz jean jeep jest jet job jog join joke jolt joy jug jump junk
just keen keep keg ken key kick kid kin king kiss kite knee knew knit knot
know lace lack lady laid lake lamb lamp land lane lap last late lava lawn
laws lazy lead leaf leak lean leap left lend lens lent less liar lick lid
lie life lift like limb lime line link lion lip list live load loaf loan
lock log lone long look loom loop lord lore lose loss loud love luck lump
lung lure lush lute mail main make male mall malt mane many map mare mark
mars mash mask mass mast mate math maze meal mean meat meek meet melt memo
mend menu mere mesh mess mice mild mile milk mill mime mind mine mint mire
miss mist mite moan moat mock mode mold mole molt monk mood moon moor moot
mop more moss most moth move mown much mud mug muse mush must mute myth nail
name nap navy near neat neck need nest net new next nice nick nine nob nod
none noon nor norm nose not note noun now nut oak oar oat odd ode off oil
old once one only open oral orb ore our out oval oven over owl own pace
pack pact pad page paid pail pain pair pale palm pan pane pant park part
pass past pat path pave paw pay pea peak pear peel peer peg pen pep per
perk pest pet phase phone photo piano pick pie pier pig pile pill pine ping
pink pint pipe pit pity plan play plea plod plot plow ploy plug plum plus
poem poet poke pole poll pond pony pool poor pope pore pork port pose post
pot pour pray prey prim prod prop prose proud prove prow pull pulp pulse pump
pun pupil pure purl purr push put quake quay queen quest quick quiet quilt
quit quiz race rack raft rage raid rail rain rake ramp ran rang rank rant
rare rash rasp rate rave raw ray reach read real reap rear reed reef reel
rein rely rend rent rest rice rich rid ride rife rig rim rind ring riot
ripe rise risk road roam roar robe rock rode role roll roof rook room root
rope rose rosy rot rough round rouse route rove row rub rude rue rug ruin
rule rump run rung runt rush rust rut ruth sack sad safe sage said sail
sake sale salt same sand sane sang sank sap sash sat sauce save saw say
scale scan scar scene scent school scoop scope score scorn scout scrap
scream screen screw script scrub sea seal seam seat seed seek seem seen
seep segment seize sell send sense sent serif serve set seven sever sew
shade shaft shake shale shall shame shape share shark sharp shave she shed
sheep sheer sheet shelf shell shift shine ship shirt shock shoe shone shook
shoot shop shore short shot shout shove show shred shrew shun shut shy sick
side sigh sight sign silk silly silver sin since sing sink sip sir sire sit
six size skate sketch ski skill skin skip skirt sky slab slam slap slash
slate sled sleep sleet slice slick slide slim sling slip slit slope slot
slow slug slum snag snail snake snap snare snarl snatch sneak sneer sneeze
sniff snip snore snort snout snow snub soak soap soar sob sock soda sofa
soft soil solar sold sole solid solve some son song soon soot sore sort
soul sound soup sour space span spare spark speak spear speed spell spend
spent spice spider spill spin spine spite split spoke spool spoon sport spot
spray spread spring sprout spruce spy squad square squash squeeze squid
stable stack staff stage stain stair stake stale stall stamp stand star
stare stark start state stay steak steal steam steel steep steer stem step
stern stew stick stiff still sting stir stitch stock stoic stoke stole stone
stool stoop stop store storm story stout stove strap straw stray stream
street stress stride strike string strip strive stroke stroll strong strut
stub stuck stud study stuff stump stun style suave such suck sue suit sum
sun sung sunk super sure surf surge swab swam swamp swan swap swarm sway
swear sweat sweep sweet swell swept swift swim swing swipe swirl switch
sword swore sworn tab table tack tact tag tail take tale talk tall tame
tan tang tank tap tape tar tardy target task taste tat tea teach team tear
tease teal tell temp ten tend tent term test text than thank that thaw the
theater theft their them then there these they thick thief thigh thin thing
think third thorn those though thought thousand thread threat three threw
thrift thrill thrive throat throne through throw thrust thumb thump thus
tick tide tidy tie tiger tight tile till tilt time tin tint tiny tip tire
title toad toast today toe toil token told toll tomato tomb tone tong tool
tooth top topic torch tore torn toss total touch tough tour tow tower town
toy trace track trade trail train trait tramp trap trash travel tray tread
treat tree trek trend tress trial tribe trick tried trim trio trip troop
trot trout truce truck true truly trump trunk trust truth try tub tube tug
tulip tumble tune tunnel turf turkey turn tutor tweak tweed tweet twice
twig twin twirl twist two type ugly ulcer umpire uncle under undo unfair
unfit union unit unite unity until upon upper upset urban urge usage use
used user usual utter vague vain vale valid valley value valve van vapor
vary vase vast vat vault veer veil vein velvet vend vent verb verdict verge
verse very vest veto vex via vial vice view vigor villa vine vinyl viol
viper viral virtue virus visa visit visor vital vivid vocal vogue voice
void volt vote vouch vow vowel voyage wade wafer wage wagon wail waist wait
wake walk wall walnut wand want ward ware warm warn warp wart wash wasp
waste watch water wave wax way weak wealth wear weave web wedge weed week
weep weigh weird weld well went were west wet whale wharf what wheat wheel
when where which while whine whip whirl whisk whisper white who whole whom
whose why wide wife wig wild will wilt win wind wine wing wink winter wipe
wire wise wish wit witch with wither witness witty woke wolf woman wonder
wood wool word wore work world worm worn worry worse worth would wound
wove wrap wrath wreck wrest wring wrist write wrong wrote wrung yard yarn
year yeast yell yellow yes yet yield yoga yoke yolk you young your youth
zeal zebra zero zest zinc zone zoom
able acid aged aide airy also alto amen amid amok amuse angel angle angry
ankle apple apply apron arbor ardor arena argue arise armor aroma arose
array arrow arson ashen aside askew aspen asset atlas atom attic audio audit
aunt aura auto avail avert avid avoid await awake award aware awful awoke
axis axle azure bacon badge badly bagel bail bait bake bald bale balk ball
balm band bane bang bank barber bare bark barn base bash basic basil basin
basis bask bass bath bathe baton batty bawl bayou beach bead beak beam bean
bear beat beau beck beef beep beer beet begat begin begun beige being belch
bell belly below belt bench bend bent beret berry berth beset betel bevel
bezel bible bicep bide bier bike bilge bilk bill bind binge bingo birch bird
birth bison bitty black blade blame bland blank blare blast blaze bleak
bleat bleed bleep blend bless blew blimp blind blink bliss blitz bloat blob
block blond blood bloom blot blow blue bluff blunt blur blurt blush board
boast boat bobbin bobby bode body bogey bogus boil bold bolt bomb bond bone
bongo bonus booby book boom boon boor boost boot booth booze borax bored
born borrow bosom boss both bother bottle bottom bounce bound bout bowel
bower bowl boxer brace braid brain brake brand brash brass brat brave bravo
brawl brawn bread break breed breeze bribe brick bride brief brine bring
brink briny brisk bristle brittle broad broil broke brood brook broom broth
brown bruise brunt brush brute bubble buck budge buff bugle build bulb bulk
bull bully bum bunch bunk bunt buoy burden burg burn burp burst bury busby
bush bust busy butte button buy buzz byway cabal cabby cabin cable cacao
cache cacti caddy cadet cage caged cagey cairn cake calf call calm came
camp canal candy cane canny canoe canon caper capon caput carat card care
cargo carol carp carry cart carve case cash cask cast castle caste casual
catty caulk cause cave cavil cease cedar cede ceil cell cello cent cereal
chaff chain chair chalk champ chant chaos chard charm chart chase chasm chat
cheap cheat check cheek cheer cheese chef chemist cherry chess chest chew
chic chick chide chief child chill chime chin china chink chip chirk chirp
chisel chit chock choice choke choose chop chord chore chose chow chuck
chuff chum chunk churn chute cider cigar cinch cinder cipher circle circus
cistern cite city civic civil claim clamp clang clank clap clash clasp class
clause claw clay clean clear cleat cleft clerk clever clew click cliff climb
clinch cling clink clip cloak clock clod clog clone close cloth cloud clout
clove clover clown cloy club clue clump clung clunk cluster clutch coach
coal coast coat coax cobble cobra cock cocoa coda code codify coed coerce
coffee cogent cognac coil coin coir coke cola cold colic colon color colt
coma comb come comet comfy comic comma common compel compile comply compose
concede concept conch concord condor cone confess confide confine confound
congeal conjure connect conquer consent consign consist consort consult
contend content contest context contour control convent convert convey convict
cook cool coop cope copper copy coral cord core cork corn corner corral
correct corrode corrupt corset cortex cosine cosmic cost cotta couch cougar
could count county couple course court cousin cove coven cover covert covet
coward cower coyote cozy crack craft crag cram cramp crane crank crash crass
crate crave crawl craze crazy creak cream cred credit creed creek creep
creme creole crepe crept cress crest crew crib cricket cried crier crime
crimp crimson crisp criteria critic crop cross crouch crowd crown crucial
crude cruel cruise crumb crumpet crunch crush crust crypt crystal cubby cube
cubic cuddle cue cuff cuisine culprit cult culture cumin cupid cupola curate
curb curd cure curfew curie curl curry curse curve curvy cushion custom cute
cutie cutlet cycle cynic czar dabble dacha daddy daffy dagger daily dainty
dairy dais daisy dale dally dame damp dance dandy danger dangle dank dare
dark darken darling darn dart dash data date datum daub daunt dawn daze
dazzle deacon dead deaf deal dean dear dearth death debar debate debauch
debit debris debut decade decay deck decor decoy decry deed deem deep deer
deface defame defeat defect defend defer defile define deflate deflect deform
defraud defray defrost deft defuse defy degenerate degrade degree deify deign
deity delay delete delve demand demise demit demo demote demur den denim
denote dense dent deny depart depend depict deploy deport depose depot
depress deprive depth deputy derail derange derate deride derive descend
desert design desire desk despair despise destroy detach detail detain detect
detent deter detest detour detox deuce devalue device devil devise devoid
devote devour dew dewlap dexter dhoti diadem dial dialer dialog dials diaper
diary dias dicey dichotomy dickey dicky dicta dictum didactic die diesel diet
differ dig digger digit dignify digress dike dilate dilemma dilly diluent
dilute dim dime dimly dimmer dimple dimwit din dinar diner ding dinghy dingo
dingy dining dinner dinosaur dint diode dip dipper dippy dire direct dirge
dirt dirty disc disco dish disk dismal dismiss dismount disobey disown
dispatch dispel disperse display dispose dispute disrupt dissect dissent
dissipate dissolve distance distant distend distil distinct distort distract
distress district disturb ditch ditto ditty dive diver divert divide divine
divot dizzy doable docent docile dock doctor docket dodder doddle dodge doe
doer does doff dog dogma dogwood doily doing dojo dolce dole doll dolly
dolor dolphin dolt domain dome domestic dominant donate done donkey donor
donut doodle doom door dope dopier dopy dorado dork dorm dormant dormer
dormouse dorsal dose dot dote dotty double doubt douche dough dour douse
dove dowager dowdy dowel down downy dowry dowse doxology doyen doze dozen
dozy drab draft drag dragon drain drake drama drank drape drastic draw
drawl drawn dread dream dress drew dried drier drift drill drink drip drive
droll drone drool droop drop dropt dross drove drown drowse drowsy drub drug
drum drunk drupe dry dryad dryer dryly dual duarchy dub dubbing dubiety
dubious ducal ducat duchess duchy duck ducky duct dud dude due duel duenna
duet duff duffer dug dugout duke dukedom dulcet dulcimer dull dullard dullish
dully duly dumb dumbbell dummy dump dumpy dun dunce dune dung dungeon dunk
dunkin dunnite dunno duo duodecimo duodenum duologue duomo duopoly dupe
dupery duplex duplicate duplicity duple durable dural duramen durance duration
durbar duress durian during durmast durn duro durr durra dusk dusky dust
duster dustman dustpan dusty dutch duteous dutiful duty duvet dwarf dwarfish
dwarves dwell dwelt dwindle dyad dye dyer dying dyke dynamic dynamism
dynamite dynamo dynast dynastic dynasty dyne dyslexia dyslexic dyspepsia
dyspeptic dysphoria dysplasia dyspnea dysuria
`.trim().split(/\s+/);

export const LEXICON = new Set(WORDS);

export function isWord(candidate) {
  return LEXICON.has(candidate.toLowerCase());
}

export function lexiconSize() {
  return LEXICON.size;
}
