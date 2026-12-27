/* Question bank: 12 steps of difficulty. Each stage moves up one step.
   hear : four lookalike words (one is picked and spoken)      build: sound chunks joined with -
   quick: sentence | 1 real, 0 silly                            story: text | question | right | wrong | wrong
   rhyme: word | rhymes | no | no                               gap  : sentence with ___ | right | wrong | wrong
   mean : same or opposite | word | right | wrong | wrong       order: a sentence to put back together */
window.WORD_BANK=[
{ /* 1: three-letter words */
hear:`bat bad dab bet
pig big dig pit
cup cap cop cut
sun run sum fun
hen pen pin ten
dog bog dot log
mud mad bud mug
web wed bed red`,
build:`s-u-n
c-a-t
d-o-g
b-u-g
p-i-g
h-e-n
m-a-p
j-e-t`,
quick:`A cat can sit on a mat.|1
A pig can fly to the sun.|0
A bug is as big as a bus.|0
You can get wet in a tub.|1
A dog can run and dig.|1
A hen has ten legs.|0
You can nap in a bed.|1
A fox can sit in a cup.|0`,
story:`Sam has a red cap. He runs up the hill. The cap falls off. A dog gets the cap.|Who gets the cap?|A dog|Sam|A cat
Pam has a big pot. She fills it with mud. Then a pig sits in the mud. The pig is glad.|What is in the pot?|Mud|Milk|A hat
Ben and Max dig in the sand. They dig and dig. At last they hit a box. In the box is a gem!|What is in the box?|A gem|A bug|A sock
Kim has a pet cat. The cat sat on the bus. The bus went fast. The cat had fun.|Where did the cat sit?|On the bus|On a bed|In a box`,
rhyme:`cat|hat|cup|cot
pig|wig|peg|pin
sun|fun|sat|sad
hop|top|hat|hip
bed|red|bad|bud
bug|rug|bag|big`,
gap:`The dog sat on the ___.|mat|run|hot
I can ___ up the hill.|run|cup|red
The sun is ___.|hot|hop|pig
Dad has a ___ hat.|red|sit|dig
The cat hid in the ___.|box|ran|fun`,
mean:`opposite|hot|cold|sun|red
opposite|big|little|fat|pig
opposite|up|down|top|hop
same|glad|happy|mad|sad
opposite|wet|dry|mud|tub`,
order:`The cat sat down.
A dog can run.
I hid the hat.
The pig is big.`},
{ /* 2: more short vowels, final blends begin */
hear:`cat cot cut kit
lip lap lid tip
bag beg big bug
hat hot hut hit
pack back pick puck
fan van fin fun
sand send sad band
nest net rest vest`,
build:`n-e-t
r-u-g
l-i-p
v-a-n
w-i-n
f-o-x
y-e-s
b-e-ll`,
quick:`A hat can go on a leg of ham.|0
A kid can kick a ball.|1
The sun is wet and red like jam.|0
A van can go up a hill.|1
A bug can sit on a leaf.|1
You can fit ten pigs in a cup.|0`,
story:`Dan has a pet hen. The hen sat on a nest. Dan got a big egg. He had the egg in a bun.|What did Dan put in the bun?|An egg|A hen|Jam
Meg lost her red sock. She looked in the bag. She looked in the bed. The pup had it!|Who had the sock?|The pup|Meg|The cat
Jim got on the bus. He sat next to Rob. Rob had a bag of nuts. Jim and Rob ate the nuts.|What was in the bag?|Nuts|Socks|A bug`,
rhyme:`net|wet|nut|not
back|sack|bike|duck
sock|rock|sick|sack
hill|pill|hall|hull
sand|hand|send|sad`,
gap:`The hen has an ___.|egg|and|ask
Mom put the milk in a ___.|cup|sit|wet
I ___ the ball to Sam.|kick|sock|hill
The fox ran into the ___.|den|got|sad
We ___ in the van.|sat|sun|red`,
mean:`same|big|large|bug|wet
opposite|sad|happy|bad|sand
opposite|in|out|on|it
opposite|yes|no|yet|net
same|yell|shout|bell|sell`,
order:`The van went up the hill.
My pet hen has ten eggs.
Ben can kick the ball.
Put the cup on the box.`},
{ /* 3: beginning blends */
hear:`clap clip flap slap
drum drip drag plum
grin grip green gran
flag flat flap snag
sled slid slip sped
swim slim skim swam
plug plum slug plus
twin tin twig win`,
build:`cl-a-p
sl-e-d
sw-i-m
fl-a-g
dr-u-m
gr-i-n
pl-u-g
sp-i-n`,
quick:`A sled can slip on the snow.|1
A plum can clap its hands.|0
You can swim in a lake.|1
A snail is fast as a jet.|0
A flag can flap in the wind.|1
A drum can drink milk.|0`,
story:`Greg went to swim. He swam past a big rock. A crab was on the rock. The crab went snap! Greg swam back fast.|Why did Greg swim back fast?|The crab snapped|He was cold|He lost his flag
Fran has a drum. She drums at six. She drums at ten. Her sister wants to nap. So Fran hits a pillow, not the drum.|Why did Fran hit a pillow?|Her sister wants to nap|The drum was wet|She was mad
Stan had a plan. He put a plank on a log. He sat on one end. His pal jumped on the other end. Up went Stan!|What did Stan sit on?|A plank|A sled|A drum`,
rhyme:`clap|trap|clip|club
drum|plum|drip|drag
sled|bed|slid|slip
grin|spin|grab|green
flag|drag|flip|flat`,
gap:`I ___ on the wet step.|slip|flag|drum
The frog can swim and ___.|jump|plum|grin
Fran will ___ the bell.|ring|twig|glad
The ___ flaps in the wind.|flag|swim|stop
We went down the hill on a ___.|sled|plum|clap`,
mean:`same|grin|smile|cry|green
opposite|stop|go|step|drop
opposite|fast|slow|flat|last
same|leap|jump|sleep|sit
opposite|front|back|from|flag`,
order:`The crab ran on the sand.
Greg can swim very fast.
We will stop at the hill.
The black flag is on the ship.`},
{ /* 4: ch, sh, th, ck */
hear:`ship chip shop slip
thin then chin shin
frog from flog fog
stop spot step stomp
crab grab crib drab
black block blank back
much mush munch lunch
trip drip trap tip
fresh flesh fish shelf`,
build:`sh-i-p
fr-o-g
ch-o-p
th-i-n
st-o-p
cr-a-b
d-u-ck
f-i-sh
tr-u-ck`,
quick:`A fish can swim in a pond.|1
A frog can drive a truck.|0
Ships can sail on the sand.|0
You can chop a log with an axe.|1
Ducks can quack.|1
A brick is as soft as a sock.|0
A crab has a shell.|1
You can drink milk from a sock.|0`,
story:`Chad and Beth went to the pond. They saw a frog on a log. The frog jumped and made a big splash. Chad got wet!|Who got wet?|Chad|Beth|The frog
The ship left the dock at lunch. A storm hit, and the ship rocked back and forth. Then the sun came out, and the crew sang.|What happened after the storm?|The sun came out|The ship sank|The crew ate lunch
Trish had a fresh fish to cook. She set it on a dish. When she came back, the dish was empty. Her cat licked its lips.|Who took the fish?|The cat|Trish|A dog
Brad built a fort with sticks. He put a blanket on top. When the wind blew hard, the fort fell flat. Brad just built it again.|What made the fort fall?|The wind|Brad|A dog`,
rhyme:`ship|trip|shop|sheep
duck|truck|deck|dock
fish|dish|fresh|fist
lunch|munch|launch|lump
chick|brick|chin|check`,
gap:`The ship is at the ___.|dock|duck|chop
I had a ___ and chips for lunch.|sandwich|splash|truck
The chick will ___ out of the egg.|hatch|bath|chunk
Please ___ the door.|shut|shell|with
We ate fish and ___.|chips|ships|whips`,
mean:`same|shut|close|open|shout
opposite|thick|thin|think|big
same|quick|fast|slow|quack
opposite|rich|poor|bench|much
same|ship|boat|shop|truck`,
order:`The duck swam in the pond.
We had chips with our lunch.
The truck is stuck in the mud.
I wish I had a fish.`},
{ /* 5: clusters and endings */
hear:`splash slash flash splat
string sting strong spring
scrub shrub scrap club
branch bunch brunch ranch
crunch crush crutch clutch
stamp stomp stump tramp
drink drank brink think
pinch punch pitch finch`,
build:`spl-a-sh
str-i-ng
scr-u-b
cr-u-n-ch
br-a-n-ch
st-u-mp
dr-i-nk
thr-u-sh`,
quick:`A branch grows on a tree.|1
You can crunch on a chip.|1
A bathtub can jump on a trampoline by itself.|0
A king sits on a drink.|0
Strong wind can bend a branch.|1
You brush your teeth with a stick of gum.|0`,
story:`Trent put a string on a stick. He sat on the bank and waited. Something tugged the string. Splash! Trent fell in, but he held on to the fish.|What was Trent doing?|Fishing|Flying a kite|Swimming a race
Jill left her lunch on a stump. When she got back, just crumbs were left. A trail of ants went from the stump to the grass.|Who most likely ate the lunch?|The ants|Jill|A bear
The ring fell in the sink. Gran could not reach it. Josh had long, thin tongs. He pinched the ring and lifted it up. Gran gave him a hug.|How did Josh get the ring?|With tongs|With a string|With a magnet`,
rhyme:`string|spring|strong|stripe
splash|crash|splish|split
drink|think|drank|drill
stump|jump|stamp|stomp
branch|ranch|bench|brush`,
gap:`The ice went ___ when I stepped on it.|crunch|branch|lunch
I need a ___ of water.|drink|think|shrink
The spider spun a web with thin ___.|strings|springs|kings
Scrub the pan and then ___ it.|rinse|prince|bench
The monkey swung from the ___.|branch|crunch|brush`,
mean:`same|strong|mighty|weak|string
opposite|shrink|grow|drink|sink
same|crash|smash|cash|flash
opposite|soft|hard|sock|lift
same|scrub|clean|scream|shrub`,
order:`The strong wind bent the branch.
Josh jumped over the big stump.
Drink your milk and brush your teeth.
The king has a long string.`},
{ /* 6: silent e */
hear:`cap cape cope cup
rip ripe rope rap
slid slide glide sled
plan plane planet plant
pin pine pan pane
tub tube tab tap
wake week woke walk
shine shin shone chin`,
build:`sl-i-d-e
pl-a-n-e
br-a-v-e
sm-i-l-e
st-o-n-e
sh-a-k-e
fl-u-t-e
gr-a-p-e`,
quick:`A snake can ride a bike to school.|0
You can bake a cake in an oven.|1
A stone will float like a balloon.|0
People smile when they are glad.|1
Grapes can grow on a vine.|1
A plane has fins and lives in a lake.|0`,
story:`Jake rode his bike down the lane. He hit a stone and fell. His knee hurt, but he got up and rode home. Mom said he was brave.|Why did Mom say Jake was brave?|He got up and rode home|He rode fast|He found a stone
Kate made a cake shaped like a whale. She put it by the open window. When she came back, the tail was gone. A blue jay had icing on its beak.|What did the blue jay eat?|The cake's tail|The whole cake|A grape
Mike dug a hole by the pine tree. He put in a time capsule with a note, a game, and a photo. He plans to dig it up when he is nineteen.|When will Mike dig it up?|When he is nineteen|Next week|When the pine falls`,
rhyme:`cake|snake|cook|back
bike|hike|bake|bill
stone|phone|stand|gone
slide|wide|slid|sled
plane|cane|plan|plate`,
gap:`The plane landed on ___.|time|tin|tame
We ___ marshmallows by the fire.|ate|at|ape
I ___ I win the game.|hope|hop|hoop
The snake hid in a ___.|hole|hall|hill
Please ___ your name on the line.|write|wrote|ripe`,
mean:`same|brave|bold|afraid|grave
opposite|wide|narrow|wade|slide
opposite|whole|part|hole|all
same|smile|grin|frown|mile
opposite|awake|asleep|alike|alone`,
order:`Jake rode his bike to the lake.
The brave mice hid the cheese.
We ate grapes at five.
I hope the plane is on time.`},
{ /* 7: vowel teams */
hear:`cap cape cop cope
kit kite cut cute
rain ran ruin rail
boat bait beat bat
light lit late lot
road rod ride red
hope hop hoop heap
tail tall tell tile
coin corn cone can
snow snore stow show`,
build:`r-ai-n
b-oa-t
n-igh-t
s-ee-d
tr-ai-n
sn-ow
c-oi-n
sh-ee-p
l-igh-t`,
quick:`Snow is cold and white.|1
A goat can fly a plane.|0
You can sail a boat on the sea.|1
The moon is made of cake.|0
Kites fly when the wind blows.|1
A tree can eat a sandwich.|0
Bees make honey.|1
You need a coat to swim in the lake.|0`,
story:`Jade built a tall tower out of blocks. She put a flag on the top. A gust of wind came, and the flag blew away. Jade made a new flag from a leaf.|What did Jade use for the new flag?|A leaf|A block|A sock
Leo likes to play in the snow. Today he made a snowman with a carrot nose. When the sun came out, the snowman began to melt.|Why did the snowman melt?|The sun came out|Leo kicked it|It rained
Ray found a coin on the road. It was old and green. He took it home and cleaned it. Under the dirt, it was shiny gold!|What color was the coin under the dirt?|Gold|Green|Red
Mia and Gail rode the train to the beach. They ate peach pie on the way. At the beach, they made a sand castle with a moat.|How did they get to the beach?|By train|By boat|By bike`,
rhyme:`night|bright|net|neat
boat|goat|boot|bat
train|brain|trim|tree
snow|grow|now|new
sheep|sleep|ship|shape`,
gap:`The ___ shines at night.|moon|moan|main
We ___ to the beach.|drove|dive|dove
The sheep ate the ___.|green grass|loud moon|deep road
Turn on the ___ so I can read.|light|late|lit
A ___ sailed on the sea.|boat|boot|bat`,
mean:`same|speak|talk|sneak|peek
opposite|low|high|slow|blow
opposite|night|day|light|right
same|road|street|rod|boat
opposite|sweet|sour|sleep|meat`,
order:`The sheep sleep in the green field.
A bright light woke me up.
The goat ate my rain coat.
We can float on the sea.`},
{ /* 8: r-controlled and tricky vowels */
hear:`farm form firm from
shirt short shark sheet
burn barn born bun
cloud crowd clown clod
sport spurt spout spot
hurt heart heat hut
spoil spool spill spell
north nurse ninth moth`,
build:`sh-ar-k
st-or-m
b-ir-d
n-ur-se
cl-ou-d
cr-ow-n
p-oi-nt
sp-oo-n`,
quick:`A shark can live in a birdcage.|0
Thunder comes with some storms.|1
A nurse can help you when you are hurt.|1
The clouds are full of forks and spoons.|0
Horses can gallop on a farm.|1
You should wear your shirt on your feet.|0`,
story:`A storm was coming, so Carl ran to the barn. The horses were scared of the thunder. Carl turned on the radio and played soft music. Soon the horses were calm.|What calmed the horses?|Soft music|Warm oats|The thunder
Fern found a bird with a hurt wing. She put it in a box with a soft towel. The vet fixed the wing. In four weeks, Fern opened the box and the bird soared off.|What happened after four weeks?|The bird flew away|The wing got hurt|Fern called the vet
The clown lost his horn before the show. He looked in the car. He looked under his crown. Then he sat down. HONK! Now he knew where it was.|Where was the horn?|On his chair|In the car|Under his crown`,
rhyme:`shark|park|shirt|short
bird|word|beard|barn
cloud|loud|clued|could
storm|warm|steam|stern
crown|down|crow|crane`,
gap:`The bird sat on its ___.|perch|porch|purse
Dark ___ mean it may rain.|clouds|crowds|clowns
The farmer keeps hay in the ___.|barn|burn|born
Please ___ off the light.|turn|torn|term
The queen wore a ___.|crown|crow|crowd`,
mean:`same|start|begin|smart|stop
opposite|loud|quiet|cloud|proud
opposite|north|south|horn|fourth
same|shout|yell|shut|whisper
opposite|first|last|thirst|third`,
order:`The dark clouds brought a storm.
The horse ran around the barn.
My shirt has a shark on it.
The nurse helped the hurt bird.`},
{ /* 9: two-syllable words */
hear:`kitten mitten kitchen cotton
rabbit habit ribbon rapid
summer simmer hammer drummer
winter winner wander water
lemon melon lesson lemons
tiger tighter timer tire
muffin puffin muffler stuffing
puddle paddle poodle pebble`,
build:`rab-bit
mit-ten
drag-on
sum-mer
ti-ger
win-ter
pic-nic
puz-zle
ro-bot`,
quick:`A dragon is a real animal at the zoo.|0
A kitten is a baby cat.|1
You can carry a mountain in your pocket.|0
A hammer can hit a nail.|1
Rabbits can hop and dig.|1
Winter is the hottest season of the year.|0`,
story:`Oscar's robot was meant to water the garden. But Oscar mixed up two buttons. The robot watered the kitchen, the kitten, and Oscar's homework. Oscar grabbed a mop.|Why did the robot water the kitchen?|Oscar mixed up the buttons|The kitchen was on fire|The kitten pushed it
Ruby planted a pumpkin seed in April. All summer she gave it water. By October the pumpkin was so big that it took three people and a wagon to move it.|How did they move the pumpkin?|With a wagon|They rolled it|Ruby carried it
The hockey team was down by one goal. With ten seconds left, Hassan passed the puck instead of shooting. Emma was wide open. She scored, and the game was tied!|What did Hassan do that helped?|He passed the puck|He scored|He stopped a goal`,
rhyme:`kitten|mitten|kitchen|button
wiggle|giggle|wagon|waffle
muddy|buddy|middle|moody
jelly|belly|jolly|juggle
mountain|fountain|morning|monster`,
gap:`The kitten played with a ball of ___.|yarn|yard|yawn
We packed sandwiches for the ___.|picnic|plastic|public
The ___ breathed fire in the story.|dragon|wagon|drawing
I used a ___ to stay dry in the rain.|umbrella|under|uncle
The puzzle is missing one ___.|piece|peach|prize`,
mean:`same|begin|start|finish|bacon
opposite|remember|forget|member|repeat
same|silly|goofy|serious|chilly
opposite|empty|full|enter|plenty
same|tiny|small|giant|shiny`,
order:`The kitten chased the yellow button.
We had a picnic under the tree.
My robot can solve any puzzle.
The dragon guarded the golden castle.`},
{ /* 10: longer words */
hear:`rocket racket pocket locket
pumpkin napkin pumping puffin
basket blanket bucket biscuit
monster mister master minister
thunder thinner under hunter
important impossible improve imported
computer commuter compute complete
adventure advantage adverb advent
dinosaur dinner diner designer`,
build:`rock-et
pump-kin
di-no-saur
fan-tas-tic
mon-ster
com-pu-ter
but-ter-fly
ad-ven-ture
el-e-phant
vol-ca-no`,
quick:`A rocket can travel into space.|1
A pumpkin is a kind of computer.|0
Dinosaurs lived a long time ago.|1
A butterfly has a tiny engine.|0
Thunder can be very loud.|1
An elephant is smaller than a mouse.|0
A volcano can erupt with hot lava.|1
Penguins live in the desert.|0`,
story:`The explorers climbed the volcano for three days. On the last morning, they heard a loud rumble. Smoke poured from the top, so they hurried back down.|Why did the explorers hurry down?|The volcano began to smoke|They ran out of food|It started to snow
Maya's robot could sweep, cook, and sing, but it could not tie shoelaces. One afternoon, Maya taught it step by step. By dinner, the robot tied a perfect bow.|What could the robot NOT do at first?|Tie shoelaces|Sing|Cook
Tyler entered the obstacle race at the park. He slipped on the muddy ramp twice. Instead of quitting, he slowed down, found his balance, and crossed the finish line.|What did Tyler do after he slipped?|Kept going carefully|Quit the race|Went home
A family of penguins lives near the icy ocean. The parents take turns keeping their egg warm. While one parent waits, the other swims off to catch fish.|Why do the parents take turns?|So one can catch fish|To play in the snow|So they can sleep`,
rhyme:`rocket|pocket|rocker|racket
thunder|wonder|thirsty|thinner
bumble|tumble|bubble|bundle
station|vacation|stadium|statue
glory|story|glossy|gravy`,
gap:`The astronaut rode a ___ to the moon.|rocket|pocket|racket
The ___ erupted with hot lava.|volcano|vacation|valentine
A caterpillar turns into a ___.|butterfly|butterscotch|battery
We watched the ___ after dark.|fireworks|fireplace|firmly
The ___ helped us find the hidden treasure.|map|mop|mat`,
mean:`same|enormous|huge|tiny|enough
opposite|dangerous|safe|danger|scary
same|fantastic|wonderful|terrible|plastic
opposite|ancient|new|old|anxious
same|hurry|rush|wait|worry`,
order:`The explorers discovered a hidden cave.
A butterfly landed on my finger.
The computer solved the problem quickly.
Our adventure began at sunrise.`},
{ /* 11: prefixes and suffixes */
hear:`careful careless carefully caring
unhappy unhurt happily unhappily
helpful helpless helpfully helping
replay replace reply display
action auction option fraction
mission mention motion missing
fearless fearful tearful fearfully
preview review previous prevent`,
build:`un-hap-py
care-ful-ly
re-build-ing
help-less
mis-take
in-ven-tion
dis-ap-pear
ex-plo-sion
won-der-ful`,
quick:`An invention is something new that a person makes.|1
If you are careless, you always check your work.|0
A magician can make a coin seem to disappear.|1
Fearless people are frightened of everything.|0
You can rebuild a tower after it falls.|1
An explosion is usually silent.|0`,
story:`Nadia's first invention was a hat with a fan on it. It blew her hair into her eyes. She redesigned it so the fan pointed up. This time the hat lifted off her head and flew over the fence.|What was the problem with the second hat?|It flew away|It was too warm|It blew hair in her eyes
Sea otters often hold paws while they sleep. The ocean is always moving, and a sleeping otter could drift away from its family. Some also wrap themselves in seaweed like a blanket.|Why do otters hold paws?|So they don't drift apart|To stay warm|To catch fish
Coach told Devon he was careless with his passes. Devon felt unhappy, but he practiced against the garage every evening. By the final game, not one pass missed.|How did Devon improve?|He practiced every evening|He got a new coach|He stopped passing`,
rhyme:`nation|station|native|notion
delight|tonight|deleted|daily
believe|achieve|belief|beside
decide|inside|decade|deckhand
explain|complain|explore|explode`,
gap:`I made a ___, so I erased it.|mistake|mission|mister
Be ___ when you cross the street.|careful|careless|cared
The magician made the rabbit ___.|disappear|disagree|discover
We had to ___ the sand castle after the wave hit.|rebuild|review|reply
The room was ___, with no sound at all.|silent|silly|salty`,
mean:`same|courageous|brave|afraid|curious
opposite|appear|disappear|arrive|apple
same|difficult|hard|easy|different
opposite|succeed|fail|win|suggest
same|assist|help|harm|insist`,
order:`The inventor carefully rebuilt her flying machine.
He was fearless on the highest bridge.
Unfortunately, the rabbit disappeared before the show.
We replayed the video to find the mistake.`},
{ /* 12: big, tricky words */
hear:`experience experiment expedition expensive
imagination imaginary information invitation
temperature temporary literature territory
conversation conservation concentration celebration
electricity electrician electronic electric
multiplication multiplying communication complication
invisible invincible indivisible incredible
population pollution precipitation solution`,
build:`ex-per-i-ment
in-vis-i-ble
tem-per-a-ture
in-for-ma-tion
cel-e-bra-tion
un-be-liev-a-ble
e-lec-tric-i-ty
i-mag-i-na-tion
re-spon-si-ble`,
quick:`Scientists do experiments to test their ideas.|1
A thermometer measures the temperature.|1
Electricity is a type of vegetable.|0
Something invisible is easy to see.|0
A responsible person takes care of their pets.|1
The population of a city means how many clouds it has.|0`,
story:`The expedition had been trapped in the cave for six hours. Priya noticed that her candle flame kept leaning to the left. Air had to be coming from somewhere! They followed the direction the flame leaned away from and found an opening.|What clue did Priya use?|The candle flame moved|She heard water|She saw sunlight
An octopus has three hearts and no bones. Because its body is so soft, a large octopus can squeeze through a gap the size of a coin. Aquariums must lock their tanks, since octopuses have been known to escape at night.|Why must aquariums lock the tanks?|Octopuses can escape|Visitors might fall in|Octopuses have three hearts
Everyone expected Marcus to win the science fair with his enormous volcano. Lena's experiment was only two jars of bean plants. But she had measured them every day for a month, and her notes were excellent. The judges chose Lena.|Why did the judges most likely choose Lena?|Her work was careful and complete|Her project was the biggest|Marcus did not finish`,
rhyme:`imagination|celebration|imagine|celebrity
electricity|simplicity|electrical|simply
mysterious|serious|mystery|series
creature|teacher|creation|treasure
measure|treasure|meager|mirror`,
gap:`We recorded the ___ with a thermometer.|temperature|temptation|territory
The scientist repeated the ___ to be certain.|experiment|experience|expression
A lightning storm knocked out the ___.|electricity|electrician|eligibility
The explorers prepared for a long ___.|expedition|explanation|exhibition
With enough ___, a box can become a spaceship.|imagination|immigration|information`,
mean:`same|exhausted|very tired|excited|very hungry
opposite|temporary|permanent|temperature|short
same|observe|watch closely|ignore|obey
opposite|ordinary|unusual|normal|orderly
same|cautious|careful|curious|reckless`,
order:`The scientist repeated the experiment three times.
Lightning is a powerful form of electricity.
The exhausted explorers finally reached the summit.
Her imagination turned the box into a spaceship.`}
].map(t=>{const L=s=>s.split('\n').map(x=>x.trim()).filter(Boolean),P=s=>L(s).map(x=>x.split('|'));
  return{hear:L(t.hear).map(x=>x.split(' ')),build:L(t.build).map(x=>x.split('-')),quick:P(t.quick).map(x=>[x[0],+x[1]]),
    story:P(t.story).map(x=>[x[0],x[1],x.slice(2)]),rhyme:P(t.rhyme),gap:P(t.gap),mean:P(t.mean),order:L(t.order)}});
