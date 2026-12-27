/* More questions for the same 12 steps, and eight more kinds of challenge. Added on to questions.js.
   part  : word with a gap | right letters | wrong | wrong        beats: word=number of syllables
   start : word | starts with the same sound | no | no             swap : word | change this | to this | right | wrong | wrong
   odd   : the one that does not belong | three that do            sight: four tricky words (one is picked and spoken)
   riddle: clues | right | wrong | wrong                           seq  : first > next > last */
{const MORE=[
{ /* 1 */
part:`c_t|a|i|o
p_g|i|o|e
b_s|u|a|i
_og|d|b|p
be_|d|b|t
s_n|u|i|e`,
beats:`cat=1 dog=1 happy=2 sunset=2 bed=1 banana=3`,
start:`sun|sit|cat|top
bed|bug|dog|pig
map|mud|net|hat
dog|dig|bag|pet
ten|top|pin|den`,
swap:`cat|c|h|hat|cot|cap
pig|p|w|wig|peg|pin
sun|s|r|run|sin|sub
bed|b|r|red|bad|beg
hop|h|t|top|hip|hot`,
odd:`bus|cat|dog|pig
red|hat|cap|wig
bed|run|hop|sit
pig|cup|pot|pan
sun|ten|six|two`,
sight:`the to he she
is his as has
I a an at
we me he be
you your no go`,
riddle:`I can bark. I wag. I am a pet.|dog|cat|hen
I am hot. I am up in the sky.|sun|bed|mud
You can sip from me.|cup|hat|rug
I am pink. I sit in the mud.|pig|bat|fox`,
seq:`Sam gets a cup.>He fills the cup.>He sips from the cup.
The pup runs in mud.>Mom gets the tub.>The pup is not muddy.
Dad gets a pan.>He cooks the egg.>I eat the egg.`,
build:`t-e-n
f-a-n
m-u-d
b-o-x`,
rhyme:`ten|pen|tan|tin
mud|bud|mad|mug`,
gap:`I sip from a ___.|cup|cat|run
The bug sat on the ___.|rug|ran|big`,
mean:`opposite|sit|stand|six|hop
same|dad|father|dog|red`,
quick:`A cup can run and hop.|0
A pup can sit on a rug.|1`,
story:`Tim has a net. He sees a big bug. The bug is red. Tim gets the bug, but then he lets it go.|What did Tim do at the end?|Let the bug go|Sat on the bug|Got a dog`,
order:`I can see a red bug.`},
{ /* 2 */
part:`b_ll|e|a|o
du_|ck|ch|sh
hi_|ll|ss|ck
v_n|a|u|i
ki_|ss|ll|ck`,
beats:`fish=1 rabbit=2 sock=1 window=2 potato=3 basket=2`,
start:`van|vet|fan|web
fox|fill|vat|pot
nut|nap|mop|hut
yes|yell|jet|wet
kick|cut|get|sick`,
swap:`net|n|w|wet|not|nut
back|b|s|sack|buck|bat
hill|h|p|pill|hall|hull
fan|a|u|fun|fin|van
sock|s|r|rock|sick|sack`,
odd:`hill|sock|hat|vest
milk|van|bus|jet
hen|jam|egg|bun
kick|leg|hand|lip
rock|doll|ball|kite`,
sight:`was saw has wash
said sad side sand
of off on if
they then them the
do to go so`,
riddle:`I have legs and a top. You sit at me to eat.|table|sock|van
I lay eggs. I live on a farm.|hen|cat|fish
You put me on a foot. I am soft.|sock|cup|bell
I am white. You can drink me from a glass.|milk|jam|sand`,
seq:`Ben gets his bat.>He hits the ball.>He runs fast.
Meg fills the tub.>She gets in and scrubs.>She gets a towel to dry off.
The hen sits on an egg.>The egg cracks.>A chick pops out.`,
build:`h-i-ll
d-u-ck
r-o-ck
k-i-ss`,
rhyme:`bell|tell|ball|bill
duck|luck|dock|deck`,
gap:`I put a sock on my ___.|foot|bell|van
Ring the ___ for lunch.|bell|hill|kiss`,
mean:`same|ill|sick|hill|fun
opposite|lost|found|last|lock`,
quick:`A duck can swim in a pond.|1
A rock can yell at a van.|0`,
story:`Nan has a black cat. The cat is on top of the bus. It will not get off. Nan gets a can of fish. The cat runs to Nan.|Why did the cat run to Nan?|It wanted the fish|It was sad|It saw a dog`,
order:`The duck sat on a rock.`},
{ /* 3 */
part:`_ag|fl|sm|tr
_im|sw|gl|dr
_ap|cl|st|br
_um|dr|sl|fr
_ab|gr|sp|pl`,
beats:`clap=1 dragon=2 spider=2 swim=1 umbrella=3 frog=1`,
start:`frog|from|trap|log
clap|clip|grab|slap
stop|step|top|chop
drum|drip|brim|trip
plug|plan|blog|glad`,
swap:`clap|cl|sn|snap|clip|slap
drip|i|o|drop|drag|trip
sled|e|i|slid|slip|shed
grin|gr|sp|spin|grip|green
flag|fl|sn|snag|flap|flat`,
odd:`drum|frog|crab|bug
plum|swim|jump|skip
flag|glad|sad|mad
clip|red|black|green
spin|bread|plum|ham`,
sight:`what when went want
come came some same
are ark our or
here her hair have
have has had hat`,
riddle:`I am green. I hop. I live in a pond.|frog|drum|twig
You hit me with sticks to make a beat.|drum|flag|plum
I am flat and I flap in the wind.|flag|crab|sled
I slide down hills in the snow.|sled|swim|frog`,
seq:`Fran puts on a swim cap.>She jumps in the pool.>She gets out and drips.
Glen plants a seed.>He gives it water.>A plant comes up.
Stan drops the plate.>The plate cracks.>He sweeps it up.`,
build:`c-r-a-b
f-r-o-g
s-t-e-p
g-l-a-d`,
rhyme:`frog|log|frost|flag
snap|clap|snip|snug`,
gap:`I ___ my hands to the song.|clap|crab|plum
Do not ___ your drink.|spill|sled|glad`,
mean:`opposite|glad|sad|grab|flat
same|trip|fall|trap|step`,
quick:`A crab can drive a truck to class.|0
You can clap to a drum beat.|1`,
story:`Fran and Stan had a sled. Fran sat in the front. Stan sat in the back. The sled went so fast that Stan slid off. He was glad the snow was soft.|Where did Stan land?|In the snow|In the front|On a drum`,
order:`The green frog can jump and swim.`},
{ /* 4 */
part:`_ip|sh|th|ph
fi_|sh|th|ck
_in|ch|wh|sh
ba_|th|sh|ll
bru_|sh|ck|ng`,
beats:`shop=1 chicken=2 thank=1 kangaroo=3 lunchbox=2 truck=1`,
start:`ship|shed|sip|chip
chin|chop|shin|kin
thin|thick|tin|fin
crab|crop|grab|brag
whip|wish|chip|hip`,
swap:`ship|sh|ch|chip|shop|whip
fish|f|d|dish|fist|wish
thin|n|ck|thick|think|tick
chop|ch|sh|shop|chip|hop
bath|b|p|path|bat|both`,
odd:`truck|shark|fish|crab
chin|chips|fish|lunch
moth|shop|hut|shed
brush|chick|duck|hen
thick|six|ten|three`,
sight:`where were what when
who how why way
does dogs dose goes
one on own once
two twin town toe`,
riddle:`I have fins and I swim. I have no legs.|fish|truck|chick
You eat me in the middle of the day.|lunch|brush|shed
I carry big loads down the road.|truck|moth|chin
I have bristles. You use me on your teeth.|brush|dish|path`,
seq:`Josh gets in line at the shop.>He picks fish and chips.>He sits down to eat lunch.
The chick is in the shell.>The shell cracks.>The chick can stand up.
Beth picks up her brush.>She dips it in red paint.>She hangs up her art.`,
build:`ch-i-n
b-a-th
w-i-sh
th-i-ck`,
rhyme:`shop|chop|ship|shot
bath|path|bash|both`,
gap:`I brush my ___ at night.|teeth|truck|ship
Make a ___ and blow.|wish|with|shop`,
mean:`same|chat|talk|chin|hat
opposite|with|without|which|wish`,
quick:`A fish can brush its teeth.|0
A chick can hatch from an egg.|1`,
story:`Chad had a wish. He wanted to catch a big fish. He sat on the dock for a long time. At last he felt a tug! It was an old black boot. Chad had to laugh.|What did Chad catch?|A boot|A big fish|A duck`,
order:`The big ship is at the dock.`},
{ /* 5 */
part:`_ing|str|spl|scr
_ash|spl|thr|squ
_ub|scr|str|spr
ju_|mp|nd|st
ne_|st|nk|mp`,
beats:`string=1 pancake=2 splash=1 hamburger=3 sandbox=2 grasshopper=3`,
start:`string|strap|trap|ring
splash|split|plan|lash
scrub|scrap|rub|grab
spring|spray|pray|ring
three|throw|tree|free`,
swap:`string|str|spr|spring|strong|sting
stamp|a|u|stump|stomp|clamp
splash|spl|cr|crash|slash|flash
drink|i|a|drank|drunk|brink
crunch|cr|m|munch|crush|bunch`,
odd:`string|branch|trunk|twig
strong|spring|winter|fall
lamp|hand|leg|chest
string|juice|milk|punch
shrimp|truck|van|jeep`,
sight:`could cold cloud called
would world word wild
should shout shoulder shoot
many may money main
any and an army`,
riddle:`I am part of a tree. A bird can sit on me.|branch|string|lamp
I come after winter. Plants begin to grow.|spring|splash|crunch
I am long and thin. You tie things with me.|string|stump|drink
I am what is left when a tree is cut down.|stump|branch|chest`,
seq:`We pack a lunch.>We walk to the pond.>We eat on the grass.
Jan gets a glass.>She puts in ice and milk.>She drinks it all.
A branch cracks in the wind.>It falls on the path.>Dad drags it off the path.`,
build:`s-t-r-o-ng
s-p-r-i-ng
j-u-m-p
s-p-l-i-t`,
rhyme:`jump|bump|just|camp
strong|song|string|strange`,
gap:`The frog made a big ___ in the pond.|splash|string|branch
I am so ___ I can lift this box.|strong|sprang|strap`,
mean:`opposite|strong|weak|string|long
same|leap|jump|lamp|sleep`,
quick:`You can tie a box with string.|1
A stump can jump over a branch.|0`,
story:`Grant went camping with his gran. They put up a tent. Then it began to rain. Drip, drip, drip! There was a split in the tent. Gran got a strip of tape and stuck it on. The drips came to a stop.|How did Gran fix the tent?|With tape|With string|With a branch`,
order:`We jump over the big stump.`},
{ /* 6 */
part:`c_ke|a|o|i
b_ke|i|u|e
h_me|o|a|i
fl_te|u|a|e
sm_le|i|o|u`,
beats:`snake=1 cupcake=2 pineapple=3 bike=1 sunshine=2 microphone=3`,
start:`cake|kite|city|sale
phone|five|pine|hope
shape|shine|same|chase
stone|stripe|shone|zone
gate|goat|gem|jade`,
swap:`cake|c|l|lake|coke|cane
hide|h|r|ride|hope|had
bike|b|h|hike|bake|beak
stone|st|ph|phone|store|stove
pine|i|a|pane|pin|pone`,
odd:`cake|bike|bus|plane
smile|snake|whale|mule
stone|home|cave|den
rose|flute|drum|bell
game|nose|face|bone`,
sight:`gone one none done
give gave live love
sure shirt share sugar
eye yes bye dye
friend fried find fiend`,
riddle:`I have two wheels. You ride me.|bike|flute|cake
I am long. I have no legs. I may hiss.|snake|plane|stone
You eat me when you turn nine.|cake|smile|gate
You blow into me to make a tune.|flute|kite|cave`,
seq:`Mike mixes eggs and flour.>He bakes it in a pan.>He puts candles on the cake.
Jane finds her kite.>The wind takes it up.>It gets stuck in a pine tree.
Pete wakes up late.>He races to the bus stop.>The bus drives off without him.`,
build:`c-a-k-e
h-o-m-e
b-i-k-e
wh-a-l-e`,
rhyme:`game|name|gum|gate
rose|nose|rise|rice`,
gap:`We flew a ___ on the windy hill.|kite|cake|kit
Close the ___ so the goats stay in.|gate|game|gale`,
mean:`same|home|house|hope|hum
opposite|late|early|lake|line`,
quick:`A whale can hide in a cup.|0
You can ride a bike to a lake.|1`,
story:`Kate made a snake from an old sock. She gave it button eyes and a bright smile. She hid it in her brother's bed as a joke. That night he did not yell. He gave the snake a name and went to sleep with it!|How did her brother feel about the snake?|He liked it|He was afraid|He was mad`,
order:`Jane hid the cake under a plate.`},
{ /* 7 */
part:`r_n|ai|oa|ee
b_t|oa|ea|ou
tr_|ee|ai|oa
n_t|igh|ay|ow
sn_|ow|ai|ea`,
beats:`rain=1 seaweed=2 yellow=2 night=1 teapot=2 tomorrow=3`,
start:`knee|nail|key|keep
rain|write|wait|train
sheep|shy|sleep|cheap
goat|gain|jeep|coat
phone|foam|pail|bone`,
swap:`rain|r|tr|train|ran|rail
boat|b|g|goat|beat|boot
night|n|l|light|neat|note
seed|s|w|weed|side|said
snow|sn|gr|grow|show|snack`,
odd:`boat|rain|snow|hail
toast|toad|sheep|snail
green|tree|leaf|seed
coat|day|week|night
tea|toe|knee|feet`,
sight:`people purple pebble peep
their three then this
again gain ago against
great greet green treat
been begin bend bent`,
riddle:`I fall from the sky. I am cold and white.|snow|toast|goat
I am bread that got hot and brown.|toast|leaf|sheep
I give you wool for a coat.|sheep|snail|boat
I carry my home on my back. I am slow.|snail|train|goat`,
seq:`Dark clouds fill the sky.>It starts to rain.>We see a rainbow.
Joan puts bread in the toaster.>The toast pops up.>She spreads jam on it.
We wait for the train.>The train stops and we get on.>We wave from our seats.`,
build:`t-r-ee
g-oa-t
l-ea-f
p-l-ay`,
rhyme:`rain|chain|run|ring
toast|coast|test|toad`,
gap:`The ___ pulled ten cars down the track.|train|tray|treat
Please ___ for me at the gate.|wait|white|weight`,
mean:`opposite|clean|dirty|clear|green
same|scream|yell|cream|stream`,
quick:`A snail can beat a train in a race.|0
Leaves can fall from a tree.|1`,
story:`Joan kept a jar on the windowsill. Each day she put in one bean. When the jar was full, her dad said, it would be time to go to the beach. One day Joan could not wait. She put in three handfuls of beans! Dad saw the jar and grinned. "Get your swimsuit," he said.|Why did Joan add so many beans?|She wanted to go to the beach soon|She was hungry|Dad told her to`,
order:`The goat ate the leaf off the tree.`},
{ /* 8 */
part:`b_d|ir|ar|or
sh_k|ar|er|or
cl_d|ou|oo|oi
c_n|oi|ow|ar
m_n|oo|ou|ar`,
beats:`bird=1 cowboy=2 popcorn=2 cloud=1 butterfly=3 moonlight=2`,
start:`shark|sure|chart|spark
germ|jar|girl|farm
cloud|clerk|proud|loud
giraffe|jaw|goat|frog
thorn|third|torn|horn`,
swap:`shark|sh|p|park|shirt|sharp
corn|c|h|horn|coin|turn
cloud|cl|pr|proud|clown|could
spoon|sp|m|moon|spin|spun
burn|b|t|turn|barn|bun`,
odd:`storm|horse|shark|bird
fork|car|cart|scooter
corn|shirt|scarf|skirt
moon|barn|house|store
tooth|spoon|fork|bowl`,
sight:`through though thorough thought
your you our yours
because become before between
water waiter wait winter
work walk word worm`,
riddle:`I live in the sea. I have rows of sharp teeth.|shark|horse|moose
I shine at night. My shape seems to change.|moon|spoon|fork
You stir your soup with me.|spoon|broom|cloud
I live in a barn. You can ride me.|horse|bird|shark`,
seq:`The farmer turns the dirt.>She plants corn seeds.>She picks the ripe corn.
The clouds turned dark.>Thunder boomed.>We ran into the house.
Dad pops the corn.>He pours it in a bowl.>We eat it during the show.`,
build:`h-or-se
m-oo-n
h-ou-se
c-oi-n`,
rhyme:`moon|spoon|moan|man
house|mouse|hose|horse`,
gap:`The ___ swept up the dirt on the floor.|broom|bloom|room
A ___ is the baby of a cow.|calf|colt|chick`,
mean:`same|large|huge|lard|small
opposite|south|north|sound|mouth`,
quick:`A horse can wear a saddle.|1
The moon is made of popcorn.|0`,
story:`Carl heard a scratching sound in the barn. He crept in with a torch. Two bright eyes stared back at him! Carl jumped. Then he heard a soft "whoo." A little owl had a hurt wing. Carl put it in a box with straw and called the vet.|What made the scratching sound?|An owl|A horse|A mouse`,
order:`The brown horse ran around the barn.`},
{ /* 9 */
part:`rab_it|b|p|d
pup_y|p|b|t
ti_er|g|j|k
win_ow|d|b|t
app_|le|el|al`,
beats:`tiger=2 robot=2 crocodile=3 summer=2 watermelon=4 pickle=2`,
start:`rabbit|wrinkle|wagon|habit
puppet|pencil|bubble|happy
giant|jacket|garden|gopher
circus|silver|carpet|kitten
kitchen|cabin|city|knitting`,
swap:`muffin|m|p|puffin|muffler|muddy
kitten|k|m|mitten|kitchen|cotton
jelly|j|b|belly|jolly|jetty
winter|t|n|winner|winder|water
tumble|t|st|stumble|table|tunnel`,
odd:`pencil|tiger|rabbit|spider
butter|soccer|tennis|hockey
summer|purple|yellow|silver
pillow|muffin|pepper|carrot
robot|doctor|baker|teacher`,
sight:`every very ever even
other otter over another
busy buzzy bus busier
laugh light large lunch
pretty party petty pity`,
riddle:`I have stripes and sharp claws. I am a big cat.|tiger|rabbit|spider
You write with me. I have an eraser.|pencil|pillow|button
I spin webs and have eight legs.|spider|robot|kitten
You rest your head on me at night.|pillow|ladder|basket`,
seq:`Molly packed a picnic basket.>She carried it to the river.>She shared lunch with her sister.
The robot's battery ran low.>Oscar plugged it in.>The robot began to dance again.
The kitten climbed the ladder.>It got scared and cried.>A neighbor carried it down.`,
build:`tur-tle
pen-cil
spi-der
pil-low`,
rhyme:`tumble|rumble|table|timber
butter|clutter|better|batter`,
gap:`The ___ hid inside its shell.|turtle|turkey|tunnel
We climbed the ___ to reach the roof.|ladder|letter|leather`,
mean:`opposite|above|below|about|able
same|jump|hop|jungle|sleep`,
quick:`A turtle can carry a pencil to class and take a test.|0
A spider can spin a web in a corner.|1`,
story:`Every winter, Mr. Pepper left a basket of carrots by the fence. Rabbits came to nibble at sunset. One evening he was sick in bed and forgot. In the morning he looked out. The rabbits sat in a line by the fence, waiting for him.|Why were the rabbits waiting?|They expected carrots|They were cold|They were lost`,
order:`The little turtle crossed the sandy road.`},
{ /* 10 */
part:`dino_|saur|shore|sore
volca_|no|to|mo
adven_|ture|tion|sure
com_ter|pu|pa|po
fan_tic|tas|bas|ras`,
beats:`volcano=3 rocket=2 alligator=4 adventure=3 computer=3 caterpillar=4`,
start:`rocket|wrestle|wonder|locket
chocolate|champion|chemist|shadow
elephant|echo|eagle|island
photograph|fantastic|potato|hospital
volcano|village|window|balcony`,
swap:`rocket|r|p|pocket|racket|rocked
number|n|l|lumber|member|under
station|st|n|nation|statue|action
handle|h|c|candle|huddle|hurdle
mountain|m|f|fountain|captain|mounted`,
odd:`computer|elephant|dinosaur|kangaroo
volcano|rocket|airplane|helicopter
pumpkin|doctor|firefighter|astronaut
hamburger|triangle|rectangle|circle
adventure|Saturday|Monday|Wednesday`,
sight:`enough rough though tough
beautiful bountiful beauty beautify
favorite favor favorable flavor
business busyness basis buses
island inland islander silent`,
riddle:`I may sleep for years. Then I erupt with hot lava.|volcano|elephant|computer
I start as a caterpillar.|butterfly|kangaroo|pumpkin
I travel into space with a loud blast.|rocket|basket|hospital
I lived long ago. My bones are in museums.|dinosaur|alligator|astronaut`,
seq:`The astronauts climbed into the rocket.>The engines roared to life.>They floated above the Earth.
A caterpillar munched on leaves.>It wrapped itself in a cocoon.>A butterfly spread its wings.
Scientists found a strange bone.>They dug around it with brushes.>The museum put the skeleton on display.`,
build:`kan-ga-roo
as-tro-naut
hos-pi-tal
bas-ket-ball`,
rhyme:`wonder|under|wander|winner
nation|vacation|nature|notion`,
gap:`The ___ showed us how to stop the spread of germs.|doctor|donkey|dolphin
A ___ carries its baby in a pouch.|kangaroo|cantaloupe|crocodile`,
mean:`same|terrific|great|terrible|tired
opposite|remember|forget|member|repeat`,
quick:`A kangaroo can carry its baby in a pouch.|1
An astronaut can walk to the moon after lunch.|0`,
story:`Marisol's computer would not turn on, and her adventure story was due tomorrow. She groaned. Then she found a pencil and a stack of paper. She wrote until bedtime. Without games or messages to distract her, she finished the best story she had ever written.|What helped Marisol write so well?|She had nothing to distract her|She fixed the computer|A friend helped her`,
order:`The astronaut waved from the window of the rocket.`},
{ /* 11 */
part:`un_py|hap|hop|hep
care_|less|ness|ment
re_|play|plea|ploy
explo_|sion|tion|cian
dis_pear|ap|ab|op`,
beats:`unhappy=3 careful=2 invention=3 impossible=4 disagreement=4 teacher=2`,
start:`knowledge|navigate|kindness|cabinet
unhappy|uncle|unicorn|open
science|celery|chorus|shadow
wrapper|rebuild|wander|whisper
chorus|kangaroo|chapter|church`,
swap:`careful|ful|less|careless|carefree|caring
unlike|un|dis|dislike|unlock|likely
replay|re|dis|display|replace|player
motion|m|l|lotion|mention|nation
export|ex|im|import|expert|report`,
odd:`careful|unhappy|unkind|unsafe
invention|replay|rebuild|reread
wonderful|dentist|scientist|artist
mistake|hopeless|helpless|fearless
quickly|happiness|kindness|darkness`,
sight:`although altogether already always
different difficult diffident difference
special spatial specific species
answer anger another ancestor
weigh weight height eight`,
riddle:`I am the feeling you have when you are not happy.|unhappiness|invention|agreement
I am something new that no one had made before.|invention|explosion|direction
I mean without any fear.|fearless|careful|hopeful
I am what you make when you get something wrong.|mistake|promise|discovery`,
seq:`The inventor drew a careful plan.>She tested the machine and it failed.>She fixed her mistake and tried again.
The magician covered the bird.>He whispered a secret word.>The bird had disappeared.
The team disagreed about the design.>They listened to every idea.>They voted and began building.`,
build:`re-turn-ing
un-kind-ness
dis-a-gree
pre-his-tor-ic`,
rhyme:`fraction|action|fracture|friction
greatest|latest|greeting|gradual`,
gap:`The path was so dark that we were ___.|fearful|fearless|cheerful
Please ___ the page, since I missed it.|reread|unread|misread`,
mean:`opposite|careless|careful|caress|carefree
same|discover|find|disappear|cover`,
quick:`A fearless climber is afraid of every hill.|0
You can reuse a bag more than once.|1`,
story:`Theo's paper airplane kept crashing. His sister folded a sleek one that looked unbeatable. Theo did not copy hers. He changed just one fold at a time and wrote down what happened. By the tenth try, his plane glided across the whole gym, while hers dropped after a few feet.|What made Theo successful?|He tested small changes|He copied his sister|He was lucky`,
order:`The careful inventor rebuilt her broken machine.`},
{ /* 12 */
part:`elec_ity|tric|tris|trac
tempera_|ture|tion|sure
imagi_tion|na|ma|no
respon_ble|si|ti|ci
cele_tion|bra|bri|bro`,
beats:`electricity=5 temperature=4 imagination=5 celebrate=3 invisible=4 environment=4`,
start:`pneumonia|necessary|pretend|penguin
psychology|cinnamon|pyramid|physical
quarantine|quality|giraffe|guitar
rhinoceros|wreckage|hippopotamus|whenever
chemistry|kilometer|cherish|chimpanzee`,
swap:`invisible|vis|cred|incredible|invincible|visible
construction|con|de|destruction|instruction|constructive
transportation|port|form|transformation|transported|translation
population|pop|reg|regulation|pollution|popular
celebration|celeb|vib|vibration|celebrity|variation`,
odd:`thermometer|expedition|journey|voyage
electricity|exhausted|delighted|furious
celebration|botany|chemistry|geology
invisible|enormous|gigantic|immense
temperature|physician|librarian|electrician`,
sight:`thorough through thought throughout
necessary necessity necessarily unnecessary
rhythm rhyme rhythmic theme
conscience conscious science consequence
muscle museum missile music`,
riddle:`I am all around you, but you can't see me. Without me, a kite could not fly.|air|electricity|temperature
I tell you how hot or cold something is.|thermometer|telescope|microphone
I am a long trip with a purpose, often to explore.|expedition|experiment|exhibition
I let you picture things that are not really there.|imagination|information|population`,
seq:`Researchers noticed the river was polluted.>They traced the chemicals to a factory.>The factory agreed to filter its waste.
The orchestra tuned their instruments.>The conductor raised her baton.>Music filled the enormous hall.
Lightning struck the transformer.>The neighborhood lost electricity.>Technicians restored the power by morning.`,
build:`en-vi-ron-ment
mul-ti-pli-ca-tion
un-for-get-ta-ble
co-op-er-a-tion`,
rhyme:`pollution|solution|population|polite
curious|furious|curiosity|cautious`,
gap:`The ___ of the desert drops quickly at night.|temperature|literature|agriculture
Reaching the summit required ___ from the whole team.|cooperation|corporation|composition`,
mean:`same|enormous|gigantic|energetic|normal
opposite|expand|shrink|explain|expect`,
quick:`An invisible object is easy to see across a crowded room.|0
A thermometer measures temperature.|1`,
story:`For years, villagers blamed the old lighthouse for the shipwrecks, claiming it was haunted. Then twelve-year-old Imani studied the harbor maps. She realized that a storm had shifted the sandbar decades ago, yet no one had updated the charts. Ships were steering exactly where the maps said was safe.|What really caused the shipwrecks?|The maps were out of date|The lighthouse was haunted|The captains were careless`,
order:`Cooperation helped the exhausted team reach the summit.`}
];
MORE.forEach((t,i)=>{const L=s=>s.split('\n').map(x=>x.trim()).filter(Boolean),P=s=>L(s).map(x=>x.split('|')),B=window.WORD_BANK[i];
  B.build.push(...L(t.build).map(x=>x.split('-')));B.rhyme.push(...P(t.rhyme));B.gap.push(...P(t.gap));B.mean.push(...P(t.mean));B.order.push(...L(t.order));
  B.quick.push(...P(t.quick).map(x=>[x[0],+x[1]]));B.story.push(...P(t.story).map(x=>[x[0],x[1],x.slice(2)]));
  B.part=P(t.part);B.beats=L(t.beats)[0].split(' ').map(x=>{const[w,n]=x.split('=');return[w,+n]});B.start=P(t.start);B.swap=P(t.swap);B.odd=P(t.odd);
  B.sight=L(t.sight).map(x=>x.split(' '));B.riddle=P(t.riddle);B.seq=L(t.seq).map(x=>x.split('>'))})}
