# Stick It

Rooftop flips. Land on your feet or eat concrete.

A one-page 3D parkour flipping game. Hold to lean, release to jump, hold in the air to flip.

## Play on iPhone as an app

1. Open the GitHub Pages link for this repo in Safari.
2. Tap **Share → Add to Home Screen** (keep "Open as Web App" on).
3. Launch it from the Home Screen icon: full screen, no browser bars, no zooming, and it works offline after the first open.

## Files

- `index.html`: the whole game
- `manifest.webmanifest`, `icon-*.png`: Home Screen app name and icon
- `sw.js`: offline cache (always fetches the newest version first when online)
- `maps/*.jpg`: the pictures on the Maps cards
- `splash/*.jpg`: iOS launch images (see Menus)
- `sounds/city-*.mp3`: the City's recorded street sound (see Sound below)
- `tools/mapshots.js`: renders those pictures with the game itself (`node tools/mapshots.js`, needs Playwright). After adding a map to `MAPS` in `index.html`, run it and give the map `pic:'maps/<name>.jpg'`. Maps with day/night variants get one picture per variant

## Maps

- **City**: up on the roofs of a big city, 28 spots in 7 parts that each face their own way, like the beach. Day, dusk or night, picked on the map card. Miss a roof and drop more than about 4 m below it and it's a bail straight away, so you never watch yourself fall to the street (except off the Big Drop, where that's the point)
  - Old town: brick tenements with a water tower, a pigeon loft, a washing line to swing off, a chimney handstand, a stairwell and a cornice. A cat naps on the roof, and the roof garden has string lights after dark
  - Billboards: a catwalk under a giant floodlit ad, a scaffold bar, the top of a neon FIZZ sign, a big LED screen that cycles ads, and an air con unit with spinning fans
  - Building site: a tower going up, with a crane hook to swing off (a 15 m cable: hold to pump, let go to fly onto the site office), the top I-beam, a hoist cage that rides up and down the mast (it tops out at 78 m, well under the crane hook, so it never comes up into you while you swing), and a load of steel the crane carries back and forth. Both moving ones carry you with them, and so they do if you bail on them
  - Zipline: from the top deck of the building site to the hotel. Hold to ride, let go to fly. Let go early and you can drop onto the big brick block under it (46 m), a bit later onto the low office block past it (20.5 m, a long fall: flip to land it). Let go over the last stretch to land on the hotel deck, or hang on to the end and the stop throws you into the pool. Scores ×1.15
  - Hotel: a rooftop pool with a pergola, a lift tower and a diving board to dive off. The Sky Bar sits out on the deck just behind the pool, where you can see it from the spots: a barman and a couple of regulars by day, packed with a DJ at night. Under the pergola there's a lounge with sofas
  - Skyscrapers: window cleaners' cradle going up and down, a glass crown, a helicopter hovering over a helipad (stand on its skid or hang under it; it drifts, banks and slowly climbs and sinks about 1.5 m. Its body sits behind the line you play on and the skids reach forward past the nose, so you swing off their front ends without hitting it, and once you let go you can't catch it again on the same jump), the spire platform of the tallest tower and its roof
  - The Big Drop: off the top of the tallest tower to the plaza 150 m below. Plenty of air for flips. Land on your feet or it's a splat. The plaza covers the street beside it, so no traffic runs through where you come down
  - Things to mess up: pigeons scatter, pots break, parasols and chairs go over, glasses fly off the bar tables, the pool floats rock, the cat bolts
  - The roofs round every part are lived on: allotment beds and a greenhouse, beehives, solar, water tanks, sheds, deck chairs and parasols, air handlers and cooling towers, pallets and a site loo up on the building site, cabanas, a hot tub and an open-air cinema (bean bags, full after dark) at the hotel, Dumpling Den's kitchen flue with the cooks on a break next to the site office. Billboards for sixteen made-up brands stand on roofs all over the city and some of the towers wear one across a face; they light up at dusk and after dark
  - Old saves from the earlier city start on the Roof gap
- **Streets**: the same city at ground level, under the same towers, 67 spots in 10 parts that each face their own way. Day, dusk or night, picked on the map card. Free play only
  - Main street: a newsstand roof, a stepped three-deck scaffold, a signal mast whose arm reaches out over the street (hang off it and swing over the side road), a bus shelter, a glass shop canopy, a phone box handstand, a stack of delivery crates and a site hoarding to wall flip off
  - The bus: a city bus runs the kerb lane, stops at the shelter and carries you on its roof. Jump off it while it's moving and you keep its speed
  - Back alleys: a dumpster, two fire escapes (the high one is four landings up), a washing line to swing off, the gap between two sheds, a lean-to, a parked car's roof on the closed-off street, a loading dock and a graffiti wall to wall flip off
  - Plaza & park: a climbing frame and monkey bars (let go of one rung to catch the next), the swing frame's top beam, the bandstand roof, a statue handstand, a café terrace wall to flip off and its stairs, and a red steel arch over the plaza to swing from
  - Market street: the striped stall roofs are bouncy, so land on one and push off along the row; two of the rows end in a pile of flattened boxes that's soft to land in. A food truck, a handstand on top of the old market cross, crates and the covered market's roof
  - Canal & bridges: the canal runs out of a tunnel under three road bridges and a footbridge to a lock. Jump from the tunnel's parapet onto a moored narrowboat, off the first bridge, handstand on the second's parapet and kick over into the water, hang off a water main across the water, stand on the lock gates and the boat waiting in the lock. A second narrowboat goes up and down with someone at the tiller; ride its roof. Fall in and it's water
  - Shopping centre: three floors round an atrium under a glass barrel roof. A planter, a glass lift that goes up and down (ride its roof), bridges across the void on two floors, a red sculpture bar to swing from over the fountain, the fountain's rim, and the escalator down to the food court
  - Car park: four levels open on the street side. Wall flip off the stair tower, jump from its top onto the roof deck, car to car across the parked roofs, off a van, off the roof edge 10 m down to the street, and swing off the exit's height bar
  - Basketball court: a hardwood floor with navy keys and border, the youth club's wall to flip off and its roof, two oversized hoops (twice a real rim, big enough to drop through from the club roof) whose front rims you hang off, the bleachers outside the cage and the mural wall at the end
  - Subway: the street south of the plaza is a railway cutting between two tunnels, with a station, two road bridges, a footbridge and a signal gantry. A three-car train comes through every 20 s, all the time, alternating directions at 67 km/h and turning round out of sight in the tunnels. Through trains only sound their horn if you're down in the cutting. Stand on the track and it hits you; hang off the gantry too long and it takes your legs out. Pick the Train roof and it's stood at the station, pulls out 3 s later, and drops back into the 20 s pattern once it's gone: ride it out and get off before the next bridge does it for you. The timetable runs off the game clock and nothing resets it: bailing, respawning and picking spots leave it alone, and replays show it where it was
  - Bails hit the buildings: each part carries a box for every building near its line (`rw`), used only by the ragdoll, so a body rolling off the line sideways stops against the wall instead of going inside. Down here every box pushes a body out in all three directions (`wallPush`), not just along the line
  - Drop 2's parts aren't lined with building lots, so that loop gave them almost nothing and a bail sank to the part's floor height; their boxes are now listed by hand: the shopping centre's shopfronts, end walls, gallery floors, glass rails, columns, benches and stalls; the canal's banks, lock walls and railings; the car park's columns, deck edges and parked cars; the court fence; the subway's cutting, platform, canopy and stairs. Traffic counts too: every car near a bailing body is a box it lands on or bounces off (a low body plus a cabin for cars, one box for vans and trucks), and the train's gangways are solid.
  - Traffic is live: cars, taxis, vans and trucks follow the signals, turn at junctions and brake for you if they see you in time. If they don't, they hit you and it's a bail. Replays show the traffic where it was
  - People walk the pavements and the park, queue at the bus stop, shop the stalls and sit on the dock, all off the line you run along
  - People stay out of things: every part's boxes, the buildings and the bigger props (the fountain, tree beds, benches, trees, the café tables) go in one list (`PBL`). When a map is built, a walk that runs into one is cut to its longest clear stretch (or dropped if that's under 6 m), and anyone standing inside one is dropped. When you land near people and they step back, they stop at a wall or a prop instead of walking into it, and someone on the terrace stops at its edge. The same list covers the plaza on City
  - The shops are all named and all different: a café, a bakery, a barber with a spinning pole, a launderette, a pub with hanging baskets and its own sign, a florist, a hardware shop, a record shop, a bank, an empty unit to let and more, each with its window display, door and number, its name board, an awning or a hanging sign, and what it puts out on the pavement (café tables, chalk boards, flower buckets, fruit, bikes). They light up after dark
  - Ads and the rest: ads on the bus, the shelter, a street screen, the phone box and a billboard in the alley; the newsstand's magazines and headlines; posters pasted over the hoarding's "no fly posting"; named market stalls and bunting; street name plates, bins, a post box, bike stands, back doors and a neon club sign in the alley; the park's gate sign, notice board and an ice cream cart. All of the signs and pictures are painted once into one sheet, so they cost the phone a couple of draws
- **Gym**: a gymnastics arena, day (training) or night (competition, full crowd). Pick on the map card.
  - Trampolines: tap as you land to bounce higher (anything in the last 0.3 s before you touch down counts, and it never adds spin), keep holding to flip straight off that bounce, hold on the way down and through the landing to push off to the mat or foam pit, do nothing and the bounces die down until you stick it. Every flip across the bounces counts toward one combo. The bed takes you up to about 54° off upright, and a seat-drop style touchdown still bounces
  - Foam pit: land any way you like, half points
  - Springboard: about 1.5× the height of a standing jump
  - Vaults, uneven bars (let go of the low bar to catch the high one), a balance beam, and a balcony 6 m up with a padded wall across the gap to kick off
  - **The bar hall** (part two, the hall runs on to 180 m): 9 more spots, 21 in all
    - Bar run: four steel bars stepping down; swing, let go on the way up, catch the next. Mid bar starts halfway down it
    - Box tower (lean long and catch the horizontal bar), the horizontal bar itself (giants and flyaways), parallel bars (a handstand at the end), the bar gap (fly from one bar to the other)
    - The scaffold: a deck at 6 m (lean long to catch a bar, swing on to the next and drop into the second foam pit), the bar off it, and the top deck at 9.5 m into the foam
    - Steel bars catch you if a hand comes within 42 cm, on the way to the bar or falling onto it. They're placed where a release anywhere from about 30° to 70° past the bottom of a swing reaches the next one (checked with a bot)
    - The catch: a bell-like ding over a soft hand slap. Each catch in a run of catches rings a step higher up a major scale, so a chain plays a little tune. The wooden uneven bars knock instead
- **Beach**: a seaside town beach that runs out into a wild cove, 24 spots in 10 parts that each face their own way, so you jump along the sea wall, out to sea off the pier, back toward the shore off the swim platform and across the rocks. Day, sunset or night, picked on the map card. Free play only
  - Switching to a spot in another part flies the camera up and over to it. Tap to skip the flight
  - Promenade: kiosk roof, the promenade rail, the sea wall drop to the sand, and a wooden breakwater (groyne) to wall flip off
  - Lifeguard beach: a dune drop, the gap between two rows of beach huts, the lifeguard tower, and a handstand on the volleyball post
  - Pier: a helter skelter, the pier rail, a rope swing off a gantry, and a diving board off the end
  - Shallows: a floating trampoline, a raft and a swim platform with a tower
  - Rocks: rock hops, a rock face to wall flip off, the end of a stone jetty, and a high dive off the lighthouse gallery. A red cabin boat loops out round the lighthouse every 34 s and runs right through where you come down off the jetty end, coming toward you so you can see it. It's solid: land on it, or clip it with anything, and you bail (and the skipper leans on the horn). Replays show it where it was
  - Cove: a 12 m cliff dive, a rope off a palm on an islet, a ledge beside the waterfall, a leaning palm, and the roof of a stilt hut
  - Water: go in feet first (×1.2) or head first (×1.4) within about 25° of straight for the bonus. Dives show no text: a clean entry gets the chime and a cheer. Up to about 50° off is just a splash. Anything flatter is a belly or back flop: a bail, but a harmless one with a slap, a splash and no blood
  - The bottom is solid: a dive or a flop stops on a pool's floor or the sea bed (the beach's own ground under the water, `wFloor`), and a dive stays inside a pool's sides. Touching the bottom is gentle: no blood, no cracks
  - Sand is soft: it forgives a landing about 8° further off upright than hard ground, never cracks bones, and leaves footprints and a puff
  - Rope swings: hold to pump, let go to fly. They top out at about 9.5 m/s at the bottom of the swing and score ×1.15. Swing back into the take-off and you bump off it, or push off it with your feet
  - Floating trampoline: bounces like the gym ones; push off it and you're into the sea
  - The beach reacts: people cheer clean entries and big landings, wince at bails and flops and scatter when you land near them, gulls take off, crabs run, sandcastles squash, umbrellas tip over, and beach balls get kicked. There's a volleyball game, a dog fetching a ball, kites, a turning big wheel, boats, a lighthouse beam at night and a bonfire in the cove after dark

- **Waterpark**: Coral Drop, a tropical waterpark, 32 spots in 26 lanes, all but one facing east (each slide, board and platform is its own part a few metres from its neighbours, sharing the pool they land in). Day, sunset or night, picked on the map card. Free play only
  - Slides (a new spot type, `slide`): you sit at the top of a fibreglass half-pipe. Tap to set off; gravity, a little water drag and rub take you down the track (`slidePath`, a Catmull-Rom through the points in `PK_TRK`, sampled every 20 cm). The lip is the track's last point: tap again in the last half second before it for the pop (up to about 4 m/s off the lip, the closer the bigger, ×1.1 on the score), then you're in the air with the speed you came off it with and flips work as ever. Ride backwards if you're set to face back
  - Wave pool: the Wave zip (a 12 m tower by the snack bar, a zipline out over the whole pool: let go over the deck, the deep end, or onto the croc), the lifeguard tower, an inflatable croc and a giant donut to bounce off. The inflatables' bounce boxes ride the swell with them and hold still while you're standing on one; the croc's head is solid too. The swell (`PKW`, 30 cm, 12 m apart, rolling from the wave machine at 4 m/s) is real: the water surface under you is wherever the wave is when you get there, and the inflatables ride it
  - Little slides: one tower, a 5 m mini kicker, an 8 m kicker and an 11 m speed slide into a splash pool
  - Dive well: 1 m and 3 m springboards, and a concrete tower with 5, 7.5 and 10 m platforms over 5 m of water
  - Lagoon: the blob (stand on its far end; as you go a park worker lands on the other from their tower, about 9 m up and out over the water), a 20 m cliff ledge and a 28 m cliff top on rough banded sea stacks with boulders at their feet, beside a waterfall that runs across the top and arcs off the lip in two sheets into foam, a palm rope swing, and a helicopter hovering over the middle: stand on its skid at 25 m, or pick the high one and it's at 45 m
  - Volcano: a steel tower in front of a rock cone, a 15 m kicker, a 30 m near-vertical speed drop and the Volcano, a 30 m kicker that throws you 16 to 19 m high and 40 m out into the long pool. Every slide ends in an upturn (40 to 48 degrees), so they all throw you up, not just out
  - Into the volcano: a catwalk runs from the top of the tower's stairs out over the crater rim to a springboard. The crater is open, its walls lit orange from below, and 6 m down is a pool of lava (glowing, crawling, steaming, spitting sparks, a heat glow over the top that you can see across the park at night). It's safe: you go in with an orange splash and a burst of sparks and steam, and come back up. The one lane that faces west, back into the crater. The lava is a water box marked `lava` (10.6 m across) with stepped rock boxes for the crater walls
  - Shark lagoon: dark water behind a reef and a shark net, five sharks circling with their fins up. Land in it and the nearest one leaves its loop and charges; in 1.5 to 2 s it has you, drags you under and the water goes red (a bail, no score). Land within 2.5 m of either side and you're out before it gets there: it comes, snaps at nothing and goes back. Pontoons are safe. Three ways over it:
    - Shark jump: an 18 m slide whose kicker is flatter and its pop much stronger than the others (`pk`). Don't pop and you drop in with the sharks; pop early and you just make the side; a so-so pop puts you on the reef; a late, sharp pop clears it into the pirate cove
    - Shark zip: a zipline from a 10 m pole out to a post on the pontoon in the middle. Let go over the pontoon to land on it; ride it to the end and the stop throws you into the sharks
    - Crane hook: hang from a crane's hook over the water and swing onto a small raft
  - Pirate cove: a galleon, The Salty Gull, moored in her own pool with three masts, sails furled, a crow's nest and a black flag that flies
    - Yardarm swing: a rope off the end of the foreyard, out over the water
    - Walk the plank: a springy plank off her side
    - Crow's nest: 16 m up the mainmast
    - Human cannon: a big gilded cannon on the quarterdeck. You're in it with your head and arms out of the muzzle; tap and it goes off (a boom, smoke, sparks, a flash) and throws you 26 m out. It's a slide spot with a start speed (`v0`) and a 1 m track
  - Lazy river: a footbridge to drop onto the rubber rings drifting by on the current, a ring to ride, and a natural rock arch they float under (one piece, flat-topped at 5 m where you stand)
  - Around the pools: gardens and lawns in stone kerbs with palms, ferns, bushes and flowers, cabanas, snack huts (smoothies, ice cream, tacos, burgers, drinks, a surf shop, tickets, lockers, towels) with picnic tables, a beach volleyball court, a kids' splash pad with mushroom fountains, an entrance fountain, hedges, benches, showers, flower pots and towels on the lagoon sand. All kept out of the lanes and off the side the cameras look from
  - Outside the fence: a hedge all round, a jungle belt (about 2,500 low-poly trees and palms, instanced, so a few draw calls), low-poly mountains behind it near enough to show through the fog, and a road out from the entrance
  - People: sunbathers on loungers, swimmers in every pool (not the shark lagoon), queues on the towers, lifeguards, someone coming down each slide now and then, people riding rings round the river, the galleon's crew. Tiki torches, pool lights and slide light strips after dark
- **Temple**: Kumoyama, a mountain temple town, 26 spots in 22 lanes, all facing east up a valley that climbs north: the town and castle at the bottom, the tea garden on a terrace above, torii stairs through a bamboo grove, the temple and pagoda on the next terrace, hot springs on the top one, a cable car across a gorge to the east. Three seasons on the map card: spring (cherry blossom, by day), autumn (maples, at sunset) and winter (snow, at night, lanterns lit, fireworks over the lake). Free play only
  - Roof slides (the waterpark's slide spot, with a roof for a track): you sit at the ridge, always facing down the roof, and slide down the curved tiles; the eaves flare up at the end, so tapping just before them pops you off. The roof's shape is one function (`jpRoofY`) used for both the meshes and the tracks, so you ride exactly on the tiles. Three of them: the tea house into the koi pond, the temple's great roof into the lotus pond, and the pagoda's top roof
  - Castle: an ishigaki base with a curved batter rising out of the moat, the keep stepped up its east side to a balcony at 30 m with a deck along its east face, out past the eaves on struts (into the moat), its second roof, the corner turret's top roof (onto the castle grounds), a red bridge over the south moat that ends at a stone gateway in the wall (off its rail)
  - Festival street: a row of stall roofs to hop, a lantern line to swing from, a float and the taiko stage roof, a lantern tower; stalls with striped awnings, scalloped valances and noren curtains, banners, lantern strings, people in yukata. The floating torii stands in the lake beside it
  - Tea garden: the tea house roof slide, the moon bridge (off its rail), a big stone lantern by the koi pond (a flat-topped roof to stand on), the great torii at the foot of the stairs, a raked zen garden, clipped shrubs and azaleas past the pond
  - Up the hill: a red gate every 4 m up the stairs (jump off one), a rope swing off a bamboo platform over a pool in the bamboo grove
  - Temple: the gate roof, a bar under the bell house, the main hall and pagoda roof slides
  - Hot springs: three rocks over the big pool (8 m, 14 m beside the waterfall, and the low one the monkeys sit on), the inn's eave onto the paving, and a geyser east of the pool that fires you about 14 m up (a springboard spot that erupts as you go). The waterfall drops through a notch in a cliff at the back of the pool. Rocks are faceted crags with strata, cracks and patches of moss
  - Cable car: stand on the roof of the cabin as it goes back and forth across the gorge, 20-odd metres over the lake
  - Life: koi in every pond, sika deer about the temple and garden (kept to dry ground), snow monkeys with red faces in the springs, cranes on the lake shore, a busy festival, monks, bathers, visitors on the stairs. Petals, leaves or snow fall round you all the time
  - The ground is one heightfield on a 4 m grid, flat where the lanes are, with the moat, ponds and pools cut out of it and built separately; pines and the season's trees are instanced over the hills, rock outcrops on the steep ground, streets of houses across the lower town, low-poly mountains behind. 12 of the 26 spots land on the ground, the rest in water

## Menus

- **Start**: a loading splash (in the page itself, so it shows before three.js has downloaded), then a title screen over the live 3D scene. The tap on the title also unlocks sound on iOS
- **First launch**: a new player goes from the title straight into the **tutorial** on the City's Roof gap: hold, let go, hold in the air to flip, let go to land. Each prompt waits for you to do it; a bail or a landing without a flip says what to change and loops back. Skip any time; replay it from About. Players with an existing save skip it
- **Home**: Play (picks up on your last map and spot, shown under the button), Career and Maps, then tiles for Shop, Stats, Awards and Settings. About (ⓘ) is top left, coins top right. Shop gets a ! when you can afford something
- **Pages**: every menu opens as a full-screen page that slides in, with Back top left. Back, Escape or Backspace go one step back. To add a page: a button that calls `go('name')` and an entry in `PAGES` in `index.html`
  - Maps: all six maps with their picture and spot count, and a dropdown under each for its time of day or season. Tap the picture to play
  - Career: your level, stars, and every level so far
  - Shop: Upgrades and Outfits. Coins: a free play landing pays its points / 60 (`COINDIV`), a career level 10 + score / 12 (up to 300), awards pay their listed coins. Outfits cost 600 to 3,600, each level of Spring legs (level + 1) × 400
  - Stats: tricks landed, bails, landing rate, flips, twists, best trick, biggest drop, time played and more, plus your best trick on each map. Counted from 1.0 on
  - Awards: 23 awards, each paying coins, with progress bars. Add one with a line in `ACH`
  - Settings: the same controls as the in-game panel (built from `SETS`), two columns when there's room. Adding a setting is one line there plus a default in `DEF`
  - Clips: every jump you've saved as a video, newest first (the last 40 are kept). Tap one to watch it, share it through the phone's share sheet (Save Video, TikTok...) or download it, or delete it
  - About: install help (when not installed), the tutorial, how to play, what's new, credits, and Reset all progress (asks first, keeps your settings)
- **Save clip**: the film button next to the replay button (free play, after a jump) plays the jump back and records it as a vertical 720×1280 video, with a small Stick It watermark at the bottom (switch it off in Settings, Clips). The renderer is resized to the clip while it records, so the replay camera frames it for portrait rather than it being cropped. Recording is `captureStream` + `MediaRecorder` (mp4 on iPhone and current Chrome, webm elsewhere); clips are kept in IndexedDB on the device. Clips have sound: a jump's sounds (take-off, flips, landing, every hit of a bail, splashes, the crowd) are kept with its recording and played again in step with the replay (so the Replay button has sound too), and the game's output feeds the recorder while a clip records, background sound included
- **In game**: the ☰ button opens the maps (same cards and dropdowns) with Resume, Shop, Clips and Main menu. There's no spot list: the arrows step through a map's spots, and each spot's name shows briefly when you arrive. The gear's settings panel, career pause and level cards work as before
- **Accessibility** (Settings): Larger text brings small text up to 15 to 17 px; Reduce motion stops menu animations and softens camera shake, and is on by default when the phone asks for reduced motion. Buttons are 44 px or bigger, and white on the coral buttons is at least 3:1 (big text)
- **iOS launch images**: `splash/launch-*.jpg`, one per iPhone and iPad screen size and orientation, linked from the page head. Without them an installed app opens on a blank white screen. They're the boot splash rendered at each exact size

## Flips

Two flip buttons. On the ground, tap one to pick what it does from a grid (keys 3 and 4 still step through them). In the air, hold it to flip in that shape; let go to open up and land. The icons are drawn from each flip's own pose.

- **Tuck**, **Pike** (×1.25) and **Layout** (×1.5): the layout is long and slightly arched with the arms swept out to the sides. Not holding at all still counts as a layout.
- **360 flip**: a full-twisting back tuck. A looser tuck than a plain one with the arms wrapped tight across the chest, the way real twisters do it. Let go mid-twist and the arms stay in until the twist comes round, then open for the landing.
- **Spinning**: a straight flip that keeps twisting, arms crossed on the chest like going down a waterslide.
- **Cork** (×1.3): the off-axis spin skiers and tricksters throw. Thrown into a tight tuck, knees pulled to the chest, back rounded over them and hands clamped on the knees, two twists per flip with the body leaned off the twist axis so it corkscrews. Let go and it opens to land at the same moment the old, looser cork did. Named like skiers do, by degrees of spin: Cork 720, Double cork 1080, and Misty 720 when you flip forwards.
- **Rodeo** (×1.3): off-axis flip with half twists, so a Rodeo 540 lands switch (facing the other way). One hand grabs its own shin, the other arm out.
- **Mute grab** (×1.4): tucked, reaching across to grab the opposite shin, free arm out for style.
- **Daffy** (×1.3): legs split front and back, arms swinging opposite, the old-school freestyle shape.
- **Spread eagle** (×1.3): arms and legs out in a star.
- **Swan dive** (×1.3, up to ×1.8 the longer you hold it): arms out in a T, chest leading, back arched. It doesn't spin like the others. Hold and you tip over head first, the way the back/front button points, and hang head down for the plunge. Let go and you snap into a tuck, roll on round the same way onto your feet and open up for the landing. Set to back, it's a **Back swan dive**: you lay back, arch over head first and roll out as a backflip. Off the Big Drop, let go somewhere around 20 to 60 m above the street. Hold it all the way into water for a head-first rip entry. Its icon is drawn by hand. Under the hood `swanStep` steers the rotation instead of the usual spin.

Under the hood a pose is 8 side-on angles plus 7 optional values: how far each hand goes to a target (`IKT`, solved as a two-bone arm), each leg out to the side, each arm out to the side, and how far the back rounds forward over the hips (the cork uses it to curl up to its knees). A flip can also lean the body off its twist axis (`tilt`) for the corks. The flips live in `FLIPS`; the order is what's saved in the two slots, so new ones go on the end.

## Air time and weight

Settings has a Gravity switch. **Floaty** (the default) travels each arc at 0.9 pace while flips and twists spin in real time, so every jump follows the same path and lands in the same place but hangs about 11% longer. **OG** is the original 1.0 pace. Trampoline bounces, wall kicks and bar releases follow the same setting.

Landings carry weight: the harder you come down, the deeper you squat, the longer you hold it and the slower you stand up. A flat jump is a normal crouch; a big drop is a full squat with a low thud. Hard landings, trampoline bounces and bails knock the camera down a touch on a stiff spring.

## Infinite mode

Free play has an Infinite mode, switched with the ∞ button at the top (or in Settings under Play, or the I key). Land a trick and you don't go back to the spot: you carry on from where you landed, so you can string jumps together and find take-offs that aren't on the spot list.

- **Where the next jump starts:** if the roof or ledge you landed on ends within 6 m ahead, you walk to the edge and jump off it. Further than that, or with a wall in the way, you jump from where you're standing. Landing on a railing, a trampoline or the springboard carries on from that.
- **Bails and dives:** a bail, a flop or a dive puts you back where you jumped from, not at the spot, so you keep how far you've got.
- **Turning round:** the U-turn button (next to the facing controls, or the T key) turns you to face back the way you came. If there's an edge behind you within 6 m you walk to it. The physics only runs one way, so turning round mirrors the part of the map you're in and turns the world with it. The camera, lights, blood and splashes stay put, so on screen nothing moves but you. You're placed at your mirrored spot before the walk to the edge is worked out, so the walk starts where you stand, not from the old spot somewhere in the sky.
- **Getting back:** the spot arrows still take you to the map's spots. Switching Infinite mode off takes you back to the spot you started from.

## Wall kicks

If your feet or knees are at the face of a wall when you hit it (within about 35 cm), it's a kick, whatever trick you're in, so a spinning or straight flip can bounce off a wall feet first instead of bailing. Hands and arms brushing a wall slide along it, and so does the rest of you for a moment after a kick. Going into a wall head or body first with your feet away from it is still a bail, and so is landing mid-twist after the kick.

Your hips, knees or feet catching the top corner of a wall you can kick (going over it upside down mid flip, or coming up just short) is a kick off the corner too, as long as nothing from the chest up touches it. Head or neck into it is still a bail.

## Classic camera

Settings has a Classic camera switch for free play. It sits close, high and a little behind you, looking down over your shoulder into the drop, and follows you all the way down on long falls. It uses a longer lens from a bit further back so you stay big on screen without the camera ending up inside the buildings in front of you. Swings are framed on the bar so a giant swing stays in shot. Replays keep their own camera.

Both cameras keep up on fast falls like the Big Drop: above jumping speed they aim ahead of you by exactly how far they would otherwise trail, look a little further along your path and pull back, so you stay in shot and can see the street coming. Ordinary jumps frame the same as before. Both replay cameras do the same.

The camera's near clip plane sits a tenth of the way to what it's looking at (0.1 to 1 m), not a fixed 10 cm, so there's enough depth precision that roads, road paint and roofs a few hundred metres below don't flicker through each other.

## Bails

Hit something hard and you bleed: splats where you hit (walls get drips), a pool under you once you stop moving, droplets that spot the ground, and blood on the body where it hit. How much depends on how bad the hit was: falling flat from your own jump height leaves a few small spots, a head-first bail off a ledge sprays more and leaves a pool, and a big drop leaves a big one. Heads bleed more than hips, hips more than limbs. Blood on the body goes when you respawn; blood in the world stays 3 s and fades out by about 6.5 s. Replays show it arriving when it happened. Foam pit landings stay clean. Settings has a Blood switch to turn it all off.

## Sound

**Volume** is a slider in Settings (Sound and effects), 0 to 100%. Every sound goes through one master gain, set to the slider squared so the middle of the slider sounds like the middle; at 0 nothing is built or played. Saves from before the slider carry over: Sound on is 100%, off is 0.

The body and game sounds are synthesised in the page with WebAudio. Only the City's street sound is recorded (below). Landing, wall kicks, bar grabs, trampoline boings, the foam pit and the UI sounds are unchanged. The rest go through one compressor so a pile-up of hits can't clip.

- **Jump:** a low push-off thump and a soft breath of air that falls in pitch. No shoe squeak and nothing much above 1 kHz, so it's deep rather than shrill, but it stays centred round 300-400 Hz where a phone speaker can still play it. Letting go of a bar plays a soft hand slip instead of the push-off, and a trampoline bounce only plays the air.
- **Flip:** a short low swish per rotation.
- **Bails** come from the ragdoll itself. Every limb that hits something at speed adds to the impact, and how loud and heavy it sounds depends on how much energy went in, so a flop from standing height is a dull slap and a rooftop drop is a proper thud. Hits within 70 ms merge into one.
- **Surfaces** sound different. Concrete and asphalt have grit, gym floors and planks knock like wood, steel decks, cages, grates, signs and city bars ring like metal, the water tower and the hotel deck knock like wood, mats and the vault horse are muffled, and the trampoline bed twangs. Gym bars count as wood. Sand lands with a dull shff, piers, huts and boardwalks knock like wood, and the sea plays under the beach.
- **Sliding** along the ground plays a scrape that follows how fast you're sliding.
- **A hard hit** knocks the wind out of you, once per bail.
- **Injuries:** a bone crack plays on hits bad enough to really hurt (at most two per bail). Cracks are tied to the Blood switch, so turning Blood off also takes them out. Foam pit landings never crack.

### City street sound

The City plays real recordings, fetched the first time you open it (about 1.2 MB, cached for offline after that). Until they arrive, or if they can't load, the old synth hum and beep play instead.

- **Traffic:** two looped beds, a busy street and a distant skyline roar (a night-time rooftop recording after dark). The street bed is loud and bright near street level and fades to a dull rumble as you climb, while the skyline grows with height. Each bed plays twice, half a loop apart and panned apart, so it sounds wide. The files carry 0.3 s of wrap-round on each side so the loop points never land in decoder padding.
- **Horns:** a dozen real car horns, picked at random (never the same one twice in a row), nudged in pitch so they sound like different cars, quieter, duller and more echoey the higher you are. Sometimes a second driver answers.
- **Sirens** every minute or two (more often at night), drifting across left to right, and a **bus** braking and hissing its air brakes.
- Horns, sirens and the bus go through a short street echo with a few slaps off the buildings opposite. Their overall level is `CSV` in `index.html`. The background (the traffic beds, the wind, and the fallback hum) is at half level, `CBV`.
- On **Streets** all of that background (beds, hum, wind, horns, sirens and the bus) plays 20% quieter than up on the roofs: `CAMB` in `index.html`. Your own sounds and anything that hits you are unchanged.
- `sounds/city-sfx.mp3` is one sheet of clips; their start times and lengths are in `CSX` in `index.html`. The beds' loop lengths and loudness matches are in `CSF`.

All the recordings are CC0 (public domain) from Freesound, cut, looped and levelled for the game:

- Traffic: [busy city 07](https://freesound.org/s/462734/) by rucisko, [Hong Kong skyline, distant traffic](https://freesound.org/s/391110/) by punster, [New York City night rooftop, Bushwick](https://freesound.org/s/369891/) by SpliceSound
- Horns: [Alfa Romeo MiTo horn](https://freesound.org/s/457425/) by boedie, [car horn honk](https://freesound.org/s/349922/) by DeVern, [irritated driver stuck in traffic](https://freesound.org/s/569613/) by wanaki, [car horn](https://freesound.org/s/182474/) by keweldog, [car horn](https://freesound.org/s/545015/) by Legnalegna55, [double car horn](https://freesound.org/s/705723/) by mudflea2, [two beeps](https://freesound.org/s/423990/) by AmishRob
- Sirens: [distant sirens, urban echoes](https://freesound.org/s/568814/) by TRP, [distant ambulance siren](https://freesound.org/s/469363/) by brunoboselli
- Bus: [bus pull up, brake air release](https://freesound.org/s/454420/) by kyles

## Graphics notes

- **Landscape lock.** The manifest asks for landscape, but iOS Home Screen apps ignore that, so on a touch screen held upright (or with iOS portrait lock on) the whole page is drawn turned a quarter (`html.forceL`, set by `vpFix`): the game is always landscape, with the notch side on the left. Layout rules are container queries and container units (`cqw`/`cqh`) against the `body`, so they follow the turned page rather than the upright screen, and safe areas go through `--sl/--sr/--st/--sb`, which are remapped when turned. Pointer code that reads screen coordinates goes through `pageX()`. Native pop-ups (the map dropdown picker, the share sheet) are drawn by iOS and still appear upright. A native build should lock orientation in Info.plist instead.
- Installed on iPhone (Home Screen app, see-through status bar), iOS draws the page from under the status bar but its height stops one status bar short of the bottom, which left an empty strip in portrait. `vpFix` measures the gap (screen height vs window height, standalone iPhone only) and stretches the game and the full-screen layers to the real screen height
- People (every map) are one instanced mesh per body part, so a whole crowd is 13 draw calls: a shaped torso and pelvis, a head with eyes, nose, ears and neck, short or long hair, two-part arms and legs that bend at the elbow and knee (worked out from the segment lengths each frame, `limbBend`), hands and shoes. Clothes vary per person: sleeves, trousers or shorts, bare legs and feet at the beach, the waterpark and in water, and robes (yukata) for many at the temple. The poses and animation (`pplJ`) are unchanged
- Shadows come from one light that follows you, with a 2048 shadow map over 28 m (about 1.4 cm a pixel), fine enough for the uneven bars' cables. It moves only in whole shadow-map pixels so shadow edges stay still as you move instead of crawling.
- Canvas-drawn textures reach WebGL as pixel data the game keeps (`pxTex`), not as live canvases. On iPhones a live canvas could arrive garbled, which showed up as crowd-coloured specks on the gym floor.
- Every map is warmed up while it loads (`warmGL`): all its shaders are compiled, including the shadow ones, and the whole world is drawn once into a single pixel with nothing culled, so every mesh and texture is already on the GPU. Without it the first look at a new part (the Billboards was the worst) compiled shaders mid-run and hitched.
- The new billboards all share one 2048×1024 sheet of 16 ads, so they cost one material in each batch however many there are. Each ad sits at least 8 cm in front of its frame. Closer than that, the frame flickered through the ad when seen from a few hundred metres away, like the tower wraps behind the zipline.
- Shadows fade out toward the edge of the area they cover instead of stopping at a hard line. In the City that area is 44 m across (28 m elsewhere), aimed partway down toward the roof under you, so the roof you're about to land on has its shadows even when you're swinging high above it. The aim goes at most 18 m down and eases there, so stepping off a 150 m tower doesn't drop the whole shadow area down the building in one frame and blink out the shadows round you.
