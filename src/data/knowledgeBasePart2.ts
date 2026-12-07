import type { KnowledgeEntry } from './knowledgeBasePart1';

export const KNOWLEDGE_BASE_PART_2: KnowledgeEntry[] = [
  // NASA (93-105)
  {
    id: 'na-01',
    category: 'NASA',
    question: 'What does NASA stand for and when was it founded?',
    answer: 'NASA stands for the National Aeronautics and Space Administration. It was established on July 29, 1958, under the National Aeronautics and Space Act signed by U.S. President Dwight D. Eisenhower, replacing NACA.',
    keywords: ['nasa', 'stand for', 'founded', '1958', 'eisenhower']
  },
  {
    id: 'na-02',
    category: 'NASA',
    question: 'Where is NASA’s headquarters and main launch center located?',
    answer: 'NASA Headquarters is located in Washington, D.C. Its primary launch site for human spaceflight and heavy planetary missions is the Kennedy Space Center (KSC) on Merritt Island, Florida, while Mission Control is at Johnson Space Center in Houston, Texas.',
    keywords: ['nasa headquarters', 'kennedy space center', 'houston', 'johnson space center']
  },
  {
    id: 'na-03',
    category: 'NASA',
    question: 'What is NASA’s Jet Propulsion Laboratory (JPL)?',
    answer: 'JPL, managed by Caltech for NASA in Pasadena, California, is NASA’s leading center for robotic exploration of the Solar System. It built and operates the Voyager probes, Mars rovers (Curiosity, Perseverance), Juno, and Europa Clipper.',
    keywords: ['jpl', 'jet propulsion laboratory', 'pasadena', 'robotic']
  },
  {
    id: 'na-04',
    category: 'NASA',
    question: 'What is NASA’s Artemis program?',
    answer: 'Artemis is NASA’s human spaceflight campaign to return astronauts to the Moon—including the first woman and next person to walk on the lunar surface—establish sustainable lunar exploration at the south pole, and prepare for future human missions to Mars.',
    keywords: ['artemis', 'return to moon', 'sls', 'orion', 'lunar south pole']
  },
  {
    id: 'na-05',
    category: 'NASA',
    question: 'What was NASA’s Space Shuttle program?',
    answer: 'Operating from 1981 to 2011 across 135 flights, NASA’s Space Shuttle was the world’s first reusable orbital spacecraft system. Orbiters including Columbia, Challenger, Discovery, Atlantis, and Endeavour deployed Hubble and assembled the International Space Station.',
    keywords: ['space shuttle', 'columbia', 'discovery', 'atlantis', 'endeavour', 'reusable']
  },
  {
    id: 'na-06',
    category: 'NASA',
    question: 'What is NASA’s Perseverance rover doing on Mars?',
    answer: 'Landing in Jezero Crater in February 2021, NASA’s Perseverance rover searches for biosignatures of ancient microbial life, studies Mars’s geology, caches rock core samples for future return, and carried the Ingenuity Mars Helicopter.',
    keywords: ['perseverance', 'jezero crater', 'mars rover', 'ingenuity']
  },
  {
    id: 'na-07',
    category: 'NASA',
    question: 'What did NASA’s Ingenuity helicopter achieve?',
    answer: 'Ingenuity was a small solar-powered coaxial helicopter that achieved the first powered, controlled aerodynamic flight on another planet on April 19, 2021. Designed as a 5-flight technology demonstrator, it completed an extraordinary 72 flights on Mars.',
    keywords: ['ingenuity', 'mars helicopter', 'first flight', '72 flights']
  },
  {
    id: 'na-08',
    category: 'NASA',
    question: 'What is NASA’s Deep Space Network (DSN)?',
    answer: 'The Deep Space Network is a global array of giant parabolic radio antennas spaced roughly 120 degrees apart in Goldstone (California), Madrid (Spain), and Canberra (Australia), enabling continuous communication with distant spacecraft as Earth rotates.',
    keywords: ['deep space network', 'dsn', 'radio antennas', 'communication']
  },
  {
    id: 'na-09',
    category: 'NASA',
    question: 'What is the Hubble Space Telescope?',
    answer: 'Launched in 1990 into low Earth orbit, the Hubble Space Telescope is a 2.4-meter optical/ultraviolet observatory operated by NASA and ESA. Its deep-field views transformed cosmology by pinning down the universe’s age and discovering accelerating expansion.',
    keywords: ['hubble', 'hst', '1990', 'space telescope']
  },
  {
    id: 'na-10',
    category: 'NASA',
    question: 'What was NASA’s Cassini-Huygens mission?',
    answer: 'A joint NASA-ESA-ASI mission, Cassini orbited Saturn from 2004 to 2017 while the European Huygens probe landed on Titan in 2005. Cassini discovered geysers of water ice erupting from Enceladus and mapped Saturn’s rings in exquisite detail.',
    keywords: ['cassini', 'huygens', 'saturn mission', 'enceladus geysers']
  },
  {
    id: 'na-11',
    category: 'NASA',
    question: 'What is NASA’s Parker Solar Probe?',
    answer: 'Launched in 2018, the Parker Solar Probe is the fastest human-made object in history, flying repeatedly through the Sun’s outer atmosphere (corona) to study solar wind acceleration and magnetic heating.',
    keywords: ['parker solar probe', 'fastest spacecraft', 'touch the sun', 'solar corona']
  },
  {
    id: 'na-12',
    category: 'NASA',
    question: 'What was NASA’s DART mission?',
    answer: 'The Double Asteroid Redirection Test (DART) in September 2022 was humanity’s first planetary defense experiment. It intentionally impacted the asteroid moonlet Dimorphos, successfully altering its orbital period by 33 minutes.',
    keywords: ['dart', 'dimorphos', 'planetary defense', 'asteroid deflection']
  },
  {
    id: 'na-13',
    category: 'NASA',
    question: 'What is NASA’s New Horizons mission?',
    answer: 'Launched in 2006, New Horizons conducted the first close flyby of the Pluto-Charon system in July 2015, revealing nitrogen-ice plains ("Sputnik Planitia"), before flying past Kuiper Belt object Arrokoth in 2019.',
    keywords: ['new horizons', 'pluto flyby', '2015', 'arrokoth']
  },

  // ISRO (106-119)
  {
    id: 'is-01',
    category: 'ISRO',
    question: 'What does ISRO stand for and when was it formed?',
    answer: 'ISRO stands for the Indian Space Research Organisation. Founded on August 15, 1969 (succeeding INCOSPAR established in 1962 under Dr. Vikram Sarabhai), ISRO is India’s national space agency headquartered in Bengaluru.',
    keywords: ['isro', 'indian space research', '1969', 'bengaluru', 'founded']
  },
  {
    id: 'is-02',
    category: 'ISRO',
    question: 'Who is known as the Father of the Indian Space Programme?',
    answer: 'Dr. Vikram Ambalal Sarabhai is universally revered as the Father of the Indian Space Programme. In 1962, he spearheaded INCOSPAR and championed using space technology for national development, education, and weather forecasting.',
    keywords: ['vikram sarabhai', 'father of indian space', 'incospar']
  },
  {
    id: 'is-03',
    category: 'ISRO',
    question: 'Where is ISRO’s main rocket launchpad located?',
    answer: 'ISRO’s primary orbital launchport is the Satish Dhawan Space Centre (SDSC) SHAR on Sriharikota island in Andhra Pradesh, chosen for its eastward coastal trajectory over the Bay of Bengal and proximity to the equator.',
    keywords: ['sriharikota', 'satish dhawan', 'shar', 'isro launchpad']
  },
  {
    id: 'is-04',
    category: 'ISRO',
    question: 'What is ISRO’s PSLV rocket?',
    answer: 'The Polar Satellite Launch Vehicle (PSLV) is ISRO’s highly reliable workhorse four-stage rocket. Famous for launching Chandrayaan-1, Mangalyaan, and a record 104 satellites in a single flight in 2017, it serves polar, sun-synchronous, and interplanetary orbits.',
    keywords: ['pslv', 'polar satellite launch vehicle', '104 satellites', 'workhorse']
  },
  {
    id: 'is-05',
    category: 'ISRO',
    question: 'What is ISRO’s LVM3 (GSLV Mk III) rocket?',
    answer: 'Launch Vehicle Mark-3 (LVM3), formerly GSLV Mk III, is ISRO’s heavy-lift three-stage rocket powered by solid boosters, liquid core engines, and the indigenous CE-20 cryogenic upper stage. It launched Chandrayaan-2, Chandrayaan-3, and is human-rated for Gaganyaan.',
    keywords: ['lvm3', 'gslv mk iii', 'bahubali', 'cryogenic', 'heavy lift']
  },
  {
    id: 'is-06',
    category: 'ISRO',
    question: 'What did Chandrayaan-1 achieve?',
    answer: 'Launched by ISRO in October 2008, Chandrayaan-1 was India’s first lunar mission. Its Moon Mineralogy Mapper (M3) and Moon Impact Probe provided definitive evidence confirming the presence of water-ice molecules on the lunar surface.',
    keywords: ['chandrayaan-1', 'chandrayaan 1', 'water on moon', '2008']
  },
  {
    id: 'is-07',
    category: 'ISRO',
    question: 'Why was Chandrayaan-3 historic?',
    answer: 'On August 23, 2023, ISRO’s Chandrayaan-3 Vikram lander and Pragyan rover achieved a soft landing near the Moon’s south pole, making India the fourth country to soft-land on the Moon and the first nation to land near the lunar south polar region.',
    keywords: ['chandrayaan-3', 'chandrayaan 3', 'vikram', 'pragyan', 'south pole', '2023']
  },
  {
    id: 'is-08',
    category: 'ISRO',
    question: 'What was Mangalyaan (Mars Orbiter Mission)?',
    answer: 'Launched in November 2013 and entering Martian orbit on September 24, 2014, Mangalyaan made India the first Asian nation to reach Mars orbit and the first country in the world to succeed on its very first interplanetary attempt, at an iconic budget of ~₹450 crore (~$74 million).',
    keywords: ['mangalyaan', 'mars orbiter mission', 'mom', '2014', 'first attempt']
  },
  {
    id: 'is-09',
    category: 'ISRO',
    question: 'What is Aditya-L1?',
    answer: 'Launched on September 2, 2023, Aditya-L1 is India’s first dedicated space-based solar observatory. Positioned in a halo orbit around the Sun-Earth Lagrange Point L1 (~1.5 million km from Earth), it continuously studies solar flares, coronal mass ejections, and space weather.',
    keywords: ['aditya-l1', 'aditya l1', 'solar mission', 'lagrange l1', 'isro sun']
  },
  {
    id: 'is-10',
    category: 'ISRO',
    question: 'What is ISRO’s Gaganyaan mission?',
    answer: 'Gaganyaan is India’s first indigenous human spaceflight program, designed to send a crew of Indian astronauts (Vyomnauts) to a 400 km low Earth orbit for up to 3 days aboard an orbital module launched by a human-rated LVM3 rocket, and safely return them to sea.',
    keywords: ['gaganyaan', 'indian human spaceflight', 'vyomnaut', 'astronauts india']
  },
  {
    id: 'is-11',
    category: 'ISRO',
    question: 'What is NavIC (IRNSS)?',
    answer: 'NavIC (Navigation with Indian Constellation) is ISRO’s independent regional satellite navigation system covering India and a 1,500 km surrounding region, providing accurate positioning, timing, and maritime safety services.',
    keywords: ['navic', 'irnss', 'indian gps', 'navigation']
  },
  {
    id: 'is-12',
    category: 'ISRO',
    question: 'What was India’s very first satellite?',
    answer: 'Aryabhata, named after the ancient Indian astronomer-mathematician, was India’s first indigenous satellite. Built by ISRO, it was launched on April 19, 1975, aboard a Soviet Kosmos-3M rocket.',
    keywords: ['aryabhata', 'first indian satellite', '1975']
  },
  {
    id: 'is-13',
    category: 'ISRO',
    question: 'What is ISRO’s XPoSat mission?',
    answer: 'Launched on January 1, 2024, XPoSat (X-ray Polarimeter Satellite) is India’s first dedicated polarimetry mission designed to study X-ray polarization from bright astronomical sources like black holes, neutron stars, and pulsar wind nebulae.',
    keywords: ['xposat', 'x-ray polarimeter', '2024', 'isro']
  },
  {
    id: 'is-14',
    category: 'ISRO',
    question: 'What is NISAR?',
    answer: 'NISAR (NASA-ISRO Synthetic Aperture Radar) is a landmark joint Earth-observation satellite built by NASA and ISRO featuring dual-frequency (L-band and S-band) radar to monitor Earth’s ecosystems, ice sheets, earthquakes, and climate shifts.',
    keywords: ['nisar', 'nasa isro', 'radar', 'earth observation']
  },

  // SPACE MISSIONS (120-131)
  {
    id: 'sm-01',
    category: 'Space Missions',
    question: 'What happened during the Apollo 11 mission?',
    answer: 'Launched on July 16, 1969, aboard a Saturn V rocket, Apollo 11 carried Neil Armstrong, Buzz Aldrin, and Michael Collins to the Moon. On July 20, 1969, Armstrong and Aldrin landed the Lunar Module Eagle at the Sea of Tranquility, becoming the first humans to walk on the Moon.',
    keywords: ['apollo 11', 'neil armstrong', 'buzz aldrin', '1969', 'moon landing']
  },
  {
    id: 'sm-02',
    category: 'Space Missions',
    question: 'Where are Voyager 1 and Voyager 2 today?',
    answer: 'Launched in 1977, Voyager 1 and Voyager 2 completed the Grand Tour of the outer planets and have both crossed the heliopause into interstellar space. Voyager 1 is the farthest human-made object from Earth, over 24 billion kilometers away.',
    keywords: ['voyager 1', 'voyager 2', 'interstellar space', '1977', 'farthest']
  },
  {
    id: 'sm-03',
    category: 'Space Missions',
    question: 'What is the Voyager Golden Record?',
    answer: 'Carried aboard both Voyager 1 and Voyager 2, the Golden Record is a 12-inch gold-plated copper phonograph disc containing greetings in 55 languages, music from diverse cultures, whale songs, and scientific diagrams intended as a message for any intelligent extraterrestrial life.',
    keywords: ['golden record', 'voyager record', '55 languages', 'carl sagan']
  },
  {
    id: 'sm-04',
    category: 'Space Missions',
    question: 'What makes the James Webb Space Telescope (JWST) special?',
    answer: 'Launched on December 25, 2021, JWST is the largest and most powerful infrared space observatory ever built, featuring a 6.5-meter gold-coated beryllium segmented mirror orbiting the Sun-Earth L2 point 1.5 million km away—allowing it to peer through dust into the earliest galaxies and exoplanet atmospheres.',
    keywords: ['jwst', 'james webb', 'infrared', 'l2', 'gold mirror']
  },
  {
    id: 'sm-05',
    category: 'Space Missions',
    question: 'What was Apollo 13 famous for?',
    answer: 'In April 1970, an oxygen tank explosion crippled the Apollo 13 Service Module en route to the Moon ("Houston, we’ve had a problem"). NASA engineers and astronauts Jim Lovell, Jack Swigert, and Fred Haise improvised life support in the Lunar Module and brought the crew safely home.',
    keywords: ['apollo 13', 'successful failure', 'jim lovell', 'oxygen tank']
  },
  {
    id: 'sm-06',
    category: 'Space Missions',
    question: 'What is the Rosetta mission?',
    answer: 'Operated by the European Space Agency (ESA), Rosetta became the first spacecraft to orbit a comet (67P/Churyumov–Gerasimenko) in 2014 and deployed the Philae lander onto its icy surface, revealing clues about the early Solar System’s water.',
    keywords: ['rosetta', 'philae', 'comet landing', 'esa']
  },
  {
    id: 'sm-07',
    category: 'Space Missions',
    question: 'What was the Juno mission to Jupiter?',
    answer: 'Launched by NASA in 2011 and orbiting Jupiter since 2016, Juno uses polar orbits and microwave radiometers to peer beneath Jupiter’s dense clouds, measuring its deep water abundance, massive magnetic field, and core structure.',
    keywords: ['juno', 'jupiter orbiter', 'polar orbit']
  },
  {
    id: 'sm-08',
    category: 'Space Missions',
    question: 'What is ESA’s Euclid space telescope?',
    answer: 'Launched in 2023, ESA’s Euclid mission maps the 3D distribution of billions of galaxies across one-third of the sky to investigate the nature of dark matter and dark energy.',
    keywords: ['euclid', 'esa', 'dark universe', '3d map']
  },
  {
    id: 'sm-09',
    category: 'Space Missions',
    question: 'What did the OSIRIS-REx mission accomplish?',
    answer: 'NASA’s OSIRIS-REx spacecraft visited near-Earth asteroid Bennu, collected over 120 grams of pristine carbon-rich asteroid regolith, and delivered the sample capsule safely back to Utah in September 2023.',
    keywords: ['osiris-rex', 'bennu', 'asteroid sample', 'sample return']
  },
  {
    id: 'sm-10',
    category: 'Space Missions',
    question: 'What was the Viking program on Mars?',
    answer: 'In 1976, NASA’s Viking 1 and Viking 2 landers became the first U.S. spacecraft to land safely on Mars and operate long-term on its surface, returning the first clear panoramic color photos of the Martian landscape.',
    keywords: ['viking 1', 'viking 2', '1976', 'first mars lander']
  },
  {
    id: 'sm-11',
    category: 'Space Missions',
    question: 'What is the International Space Station (ISS)?',
    answer: 'The ISS is a modular orbital laboratory orbiting Earth at ~400 km altitude at 28,000 km/h, built by NASA, Roscosmos, ESA, JAXA, and CSA. Continuously inhabited since November 2000, it hosts microgravity research in biology, physics, and technology.',
    keywords: ['iss', 'international space station', '400 km', 'microgravity']
  },
  {
    id: 'sm-12',
    category: 'Space Missions',
    question: 'What is the Pale Blue Dot photograph?',
    answer: 'Taken on February 14, 1990, by Voyager 1 from 6 billion km away at astronomer Carl Sagan’s request, the Pale Blue Dot shows Earth as a tiny 0.12-pixel speck suspended in a sunbeam—inspiring Sagan’s famous reflection on protecting our home.',
    keywords: ['pale blue dot', 'carl sagan', 'voyager photo', '6 billion']
  },

  // SATELLITES (132-140)
  {
    id: 'sa-01',
    category: 'Satellites',
    question: 'What was the first artificial satellite ever launched?',
    answer: 'Sputnik 1, launched by the Soviet Union on October 4, 1957, was humanity’s first artificial Earth satellite. The 58-cm polished metal sphere with four radio antennas orbited Earth every 96 minutes and ushered in the Space Age.',
    keywords: ['sputnik', 'sputnik 1', 'first satellite', '1957']
  },
  {
    id: 'sa-02',
    category: 'Satellites',
    question: 'How do satellites stay in orbit without falling down?',
    answer: 'A satellite stays in orbit through a balance between gravity pulling it toward Earth and its high horizontal orbital velocity (~7.8 km/s in low Earth orbit). Essentially, it is continuously falling toward Earth while Earth’s curved surface drops away beneath it.',
    keywords: ['stay in orbit', 'how satellites orbit', 'orbital velocity', 'free fall']
  },
  {
    id: 'sa-03',
    category: 'Satellites',
    question: 'What is a geostationary orbit (GEO)?',
    answer: 'A geostationary orbit is a circular orbit 35,786 km directly above Earth’s equator where a satellite takes exactly 24 hours to orbit—matching Earth’s rotation so it appears fixed over a single longitude, ideal for weather and broadcast satellites.',
    keywords: ['geostationary', 'geo', '35786', '24 hours', 'weather satellite']
  },
  {
    id: 'sa-04',
    category: 'Satellites',
    question: 'What is Low Earth Orbit (LEO)?',
    answer: 'Low Earth Orbit spans altitudes roughly between 160 km and 2,000 km above Earth’s surface. Satellites in LEO—such as the ISS, Hubble, Earth-imaging satellites, and broadband constellations—complete an orbit in about 90 to 120 minutes.',
    keywords: ['low earth orbit', 'leo', '90 minutes', 'altitude']
  },
  {
    id: 'sa-05',
    category: 'Satellites',
    question: 'What is a Sun-Synchronous Orbit (SSO)?',
    answer: 'A Sun-Synchronous Orbit is a near-polar orbit (typically 600–800 km high) designed so a satellite passes over any given point on Earth at the same local solar time each day, keeping lighting shadows consistent for environmental monitoring.',
    keywords: ['sun-synchronous', 'sso', 'polar orbit', 'local solar time']
  },
  {
    id: 'sa-06',
    category: 'Satellites',
    question: 'How does GPS work?',
    answer: 'The Global Positioning System (GPS) uses a constellation of 24+ satellites orbiting in Medium Earth Orbit (~20,200 km) broadcasting precise atomic-clock timestamps. A receiver calculates its 3D position by trilaterating signals from at least four satellites.',
    keywords: ['gps', 'trilateration', 'atomic clock', 'navigation satellites']
  },
  {
    id: 'sa-07',
    category: 'Satellites',
    question: 'What is space debris (space junk) and the Kessler Syndrome?',
    answer: 'Space debris consists of defunct satellites, spent rocket stages, and collision fragments orbiting Earth at lethal speeds (~28,000 km/h). Kessler Syndrome is a theoretical cascade where collisions create more debris, making certain orbital bands unusable.',
    keywords: ['space debris', 'space junk', 'kessler syndrome', 'orbital debris']
  },
  {
    id: 'sa-08',
    category: 'Satellites',
    question: 'What is a CubeSat?',
    answer: 'A CubeSat is a standardized class of miniaturized nanosatellites built in multiples of 10×10×10 cm cubic units ("1U"). Low cost and standardized deployment have enabled universities and small teams worldwide to launch real space experiments.',
    keywords: ['cubesat', 'nanosatellite', '1u', 'miniature satellite']
  },
  {
    id: 'sa-09',
    category: 'Satellites',
    question: 'What is a Lagrange point?',
    answer: 'Lagrange points (L1 through L5) are five positions in space where the gravitational pull of two large bodies (like the Sun and Earth) balances the centripetal force required for a small spacecraft to move in lockstep with them. JWST orbits L2; Aditya-L1 orbits L1.',
    keywords: ['lagrange point', 'l1', 'l2', 'gravity balance']
  },

  // ASTRONAUTS (141-149)
  {
    id: 'at-01',
    category: 'Astronauts',
    question: 'Who was the first human in space?',
    answer: 'Soviet cosmonaut Yuri Gagarin became the first human in space on April 12, 1961, completing one 108-minute orbit around Earth aboard the Vostok 1 spacecraft.',
    keywords: ['yuri gagarin', 'first human in space', 'vostok 1', '1961']
  },
  {
    id: 'at-02',
    category: 'Astronauts',
    question: 'Who was the first woman in space?',
    answer: 'Valentina Tereshkova became the first woman in space on June 16, 1963, flying 48 orbits around Earth aboard Vostok 6 over nearly three days.',
    keywords: ['valentina tereshkova', 'first woman in space', 'vostok 6', '1963']
  },
  {
    id: 'at-03',
    category: 'Astronauts',
    question: 'Who was the first Indian citizen in space?',
    answer: 'Wing Commander Rakesh Sharma became the first Indian citizen to travel to space on April 3, 1984, flying aboard the Soviet Soyuz T-11 mission to the Salyut 7 space station. Asked how India looked from space, he famously quoted "Saare Jahaan Se Achha."',
    keywords: ['rakesh sharma', 'first indian in space', '1984', 'soyuz t-11']
  },
  {
    id: 'at-04',
    category: 'Astronauts',
    question: 'Who was Kalpana Chawla?',
    answer: 'Born in Karnal, India, Dr. Kalpana Chawla was an aerospace engineer and NASA astronaut who became the first woman of Indian origin to fly in space aboard Space Shuttle Columbia in 1997 (STS-87), inspiring millions globally.',
    keywords: ['kalpana chawla', 'indian origin', 'columbia', 'astronaut']
  },
  {
    id: 'at-05',
    category: 'Astronauts',
    question: 'Who was Sunita Williams?',
    answer: 'Sunita "Suni" Williams is a veteran NASA astronaut and former U.S. Navy captain who served as Commander of the International Space Station, logged hundreds of days in space, and performed multiple spacewalks.',
    keywords: ['sunita williams', 'iss commander', 'spacewalk', 'astronaut']
  },
  {
    id: 'at-06',
    category: 'Astronauts',
    question: 'How do astronauts sleep, eat, and exercise in microgravity?',
    answer: 'In microgravity, astronauts sleep tethered inside sleeping bags mounted to crew cabin walls, eat freeze-dried or thermostabilized foods with Velcro-secured trays, and exercise ~2 hours daily on specialized treadmills and resistive machines to prevent bone and muscle loss.',
    keywords: ['astronaut sleep', 'astronaut eat', 'microgravity', 'bone loss', 'exercise in space']
  },
  {
    id: 'at-07',
    category: 'Astronauts',
    question: 'What is a spacesuit (EMU) designed to protect against?',
    answer: 'An Extravehicular Mobility Unit (EMU) acts as a personal spacecraft: it supplies pressurized pure oxygen, scrubs CO2, regulates temperatures from -150 °C to +120 °C, shields against micrometeoroids, and blocks lethal solar ultraviolet radiation.',
    keywords: ['spacesuit', 'emu', 'spacewalk', 'eva', 'protection']
  },
  {
    id: 'at-08',
    category: 'Astronauts',
    question: 'What is the Kármán line?',
    answer: 'The Kármán line sits at an altitude of 100 kilometers (62 miles) above sea level and is widely recognized as the international boundary between Earth’s atmosphere and outer space.',
    keywords: ['karman line', '100 km', 'boundary of space']
  },
  {
    id: 'at-09',
    category: 'Astronauts',
    question: 'What is the Overview Effect?',
    answer: 'The Overview Effect is a profound cognitive shift reported by astronauts when viewing Earth from orbit—seeing our fragile planet suspended against the black void without visible national borders, creating a deep sense of planetary unity.',
    keywords: ['overview effect', 'astronaut perspective', 'cognitive shift']
  },

  // ROCKETS (150-160)
  {
    id: 'rk-01',
    category: 'Rockets',
    question: 'How does a rocket work in the vacuum of space?',
    answer: 'Rockets work via Newton’s Third Law of Motion (conservation of momentum): for every action, there is an equal and opposite reaction. By expelling hot exhaust gas backward at tremendous speed, the rocket pushes itself forward—requiring no surrounding air to push against.',
    keywords: ['how rocket works', 'newton third law', 'vacuum of space', 'thrust']
  },
  {
    id: 'rk-02',
    category: 'Rockets',
    question: 'Why do rockets have multiple stages?',
    answer: 'Multi-stage rockets drop empty fuel tanks and heavy engines once their propellant is exhausted. Shedding dead weight mid-flight allows the remaining upper stages to accelerate much more efficiently toward orbital velocity (~7.8 km/s) or escape velocity.',
    keywords: ['stages', 'multistage rocket', 'staging', 'drop tanks']
  },
  {
    id: 'rk-03',
    category: 'Rockets',
    question: 'What is escape velocity from Earth?',
    answer: 'Earth’s surface escape velocity is approximately 11.186 kilometers per second (about 40,270 km/h or Mach 33)—the minimum unpowered speed needed to break free from Earth’s gravitational pull.',
    keywords: ['escape velocity', '11.2 km', 'break free gravity']
  },
  {
    id: 'rk-04',
    category: 'Rockets',
    question: 'What is a cryogenic rocket engine?',
    answer: 'A cryogenic rocket engine burns super-cooled liquefied propellants—typically liquid hydrogen (stored at -253 °C) and liquid oxygen (-183 °C). Because liquid hydrogen/oxygen produce high specific impulse, cryogenic upper stages power heavy lunar and interplanetary missions.',
    keywords: ['cryogenic engine', 'liquid hydrogen', 'liquid oxygen', 'ce-20']
  },
  {
    id: 'rk-05',
    category: 'Rockets',
    question: 'What is the Saturn V rocket?',
    answer: 'Designed under Wernher von Braun for NASA’s Apollo program, the Saturn V stood 110.6 meters tall and generated 34.5 meganewtons of thrust at liftoff. It remains the only launch vehicle to carry humans beyond low Earth orbit to the Moon.',
    keywords: ['saturn v', 'saturn 5', 'apollo rocket', 'von braun']
  },
  {
    id: 'rk-06',
    category: 'Rockets',
    question: 'How do reusable rockets like Falcon 9 land vertically?',
    answer: 'After stage separation, reusable boosters flip around using cold-gas thrusters, deploy hypersonic titanium grid fins for aerodynamic steering, perform entry and landing burns with gimbaled engines, and touch down on deployable legs.',
    keywords: ['reusable rocket', 'falcon 9', 'propulsive landing', 'grid fins']
  },
  {
    id: 'rk-07',
    category: 'Rockets',
    question: 'What is SpaceX’s Starship?',
    answer: 'Starship is SpaceX’s fully reusable stainless-steel super heavy-lift launch system consisting of the Super Heavy booster and the Starship upper stage, powered by Raptor methalox engines and designed for Moon, Mars, and heavy orbital payloads.',
    keywords: ['starship', 'super heavy', 'spacex', 'raptor', 'methalox']
  },
  {
    id: 'rk-08',
    category: 'Rockets',
    question: 'What is NASA’s Space Launch System (SLS)?',
    answer: 'SLS is NASA’s super heavy-lift expendable rocket built for the Artemis program, combining four RS-25 core engines (heritage from the Space Shuttle) with twin five-segment solid rocket boosters to send the Orion crew capsule to the Moon.',
    keywords: ['sls', 'space launch system', 'rs-25', 'artemis rocket']
  },
  {
    id: 'rk-09',
    category: 'Rockets',
    question: 'What is specific impulse (Isp)?',
    answer: 'Specific impulse (Isp), measured in seconds, measures how efficiently a rocket engine converts propellant mass into thrust—effectively the spaceflight equivalent of fuel economy. Chemical rockets achieve ~250–450 s, while ion thrusters exceed 3,000 s.',
    keywords: ['specific impulse', 'isp', 'rocket efficiency']
  },
  {
    id: 'rk-10',
    category: 'Rockets',
    question: 'What is the difference between solid and liquid rocket propellants?',
    answer: 'Solid rockets pack fuel and oxidizer into a pre-cast solid grain—simple, storability-friendly, and offering massive liftoff thrust, though hard to throttle or shut off. Liquid rockets pump fuel and oxidizer separately into a combustion chamber, allowing throttling, restarts, and higher efficiency.',
    keywords: ['solid vs liquid', 'rocket fuel', 'propellant', 'throttle']
  },
  {
    id: 'rk-11',
    category: 'Rockets',
    question: 'Why are most rockets launched eastward near the equator?',
    answer: 'Earth rotates from west to east at ~1,670 km/h at the equator. Launching eastward gives a rocket a free velocity boost from Earth’s spin, reducing the propellant needed to reach orbit.',
    keywords: ['launch eastward', 'equator', 'earth rotation boost']
  },

  // SPACE TECHNOLOGY (161-172)
  {
    id: 'stec-01',
    category: 'Space Technology',
    question: 'How does ion propulsion work?',
    answer: 'Ion thrusters use electricity (from solar panels) to ionize a noble gas like xenon and accelerate the charged ions out through electrostatic grids at tens of kilometers per second. Though thrust is gentle, ion engines run continuously for years with 10× the efficiency of chemical rockets.',
    keywords: ['ion propulsion', 'ion thruster', 'xenon', 'electric propulsion']
  },
  {
    id: 'stec-02',
    category: 'Space Technology',
    question: 'What is a Radioisotope Thermoelectric Generator (RTG)?',
    answer: 'An RTG converts heat released by the natural radioactive decay of Plutonium-238 directly into electricity using thermocouples. RTGs power spacecraft operating far from the Sun where solar panels are ineffective, such as Voyager, Cassini, Curiosity, and Perseverance.',
    keywords: ['rtg', 'nuclear battery', 'plutonium 238', 'voyager power']
  },
  {
    id: 'stec-03',
    category: 'Space Technology',
    question: 'What is a gravity assist (slingshot maneuver)?',
    answer: 'A gravity assist uses a planet’s gravity and orbital motion to speed up, slow down, or redirect a spacecraft without burning precious propellant. Voyager 2 famously used gravity assists from Jupiter, Saturn, and Uranus to reach Neptune.',
    keywords: ['gravity assist', 'slingshot', 'maneuver', 'save fuel']
  },
  {
    id: 'stec-04',
    category: 'Space Technology',
    question: 'How do spacecraft survive atmospheric reentry heat?',
    answer: 'During reentry at 25,000–40,000 km/h, compressing air creates plasma exceeding 1,600 °C. Spacecraft rely on Thermal Protection Systems (TPS): either ablative heat shields (like Orion and Apollo) that char and carry heat away, or reusable ceramic tiles (like Space Shuttle and Starship).',
    keywords: ['reentry', 'heat shield', 'thermal protection', 'ablative']
  },
  {
    id: 'stec-05',
    category: 'Space Technology',
    question: 'What is a solar sail?',
    answer: 'A solar sail is a propellantless spacecraft propulsion method using huge, ultra-thin reflective mirrors to capture momentum transferred by photons of sunlight, enabling continuous acceleration across the Solar System.',
    keywords: ['solar sail', 'photons', 'light propulsion', 'lightsail']
  },
  {
    id: 'stec-06',
    category: 'Space Technology',
    question: 'How do space telescopes point with pinpoint accuracy?',
    answer: 'Observatories like Hubble and JWST use star trackers, fine guidance sensors, and spinning reaction wheels (or control moment gyroscopes) that conserve angular momentum to pivot and lock onto targets within fractions of an arcsecond without firing thrusters.',
    keywords: ['reaction wheels', 'star tracker', 'attitude control', 'pointing']
  },
  {
    id: 'stec-07',
    category: 'Space Technology',
    question: 'What is aerobraking in spaceflight?',
    answer: 'Aerobraking is a fuel-saving orbital technique where a spacecraft repeatedly dips gently into the upper atmosphere of a planet (like Mars or Venus), using controlled aerodynamic drag to lower and circularize its orbit.',
    keywords: ['aerobraking', 'upper atmosphere', 'circularize orbit']
  },
  {
    id: 'stec-08',
    category: 'Space Technology',
    question: 'What is In-Situ Resource Utilization (ISRU)?',
    answer: 'ISRU means "living off the land" in space—extracting local materials like lunar polar water ice or Martian CO2 to manufacture breathable oxygen, drinking water, radiation shielding, and rocket propellant locally rather than hauling everything from Earth.',
    keywords: ['isru', 'moxie', 'lunar ice', 'local resources']
  },
  {
    id: 'stec-09',
    category: 'Space Technology',
    question: 'What did NASA’s MOXIE experiment prove on Mars?',
    answer: 'Mounted on the Perseverance rover, MOXIE (Mars Oxygen ISRU Experiment) successfully pulled carbon dioxide from the Martian atmosphere and electrochemically converted it into pure, breathable oxygen—proving propellant-making tech for future human crews.',
    keywords: ['moxie', 'oxygen on mars', 'perseverance', 'isru']
  },
  {
    id: 'stec-10',
    category: 'Space Technology',
    question: 'How are everyday technologies derived from space research?',
    answer: 'Aerospace research yielded critical everyday innovations including CMOS image sensors (used in smartphone cameras), memory foam, scratch-resistant lenses, precision GPS timing, cordless power tools, and satellite weather forecasting.',
    keywords: ['spinoffs', 'space technology everyday', 'cmos', 'memory foam']
  },
  {
    id: 'stec-11',
    category: 'Space Technology',
    question: 'Why does JWST use a five-layer sunshield made of Kapton?',
    answer: 'Because JWST observes faint infrared heat signatures, its instruments must stay below -223 °C (50 K). Its tennis-court-sized five-layer aluminum- and silicon-coated Kapton sunshield blocks heat from the Sun, Earth, and Moon simultaneously.',
    keywords: ['kapton', 'sunshield', 'jwst cooling', '50 k']
  },
  {
    id: 'stec-12',
    category: 'Space Technology',
    question: 'What is optical (laser) space communication?',
    answer: 'Unlike traditional radio waves, optical deep-space communication (tested by NASA’s Psyche DSOC) uses focused near-infrared lasers to beam data across millions of kilometers at bandwidths 10 to 100 times faster.',
    keywords: ['laser communication', 'optical communication', 'dsoc', 'psyche']
  }
];
