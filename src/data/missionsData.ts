export interface SpaceMission {
  id: string;
  name: string;
  agency: string;
  launchDate: string;
  status: 'Active' | 'Completed' | 'In Development';
  destination: string;
  launchVehicle: string;
  imageUrl?: string;
  accentGradient: string;
  summary: string;
  objectives: string[];
  milestones: string[];
  highlights: { label: string; value: string }[];
}

export const SPACE_MISSIONS: SpaceMission[] = [
  {
    id: 'apollo-11',
    name: 'Apollo 11',
    agency: 'NASA',
    launchDate: 'July 16, 1969',
    status: 'Completed',
    destination: 'Moon (Sea of Tranquility)',
    launchVehicle: 'Saturn V',
    accentGradient: 'from-slate-800 via-indigo-950 to-slate-900',
    summary:
      'Humanity’s first crewed lunar landing mission. Commander Neil Armstrong and Lunar Module Pilot Buzz Aldrin touched down on July 20, 1969, while Michael Collins orbited overhead in Columbia.',
    objectives: [
      'Perform a crewed lunar landing and safe return to Earth.',
      'Deploy passive seismic, laser-ranging, and solar-wind scientific experiments.',
      'Collect 21.55 kg of lunar basalt and regolith samples for laboratory analysis.',
    ],
    milestones: [
      'Jul 16, 1969: Liftoff from Kennedy Space Center Launch Complex 39A.',
      'Jul 20, 1969: Lunar Module Eagle lands at Tranquility Base.',
      'Jul 21, 1969: Ascent stage rendezvous with Command Module Columbia.',
      'Jul 24, 1969: Safe splashdown in the Pacific Ocean.',
    ],
    highlights: [
      { label: 'Crew', value: 'Armstrong, Aldrin, Collins' },
      { label: 'Surface EVA', value: '2h 31m 40s' },
      { label: 'Samples Returned', value: '21.55 kg' },
    ],
  },
  {
    id: 'voyager',
    name: 'Voyager 1 & 2',
    agency: 'NASA / JPL',
    launchDate: 'Aug & Sep 1977',
    status: 'Active',
    destination: 'Outer Planets & Interstellar Space',
    launchVehicle: 'Titan IIIE / Centaur',
    imageUrl: '/src/assets/images/hero_deep_cosmos_1796645509218.jpg',
    accentGradient: 'from-indigo-950 via-violet-950 to-slate-900',
    summary:
      'Taking advantage of a rare 176-year planetary alignment, Voyager 1 and 2 explored Jupiter and Saturn—with Voyager 2 continuing on to become the only spacecraft ever to visit Uranus and Neptune.',
    objectives: [
      'Conduct close-up reconnaissance of the outer giant planets and their moons.',
      'Study the boundary of the Sun’s heliosphere and enter interstellar space.',
      'Carry the Golden Record across the Milky Way.',
    ],
    milestones: [
      '1979–1981: Jupiter and Saturn encounters; discovered active volcanoes on Io.',
      '1986 & 1989: Voyager 2 flies past Uranus and Neptune.',
      '2012 & 2018: Voyager 1 and 2 cross the heliopause into interstellar space.',
    ],
    highlights: [
      { label: 'Voyager 1 Distance', value: '>24.5 billion km' },
      { label: 'Power Source', value: 'Plutonium-238 RTG' },
      { label: 'Golden Record', value: '55 Languages' },
    ],
  },
  {
    id: 'jwst',
    name: 'James Webb Space Telescope',
    agency: 'NASA / ESA / CSA',
    launchDate: 'December 25, 2021',
    status: 'Active',
    destination: 'Sun–Earth L2 Orbit (1.5M km)',
    launchVehicle: 'Ariane 5 ECA',
    imageUrl: '/src/assets/images/jwst_deep_space_1796645507429.jpg',
    accentGradient: 'from-amber-950 via-indigo-950 to-slate-900',
    summary:
      'The premier infrared space observatory of the 21st century. With a 6.5-meter segmented gold-coated beryllium mirror and five-layer Kapton sunshield, JWST observes the first galaxies formed after the Big Bang.',
    objectives: [
      'Detect infrared light from the earliest stars and galaxies (>13.4 billion years ago).',
      'Peer inside dense stellar nurseries to image star and protoplanetary disk formation.',
      'Perform transmission spectroscopy of exoplanet atmospheres for water, methane, and CO₂.',
    ],
    milestones: [
      'Dec 25, 2021: Precision Ariane 5 launch extending mission fuel life beyond 20 years.',
      'Jan 24, 2022: Arrives at Sun–Earth Lagrange Point L2 after 344 single-point deployments.',
      'Jul 12, 2022: First deep-field and exoplanet spectra released globally.',
    ],
    highlights: [
      { label: 'Primary Mirror', value: '6.5 m (18 hex segments)' },
      { label: 'Operating Temp', value: '-223 °C (50 K)' },
      { label: 'Spectrum', value: '0.6 – 28.5 μm Infrared' },
    ],
  },
  {
    id: 'chandrayaan',
    name: 'Chandrayaan Missions (1, 2 & 3)',
    agency: 'ISRO',
    launchDate: '2008 / 2019 / 2023',
    status: 'Active',
    destination: 'Moon & Lunar South Pole',
    launchVehicle: 'PSLV-XL & LVM3',
    imageUrl: '/src/assets/images/chandrayaan_lunar_orbit_1796645508384.jpg',
    accentGradient: 'from-blue-950 via-slate-900 to-indigo-950',
    summary:
      'India’s landmark lunar exploration trilogy: Chandrayaan-1 confirmed lunar water molecules, Chandrayaan-2’s high-resolution orbiter continues mapping the Moon, and Chandrayaan-3 achieved humanity’s first soft landing near the lunar south pole.',
    objectives: [
      'Map lunar mineral, elemental, and water-ice distribution from orbit (Chandrayaan-1 & 2).',
      'Demonstrate safe, autonomous soft landing and roving on rugged south polar terrain (Chandrayaan-3).',
      'Conduct in-situ thermal, seismic, and laser-induced elemental measurements at Shiv Shakti Point.',
    ],
    milestones: [
      'Oct 22, 2008: Chandrayaan-1 launches and confirms hydroxyl/water ice signatures.',
      'Jul 22, 2019: Chandrayaan-2 orbiter enters lunar orbit with 8 active instruments.',
      'Aug 23, 2023: Chandrayaan-3 Vikram lander & Pragyan rover touch down near 69.37° S.',
    ],
    highlights: [
      { label: 'Landing Site', value: '69.37° S (Shiv Shakti)' },
      { label: 'Global Milestone', value: '1st at Lunar South Pole' },
      { label: 'Chandrayaan-3 Cost', value: '~₹615 crore (~$75M)' },
    ],
  },
  {
    id: 'mangalyaan',
    name: 'Mangalyaan (Mars Orbiter Mission)',
    agency: 'ISRO',
    launchDate: 'November 5, 2013',
    status: 'Completed',
    destination: 'Mars Elliptical Orbit',
    launchVehicle: 'PSLV-XL C25',
    accentGradient: 'from-rose-950 via-slate-900 to-indigo-950',
    summary:
      'India’s historic first interplanetary mission. Designed as a technology demonstrator, MOM made ISRO the first space agency in Asia to reach Mars orbit and the first worldwide to succeed on a maiden attempt.',
    objectives: [
      'Master deep-space navigation, autonomy, and interplanetary trajectory insertion.',
      'Observe Martian surface morphology, mineralogy, and atmospheric escape processes.',
      'Search for trace methane signatures and image Phobos and Deimos.',
    ],
    milestones: [
      'Nov 5, 2013: Launches from Sriharikota aboard PSLV-C25.',
      'Sep 24, 2014: Successfully executes Mars Orbit Insertion burn.',
      '2014–2022: Operates for nearly 8 years—far exceeding its 6-month design life.',
    ],
    highlights: [
      { label: 'Mission Duration', value: '~8 years in Mars orbit' },
      { label: 'Mission Cost', value: '~₹450 crore (~$74M)' },
      { label: 'Record', value: '1st Asian Mars Orbiter' },
    ],
  },
  {
    id: 'aditya-l1',
    name: 'Aditya-L1',
    agency: 'ISRO',
    launchDate: 'September 2, 2023',
    status: 'Active',
    destination: 'Sun–Earth Lagrange Point L1',
    launchVehicle: 'PSLV-XL C57',
    accentGradient: 'from-amber-900 via-orange-950 to-slate-900',
    summary:
      'India’s first dedicated space-based solar observatory. Positioned continuously between Earth and the Sun at L1 (~1.5 million km away), it observes the solar photosphere, chromosphere, and corona without eclipses.',
    objectives: [
      'Investigate coronal heating, solar flares, and coronal mass ejections (CMEs).',
      'Monitor in-situ solar wind particles and magnetic fields affecting Earth’s space weather.',
      'Carry 7 indigenous payloads led by VELC (Visible Emission Line Coronagraph) and SUIT.',
    ],
    milestones: [
      'Sep 2, 2023: Launches from Satish Dhawan Space Centre.',
      'Jan 6, 2024: Enters halo orbit around Sun–Earth L1 point.',
      '2024 onward: Captures full-disk UV solar images and coronal dynamics.',
    ],
    highlights: [
      { label: 'Orbital Position', value: 'Sun–Earth L1 (1.5M km)' },
      { label: 'Payloads', value: '7 Scientific Instruments' },
      { label: 'Observation', value: '24/7 Uninterrupted Sun' },
    ],
  },
  {
    id: 'gaganyaan',
    name: 'Gaganyaan',
    agency: 'ISRO',
    launchDate: 'Upcoming Crew Program',
    status: 'In Development',
    destination: 'Low Earth Orbit (~400 km)',
    launchVehicle: 'Human-Rated LVM3 (HLVM3)',
    accentGradient: 'from-cyan-950 via-blue-950 to-slate-900',
    summary:
      'India’s maiden indigenous human spaceflight mission, engineered to launch a 3-member crew of Indian astronauts (Vyomnauts) into a 400 km circular orbit for a multi-day mission and recover them safely in Indian waters.',
    objectives: [
      'Validate human-rated HLVM3 rocket, Environmental Control & Life Support System (ECLSS), and Crew Escape System.',
      'Execute uncrewed orbital qualification flights including humanoid robot Vyommitra.',
      'Establish India as the fourth nation with independent human spaceflight capability.',
    ],
    milestones: [
      'Oct 21, 2023: Successful TV-D1 In-Flight Crew Escape System abort demonstration.',
      'Feb 2024: Four Indian Air Force astronaut-designates unveiled for crew training.',
      'Upcoming: Uncrewed orbital test flights ahead of India’s first crewed orbital flight.',
    ],
    highlights: [
      { label: 'Target Orbit', value: '400 km LEO' },
      { label: 'Crew Capacity', value: 'Up to 3 Astronauts' },
      { label: 'Test Avatar', value: 'Vyommitra Humanoid' },
    ],
  },
];
