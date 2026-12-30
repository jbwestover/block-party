/* Eight more kinds of reading question. Each kind has six blocks (K-1 up to grade 7), split by "===", one question a line.
   {a;b;c} changes each time, at most one to a sentence. The right answer always comes first. */
{
const RAW={
/* statement | F or O */
fact:`A pig is an animal.|F
{Ham;Jam;Gum;Corn} is the best food.|O
A dog has four legs.|F
Red is the best {hat;pen;bag;cup} to have.|O
The sun is hot.|F
It is fun to {hop;run;dig;kick}.|O
A hen lays eggs.|F
Ducks can swim.|F
A {cat;dog;pig;hen} is the best pet.|O
A T rex had teeth.|F
Bugs are bad.|O
Ten is more than six.|F
Dinosaurs are the best.|O
===
A soccer team tries to kick the ball in the net.|F
Soccer is more fun than {chess;math;tag;golf}.|O
Lacrosse sticks have a net on the end.|F
Dogs are better than cats.|O
Fish swim in water.|F
{Plums;Chips;Shrimp;Eggs} taste better than cake.|O
A week has seven days.|F
Dinosaurs lived a long time ago.|F
A T rex is the best dinosaur.|O
Frogs can jump.|F
Black shoes look the best.|O
A football has two pointed ends.|F
Every kid should have a {drum;frog;sled;lizard}.|O
===
A football field is one hundred yards long, not counting the end zones.|F
Football is the most exciting game to watch.|O
A triceratops had three horns.|F
The triceratops was the {cutest;coolest;nicest;bravest} dinosaur.|O
Goalies are allowed to use their hands in soccer.|F
Goalies have the hardest job.|O
A stegosaurus had plates on its back.|F
Rainy days are {boring;perfect;gloomy;great}.|O
Ice melts when it gets warm.|F
Homework should be banned.|O
A touchdown is worth six points.|F
Blue uniforms look better than red ones.|O
Bees make honey.|F
===
Dinosaurs hatched from eggs.|F
A pet dinosaur would be better than a pet {puppy;rabbit;turtle;hamster}.|O
There are eleven players from each team on the field in football.|F
The quarterback is the most important player.|O
Lacrosse was first played by Native Americans.|F
Lacrosse is the prettiest sport.|O
Comic books are the best kind of book.|O
A comic book tells a story with pictures and words.|F
Birds are related to dinosaurs.|F
Stegosaurus is a {silly;wonderful;terrible;funny} name.|O
A soccer game has two halves.|F
Winning is more important than having fun.|O
Snails are {disgusting;adorable;boring;amazing}.|O
===
The World Cup is held every four years.|F
The World Cup is more thrilling than any other event.|O
A paleontologist studies fossils.|F
Paleontologists have the most interesting job in the world.|O
A lacrosse goalie uses a stick with a larger net.|F
Artificial grass is worse than real grass.|O
Velociraptors had feathers.|F
Museums are {boring;delightful;exhausting;overrated}.|O
The human body has more than two hundred bones.|F
Villains are more interesting than heroes.|O
The Moon goes around the Earth.|F
Nobody should eat pineapple on pizza.|O
===
Tyrannosaurus rex lived closer in time to humans than to Stegosaurus.|F
Extinct animals are more fascinating than living ones.|O
Regular exercise strengthens the heart.|F
Professional athletes are {overpaid;underpaid;admirable;fortunate}.|O
A regulation football game has four quarters.|F
Overtime is the most dramatic part of any competition.|O
Many scientists think an asteroid contributed to the extinction of the dinosaurs.|F
Documentaries are superior to cartoons.|O
Sound travels more slowly than light.|F
Every student ought to learn an instrument.|O
Graphic novels combine illustrations with text.|F
Graphic novels deserve more respect than they receive.|O`,
/* ask | text | answer | wrong | wrong : asks are W (why) and N (what happened because of it) */
why:`N|The cup fell off the {bed;van;desk;mat}.|It got a crack|It got a hat|It sat up
W|Sam is wet.|He fell in the pond|He had a nap|He has a cat
N|It is hot. The {jam;ham;bun;gum} is in the sun.|It gets hot|It gets cold|It runs off
W|The {dog;cat;pig;pup} is fed up.|It can not get in|It had a big hug|It is ten
N|Ben kicks the ball at the net.|The ball is in the net|The net has legs|Ben is a fox
W|Mom is mad.|The dog dug up the bed|The dog sat|The sun is up
N|The dino sat on the {van;bus;box;hut}.|It is flat|It is glad|It is fed
W|The dino ran.|It saw a big bug|It had a bed|It is tan
N|Pam did not get a nap.|She is not at her best|She is a pet|She has ten legs
W|The pup got a pat.|He sat when Dad said sit|He bit the mat|He hid the pen
===
N|The grass was wet and slick.|The kids slipped|The kids sang|The moon fell
W|The {goalie;coach;ref;fan} was glad.|His team won|He lost his lunch|He fell in mud
N|Chad did not pump up the ball.|The ball was flat|The ball was red|Chad was tall
W|The dog had to have a bath.|It rolled in the mud|It had a nap|It ate lunch
N|Beth forgot her lunch.|A pal gave her half|She grew wings|The bus sang
W|The {truck;van;bus;sled} got stuck.|There was thick mud|It was red|It had a bell
N|The dino stepped on a bug.|The bug went splat|The bug got the dino a snack|The bug was bigger
W|The kids ran in from the pitch.|A storm was near|The sun was out|They had socks
N|Josh trained on the track each day.|He got fast|He got lost|He got a cat
W|The raptor hid.|A T rex was close|It had a snack|It was Monday
===
N|Jake left his {glove;stick;helmet;cleats} out in the rain.|It got wet|It got new wheels|It won a prize
W|The team drank a lot of water.|It was a hot day|They were asleep|They lost the ball
N|The quarterback threw the ball too far.|No one could catch it|He scored nine goals|The ball fell asleep
W|Jane wore a big coat.|It was cold out|She likes to read|The lake was blue
N|The {snake;mole;whale;mule} told a great joke.|The mice laughed|It snowed|The mice were late
W|The long neck ate from the top of the tree.|It could reach that high|It was afraid of leaves|It could fly
N|Rose stayed up late to read comics.|She was tired the next day|She woke up early and ran|She lost her nose
W|The fans rose to their feet.|Pete made a great save|The seats were cute|It was nap time
N|Mud covered the bones for a very long time.|They turned to stone|They grew legs|They began to sing
W|The hero dog ate the note.|It was made of cheese|It was too far away|He can not read maps
===
N|The puppy hero forgot to charge his jet pack.|He had to take the bus|He flew to the moon|He got a new sister
W|The raptor could not finish the race.|Her shoelaces were tied together|She was the fastest|The race was short
N|The striker got a red card.|She had to leave the game|She scored again|Her team got two extra players
W|Oscar wore {purple;yellow;fuzzy;funny} socks to every match.|He thought they were lucky|He had no feet|The coach was a sock
N|Heavy rain flooded the football field.|The game was called off|The fans got a sunburn|The grass was dry
W|The museum shut its doors early.|The lights went out|It was full of happy visitors|The dinosaurs were asleep
N|The villain slipped on his own banana peel.|The police caught him|The banana got away|He won a medal
W|The ankylosaurus was hard to bite.|It was covered with bony armor|It tasted like candy|It had no tail
N|Marcus practiced throwing left handed all summer.|He could throw with both hands|He forgot how to swim|His right hand fell off
W|The lacrosse ball got stuck.|The net on the stick was too deep|The ball was happy|The game was on Sunday
===
N|A volcano covered the forest with ash.|Some plants were kept as fossils|The trees grew taller overnight|The ash turned into chocolate
W|The referee stopped the championship.|Lightning was spotted nearby|The scoreboard was colorful|Everybody was having fun
N|The hero's sidekick mixed up the shrinking ray and the toaster.|Breakfast was very tiny|The city was saved|The toaster was promoted
W|Defenders watched the quarterback's eyes.|They wanted to guess where he would throw|They liked the color|They were looking for a dentist
N|The museum discovered that the famous bone was plastic.|They removed it from the display|They ate it|They raised the ticket price
W|The octopus was chosen as goalie.|It could cover the whole goal|It was afraid of water|It hated soccer
N|Natalia studied her opponent's favorite moves.|She stole the ball easily|She forgot the score|Her stick melted
W|The spaghetti eating contest was cancelled.|A stegosaurus ate all of the spaghetti|The weather was wonderful|Spaghetti is long
N|Several players on the team caught the flu.|The substitutes got a chance to play|The team grew bigger|The flu won the game
W|Many dinosaurs traveled in herds.|A group is harder to attack|They were lonely for humans|They could not walk
===
N|The invention's instructions were translated incorrectly.|It operated backward|It became educational|It repaired itself instantly
W|Paleontologists wrap bones in plaster.|Fossils are fragile and can crumble|Plaster is delicious|Bones prefer the color white
N|The opposing coach underestimated the unusual formation.|The defense was completely unprepared|The coach was congratulated|The stadium was relocated
W|The superhero apologized to the entire city.|He had accidentally erased everyone's homework|He had been invited to dinner|He preferred the countryside
N|The asteroid's dust blocked sunlight for a long time.|Plants died, and food became scarce|The oceans became sweeter|Dinosaurs invented sunglasses
W|The stadium installed quieter speakers.|Neighbors complained about the noise|Attendance was measured in inches|The speakers were hungry
N|Communication between the two defenders broke down.|An attacker slipped through unnoticed|The goalkeeper retired immediately|The audience apologized
W|The librarian banned the inventor.|His latest machine alphabetized the furniture|He returned his books early|He whispered politely
N|The team invested in a sleep and nutrition program.|Performance gradually improved|Gravity decreased|The uniforms disappeared
W|Triceratops skulls are discovered fairly often.|They were large, solid, and hard to destroy|They were made of gold|They could be inflated`,
/* text | best title | wrong | wrong */
idea:`Sam has a cat. The cat is fat. It naps on Sam.|Sam and his fat cat|A hot bun|A bus
The dog ran to the ball. He got the ball. He ran back.|The dog gets the ball|The dog is sad|A big bed
Kim has a pet dino. It can {sit;beg;hop;nap}. It can dig.|A pet dino|Kim has a van|Ten pigs
It is hot. We get in the tub. We get wet. It is fun!|Fun in the tub|A red hat|The dog ran
Dad cut a log. He cut and cut. Dad is hot and wet.|Dad cuts a log|Dad has a nap|Mom and the bus
Ten bugs got on the {bus;van;mat;log}. Ten bugs had fun. Ten bugs ran off.|Ten bugs have fun|One sad bug|A pet pig
Rex ran. Rex hit the net. Rex got the ball in!|Rex gets a goal|Rex is in bed|Rex and the bun
The hen sat on an egg. The egg did a hop. A chick got out!|An egg hatches|The hen is fed up|A fox and a hen
===
Frogs start as eggs. Then they swim like fish. Then they grow legs and hop.|How a frog grows|What fish eat|A frog that sings
Trish got new shin pads. She got socks and a ball. She is all set to play.|Trish gets set for soccer|Trish loses a match|How to wash socks
A dino can not fit in the {tub;bus;tent;shed}. He can not fit in bed. It is hard to be so big!|The dino is too big|The dino is lost|The dino takes a bath
The wind hit the camp. The tent fell. The lunch was wet. We still had fun.|A camp trip that went wrong|How to make lunch|A trip to the bank
Pick up the stick. Scoop the ball. Then run and shoot!|How to play with a lax stick|How to fix a truck|Why dogs like sticks
Max the pup has a mask and a cape. He runs to help. He stops to {snack;sniff;scratch;nap} a lot.|A pup who is a hero|A cat in a box|The end of lunch
The ship rocked. The crew was sick. Then the sun came out and all was well.|A rough trip on a ship|How to catch a fish|The king and the ring
Fresh milk comes from cows. Eggs come from hens. Plums come from trees.|Where food comes from|How to milk a cow|The best snack
===
Some dinosaurs ate plants. They had flat teeth to grind leaves. Some ate meat. They had teeth like knives.|Dinosaur teeth|How to brush your teeth|The last dinosaur
Blake fell off his bike five times. He got back on each time. By the time the sun set, he could ride.|Blake does not give up|Blake sells his bike|A trip to the lake
A football coach has a lot to do. She makes the plans. She picks who will play. She {helps;trains;cheers for;wakes} the team.|What a coach does|How to throw a ball|The coach is late for lunch
The hero dog put on his cape. It got stuck in the gate. It got stuck in a fan. Then it got stuck on a cake.|A cape that is trouble|A birthday party|How to bake
A mole digs with wide front feet. It eats worms. It does not need to see much, for it is dark in its home.|All about moles|How to plant a rose|The mole and the king
Jane put a note on each gate. She rode up and down the lane. Then she heard a bark. It was Spike! He was home safe.|Jane finds her lost dog|Jane mails a gift|A dog that can write
The game was tied. Then a duck strolled in the goal. The game had to stop. The duck took a {nap;bow;bite of the net;seat}.|The duck that stopped the game|How ducks swim|The team with no goalie
Ice covers the pole. White bears hunt there. Seals dive for fish. The wind can be fierce.|Life in a cold place|How to keep ice cream cold|A bear in the zoo
===
Ankylosaurus had a club on its tail. Triceratops had sharp horns. Stegosaurus had spikes. A hungry hunter had to think twice!|How plant eaters stayed safe|Why dinosaurs were slow|Where to see a dinosaur
In lacrosse, you need quick feet. You need soft hands to catch. Most of all, you need {friends to pass to;to look up;to practice}.|Skills you need for lacrosse|How to make a stick|The history of nets
Captain Muffin was the slowest hero in the city. He always got there after the trouble was over. So he brought snacks. People loved him anyway.|A hero loved for his kindness|How to stop a robber|Why running is important
Popcorn has a drop of water inside each kernel. Heat turns the water to steam. The steam pushes until the kernel pops!|What makes popcorn pop|The best movie snack|How to boil water
Penny was nervous about her first practice. Her stomach flipped. Then a girl named {Molly;Harper;Kelly;Ginger} smiled at her. An hour later, she did not want to leave.|A scary start with a happy end|How to do a flip|Why practice is boring
The kitten climbed up the curtain. It knocked over the lamp. It slept in the salad. We named it Trouble.|A naughty kitten|How to clean a kitchen|A salad recipe
A soccer ball used to be made from a pig's bladder. Later it was made of leather. Leather balls got heavy in the rain. Now balls are light and dry.|How soccer balls have changed|How to take care of a pig|Rules for playing in the rain
Every robot in the factory had a job. One painted. One lifted. The smallest one told jokes. That robot was the most popular.|The robot that told jokes|How to build a factory|The day the paint ran out
===
Some dinosaurs were as small as chickens. Others were longer than three buses. Some had feathers, and some had scales. No single picture can show them all.|Dinosaurs came in many forms|Chickens are dinosaurs|How to ride a bus
Doctor Banana wanted to rule the world. First, she needed a volcano. Volcanoes are expensive. So she rented {an old bakery;a garage;half of a library}, and she opened a lemonade stand to pay for it.|A villain with money trouble|How volcanoes are made|A recipe for lemonade
Before every game, Isabella checks her equipment twice. She stretches for ten minutes. She pictures herself making a save. She hardly ever gets hurt.|Good preparation pays off|How to buy equipment|Isabella joins the band
An octopus has three hearts and nine brains, in a way of speaking. It can change color in a second. It can squeeze through a tiny hole.|The amazing octopus|How to catch an octopus|Why the ocean is salty
The library caught fire long ago, but the town did not lose its books. Neighbors made a line and passed them hand to hand. Every single one was {saved;carried out;kept dry}.|Neighbors work together to save books|How fires start|A library with no books
Football helmets were once made of leather. Some players wore nothing on their heads. Today, helmets have hard shells and soft padding, and doctors keep testing better ones.|How helmets became safer|Why leather is expensive|How to become a doctor
Victor wanted to win the science fair with a volcano. Three other students had the same idea. So he studied the smell of his brother's sneakers. The judges had never seen anything like it.|An original idea stands out|How to wash sneakers|Volcanoes always win
Hurricanes get energy from warm ocean water. When one reaches land, it loses that energy. That is why it slows down and grows weak.|Where hurricanes get their power|How to survive winter|The deepest ocean
===
Many people picture dinosaurs as failures because they disappeared. In reality, they flourished for more than one hundred and fifty million years. Humans have existed for a tiny fraction of that time.|Dinosaurs were remarkably successful|Humans lived with dinosaurs|Why failure is unavoidable
The superhero association requires an application, an interview, and a demonstration. Captain Pancake submitted his paperwork {upside down;in syrup;three years late}. Nevertheless, the committee admired his enthusiasm.|An imperfect hero makes a good impression|How to complete paperwork|Pancakes are nutritious
Muscles do not grow during exercise. Exercise creates tiny tears, and the body repairs them during rest. Athletes who never take a day off may actually become weaker.|Rest is part of getting stronger|Exercise should be avoided|How to repair a uniform
Haudenosaunee communities have played lacrosse for centuries. For them, it is more than recreation. It is considered a gift and a kind of medicine, and it brings people together.|The deeper meaning of lacrosse|How medicine is manufactured|Lacrosse equipment for beginners
Advertisements often feature famous athletes. A celebrity's popularity does not prove that a product works. Careful shoppers investigate the evidence before they buy.|Think critically about advertisements|Athletes make the best products|Shopping is a waste of time
The orchestra's conductor lost his voice, his baton, and his temper on the same evening. The musicians improvised. According to {the reviewers;the audience;his own mother}, it was their finest performance.|A disaster becomes a triumph|How to conduct an orchestra|Why musicians quit
Recycling one aluminum can saves enough energy to run a television for hours. Yet millions are thrown away. Small individual decisions add up to enormous consequences.|Small choices make a big difference|Television is harmful|How cans are invented
Fossil hunters rely on patience, geology, and good fortune. Erosion constantly exposes new material, but it also destroys it. A specimen discovered today might have vanished by next year.|Finding fossils is a race against time|Geology is simple|Erosion never damages fossils`,
/* text | the word to explain | answer | wrong | wrong */
who:`Sam has a pup. He {fed;hid;got;hugs} it.|he|Sam|The pup|Mom
Pam got a hat. She put it on.|it|The hat|Pam|A bag
Ben and Tim ran. They fell in the mud.|they|Ben and Tim|Ben|The mud
The bug bit Dad. He was {mad;red;sad;hot}.|he|Dad|The bug|Mom
Mom and I dug. We got a bone.|we|Mom and I|The bone|Mom
Kim hit the ball. It hit the net.|it|The ball|Kim|The bat
Rex got a bun. He bit it.|it|The bun|Rex|The bed
The hen sat on an egg. It got hot.|it|The egg|The sun|The hat
===
Beth passed the ball to Josh. He {kicked it;let it go;missed it;ran with it}.|he|Josh|Beth|The ball
Josh passed the ball to Beth. She shot it in the net.|she|Beth|Josh|The net
The dogs chased the cat. It ran up a branch.|it|The cat|The dogs|The branch
Coach gave the twins a drink. They were {hot;glad;red;still wet}.|they|The twins|Coach|The drinks
The dino had an egg. She sat with it all day.|she|The dino|The egg|The nest
Mom, this lunch is for you! I made it.|you|Mom|Lunch|Dad
Trish and I went to the pond. Dad went with us.|us|Trish and I|Dad|The ducks
The king lost his ring. A frog had it!|it|The ring|The king|The frog
===
Kate threw the ball to Mike. It hit him on the {nose;knee;cheek;spine}.|him|Mike|Kate|The ball
Pete told Jane a joke. She laughed so hard that she fell over.|she|Jane|Pete|The joke
The T rex had a sore tooth. The mouse gave it a yank.|it|The tooth|The mouse|The T rex
Luke and Rose rode bikes with Dave. He had to stop, but they did not.|they|Luke and Rose|Dave|The bikes
The hero dog chased the bad cat. The cat hid. He could not find her.|he|The hero dog|The bad cat|The mouse
Steve gave his cleats to Cole. Now they are {his;safe;five years old;on the wrong feet}.|they|The cleats|Steve and Cole|The feet
My bike hit the gate and broke. Dad can fix it with a nail. He fixed the gate last time.|he|Dad|The gate|My bike
Eve and Jade played June and me. We won five to nine, I think.|we|June and I|Eve and Jade|Eve and I
===
Molly tackled Harper just before she could shoot.|she|Harper|Molly|The referee
The raptors chased the turkeys until they got {tired;dizzy;hungry;bored} and went home to their nest of raptor eggs.|they|The raptors|The turkeys|The eggs
Peter put the helmet in the locker. Then he locked it.|it|The locker|Peter|The key
My sister and our puppy took a nap. I had to walk around them.|them|My sister and our puppy|My sister|The nap
Tyler was late, so Coach asked him to run a lap. That made his legs hurt.|that|Running a lap|Being tall|The coach's hat
Wendy found a fossil and showed her teacher. She put it in a glass case for the class.|it|The fossil|The teacher|The class
Captain Muffin told the villain that his cape was on fire. The villain screamed and jumped in a puddle.|his|The villain's|Captain Muffin's|The puddle's
The players thanked the fans, because they had cheered in the {rain;snow;dark;cold} all night.|they|The fans|The players|The coaches
===
The goalkeeper blocked the shot with her elbow. This surprised everyone in the stadium.|this|Blocking a shot with an elbow|The stadium|Everyone
Leonardo borrowed a telescope from his neighbor, but he dropped it before he could return it. Now he owes the man a new one.|one|A telescope|A neighbor|A return
Scientists found eggs near the skeletons. They were empty, so the babies must have hatched.|they|The eggs|The scientists|The skeletons
The alligator told the crocodile that nobody could tell them apart.|them|The alligator and the crocodile|Nobody|The crocodile only
Olivia practiced the piano while her brother practiced the {trumpet;tuba;drums;banjo}. The neighbors asked her to close the window.|her|Olivia|The brother|The neighbor
The chef put the spaghetti on the table and the cat under it. That was a mistake.|it|The table|The spaghetti|The cat
Although Fernando beat Dominic in the race, he shook his hand and said, you were faster than me today.|he|Dominic|Fernando|The judge
The museum bought a skeleton and a painting. The former is in the {basement;lobby;gallery;garden}.|the former|The skeleton|The painting|The museum
===
The coach explained the strategy to the quarterback, who immediately forgot it.|who|The quarterback|The coach|The strategy
The explorers thanked the villagers, without whom they would never have survived.|whom|The villagers|The explorers|The survivors
Mackenzie and Genevieve both applied. The latter received the {scholarship;invitation;position;award}.|the latter|Genevieve|Mackenzie|Both of them
The inventor's assistant repaired the machine while he was sleeping, and he never thanked her for it.|her|The assistant|The inventor|The machine
The committee rejected the proposal, which disappointed the community.|which|Rejecting the proposal|The community|The committee
Predators avoided the ankylosaurus because its armor made it difficult to injure.|it|The ankylosaurus|The armor|A predator
The referees reviewed the replay. Having done so, they reversed the decision.|so|Reviewing the replay|Reversing the decision|Becoming referees
The athletes admired the volunteers, since they had prepared the entire competition themselves.|they|The volunteers|The athletes|The competitors`,
/* first part | second part | clue */
glue:`hot|dog|You eat it in a bun.
sun|set|It is when the sun gets low.
pig|pen|It is a pen for pigs.
cup|cake|It is a cake as big as a cup.
bed|bug|It is a bug that gets in bed.
sun|tan|You get it from the sun.
pop|corn|You eat it when you see a film.
zig|zag|It goes this way and that way.
bath|tub|You get wet in it.
cob|web|A bug can get stuck in it.
===
sand|box|You can dig in it.
back|pack|You put your books in it.
lunch|box|It has your lunch in it.
hand|stand|You are upside down!
egg|shell|It is on the outside of an egg.
drum|stick|You hit a drum with it.
chop|stick|You can pick up food with it.
frog|man|He swims deep in a black suit.
black|bird|It has wings, and it is black.
hill|top|It is the highest part of a hill.
cat|fish|It swims, and it has whiskers.
===
foot|ball|You can score a touchdown in this game.
face|mask|It keeps a goalie's face safe.
home|made|You did not get it from a shop.
fire|place|It keeps a home warm.
base|line|A tennis player stands by it.
snow|flake|It falls from the sky when it is cold.
side|line|The coach stands here to watch.
skate|board|You ride on it, and it has wheels.
grape|vine|Grapes grow on it.
fire|man|He slides down a pole.
pan|cake|You flip it, and you put syrup on it.
===
goal|keeper|This player stops the shots.
touch|down|It is worth six points.
tooth|brush|A T rex would need a huge one.
rain|coat|You wear it on a wet day.
scare|crow|It stands in a field of corn.
week|end|There is no school on these days.
butter|fly|It was a caterpillar once.
finger|print|A detective looks for one.
cheer|leader|This person gets the crowd excited.
base|ball|You hit it with a bat and run.
===
quarter|back|This player throws the football.
line|backer|This football player tackles runners.
score|board|It shows who is winning.
grand|mother|She is your dad's mom.
super|hero|This person may wear a cape.
motor|cycle|It has two wheels and a loud engine.
jelly|fish|It floats in the sea, and it can sting.
grass|hopper|This insect can jump very far.
water|melon|It is a huge green fruit.
thunder|storm|It brings lightning and loud noise.
===
heavy|weight|This is a large boxer or wrestler.
heart|broken|This is how a fan feels after a terrible loss.
under|estimate|You do this when you guess too low.
over|confident|This player is too sure of winning.
house|warming|This is a party for a new home.
counter|attack|A team does this right after it stops the other side.
weather|proof|Rain can not harm it.
light|hearted|This is cheerful and not serious.
whole|sale|This is when a store buys in large amounts.
world|wide|This is everywhere on Earth.
master|piece|This is an artist's greatest work.`,
/* text with ___ | answer | wrong | wrong */
fix:`I have one cat. Kim has six ___.|cats|cat|catting
Dad has one hat. Mom has ten ___.|hats|hat|hatted
I see one bug. Now I see ten ___.|bugs|bug|bugging
Pam can run. Pam ___ to the bus.|runs|run|running
Sam can hop. Look at him! He is ___.|hopping|hops|hop
I dig. Now I am ___.|digging|digs|dig
Rex has one leg up. He has three ___ not up.|legs|leg|legging
He can sit. He is ___ on the bed.|sitting|sits|sit
Ben can nap. Ben ___ in a box.|naps|nap|napping
Tim is the ___ of the ten kids.|biggest|big|bigs
===
One fox ran. Then six ___ ran.|foxes|fox|foxs
I have one lunch. We have six ___.|lunches|lunch|lunchs
One dish fell. Then all of the ___ fell.|dishes|dish|dishs
Today I kick. Last week, I ___.|kicked|kick|kicking
Today I jump. Last week, I ___.|jumped|jump|jumping
Now we rush. Then, we ___.|rushed|rush|rushing
Glen is quick. Ross is ___ than Glen.|quicker|quick|quickest
Beth is tall. Josh is the ___ of all.|tallest|tall|taller
The dino can stomp. He is ___ on the shed!|stomping|stomps|stomped
One kiss is fine. Ten ___ is a lot!|kisses|kiss|kisss
===
Today I skate. Last week, I ___.|skated|skate|skating
I like to bake. Now I am ___.|baking|bakeing|bakes
The team is on a drive. They are ___ down the field.|driving|driveing|drives
Kate is brave. Rose is ___ than Kate.|braver|brave|bravest
This is a huge bone. It is the ___ of them all.|hugest|huge|huger
Now I smile. Then, I ___.|smiled|smile|smiling
Spike has a big smile. He is ___ at us.|smiling|smileing|smiled
We hope to win. We are ___ for a win.|hoping|hopping|hopes
The plane is late. It is ___ than the bus.|later|late|latest
Today they trade cards. Last week, they ___.|traded|trade|trading
===
Not happy is ___.|unhappy|rehappy|dishappy
To play the game again is to ___ it.|replay|unplay|misplay
Full of joy is ___.|joyful|joyless|enjoy
With no fear is ___.|fearless|fearful|refear
In a slow way is ___.|slowly|slower|slowful
One puppy is cute. Six ___ are a mess.|puppies|puppys|puppy
Yesterday, I ___ to catch the ball.|tried|tryed|trying
A person who teaches is a ___.|teacher|teaching|teachful
Not fair is ___.|unfair|refair|fairless
Today is sunny. Tomorrow will be even ___.|sunnier|sunnyer|sunniest
To fill it again is to ___ it.|refill|unfill|fillful
===
Not possible is ___.|impossible|unpossible|dispossible
To do the opposite of agree is to ___.|disagree|unagree|reagree
To spell a word wrong is to ___ it.|misspell|respell|unspell
A view of something before it comes out is a ___.|preview|review|misview
A person who studies science is a ___.|scientist|sciencer|scienceful
A person who plays guitar is a ___.|guitarist|guitarer|guitarian
Without any hope is ___.|hopeless|hopeful|unhope
A game between two states is ___.|interstate|understate|prestate
Something you can wash is ___.|washable|washful|washless
To heat the oven before you bake is to ___ it.|preheat|reheat|overheat
To cook something too long is to ___ it.|overcook|undercook|precook
===
The act of celebrating is a ___.|celebration|celebrater|celebrance
Not regular is ___.|irregular|unregular|disregular
The study of living things is ___.|biology|biography|biologist
The study of the Earth and its rocks is ___.|geology|geologist|geography
The state of being kind is ___.|kindness|kindly|kindful
Between nations is ___.|international|supernational|antinational
Something that can not be seen is ___.|invisible|visible|unvision
A person who studies fossils is a ___.|paleontologist|paleontology|paleontological
To act before others is to be ___.|proactive|reactive|inactive
Against freezing is the job of ___.|antifreeze|refreeze|prefreeze
The act of competing is a ___.|competition|competitor|competitive`,
/* text with ___ | answer | sound twin (| third) */
twin:`I can ___ a big bug.|see|sea
I am ___ hot!|so|sew
Ten men ran, and Ben ___.|won|one
I ran ___ the bus.|to|two
I have ___ legs.|two|to|too
Sam hid the bag ___ the bed.|by|buy
I ___ the bell ring.|hear|here
Sit ___, on this mat.|here|hear
Dad said I can ___ in the pen.|be|bee
The ___ got on my leg!|bee|be
===
I ___ how to swing a bat.|know|no
There is ___ milk left.|no|know
The dino is my ___ pet. I love him.|dear|deer
Swim in the ___, but watch for a shark.|sea|see
Can I ___ that ball with this cash?|buy|by
Sit next to Trish and wait ___ the bus.|for|four
A dog has ___ legs.|four|for
Clint ___ six eggs for lunch.|ate|eight
The spider has ___ legs.|eight|ate
Can you ___ the rip in my sock?|sew|so
===
The wind ___ my hat off.|blew|blue
The ___ team won the game.|blue|blew
The T rex has a long ___.|tail|tale
Tell me a ___ about a brave pup.|tale|tail
I ___ the ball to Kate.|threw|through
Dave ran ___ the line and scored.|through|threw
The hole is ___ deep for a small dinosaur.|too|to|two
We ___ home on the bus.|rode|road
The ___ to the game was closed.|road|rode
Pete got a new ___ of cleats.|pair|pear
===
The players put on ___ helmets.|their|there|they're
Look over ___! It is a raptor!|there|their|they're
I think ___ going to win.|they're|their|there
The coach blew a ___ whistle.|great|grate
We need a ___ of a dinosaur bone.|piece|peace
After the fight, there was ___.|peace|piece
The dog hurt ___ paw.|its|it's
I think ___ going to rain at the game.|it's|its
My knee is ___, so I can not play.|sore|soar
Eagles ___ high over the field.|soar|sore
___ ball is this?|Whose|Who's
===
The ___ of the school came to our game.|principal|principle
The hero could not ___ the loud sound.|bear|bare
You are not ___ to run on the bleachers.|allowed|aloud
Read the poem ___ to the class.|aloud|allowed
The knight wore a coat of ___.|mail|male
We walked down the snack ___ at the store.|aisle|isle
Six ___ of the season had gone by.|weeks|weaks
The goalie was too ___ to stand after the flu.|weak|week
The villain tried to ___ the diamond.|steal|steel
The robot was made of shiny ___.|steel|steal
===
The scientist gave me good ___.|advice|advise
The rain will not ___ our plans.|affect|effect
The new coach had a big ___ on the team.|effect|affect
The team received a ___ from the mayor for its victory.|compliment|complement
The hikers reached the ___ of the mountain.|peak|peek
Everyone was invited ___ the villain.|except|accept
The museum will ___ your donation.|accept|except
The desert was hot, and ___ was no shade.|there|their|they're
The bone was found at the ___ of the excavation.|site|sight|cite
She is taller ___ the goalkeeper.|than|then`,
/* right | wrong | wrong */
mark:`The dog is big.|the dog is big.|The dog is big
I have a hat.|i have a hat.|I have a hat
Is it hot?|Is it hot.|is it hot?
Sam has a pup.|sam has a pup.|Sam has a pup
Can I get in?|Can I get in.|can i get in?
We ran to the bus.|we ran to the bus.|We ran to the bus?
Look at the dino!|look at the dino!|Look at the dino?
My cat is Max.|My cat is max.|my cat is Max.
Did Rex get a goal?|Did Rex get a goal.|Did rex get a goal?
Mom and I dig.|Mom and i dig.|mom and I dig.
===
Did Josh catch the ball?|Did josh catch the ball?|Did Josh catch the ball.
We play on Friday.|We play on friday.|we play on Friday.
Beth has a red truck.|beth has a red truck.|Beth has a red Truck.
Stop that dog!|Stop that dog?|stop that dog!
When is lunch?|When is lunch.|when is lunch?
I can't find my sock.|I cant find my sock.|I ca'nt find my sock.
Mr. Smith is the coach.|mr. smith is the coach.|Mr. smith is the coach.
The dino can't swim.|The dino cant swim.|The dino cant' swim.
He didn't get the ball.|He didnt get the ball.|He did'nt get the ball.
Did Trish and Seth win?|Did Trish and seth win?|Did Trish and Seth win.
===
I like cake, grapes, and limes.|I like cake grapes and limes.|I like, cake grapes, and limes.
Jake's bike is blue.|Jakes bike is blue.|Jakes' bike, is blue.
We won't be late for the game.|We wont be late for the game.|We wo'nt be late for the game.
What a great goal!|What a great goal?|what a great goal.
Kate, please pass the ball.|Kate please, pass the ball.|kate, please pass the ball.
The T rex's teeth are huge.|The T rexs teeth are huge.|the T rex's teeth are huge.
My team plays in June and July.|My team plays in june and july.|My Team plays in june and July.
Who has my cleats?|Who has my cleats.|who has my Cleats?
The dog's nose is wet.|The dogs nose is wet.|The dogs' nose, is wet.
It's time to go home.|Its time to go home.|Its' time to go home.
===
"Pass me the ball!" yelled Harper.|Pass me the ball! yelled Harper.|"Pass me the ball! yelled Harper."
After dinner, we played soccer.|After dinner we, played soccer.|after dinner we played soccer.
The three dogs' bowls were empty.|The three dogs bowls' were empty.|The three dog's bowls were empty.
Tyler said, "I found a fossil."|Tyler said "I found a fossil.|Tyler said, I found a fossil."
Yes, I would like a pet raptor.|Yes I would, like a pet raptor.|yes I would like a pet raptor.
We're going to Florida in March.|Were going to Florida in March.|We're going to florida in march.
Penny, Tony, and Wendy won.|Penny Tony, and Wendy, won.|Penny, Tony, and wendy won.
Where did the puppy hide the stick?|Where did the puppy hide the stick.|where did the puppy, hide the stick?
You're the best goalie on the team.|Your the best goalie on the team.|Youre the best goalie on the team.
On Monday, my team plays the Hornets.|On monday, my team plays the hornets.|On Monday my, team plays the Hornets.
===
"Have you ever seen a crocodile?" asked Olivia.|"Have you ever seen a crocodile" asked Olivia?|"Have you ever seen a crocodile? asked Olivia."
Because it was raining, the game was cancelled.|Because it was raining the game, was cancelled.|Because, it was raining the game was cancelled.
The museum's biggest skeleton is a brachiosaurus.|The museums biggest skeleton is a brachiosaurus.|The museum's biggest skeleton, is a brachiosaurus.
My sister, who hates mud, loves football.|My sister who, hates mud loves football.|My sister, who hates mud loves, football.
We visited Chicago, Illinois, in September.|We visited chicago, illinois in september.|We visited, Chicago Illinois in September.
The children's helmets are in the locker room.|The childrens helmets are in the locker room.|The childrens' helmets are in the locker room.
She trained hard, so she made the team.|She trained hard so, she made the team.|She trained, hard so she made the team.
"I am not a villain," said Doctor Banana.|"I am not a villain" said, Doctor Banana.|I am not a villain, said "Doctor Banana."
Wow, that dinosaur can dance!|Wow that dinosaur, can dance!|wow, that dinosaur can dance.
===
The team was tired; however, it kept playing.|The team was tired, however it kept playing.|The team, was tired however; it kept playing.
Bring three things: water, cleats, and courage.|Bring three things, water: cleats, and courage.|Bring: three things water cleats and courage.
Both teams' captains shook hands.|Both teams captains shook hands.|Both team's captains shook hands.
The coach, an experienced teacher, stayed calm.|The coach an experienced teacher, stayed calm.|The coach, an experienced teacher stayed calm.
"Unfortunately," sighed the hero, "my cape shrank."|"Unfortunately, sighed the hero, my cape shrank."|"Unfortunately" sighed the hero "my cape shrank".
It's clear that the dinosaur lost its balance.|Its clear that the dinosaur lost it's balance.|It's clear that the dinosaur lost it's balance.
If the storm arrives early, we will postpone the match.|If the storm arrives early we, will postpone the match.|If, the storm arrives early we will postpone the match.
Who's going to clean up the villain's laboratory?|Whose going to clean up the villain's laboratory?|Who's going to clean up the villains laboratory?
The well-known scientist gave a lecture.|The well known-scientist gave a lecture.|The well known scientist, gave a lecture.`};
const B={};for(const k in RAW)B[k]=RAW[k].split('\n===\n').map(b=>b.split('\n').map(l=>l.split('|')));
const R=Math.random,pk=a=>a[R()*a.length|0],sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},fill=s=>s.replace(/\{([^}]*)\}/g,(_,o)=>pk(o.split(';')));
/* wrong second halves must not make another real word */
const REAL=new Set('sunbug sunset suntan sundog pigpen cupcake hotdog hotbed bedbug bedpan popcorn cobweb bathtub popset sunpen backbox backstand backhand sandman sandstand handbox handpack handstick eggstick eggbird drumbox blackbox blackfish blackman blackpack blacktop hilltop hillman frogfish catbird catman catbox catpack lunchpack handshell drumhead lunchman boxtop handtop sandfish sandbird sandpack sandstick backfish backtop backstick firemask fireball fireline firebase homeplace homeball homeline homeman homeboard faceball faceplace faceline footman footboard footplace footmask snowball snowman snowmask snowboard snowline snowcake sideman sideboard sidemade skateman baseman baseboard baseball panmade handmade baseplace gripeman grapeball touchball touchprint rainfly rainprint weekball toothprint butterball buttercoat fingerbrush fingerball earball eardown baseend basedown raindown rainend toothball grandback superstorm superman superboard superfish jellyback waterback waterboard waterfish waterstorm waterhero grasshero grassfish grassback linefish lineback scoreback supermother superback quarterboard quarterstorm quarterfish motorboard thunderhero jellymelon superhopper overweight overbroken overwide overproof underweight underattack underpiece masterwide counterweight counterpiece counterproof countersale worldpiece lightweight lightproof houseproof houseweight heartwarming heartattack heartproof warmhearted heavyhearted wholehearted heavybroken underconfident overestimate overattack lighthearted houseattack housepiece housesale underbroken undersale oversale lightpiece bombproof weatherwide wholebroken wholepiece undercounter overwarming heartpiece'.split(' '));
const K={fact:'Is it a fact or an opinion?',idea:'What is this mostly about?',glue:'Which part finishes the word?',fix:'Which word fits?',twin:'These sound alike. Which one is right here?',mark:'Which one is written the right way?'};
const HI={fact:'Could you check it and prove it? Then it is a fact. Is it what someone thinks or feels? Then it is an opinion.',why:'Try saying it with the word because.',idea:'That is not the big idea. What do all of the sentences share?',who:'Go back to the sentence. Try putting that name in its place.',glue:'Say the two parts together. Is it a real word? Does it fit the clue?',fix:'Say the whole sentence with that word in it.',twin:'They sound alike, but they do not mean the same thing. Think about what the word means.',mark:'Look at the capital letters. Then look at the marks.'};
const WHYQ={W:'Why did it happen?',N:'What happened because of it?'};
const T4=['fact','why','idea','who','glue','fix','twin','mark'],cap=s=>s[0].toUpperCase()+s.slice(1);
function item(k,l,b){let r;
  if(k==='fact')r={x:fill(l[0]),a:l[1]==='F'?'Fact':'Opinion',o:[l[1]==='F'?'Opinion':'Fact']};
  else if(k==='why')r={k:WHYQ[l[0]],x:fill(l[1]),a:l[2],o:l.slice(3)};
  else if(k==='idea')r={x:fill(l[0]),a:l[1],o:l.slice(2)};
  else if(k==='who')r={k:'Who or what is “'+l[1]+'”?',x:fill(l[0]),a:l[2],o:l.slice(3),y:l[1]};
  else if(k==='glue')r={x:l[2],g:l[0],a:l[1],o:sh(b.filter(m=>m[1]!==l[1]&&!REAL.has(l[0]+m[1])).map(m=>m[1]).filter((v,i,a)=>a.indexOf(v)===i)).slice(0,3)};
  else if(k==='mark')r={x:'',a:l[0],o:l.slice(1),done:l[0].replace(/"/g,'')};
  else r={x:l[0],a:l[1],o:l.slice(2)};
  if(k==='fix'||k==='twin')r.done=l[0].replace(/^___/,l[1]).replace(/ ___(?= and ___)/,' '+l[1]).replace(/___/g,l[1]);
  if(k==='glue')r.done=l[0]+l[1];
  return{k:K[k],h:HI[k],...r,l:l.join('|').slice(0,90)}}
/* each block covers two steps; the second of the two also looks back now and then */
const make=(k,t)=>{const b=B[k][Math.max(0,t>>1)-(t>1&&R()<(t%2?.05:.3)?1:0)];return item(k,pk(b),b)};
const exp=s=>{const m=s.match(/\{([^}]*)\}/);return m?m[1].split(';').flatMap(o=>exp(s.replace(m[0],o))):[s]};
/* everything that can be said out loud, for the recordings: [text, step] and single words */
function voice(){const o=[];for(const k of T4)B[k].forEach((b,i)=>b.forEach(l=>{const t=i*2,it=item(k,l,b),src=k==='why'?l[1]:k==='glue'?l[2]:k==='mark'?'':l[0];
  if(k!=='fix'&&k!=='twin')src.split(/(?<=[.!?]) (?=[A-Z{])/).forEach(p=>exp(p).forEach(x=>x&&o.push([x,t])));if(it.done)o.push([it.done,t]);
  if(k!=='mark'&&k!=='fix'&&k!=='twin'&&k!=='glue'&&k!=='fact')[it.a,...it.o].forEach(x=>o.push([x,t]))}));return o}
window.READ4={T4,make,voice,B,HI,K,WHYQ}}
