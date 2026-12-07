export type KnowledgeCategory =
  | 'Solar System'
  | 'Planets'
  | 'Stars'
  | 'Galaxies'
  | 'Black Holes'
  | 'Nebulae'
  | 'NASA'
  | 'ISRO'
  | 'Space Missions'
  | 'Satellites'
  | 'Astronauts'
  | 'Rockets'
  | 'Space Technology'
  | 'Astronomy';

export interface KnowledgeEntry {
  id: string;
  category: KnowledgeCategory;
  question: string;
  answer: string;
  keywords: string[];
}

export const KNOWLEDGE_BASE_PART_1: KnowledgeEntry[] = [
  // SOLAR SYSTEM (1-14)
  {
    id: 'ss-01',
    category: 'Solar System',
    question: 'What is the Solar System and how old is it?',
    answer: 'The Solar System is the gravitationally bound planetary system centered around the Sun. Formed approximately 4.6 billion years ago from the collapse of a giant interstellar molecular cloud, it contains eight planets, five officially recognized dwarf planets, hundreds of moons, and millions of asteroids and comets.',
    keywords: ['solar system', 'age', 'old', 'formed', 'formation', '4.6 billion']
  },
  {
    id: 'ss-02',
    category: 'Solar System',
    question: 'How many planets are in our Solar System?',
    answer: 'There are eight official planets in the Solar System. In order from the Sun outward, they are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune. Pluto was reclassified as a dwarf planet by the International Astronomical Union in 2006.',
    keywords: ['how many planets', 'eight planets', 'order of planets', 'solar system planets']
  },
  {
    id: 'ss-03',
    category: 'Solar System',
    question: 'What is the Sun made of?',
    answer: 'The Sun is a G-type main-sequence star composed primarily of hydrogen (about 73% by mass) and helium (about 25%), with trace amounts of heavier elements like oxygen, carbon, neon, and iron. Deep in its core, nuclear fusion converts roughly 600 million tons of hydrogen into helium every second.',
    keywords: ['sun', 'made of', 'composition', 'hydrogen', 'helium', 'star']
  },
  {
    id: 'ss-04',
    category: 'Solar System',
    question: 'How hot is the Sun at its surface and core?',
    answer: 'The Sun’s visible surface (the photosphere) has an average temperature of about 5,500 °C (5,778 K). At its core, intense gravitational pressure raises the temperature to roughly 15 million °C, hot enough to sustain thermonuclear fusion. Paradoxically, the outer corona reaches over 1 million °C.',
    keywords: ['sun temperature', 'how hot', 'photosphere', 'core temperature', 'corona']
  },
  {
    id: 'ss-05',
    category: 'Solar System',
    question: 'How long does sunlight take to reach Earth?',
    answer: 'Light from the Sun travels across an average distance of 149.6 million kilometers (1 Astronomical Unit) at 299,792 km/s, taking approximately 8 minutes and 20 seconds to reach Earth.',
    keywords: ['sunlight', 'reach earth', '8 minutes', 'speed of light', 'astronomical unit']
  },
  {
    id: 'ss-06',
    category: 'Solar System',
    question: 'What is the Asteroid Belt?',
    answer: 'The Asteroid Belt is a torus-shaped region of rocky remnants located between the orbits of Mars and Jupiter, roughly 2.2 to 3.2 Astronomical Units from the Sun. It contains millions of irregular rocky bodies, including the dwarf planet Ceres, prevented from coalescing into a planet by Jupiter’s gravity.',
    keywords: ['asteroid belt', 'mars and jupiter', 'asteroids', 'ceres']
  },
  {
    id: 'ss-07',
    category: 'Solar System',
    question: 'What is the Kuiper Belt?',
    answer: 'The Kuiper Belt is a vast, cold donut-shaped ring of icy bodies extending beyond Neptune’s orbit from 30 to 50 AU. It is home to dwarf planets Pluto, Haumea, and Makemake, as well as the source of many short-period comets.',
    keywords: ['kuiper belt', 'beyond neptune', 'icy bodies', 'pluto region']
  },
  {
    id: 'ss-08',
    category: 'Solar System',
    question: 'What is the Oort Cloud?',
    answer: 'The Oort Cloud is a theoretical spherical shell of icy planetesimals surrounding the outermost reaches of the Solar System, estimated to lie between 2,000 and 100,000 AU from the Sun. It is considered the reservoir for long-period comets.',
    keywords: ['oort cloud', 'outer solar system', 'long-period comets', 'spherical shell']
  },
  {
    id: 'ss-09',
    category: 'Solar System',
    question: 'What is the difference between a meteoroid, meteor, and meteorite?',
    answer: 'A meteoroid is a small rocky or metallic object traveling through space. When it enters Earth’s atmosphere and vaporizes due to friction, creating a bright streak of light, it is called a meteor (or shooting star). Any fragment that survives and hits the ground is called a meteorite.',
    keywords: ['meteoroid', 'meteor', 'meteorite', 'shooting star', 'difference']
  },
  {
    id: 'ss-10',
    category: 'Solar System',
    question: 'What are comets made of?',
    answer: 'Comets are often called "dirty snowballs" or "icy dirtballs" because their nuclei consist of frozen water, carbon dioxide, ammonia, methane, and embedded silicate dust and rock. Near the Sun, solar radiation vaporizes the ice to form a glowing coma and dual dust/ion tails.',
    keywords: ['comet', 'comets', 'dirty snowball', 'coma', 'tail']
  },
  {
    id: 'ss-11',
    category: 'Solar System',
    question: 'Why was Pluto reclassified as a dwarf planet?',
    answer: 'In 2006, the International Astronomical Union established three criteria for a full planet: it must orbit the Sun, be nearly spherical, and have cleared its orbital neighborhood of other debris. Pluto meets the first two but shares its Kuiper Belt orbit with many icy objects, so it is classified as a dwarf planet.',
    keywords: ['pluto', 'dwarf planet', 'reclassified', 'iau', '2006']
  },
  {
    id: 'ss-12',
    category: 'Solar System',
    question: 'What is an Astronomical Unit (AU)?',
    answer: 'An Astronomical Unit (AU) is the standard unit for measuring distances within the Solar System, defined as exactly 149,597,870.7 kilometers—roughly the average distance between Earth and the Sun.',
    keywords: ['astronomical unit', 'au', 'distance unit', 'earth to sun']
  },
  {
    id: 'ss-13',
    category: 'Solar System',
    question: 'What is the heliosphere?',
    answer: 'The heliosphere is a giant protective magnetic bubble blown into interstellar space by the solar wind. It shields the Solar System from much of the harmful galactic cosmic radiation originating outside.',
    keywords: ['heliosphere', 'solar wind', 'heliopause', 'cosmic radiation']
  },
  {
    id: 'ss-14',
    category: 'Solar System',
    question: 'Which dwarf planets exist in the Solar System?',
    answer: 'The five officially recognized dwarf planets by the IAU are Ceres (in the Asteroid Belt) and Pluto, Eris, Haumea, and Makemake (in the outer Kuiper Belt and scattered disc). Other candidates like Gonggong, Quaoar, and Sedna are also studied.',
    keywords: ['dwarf planets', 'ceres', 'eris', 'haumea', 'makemake', 'pluto']
  },

  // PLANETS (15-30)
  {
    id: 'pl-01',
    category: 'Planets',
    question: 'What makes Mercury unique among the planets?',
    answer: 'Mercury is the smallest and innermost planet, completing an orbit around the Sun in just 88 Earth days. Despite being closest to the Sun, it has almost no atmosphere to retain heat, causing extreme temperature swings from 430 °C during the day to -180 °C at night.',
    keywords: ['mercury', 'smallest planet', 'closest to sun', '88 days']
  },
  {
    id: 'pl-02',
    category: 'Planets',
    question: 'Why is Venus the hottest planet even though Mercury is closer to the Sun?',
    answer: 'Venus has a crushing, dense atmosphere composed of over 96% carbon dioxide topped with sulfuric acid clouds. This creates a runaway greenhouse effect that traps solar heat, keeping surface temperatures around 465 °C—hotter than Mercury.',
    keywords: ['venus', 'hottest planet', 'greenhouse effect', '465', 'carbon dioxide']
  },
  {
    id: 'pl-03',
    category: 'Planets',
    question: 'Which planet rotates backward compared to most other planets?',
    answer: 'Venus rotates backward (retrograde rotation) from east to west, meaning the Sun rises in the west and sets in the east. It also spins so slowly that one Venusian sidereal day (243 Earth days) is longer than its year (225 Earth days).',
    keywords: ['rotates backward', 'retrograde', 'venus rotation', 'sunrise west']
  },
  {
    id: 'pl-04',
    category: 'Planets',
    question: 'Why is Earth able to support life?',
    answer: 'Earth orbits within the Sun’s habitable zone where liquid water remains stable on the surface. Combined with a nitrogen-oxygen atmosphere, protective ozone layer, plate tectonics, and a strong magnetic field generated by its molten iron core, Earth sustains diverse life.',
    keywords: ['earth', 'support life', 'habitable zone', 'liquid water', 'magnetic field']
  },
  {
    id: 'pl-05',
    category: 'Planets',
    question: 'Why is Mars called the Red Planet?',
    answer: 'Mars appears reddish-orange because its surface dust and rocks are rich in iron oxide (rust). Beneath its thin carbon-dioxide atmosphere lie giant shield volcanoes like Olympus Mons and deep canyons like Valles Marineris.',
    keywords: ['mars', 'red planet', 'iron oxide', 'rust', 'olympus mons']
  },
  {
    id: 'pl-06',
    category: 'Planets',
    question: 'What is Olympus Mons?',
    answer: 'Olympus Mons on Mars is the tallest known volcano and planetary mountain in the Solar System, rising roughly 21.9 kilometers high—nearly two and a half times the height of Mount Everest above sea level.',
    keywords: ['olympus mons', 'tallest volcano', 'mars mountain', 'everest']
  },
  {
    id: 'pl-07',
    category: 'Planets',
    question: 'What is Jupiter’s Great Red Spot?',
    answer: 'The Great Red Spot is a colossal, high-pressure anticyclonic storm in Jupiter’s southern hemisphere that has persisted for over 300 years. Roughly 1.3 times wider than Earth, its crimson winds whip at speeds exceeding 430 km/h.',
    keywords: ['jupiter', 'great red spot', 'storm', 'anticyclonic']
  },
  {
    id: 'pl-08',
    category: 'Planets',
    question: 'Which planet is the largest in the Solar System?',
    answer: 'Jupiter is the largest planet in the Solar System, with a diameter of 139,820 km—more than 11 times Earth’s diameter. It contains over twice the combined mass of all the other planets put together.',
    keywords: ['largest planet', 'biggest planet', 'jupiter size', 'jupiter mass']
  },
  {
    id: 'pl-09',
    category: 'Planets',
    question: 'What are Saturn’s rings made of?',
    answer: 'Saturn’s iconic ring system consists of billions of chunks of water ice and rocky debris ranging in size from microscopic dust grains to house-sized boulders. The main rings span over 280,000 km across yet are often only 10 meters thick.',
    keywords: ['saturn', 'saturn rings', 'ice', 'ring system']
  },
  {
    id: 'pl-10',
    category: 'Planets',
    question: 'Why could Saturn theoretically float in water?',
    answer: 'Saturn is the only planet in our Solar System with an average density lower than liquid water—about 0.687 g/cm³ compared to water’s 1.0 g/cm³—because it is composed largely of light hydrogen and helium gases.',
    keywords: ['saturn float', 'density', '0.687', 'water']
  },
  {
    id: 'pl-11',
    category: 'Planets',
    question: 'Why does Uranus appear to roll on its side?',
    answer: 'Uranus has an extreme axial tilt of 97.77 degrees, causing it to orbit the Sun practically lying on its side. Astronomers believe a colossal collision with an Earth-sized protoplanet early in Solar System history knocked it over.',
    keywords: ['uranus', 'tilt', 'sideways', 'axial tilt', '98 degrees']
  },
  {
    id: 'pl-12',
    category: 'Planets',
    question: 'What gives Uranus and Neptune their blue colors?',
    answer: 'Both Uranus and Neptune are ice giants whose upper atmospheres contain methane gas. Methane absorbs red wavelengths of sunlight and reflects blue wavelengths back into space, giving Uranus a pale cyan hue and Neptune a vivid cobalt blue.',
    keywords: ['uranus blue', 'neptune blue', 'methane', 'ice giants']
  },
  {
    id: 'pl-13',
    category: 'Planets',
    question: 'Which planet has the fastest winds in the Solar System?',
    answer: 'Neptune experiences the fastest sustained winds in the Solar System, reaching supersonic speeds of over 2,100 km/h—driven by internal heat radiating through its frigid atmosphere.',
    keywords: ['fastest winds', 'neptune winds', '2100 km', 'supersonic']
  },
  {
    id: 'pl-14',
    category: 'Planets',
    question: 'Which planet has the most moons?',
    answer: 'Saturn currently leads with over 140 confirmed moons, closely followed by Jupiter with 95 confirmed moons. Among the most scientifically fascinating moons are Saturn’s Titan and Enceladus, and Jupiter’s Europa and Io.',
    keywords: ['most moons', 'how many moons', 'saturn moons', 'jupiter moons']
  },
  {
    id: 'pl-15',
    category: 'Planets',
    question: 'Why is Jupiter’s moon Europa important to astrobiologists?',
    answer: 'Europa has a smooth water-ice crust covering a global subsurface saltwater ocean estimated to hold twice as much water as all of Earth’s oceans. Tidal heating from Jupiter could keep the ocean warm and potentially habitable.',
    keywords: ['europa', 'subsurface ocean', 'astrobiology', 'jupiter moon']
  },
  {
    id: 'pl-16',
    category: 'Planets',
    question: 'What makes Saturn’s moon Titan unique?',
    answer: 'Titan is the only moon in the Solar System with a thick nitrogen-rich atmosphere and the only world besides Earth known to have stable liquid lakes, rivers, and rain on its surface—though on Titan they are made of liquid methane and ethane.',
    keywords: ['titan', 'saturn moon', 'methane lakes', 'thick atmosphere']
  },

  // STARS (31-43)
  {
    id: 'st-01',
    category: 'Stars',
    question: 'How are stars born?',
    answer: 'Stars form inside cold, dense clouds of gas and dust called stellar nebulae. When gravity causes a region to collapse inward, it heats up into a spinning protostar until core temperatures reach ~10 million K and hydrogen fusion ignites.',
    keywords: ['star born', 'star formation', 'protostar', 'nuclear fusion', 'nebula']
  },
  {
    id: 'st-02',
    category: 'Stars',
    question: 'What is a main-sequence star?',
    answer: 'A main-sequence star is in the longest, most stable phase of its life, fusing hydrogen into helium in its core. The outward thermal pressure of fusion balances inward gravitational pull. Our Sun is currently halfway through its ~10-billion-year main-sequence phase.',
    keywords: ['main sequence', 'main-sequence', 'hydrogen fusion', 'star lifecycle']
  },
  {
    id: 'st-03',
    category: 'Stars',
    question: 'What determines the color of a star?',
    answer: 'A star’s color depends directly on its surface temperature. Cool stars (~3,000 K) glow red, medium stars like the Sun (~5,800 K) appear white-yellow, and the hottest massive stars (25,000–40,000+ K) shine brilliant blue-white.',
    keywords: ['star color', 'blue star', 'red star', 'surface temperature', 'spectral']
  },
  {
    id: 'st-04',
    category: 'Stars',
    question: 'What will happen when the Sun runs out of fuel?',
    answer: 'In about 5 billion years, when hydrogen in the Sun’s core is depleted, it will expand into a Red Giant, likely engulfing Mercury and Venus. Afterward, it will shed its outer layers as a planetary nebula and leave behind a dense, Earth-sized White Dwarf.',
    keywords: ['sun die', 'red giant', 'white dwarf', 'sun future', 'run out of fuel']
  },
  {
    id: 'st-05',
    category: 'Stars',
    question: 'What is a supernova?',
    answer: 'A supernova is the cataclysmic explosion of a massive star at the end of its life (or a white dwarf exceeding the Chandrasekhar limit). For a brief period, a single supernova can outshine an entire galaxy and forge heavy elements like gold and uranium.',
    keywords: ['supernova', 'star explosion', 'massive star', 'heavy elements']
  },
  {
    id: 'st-06',
    category: 'Stars',
    question: 'What is a neutron star?',
    answer: 'A neutron star is the ultra-dense collapsed core left behind after a massive star (8–20 solar masses) explodes in a supernova. Packing roughly 1.4 times the Sun’s mass into a sphere only ~20 km wide, a single teaspoon of neutron star matter weighs billions of tons.',
    keywords: ['neutron star', 'dense', 'teaspoon', 'supernova remnant']
  },
  {
    id: 'st-07',
    category: 'Stars',
    question: 'What is a pulsar?',
    answer: 'A pulsar is a rapidly spinning, highly magnetized neutron star that emits sweeping beams of electromagnetic radiation from its magnetic poles. Like a cosmic lighthouse, we detect periodic pulses every time a beam sweeps past Earth.',
    keywords: ['pulsar', 'lighthouse', 'spinning neutron star', 'pulses']
  },
  {
    id: 'st-08',
    category: 'Stars',
    question: 'What is the closest star to Earth besides the Sun?',
    answer: 'Proxima Centauri is the closest known star to the Solar System, located 4.24 light-years away in the Alpha Centauri triple-star system. It is a small, cool red dwarf orbited by at least two exoplanets, including Proxima Centauri b.',
    keywords: ['closest star', 'nearest star', 'proxima centauri', 'alpha centauri', '4.24']
  },
  {
    id: 'st-09',
    category: 'Stars',
    question: 'What is the brightest star in Earth’s night sky?',
    answer: 'Sirius (Alpha Canis Majoris), also known as the Dog Star, is the brightest star in the night sky at an apparent magnitude of -1.46. Located just 8.6 light-years away, it is actually a binary system consisting of Sirius A and white dwarf Sirius B.',
    keywords: ['brightest star', 'sirius', 'dog star', 'night sky']
  },
  {
    id: 'st-10',
    category: 'Stars',
    question: 'What is a binary star system?',
    answer: 'A binary star system consists of two stars gravitationally orbiting around a shared center of mass. Over half of all Sun-like stars in the Milky Way exist in binary or multiple-star systems rather than alone.',
    keywords: ['binary star', 'two stars', 'center of mass', 'multiple star']
  },
  {
    id: 'st-11',
    category: 'Stars',
    question: 'What is Betelgeuse?',
    answer: 'Betelgeuse is a massive red supergiant star marking the shoulder of the constellation Orion, located roughly 550–650 light-years away. If placed at the center of our Solar System, its outer surface would extend past the asteroid belt.',
    keywords: ['betelgeuse', 'red supergiant', 'orion', 'supergiant']
  },
  {
    id: 'st-12',
    category: 'Stars',
    question: 'What is a brown dwarf?',
    answer: 'Often called a "failed star," a brown dwarf is a substellar object too massive to be a planet (13 to 80 Jupiter masses) yet not massive enough to sustain regular hydrogen fusion in its core.',
    keywords: ['brown dwarf', 'failed star', 'substellar']
  },
  {
    id: 'st-13',
    category: 'Stars',
    question: 'What is the Hertzsprung-Russell (H-R) diagram?',
    answer: 'The Hertzsprung-Russell diagram is a foundational astrophysics scatter plot comparing stars’ luminosity (brightness) against their surface temperature (spectral class), revealing the main sequence, red giants, supergiants, and white dwarfs.',
    keywords: ['hertzsprung', 'hr diagram', 'h-r diagram', 'luminosity temperature']
  },

  // GALAXIES (44-55)
  {
    id: 'ga-01',
    category: 'Galaxies',
    question: 'What is a galaxy?',
    answer: 'A galaxy is a colossal gravitationally bound system containing millions to trillions of stars, stellar remnants, interstellar gas, cosmic dust, and dark matter. Observable space is estimated to hold over 200 billion to 2 trillion galaxies.',
    keywords: ['galaxy', 'what is a galaxy', 'dark matter', 'trillions of stars']
  },
  {
    id: 'ga-02',
    category: 'Galaxies',
    question: 'What type of galaxy is the Milky Way?',
    answer: 'The Milky Way is a barred spiral galaxy spanning approximately 100,000 light-years in diameter and containing an estimated 100 to 400 billion stars. Our Solar System sits inside the Orion Spur, about 26,000 light-years from the galactic center.',
    keywords: ['milky way', 'barred spiral', 'orion spur', 'our galaxy']
  },
  {
    id: 'ga-03',
    category: 'Galaxies',
    question: 'What are the main types of galaxies?',
    answer: 'Edwin Hubble classified galaxies into three primary morphological types: Spiral galaxies (like the Milky Way and Andromeda, with rotating star-forming arms), Elliptical galaxies (smooth, football-shaped collections of older stars), and Irregular galaxies (chaotic shapes often shaped by gravity interactions).',
    keywords: ['types of galaxies', 'spiral', 'elliptical', 'irregular', 'hubble tuning fork']
  },
  {
    id: 'ga-04',
    category: 'Galaxies',
    question: 'What is the Andromeda Galaxy?',
    answer: 'Andromeda (M31) is the nearest major spiral galaxy to the Milky Way, located about 2.537 million light-years away. Containing around 1 trillion stars, it is the farthest object visible to the unaided human eye under dark skies.',
    keywords: ['andromeda', 'm31', 'nearest spiral galaxy', '2.5 million']
  },
  {
    id: 'ga-05',
    category: 'Galaxies',
    question: 'Will the Milky Way and Andromeda collide?',
    answer: 'Yes. The Milky Way and Andromeda are approaching one another at roughly 110 km/s and are predicted to merge in about 4.5 billion years, forming a giant elliptical galaxy nicknamed "Milkomeda." Because stars are so far apart, individual stellar collisions will be extremely rare.',
    keywords: ['andromeda collide', 'milky way collision', 'milkomeda', '4.5 billion']
  },
  {
    id: 'ga-06',
    category: 'Galaxies',
    question: 'What is the Local Group?',
    answer: 'The Local Group is the galactic neighborhood containing the Milky Way, Andromeda, the Triangulum Galaxy (M33), and over 80 smaller dwarf galaxies such as the Large and Small Magellanic Clouds, spanning about 10 million light-years across.',
    keywords: ['local group', 'magellanic clouds', 'triangulum', 'galactic neighborhood']
  },
  {
    id: 'ga-07',
    category: 'Galaxies',
    question: 'What is at the center of the Milky Way?',
    answer: 'At the core of the Milky Way lies Sagittarius A*, a supermassive black hole with a mass roughly 4.3 million times that of our Sun, surrounded by dense star clusters, ionized gas, and intense magnetic filaments.',
    keywords: ['center of milky way', 'galactic center', 'sagittarius a']
  },
  {
    id: 'ga-08',
    category: 'Galaxies',
    question: 'What is a quasar?',
    answer: 'A quasar (quasi-stellar radio source) is an extraordinarily luminous active galactic nucleus powered by a supermassive black hole rapidly devouring surrounding gas. The superheated accretion disk can outshine thousands of normal galaxies combined.',
    keywords: ['quasar', 'active galactic nucleus', 'luminous', 'agn']
  },
  {
    id: 'ga-09',
    category: 'Galaxies',
    question: 'What is dark matter and why do astronomers think it exists in galaxies?',
    answer: 'Dark matter is an invisible form of matter that does not emit, absorb, or reflect light, yet exerts gravitational pull. Astronomers know it exists because outer stars in spiral galaxies orbit far faster than visible matter alone could hold together.',
    keywords: ['dark matter', 'invisible matter', 'galaxy rotation', 'gravity']
  },
  {
    id: 'ga-10',
    category: 'Galaxies',
    question: 'What is the largest known galaxy?',
    answer: 'IC 1101 and Alcyoneus are among the largest known galaxies. IC 1101 is a supergiant elliptical galaxy nearly 4 million light-years wide (about 40 times wider than the Milky Way), while radio galaxy Alcyoneus spans over 16 million light-years including its plasma plumes.',
    keywords: ['largest galaxy', 'biggest galaxy', 'ic 1101', 'alcyoneus']
  },
  {
    id: 'ga-11',
    category: 'Galaxies',
    question: 'How fast does the Solar System orbit the center of the Milky Way?',
    answer: 'Our Solar System travels around the Milky Way’s center at roughly 828,000 km/h (230 km/s), taking approximately 225 to 250 million years—one "cosmic year"—to complete a single galactic orbit.',
    keywords: ['cosmic year', 'galactic orbit', 'solar system speed', '828000']
  },
  {
    id: 'ga-12',
    category: 'Galaxies',
    question: 'What is a starburst galaxy?',
    answer: 'A starburst galaxy is undergoing an exceptionally high rate of star formation—sometimes hundreds of times faster than in the Milky Way—often triggered by a gravitational tidal encounter or collision with another galaxy.',
    keywords: ['starburst galaxy', 'rapid star formation', 'galaxy merger']
  },

  // BLACK HOLES (56-68)
  {
    id: 'bh-01',
    category: 'Black Holes',
    question: 'What is a black hole?',
    answer: 'A black hole is a region of spacetime where gravity is so intensely concentrated that nothing—not even particles or light—can escape once it crosses the boundary known as the event horizon.',
    keywords: ['black hole', 'what is a black hole', 'gravity', 'escape']
  },
  {
    id: 'bh-02',
    category: 'Black Holes',
    question: 'What is an event horizon?',
    answer: 'The event horizon is the spherical "point of no return" boundary surrounding a black hole. Inside this radius (known as the Schwarzschild radius for non-rotating black holes), the required escape velocity exceeds the speed of light.',
    keywords: ['event horizon', 'point of no return', 'schwarzschild radius']
  },
  {
    id: 'bh-03',
    category: 'Black Holes',
    question: 'How do stellar black holes form?',
    answer: 'Stellar-mass black holes form when a very massive star (typically more than 20 times the mass of our Sun) exhausts its nuclear fuel and undergoes gravitational collapse during a core-collapse supernova, crushing the core to infinite density.',
    keywords: ['black hole form', 'how black holes form', 'stellar black hole', 'collapse']
  },
  {
    id: 'bh-04',
    category: 'Black Holes',
    question: 'What is a singularity?',
    answer: 'According to Einstein’s general relativity, a singularity is the infinitely dense, zero-volume point at the very center of a black hole where spacetime curvature becomes infinite and known laws of physics break down.',
    keywords: ['singularity', 'center of black hole', 'infinite density']
  },
  {
    id: 'bh-05',
    category: 'Black Holes',
    question: 'What is spaghettification?',
    answer: 'Spaghettification (the tidal effect) occurs when an object falls toward a black hole: gravity pulls vastly harder on the side closer to the black hole than the far side, stretching the object vertically into a long, thin noodle-like stream.',
    keywords: ['spaghettification', 'tidal force', 'stretch', 'fall into black hole']
  },
  {
    id: 'bh-06',
    category: 'Black Holes',
    question: 'What is Hawking radiation?',
    answer: 'Proposed by Stephen Hawking in 1974, Hawking radiation is faint thermal radiation predicted to be emitted near a black hole’s event horizon due to quantum effects, causing black holes to slowly lose mass and eventually evaporate over astronomical timescales.',
    keywords: ['hawking radiation', 'stephen hawking', 'evaporate', 'quantum']
  },
  {
    id: 'bh-07',
    category: 'Black Holes',
    question: 'What was the first black hole ever photographed?',
    answer: 'In April 2019, the Event Horizon Telescope (EHT) collaboration unveiled the first direct image of a black hole’s shadow: M87*, a supermassive black hole 6.5 billion times the mass of the Sun at the center of galaxy Messier 87.',
    keywords: ['first black hole photo', 'm87', 'event horizon telescope', 'eht', '2019']
  },
  {
    id: 'bh-08',
    category: 'Black Holes',
    question: 'What is Sagittarius A*?',
    answer: 'Sagittarius A* (Sgr A*) is the supermassive black hole at the heart of our own Milky Way galaxy, about 26,000 light-years from Earth, imaged directly by the Event Horizon Telescope in 2022.',
    keywords: ['sagittarius a*', 'sgr a', 'milky way black hole', '2022']
  },
  {
    id: 'bh-09',
    category: 'Black Holes',
    question: 'How does time behave near a black hole?',
    answer: 'Due to gravitational time dilation in Einstein’s theory of general relativity, time runs slower in stronger gravitational fields. To a distant observer, a clock approaching a black hole’s event horizon appears to slow down and nearly freeze.',
    keywords: ['time dilation', 'time near black hole', 'relativity', 'time slower']
  },
  {
    id: 'bh-10',
    category: 'Black Holes',
    question: 'What is an accretion disk around a black hole?',
    answer: 'An accretion disk is a swirling, flat disk of gas, plasma, and dust spiraling inward toward a black hole. Friction heats this material to millions of degrees, causing it to glow brilliantly in X-rays, ultraviolet, and visible light.',
    keywords: ['accretion disk', 'swirling gas', 'x-rays', 'black hole glow']
  },
  {
    id: 'bh-11',
    category: 'Black Holes',
    question: 'Could our Sun turn into a black hole?',
    answer: 'No. Our Sun lacks sufficient mass to collapse into a black hole; a star generally needs at least ~20 times the Sun’s initial mass to leave a black hole behind. Instead, the Sun will peacefully become a white dwarf.',
    keywords: ['sun become black hole', 'could sun turn into', 'white dwarf']
  },
  {
    id: 'bh-12',
    category: 'Black Holes',
    question: 'What are gravitational waves from black holes?',
    answer: 'Gravitational waves are ripples in the fabric of spacetime predicted by Einstein and first directly detected by LIGO in 2015 when two black holes spiraled together and merged 1.3 billion light-years away.',
    keywords: ['gravitational waves', 'ligo', 'black hole merger', 'spacetime ripples']
  },
  {
    id: 'bh-13',
    category: 'Black Holes',
    question: 'What is TON 618?',
    answer: 'TON 618 is a hyperluminous quasar hosting one of the most massive known black holes in the universe, estimated at roughly 40 to 66 billion times the mass of our Sun.',
    keywords: ['ton 618', 'largest black hole', 'most massive black hole']
  },

  // NEBULAE (69-78)
  {
    id: 'nb-01',
    category: 'Nebulae',
    question: 'What is a nebula?',
    answer: 'A nebula is an immense interstellar cloud of dust, hydrogen, helium, and ionized gases. Some nebulae are stellar nurseries where new stars are born, while others are the glowing shrouds expelled by dying stars.',
    keywords: ['nebula', 'what is a nebula', 'interstellar cloud', 'dust and gas']
  },
  {
    id: 'nb-02',
    category: 'Nebulae',
    question: 'What is the Orion Nebula?',
    answer: 'The Orion Nebula (M42) is a bright diffuse emission nebula situated south of Orion’s Belt, roughly 1,344 light-years away. Visible to the naked eye as a fuzzy patch, it is the closest massive star-forming region to Earth.',
    keywords: ['orion nebula', 'm42', 'star-forming', 'orion belt']
  },
  {
    id: 'nb-03',
    category: 'Nebulae',
    question: 'What are the Pillars of Creation?',
    answer: 'The Pillars of Creation are towering trunks of cool interstellar gas and dust inside the Eagle Nebula (M16), spanning roughly 4 to 5 light-years tall. Famously imaged by Hubble and JWST, new stars are actively incubating inside their dense tips.',
    keywords: ['pillars of creation', 'eagle nebula', 'm16', 'hubble pillars']
  },
  {
    id: 'nb-04',
    category: 'Nebulae',
    question: 'What is a planetary nebula?',
    answer: 'Despite its name, a planetary nebula has nothing to do with planets. It is a glowing shell of ionized gas ejected by a Sun-like star at the end of its red giant phase, illuminated by the hot white dwarf left at the center.',
    keywords: ['planetary nebula', 'ring nebula', 'helix nebula', 'white dwarf']
  },
  {
    id: 'nb-05',
    category: 'Nebulae',
    question: 'What is the Crab Nebula?',
    answer: 'The Crab Nebula (M1) is an expanding supernova remnant located 6,500 light-years away in Taurus. It was created by a bright "guest star" supernova explosion observed by Chinese and Arab astronomers in the year 1054 AD, with a pulsar spinning at its core.',
    keywords: ['crab nebula', 'm1', '1054', 'supernova remnant']
  },
  {
    id: 'nb-06',
    category: 'Nebulae',
    question: 'What causes the vibrant colors in nebulae?',
    answer: 'Different chemical elements in a nebula emit specific wavelengths of light when energized by nearby hot stars: ionized hydrogen glows rich crimson/pink, doubly ionized oxygen shines teal/blue-green, and nitrogen/sulfur emit deep reds and oranges.',
    keywords: ['nebula colors', 'emission nebula', 'hydrogen alpha', 'oxygen']
  },
  {
    id: 'nb-07',
    category: 'Nebulae',
    question: 'What is a dark nebula?',
    answer: 'A dark nebula (such as the Horsehead Nebula) is a dense, cold cloud of interstellar dust so thick that it blocks visible light from stars and bright nebulae behind it, appearing as a dramatic dark silhouette.',
    keywords: ['dark nebula', 'horsehead nebula', 'dust cloud', 'silhouette']
  },
  {
    id: 'nb-08',
    category: 'Nebulae',
    question: 'What is the Carina Nebula?',
    answer: 'The Carina Nebula (NGC 3372) is one of the largest and brightest star-forming nebulae in the sky, located ~8,500 light-years away in the southern sky. Its "Cosmic Cliffs" were featured in one of JWST’s iconic first images.',
    keywords: ['carina nebula', 'cosmic cliffs', 'ngc 3372']
  },
  {
    id: 'nb-09',
    category: 'Nebulae',
    question: 'What is a reflection nebula?',
    answer: 'A reflection nebula does not emit its own light; instead, its fine cosmic dust scatters and reflects the light of nearby bright stars—often appearing sapphire blue because blue light scatters more efficiently, much like Earth’s daytime sky.',
    keywords: ['reflection nebula', 'pleiades', 'blue nebula', 'scatter light']
  },
  {
    id: 'nb-10',
    category: 'Nebulae',
    question: 'What is the Helix Nebula?',
    answer: 'Located about 650 light-years away in Aquarius, the Helix Nebula (NGC 7293) is one of the closest bright planetary nebulae to Earth, often nicknamed the "Eye of God" due to its striking ring-like symmetry.',
    keywords: ['helix nebula', 'ngc 7293', 'eye nebula']
  },

  // ASTRONOMY (79-92)
  {
    id: 'as-01',
    category: 'Astronomy',
    question: 'What is a light-year?',
    answer: 'A light-year is a unit of distance—not time—equal to the distance light travels in a vacuum during one Julian year: approximately 9.46 trillion kilometers (5.88 trillion miles).',
    keywords: ['light-year', 'light year', '9.46 trillion', 'unit of distance']
  },
  {
    id: 'as-02',
    category: 'Astronomy',
    question: 'What is the difference between astronomy and astrophysics?',
    answer: 'Astronomy traditionally focuses on observing, cataloging, and measuring the positions, motions, and properties of celestial bodies, while astrophysics applies the laws of physics and chemistry to explain how stars, galaxies, and the universe originate and evolve.',
    keywords: ['astronomy vs astrophysics', 'difference', 'astrophysics']
  },
  {
    id: 'as-03',
    category: 'Astronomy',
    question: 'What is the Big Bang theory?',
    answer: 'The Big Bang theory is the prevailing cosmological model explaining that the universe expanded from an extremely hot, dense state roughly 13.8 billion years ago. Evidence includes the expansion of galaxies, cosmic microwave background radiation, and primordial element abundances.',
    keywords: ['big bang', 'origin of universe', '13.8 billion', 'cosmology']
  },
  {
    id: 'as-04',
    category: 'Astronomy',
    question: 'What is the Cosmic Microwave Background (CMB)?',
    answer: 'The Cosmic Microwave Background is the faint, uniform thermal afterglow of the early universe emitted roughly 380,000 years after the Big Bang, when atoms first formed and space became transparent to light. It fills the entire sky at a temperature of 2.725 K.',
    keywords: ['cmb', 'cosmic microwave background', 'afterglow', 'big bang']
  },
  {
    id: 'as-05',
    category: 'Astronomy',
    question: 'What is redshift in astronomy?',
    answer: 'Redshift occurs when light from a receding galaxy is stretched to longer, redder wavelengths as space expands. Measuring cosmic redshift allows astronomers to determine how fast distant galaxies are moving away and how far back in time we are looking.',
    keywords: ['redshift', 'doppler', 'expanding universe', 'wavelength']
  },
  {
    id: 'as-06',
    category: 'Astronomy',
    question: 'What is an exoplanet?',
    answer: 'An exoplanet (extrasolar planet) is any planet that orbits a star outside our own Solar System. Since the 1990s, missions like Kepler and TESS have confirmed over 5,600 exoplanets ranging from lava worlds to potential ocean super-Earths.',
    keywords: ['exoplanet', 'exoplanets', 'outside solar system', 'tess', 'kepler']
  },
  {
    id: 'as-07',
    category: 'Astronomy',
    question: 'What is the habitable zone ("Goldilocks zone")?',
    answer: 'The habitable zone is the orbital band around a star where temperatures are neither too hot nor too cold, allowing liquid water to exist on a rocky planet’s surface under sufficient atmospheric pressure.',
    keywords: ['habitable zone', 'goldilocks zone', 'liquid water', 'exoplanet']
  },
  {
    id: 'as-08',
    category: 'Astronomy',
    question: 'How do astronomers detect exoplanets?',
    answer: 'The two most productive techniques are the transit method (detecting the tiny periodic dip in starlight when a planet crosses in front of its star) and the radial velocity method (measuring the slight gravitational wobble of the star).',
    keywords: ['detect exoplanets', 'transit method', 'radial velocity', 'wobble']
  },
  {
    id: 'as-09',
    category: 'Astronomy',
    question: 'What is a parsec?',
    answer: 'A parsec (parallax of one arcsecond) is an astronomical distance unit equal to approximately 3.26 light-years, or 30.9 trillion kilometers. Megaparsecs are commonly used for intergalactic distances.',
    keywords: ['parsec', '3.26', 'parallax', 'megaparsec']
  },
  {
    id: 'as-10',
    category: 'Astronomy',
    question: 'What causes solar and lunar eclipses?',
    answer: 'A solar eclipse happens when the Moon passes directly between the Sun and Earth, casting its shadow onto Earth. A lunar eclipse occurs when Earth moves directly between the Sun and Moon, casting Earth’s shadow across the full Moon.',
    keywords: ['eclipse', 'solar eclipse', 'lunar eclipse', 'shadow']
  },
  {
    id: 'as-11',
    category: 'Astronomy',
    question: 'Why does the Moon have phases?',
    answer: 'The Moon does not produce its own light; it reflects sunlight. As the Moon orbits Earth every 27.3 days (with a 29.5-day synodic cycle), we see varying fractions of its sunlit hemisphere—producing New, Crescent, Quarter, Gibbous, and Full phases.',
    keywords: ['moon phases', 'crescent', 'full moon', 'new moon']
  },
  {
    id: 'as-12',
    category: 'Astronomy',
    question: 'What is dark energy?',
    answer: 'Dark energy is a mysterious, pervasive form of energy thought to make up roughly 68% of the total energy-mass content of the universe, responsible for driving the accelerating expansion of space.',
    keywords: ['dark energy', 'accelerating expansion', '68 percent']
  },
  {
    id: 'as-13',
    category: 'Astronomy',
    question: 'What is gravitational lensing?',
    answer: 'Predicted by Einstein’s general relativity, gravitational lensing happens when a massive galaxy cluster or black hole bends and magnifies light passing near it from a distant background galaxy—acting like a giant cosmic magnifying glass.',
    keywords: ['gravitational lensing', 'bend light', 'einstein ring', 'magnifying glass']
  },
  {
    id: 'as-14',
    category: 'Astronomy',
    question: 'What is a constellation?',
    answer: 'A constellation is an internationally recognized region of the celestial sphere (88 official constellations defined by the IAU), historically named after mythological figures, animals, or instruments formed by bright star patterns seen from Earth.',
    keywords: ['constellation', 'constellations', '88', 'star pattern']
  }
];
