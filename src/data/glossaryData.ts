export interface GlossaryTerm {
  term: string;
  category: 'Astrophysics' | 'Solar System' | 'Spaceflight' | 'Observational';
  definition: string;
}

export const SPACE_GLOSSARY: GlossaryTerm[] = [
  {
    term: 'Accretion Disk',
    category: 'Astrophysics',
    definition:
      'A rotating flattened disk of gas, plasma, and dust spiraling inward toward a massive central object such as a young star, white dwarf, or black hole.',
  },
  {
    term: 'Aerobraking',
    category: 'Spaceflight',
    definition:
      'A maneuver that uses controlled friction in a planet’s upper atmosphere to lower and circularize a spacecraft’s orbit while conserving propellant.',
  },
  {
    term: 'Aphelion & Perihelion',
    category: 'Solar System',
    definition:
      'Aphelion is the farthest point in an object’s elliptical orbit around the Sun; perihelion is the closest point.',
  },
  {
    term: 'Astronomical Unit (AU)',
    category: 'Observational',
    definition:
      'The standard unit of Solar System distance, defined as 149,597,870.7 kilometers—roughly the average Earth–Sun separation.',
  },
  {
    term: 'Barycenter',
    category: 'Astrophysics',
    definition:
      'The common center of mass around which two or more gravitationally bound bodies (such as a planet and moon, or binary stars) orbit.',
  },
  {
    term: 'Black Hole',
    category: 'Astrophysics',
    definition:
      'A region of spacetime compressed so densely that gravity prevents even light from escaping beyond its event horizon.',
  },
  {
    term: 'Corona',
    category: 'Solar System',
    definition:
      'The tenuous, superheated outermost atmosphere of the Sun or another star, extending millions of kilometers into space and visible during total solar eclipses.',
  },
  {
    term: 'Cosmic Microwave Background (CMB)',
    category: 'Astrophysics',
    definition:
      'Faint 2.725 K thermal radiation filling the universe—the oldest light detectable, emitted ~380,000 years after the Big Bang.',
  },
  {
    term: 'Cryogenic Propellant',
    category: 'Spaceflight',
    definition:
      'Rocket fuel and oxidizer liquefied at ultra-low temperatures, such as liquid hydrogen (-253 °C) and liquid oxygen (-183 °C), delivering high efficiency.',
  },
  {
    term: 'Dark Energy',
    category: 'Astrophysics',
    definition:
      'A poorly understood energy component making up ~68% of the universe that drives the accelerating expansion of space.',
  },
  {
    term: 'Dark Matter',
    category: 'Astrophysics',
    definition:
      'Non-luminous matter that neither emits nor absorbs light yet exerts measurable gravitational pull on galaxies and cosmic structures.',
  },
  {
    term: 'Delta-v (Δv)',
    category: 'Spaceflight',
    definition:
      'Literally "change in velocity"—the fundamental budget measuring how much velocity change a spacecraft can achieve to enter orbit or change trajectories.',
  },
  {
    term: 'Dwarf Planet',
    category: 'Solar System',
    definition:
      'A celestial body orbiting the Sun with enough mass to be nearly spherical, but which has not cleared neighboring debris from its orbital zone (e.g., Pluto, Ceres, Eris).',
  },
  {
    term: 'Escape Velocity',
    category: 'Spaceflight',
    definition:
      'The minimum unpowered speed required to break free from a celestial body’s gravitational field (11.186 km/s from Earth’s surface).',
  },
  {
    term: 'Event Horizon',
    category: 'Astrophysics',
    definition:
      'The boundary around a black hole beyond which escape velocity exceeds the speed of light and no signal can reach the outside universe.',
  },
  {
    term: 'Exoplanet',
    category: 'Observational',
    definition:
      'Any planet orbiting a star outside our Solar System.',
  },
  {
    term: 'Geostationary Orbit (GEO)',
    category: 'Spaceflight',
    definition:
      'A circular equatorial orbit at 35,786 km altitude where a satellite matches Earth’s 24-hour rotation and appears stationary above one point.',
  },
  {
    term: 'Gravitational Lensing',
    category: 'Astrophysics',
    definition:
      'Bending and magnification of light from a distant galaxy or quasar as it passes through the curved spacetime around a massive foreground galaxy or black hole.',
  },
  {
    term: 'Gravity Assist',
    category: 'Spaceflight',
    definition:
      'Using a planet’s gravitational field and orbital momentum to accelerate, slow, or bend a spacecraft’s path without burning propellant.',
  },
  {
    term: 'Habitable Zone',
    category: 'Observational',
    definition:
      'The orbital range around a star where temperatures allow liquid water to remain stable on a rocky planet’s surface.',
  },
  {
    term: 'Heliopause',
    category: 'Solar System',
    definition:
      'The outer boundary of the Sun’s heliosphere where solar wind pressure is balanced by the surrounding interstellar medium.',
  },
  {
    term: 'In-Situ Resource Utilization (ISRU)',
    category: 'Spaceflight',
    definition:
      'Harvesting local planetary materials—such as lunar polar ice or Martian CO₂—to produce oxygen, water, and rocket propellant in space.',
  },
  {
    term: 'Kármán Line',
    category: 'Spaceflight',
    definition:
      'The 100-kilometer altitude threshold widely accepted as the boundary between Earth’s atmosphere and outer space.',
  },
  {
    term: 'Kuiper Belt',
    category: 'Solar System',
    definition:
      'A vast icy belt of dwarf planets, comets, and primitive remnants extending beyond Neptune from 30 to 50 AU.',
  },
  {
    term: 'Lagrange Points',
    category: 'Spaceflight',
    definition:
      'Five stable or quasi-stable orbital locations (L1–L5) in a two-body system where gravitational and centripetal forces balance, allowing spacecraft to hold position efficiently.',
  },
  {
    term: 'Light-Year',
    category: 'Observational',
    definition:
      'The distance light travels in vacuum during one Julian year: approximately 9.461 trillion kilometers.',
  },
  {
    term: 'Low Earth Orbit (LEO)',
    category: 'Spaceflight',
    definition:
      'Orbits between ~160 km and 2,000 km altitude, home to the International Space Station, Hubble, and most Earth-observation satellites.',
  },
  {
    term: 'Magnetosphere',
    category: 'Solar System',
    definition:
      'The magnetic cavity around a planet (like Earth or Jupiter) that deflects charged solar wind particles.',
  },
  {
    term: 'Main Sequence',
    category: 'Astrophysics',
    definition:
      'The stable prime phase of a star’s life during which it fuses hydrogen into helium in its core.',
  },
  {
    term: 'Nebula',
    category: 'Astrophysics',
    definition:
      'A vast interstellar cloud of gas and dust—either a stellar nursery forming new stars or glowing shells cast off by dying stars.',
  },
  {
    term: 'Neutron Star',
    category: 'Astrophysics',
    definition:
      'An extraordinarily dense collapsed stellar core composed mostly of neutrons, packing over a Sun’s mass into a ~20 km sphere.',
  },
  {
    term: 'Oort Cloud',
    category: 'Solar System',
    definition:
      'A distant spherical shell of icy bodies surrounding the outer Solar System between ~2,000 and 100,000 AU, the reservoir of long-period comets.',
  },
  {
    term: 'Parallax',
    category: 'Observational',
    definition:
      'The apparent shift in a nearby star’s position against distant background stars as Earth orbits the Sun, used to measure stellar distances.',
  },
  {
    term: 'Parsec',
    category: 'Observational',
    definition:
      'An astronomical distance unit equal to 3.26 light-years (the distance at which 1 AU subtends an angle of one arcsecond).',
  },
  {
    term: 'Payload',
    category: 'Spaceflight',
    definition:
      'The cargo carried by a launch vehicle—such as satellites, scientific instruments, spacecraft, or crew capsules.',
  },
  {
    term: 'Pulsar',
    category: 'Astrophysics',
    definition:
      'A rapidly rotating magnetized neutron star emitting sweeping electromagnetic beams that register as precise periodic pulses.',
  },
  {
    term: 'Quasar',
    category: 'Astrophysics',
    definition:
      'An ultra-luminous active galactic core powered by matter spiraling into a supermassive black hole.',
  },
  {
    term: 'Redshift',
    category: 'Observational',
    definition:
      'The stretching of light toward longer, redder wavelengths caused by cosmic expansion or relative receding motion.',
  },
  {
    term: 'Retrograde Motion',
    category: 'Solar System',
    definition:
      'Rotation or orbital motion opposite the usual counterclockwise direction (viewed from above the Sun’s north pole), exhibited by Venus and Triton.',
  },
  {
    term: 'RTG (Radioisotope Thermoelectric Generator)',
    category: 'Spaceflight',
    definition:
      'A solid-state nuclear battery converting heat from Plutonium-238 decay into electricity for deep-space probes.',
  },
  {
    term: 'Solar Wind',
    category: 'Solar System',
    definition:
      'A continuous stream of charged electrons and protons flowing outward from the Sun’s corona at 300–800 km/s.',
  },
  {
    term: 'Specific Impulse (Isp)',
    category: 'Spaceflight',
    definition:
      'A measure of rocket propulsion efficiency expressed in seconds—higher Isp means more thrust per kilogram of propellant.',
  },
  {
    term: 'Spectroscopy',
    category: 'Observational',
    definition:
      'Splitting light into component wavelengths to identify the chemical composition, temperature, and velocity of stars, nebulae, and exoplanet atmospheres.',
  },
  {
    term: 'Supernova',
    category: 'Astrophysics',
    definition:
      'A catastrophic stellar explosion marking the death of a massive star or an unstable white dwarf, dispersing heavy elements across space.',
  },
  {
    term: 'Tidal Locking',
    category: 'Solar System',
    definition:
      'Gravitational synchronization where a body’s rotation period equals its orbital period, causing the same hemisphere to always face its partner (like Earth’s Moon).',
  },
];
