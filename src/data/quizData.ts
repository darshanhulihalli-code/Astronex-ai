export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizCategory {
  id: 'solar-system' | 'astronomy' | 'space-missions';
  title: string;
  subtitle: string;
  questions: QuizQuestion[];
}

export const QUIZ_CATEGORIES: QuizCategory[] = [
  {
    id: 'solar-system',
    title: 'Solar System Quiz',
    subtitle: 'Test your command of planets, moons, dwarf worlds, and orbital mechanics.',
    questions: [
      {
        id: 'q-ss-1',
        question: 'Which planet has the hottest average surface temperature in the Solar System?',
        options: ['Mercury', 'Venus', 'Mars', 'Jupiter'],
        correctIndex: 1,
        explanation:
          'Venus averages ~464 °C due to a dense carbon-dioxide runaway greenhouse atmosphere, making it hotter than Mercury despite being farther from the Sun.',
      },
      {
        id: 'q-ss-2',
        question: 'Roughly how long does light take to travel from the Sun to Earth?',
        options: ['1 minute 15 seconds', '8 minutes 20 seconds', '42 minutes', '2.5 hours'],
        correctIndex: 1,
        explanation:
          'Sunlight crosses 1 Astronomical Unit (149.6 million km) at 299,792 km/s in about 8 minutes and 20 seconds.',
      },
      {
        id: 'q-ss-3',
        question: 'Which planet rotates nearly on its side with an axial tilt of about 98 degrees?',
        options: ['Neptune', 'Saturn', 'Uranus', 'Mars'],
        correctIndex: 2,
        explanation:
          'Uranus has a 97.77° axial tilt, likely caused by a giant protoplanetary impact early in Solar System history.',
      },
      {
        id: 'q-ss-4',
        question: 'Olympus Mons, the tallest known volcano in the Solar System, is located on:',
        options: ['Venus', 'Mars', 'Io', 'Mercury'],
        correctIndex: 1,
        explanation:
          'Olympus Mons on Mars rises ~21.9 km high—nearly 2.5 times the height of Mount Everest.',
      },
      {
        id: 'q-ss-5',
        question: 'Which planet has an average density lower than liquid water (0.687 g/cm³)?',
        options: ['Jupiter', 'Uranus', 'Saturn', 'Neptune'],
        correctIndex: 2,
        explanation:
          'Composed predominantly of light hydrogen and helium, Saturn is less dense than liquid water.',
      },
      {
        id: 'q-ss-6',
        question: 'Where is the dwarf planet Ceres located?',
        options: [
          'In the Kuiper Belt beyond Neptune',
          'Inside the Asteroid Belt between Mars and Jupiter',
          'Orbiting Saturn',
          'In the Oort Cloud',
        ],
        correctIndex: 1,
        explanation:
          'Ceres is the largest body in the main Asteroid Belt and the only dwarf planet in the inner Solar System.',
      },
      {
        id: 'q-ss-7',
        question: 'Which moon is the largest in the entire Solar System—larger than Mercury?',
        options: ['Titan', 'Europa', 'Ganymede', 'Earth’s Moon'],
        correctIndex: 2,
        explanation:
          'Jupiter’s moon Ganymede has a diameter of 5,268 km (larger than Mercury’s 4,879 km) and generates its own magnetic field.',
      },
      {
        id: 'q-ss-8',
        question: 'What gas gives Uranus and Neptune their blue hues?',
        options: ['Oxygen', 'Methane', 'Sulfur Dioxide', 'Argon'],
        correctIndex: 1,
        explanation:
          'Atmospheric methane absorbs red sunlight and reflects blue wavelengths back into space.',
      },
      {
        id: 'q-ss-9',
        question: 'Which planet has the shortest rotational day (under 10 hours)?',
        options: ['Mercury', 'Earth', 'Jupiter', 'Neptune'],
        correctIndex: 2,
        explanation:
          'Despite its massive size, Jupiter completes one full rotation in roughly 9 hours and 55 minutes.',
      },
      {
        id: 'q-ss-10',
        question: 'Which moon is famous for surface lakes and rivers of liquid methane and ethane?',
        options: ['Io', 'Titan', 'Triton', 'Phobos'],
        correctIndex: 1,
        explanation:
          'Saturn’s largest moon, Titan, possesses a thick nitrogen atmosphere and a hydrocarbon liquid cycle.',
      },
    ],
  },
  {
    id: 'astronomy',
    title: 'Astronomy & Astrophysics Quiz',
    subtitle: 'Challenge yourself on stars, galaxies, black holes, nebulae, and cosmology.',
    questions: [
      {
        id: 'q-as-1',
        question: 'What is a light-year a measurement of?',
        options: ['Time', 'Brightness', 'Distance', 'Mass'],
        correctIndex: 2,
        explanation:
          'A light-year measures distance—the ~9.46 trillion kilometers light travels through vacuum in one year.',
      },
      {
        id: 'q-as-2',
        question: 'What is the nearest known star to Earth other than the Sun?',
        options: ['Sirius', 'Betelgeuse', 'Proxima Centauri', 'Vega'],
        correctIndex: 2,
        explanation:
          'Proxima Centauri is a red dwarf 4.24 light-years away in the Alpha Centauri system.',
      },
      {
        id: 'q-as-3',
        question: 'What is the "point of no return" boundary around a black hole called?',
        options: ['Roche Limit', 'Event Horizon', 'Photosphere', 'Heliopause'],
        correctIndex: 1,
        explanation:
          'Beyond the event horizon, the escape velocity required to leave exceeds the speed of light.',
      },
      {
        id: 'q-as-4',
        question: 'Which supermassive black hole sits at the center of our Milky Way galaxy?',
        options: ['M87*', 'Sagittarius A*', 'TON 618', 'Cygnus X-1'],
        correctIndex: 1,
        explanation:
          'Sagittarius A* has a mass ~4.3 million times that of the Sun and was imaged by the Event Horizon Telescope in 2022.',
      },
      {
        id: 'q-as-5',
        question: 'What type of galaxy is the Milky Way?',
        options: ['Elliptical galaxy', 'Barred spiral galaxy', 'Irregular galaxy', 'Ring galaxy'],
        correctIndex: 1,
        explanation:
          'The Milky Way is a barred spiral galaxy with a central bar of stars feeding sweeping spiral arms.',
      },
      {
        id: 'q-as-6',
        question: 'What determines whether a star appears red, yellow, or blue-white?',
        options: [
          'Its distance from Earth',
          'Its surface temperature',
          'The number of planets orbiting it',
          'Its age alone',
        ],
        correctIndex: 1,
        explanation:
          'Cooler stars (~3,000 K) glow red, medium stars like the Sun (~5,800 K) look white-yellow, and ultra-hot stars (>25,000 K) shine blue-white.',
      },
      {
        id: 'q-as-7',
        question: 'What are the famous "Pillars of Creation" located inside?',
        options: ['Crab Nebula', 'Orion Nebula', 'Eagle Nebula (M16)', 'Helix Nebula'],
        correctIndex: 2,
        explanation:
          'The Pillars of Creation are towering star-forming dust trunks inside the Eagle Nebula, roughly 6,500–7,000 light-years away.',
      },
      {
        id: 'q-as-8',
        question: 'What is a rapidly spinning, magnetized neutron star emitting sweeping beams called?',
        options: ['Quasar', 'Pulsar', 'Brown Dwarf', 'White Dwarf'],
        correctIndex: 1,
        explanation:
          'Pulsars sweep beams of radio and X-ray radiation like cosmic lighthouses as they spin.',
      },
      {
        id: 'q-as-9',
        question: 'What observational phenomenon confirms the universe is expanding?',
        options: [
          'Cosmological redshift of distant galaxies',
          'Solar eclipses',
          'Meteor showers',
          'Tidal locking of moons',
        ],
        correctIndex: 0,
        explanation:
          'Light from distant galaxies is stretched to longer, redder wavelengths as space itself expands.',
      },
      {
        id: 'q-as-10',
        question: 'Roughly how old is the universe according to current cosmology?',
        options: ['4.6 billion years', '8.2 billion years', '13.8 billion years', '24.5 billion years'],
        correctIndex: 2,
        explanation:
          'Measurements of the Cosmic Microwave Background and expansion rate place the age of the universe at ~13.8 billion years.',
      },
    ],
  },
  {
    id: 'space-missions',
    title: 'Space Missions & Rockets Quiz',
    subtitle: 'Explore NASA, ISRO, historic human spaceflight, and robotic deep-space milestones.',
    questions: [
      {
        id: 'q-sm-1',
        question: 'Which rocket launched the Apollo 11 astronauts to the Moon in 1969?',
        options: ['Falcon Heavy', 'Saturn V', 'Space Shuttle', 'Titan IIIE'],
        correctIndex: 1,
        explanation:
          'The 110.6-meter Saturn V remains the only launch vehicle to carry humans beyond low Earth orbit to the Moon.',
      },
      {
        id: 'q-sm-2',
        question: 'In August 2023, what historic milestone did ISRO’s Chandrayaan-3 achieve?',
        options: [
          'First probe to orbit Mars',
          'First spacecraft to soft-land near the Moon’s south pole',
          'First solar telescope at L1',
          'First human flight to orbit',
        ],
        correctIndex: 1,
        explanation:
          'Vikram lander and Pragyan rover touched down near the lunar south pole on August 23, 2023.',
      },
      {
        id: 'q-sm-3',
        question: 'Where does the James Webb Space Telescope (JWST) orbit?',
        options: [
          'Low Earth Orbit at 540 km',
          'Geostationary orbit at 35,786 km',
          'Sun–Earth Lagrange Point L2 (~1.5 million km)',
          'Lunar polar orbit',
        ],
        correctIndex: 2,
        explanation:
          'Orbiting L2 keeps the Sun, Earth, and Moon behind JWST’s five-layer sunshield so its infrared optics stay near 50 K.',
      },
      {
        id: 'q-sm-4',
        question: 'Which ISRO mission made India the first country to reach Mars orbit on its first attempt?',
        options: ['Aditya-L1', 'Chandrayaan-1', 'Mangalyaan (MOM)', 'XPoSat'],
        correctIndex: 2,
        explanation:
          'Launched in 2013, the Mars Orbiter Mission (Mangalyaan) entered Mars orbit on September 24, 2014.',
      },
      {
        id: 'q-sm-5',
        question: 'What is the primary scientific target of ISRO’s Aditya-L1 mission?',
        options: ['Venus clouds', 'The Sun and space weather', 'Jupiter’s radiation belts', 'Asteroid mining'],
        correctIndex: 1,
        explanation:
          'Aditya-L1 continuously studies the Sun’s corona, chromosphere, and solar flares from Lagrange Point L1.',
      },
      {
        id: 'q-sm-6',
        question: 'Which spacecraft carries the Golden Record and is now the farthest human-made object from Earth?',
        options: ['Pioneer 10', 'Voyager 1', 'New Horizons', 'Cassini'],
        correctIndex: 1,
        explanation:
          'Launched in 1977, Voyager 1 entered interstellar space in 2012 and is over 24 billion km away.',
      },
      {
        id: 'q-sm-7',
        question: 'Who was the first Indian citizen to travel to space (in 1984)?',
        options: ['Kalpana Chawla', 'Rakesh Sharma', 'Vikram Sarabhai', 'Sunita Williams'],
        correctIndex: 1,
        explanation:
          'Wing Commander Rakesh Sharma flew aboard Soyuz T-11 to the Salyut 7 space station in April 1984.',
      },
      {
        id: 'q-sm-8',
        question: 'What is the name of India’s indigenous human spaceflight program?',
        options: ['Vyomika', 'Gaganyaan', 'Shukrayaan', 'NavIC'],
        correctIndex: 1,
        explanation:
          'Gaganyaan will send Indian astronauts (Vyomnauts) to 400 km low Earth orbit aboard a human-rated LVM3.',
      },
      {
        id: 'q-sm-9',
        question: 'What was the name of the small Mars helicopter carried by NASA’s Perseverance rover?',
        options: ['Pathfinder', 'Ingenuity', 'Sojourner', 'Spirit'],
        correctIndex: 1,
        explanation:
          'Ingenuity achieved the first powered, controlled flight on another planet in April 2021 and flew 72 times.',
      },
      {
        id: 'q-sm-10',
        question: 'What was humanity’s first artificial satellite, launched in October 1957?',
        options: ['Explorer 1', 'Aryabhata', 'Sputnik 1', 'Vostok 1'],
        correctIndex: 2,
        explanation:
          'Sputnik 1 was launched by the Soviet Union on October 4, 1957, inaugurating the Space Age.',
      },
    ],
  },
];
