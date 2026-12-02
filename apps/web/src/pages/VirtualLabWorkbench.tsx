import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useSearch } from "wouter";
import { useSettings } from "../lib/settings";

export const packs = {
  1: "/virtual-lab-files/sharpstudy-10-virtual-labs.html",
  2: "/virtual-lab-files/sharpstudy-virtual-lab-pack2.html",
  3: "/virtual-lab-files/sharpstudy-virtual-lab-pack3.html",
  4: "/virtual-lab-files/sharpstudy-virtual-lab-pack4.html",
  maths: "/virtual-lab-files/sharpstudy-math-lab-12.html",
  senior: "/virtual-lab-files/sharpstudy-senior-lab-10-12.html",
  senior2: "/virtual-lab-files/sharpstudy-senior-lab-pack2.html",
  arena: "/virtual-lab-files/sharpstudy-2player-arena-12.html",
  discovery: "/virtual-lab-files/sharpstudy-discovery-labs.html",
  engineering: "/virtual-lab-files/sharpstudy-engineering-labs.html",
  juniorGaming: "/virtual-lab-files/sharpstudy-grades-3-9-gaming-lab-21.html",
  seniorGaming: "/virtual-lab-files/sharpstudy-senior-gaming-lab-20.html",
};

export const labSubjects = [
  { id: "physics", name: "Physics", icon: "⚡", description: "Explore motion, light and electricity" },
  { id: "chemistry", name: "Chemistry", icon: "⚗️", description: "Investigate matter and reactions" },
  { id: "biology", name: "Biology", icon: "🌱", description: "Discover living systems" },
  { id: "maths", name: "Maths", icon: "📐", description: "Play with numbers, shapes and graphs" },
  { id: "engineering", name: "Engineering", icon: "⚙️", description: "Design bridges, robots, wings, grids and control systems" },
] as const;
export const mathsTopics = [
  { id: "numbers", name: "Numbers and fractions" },
  { id: "geometry", name: "Geometry and angles" },
  { id: "algebra", name: "Algebra and graphs" },
  { id: "data", name: "Data and statistics" },
  { id: "trig3d", name: "Trigonometry, probability and 3D" },
] as const;
type Subject = typeof labSubjects[number]["id"];
type MathsTopic = typeof mathsTopics[number]["id"];
type SeniorPack = "senior" | "senior2";
type ModernPack = "juniorGaming" | "seniorGaming" | "discovery" | "engineering";
export const allPacks = Object.keys(packs) as Array<keyof typeof packs>;
export type LabBoard = "CBSE" | "TNMATRIC";
type Entry = { id: string; simulation: string; title: string; icon?: string; boards?: readonly LabBoard[]; grades?: readonly number[] } & (
  { subject: "maths"; pack: ModernPack; topic: MathsTopic; grades: readonly number[] } |
  { subject: Exclude<Subject, "maths">; pack: ModernPack; topic?: never; grades: readonly number[] } |
  { subject: "maths"; pack: "maths"; topic: MathsTopic } |
  { subject: "maths"; pack: "arena"; topic: MathsTopic } |
  { subject: Exclude<Subject, "maths">; pack: "arena"; topic?: never } |
  { subject: Exclude<Subject, "maths">; pack: 1 | 2 | 3 | 4; topic?: never } |
  { subject: Exclude<Subject, "maths">; pack: SeniorPack; topic?: never; grades: readonly number[] }
);
export function packLabel(pack: keyof typeof packs) {
  if (pack === "discovery") return "Discovery Labs";
  if (pack === "engineering") return "Engineering Labs";
  if (pack === "maths") return "Maths Playground";
  if (pack === "arena") return "2-Player Arena";
  if (pack === "juniorGaming") return "Interactive Labs (Classes 3–9)";
  if (pack === "seniorGaming") return "Senior Interactive Labs (Classes 11–12)";
  if (pack === "senior" || pack === "senior2") return `Senior Pack ${pack === "senior" ? 1 : 2}`;
  return `Science Pack ${pack}`;
}
export const workbenches: Entry[] = [
  {"id":"eng-bridge-truss","simulation":"bridge","title":"Truss & Suspension Bridge Structural Lab","icon":"🌉","subject":"engineering","pack":"engineering","grades":[7,8,9,10,11,12]},
  {"id":"eng-robotic-arm","simulation":"robot","title":"2-Link Robotic Arm & Inverse Kinematics","icon":"🤖","subject":"engineering","pack":"engineering","grades":[8,9,10,11,12]},
  {"id":"eng-airfoil-tunnel","simulation":"airfoil","title":"Airfoil Wing Lift & Wind Tunnel","icon":"✈️","subject":"engineering","pack":"engineering","grades":[8,9,10,11,12]},
  {"id":"eng-smart-microgrid","simulation":"microgrid","title":"Smart Renewable Microgrid Load Balancer","icon":"⚡","subject":"engineering","pack":"engineering","grades":[7,8,9,10,11,12]},
  {"id":"eng-pid-controller","simulation":"pid","title":"PID Feedback Control & Cruise Tuner","icon":"🎛️","subject":"engineering","pack":"engineering","grades":[9,10,11,12]},
  {"id":"discovery-transit","simulation":"transit","title":"Find an Exoplanet","icon":"✦","subject":"physics","pack":"discovery","grades":[8,9,10]},
  {"id":"discovery-seismograph","simulation":"seismograph","title":"Read a Seismogram","icon":"≋","subject":"physics","pack":"discovery","grades":[7,8,9]},
  {"id":"discovery-bridge-load","simulation":"bridge-load","title":"Balance a Bridge Load","icon":"⌁","subject":"physics","pack":"discovery","grades":[7,8,9]},
  {"id":"discovery-solar-tilt","simulation":"solar-tilt","title":"Aim a Solar Panel","icon":"☀","subject":"physics","pack":"discovery","grades":[6,7,8]},
  {"id":"discovery-storm-runoff","simulation":"storm-runoff","title":"Design for Stormwater","icon":"◈","subject":"physics","pack":"discovery","grades":[5,6,7]},
  {"id":"discovery-survey-bias","simulation":"survey-bias","title":"Catch a Biased Survey","icon":"▦","subject":"maths","pack":"discovery","grades":[7,8,9],"topic":"data"},
  {"id": "junior-gaming-seed", "simulation": "seed", "title": "Seed Germination & Plant Needs", "subject": "biology", "pack": "juniorGaming", "grades": [3], "icon": "🌱"},
  {"id": "junior-gaming-clock", "simulation": "clock", "title": "Clock Master & Time Travel", "subject": "maths", "pack": "juniorGaming", "grades": [3], "icon": "⏰", "topic": "numbers"},
  {"id": "junior-gaming-thali", "simulation": "thali", "title": "Balanced Thali & Food Groups", "subject": "biology", "pack": "juniorGaming", "grades": [3], "icon": "🍎"},
  {"id": "junior-gaming-states", "simulation": "states", "title": "States of Water & Matter Changer", "subject": "chemistry", "pack": "juniorGaming", "grades": [4], "icon": "💧"},
  {"id": "junior-gaming-pizza", "simulation": "pizza", "title": "Fraction Pizza Chef", "subject": "maths", "pack": "juniorGaming", "grades": [4], "icon": "🍕", "topic": "numbers"},
  {"id": "junior-gaming-teeth", "simulation": "teeth", "title": "Teeth Explorer & Cavity Defender", "subject": "biology", "pack": "juniorGaming", "grades": [4], "icon": "🦷"},
  {"id": "junior-gaming-lever", "simulation": "lever", "title": "Simple Machines: Lever Crane", "subject": "physics", "pack": "juniorGaming", "grades": [5], "icon": "⚖️"},
  {"id": "junior-gaming-angle", "simulation": "angle", "title": "Angle Archer Arena", "subject": "maths", "pack": "juniorGaming", "grades": [5], "icon": "📐", "topic": "geometry"},
  {"id": "junior-gaming-seasons", "simulation": "seasons", "title": "Earth's Tilt & Seasons Orbit", "subject": "physics", "pack": "juniorGaming", "grades": [5], "icon": "🌍"},
  {"id": "junior-gaming-magnet", "simulation": "magnet", "title": "Magnet Poles & Compass Navigator", "subject": "physics", "pack": "juniorGaming", "grades": [6], "icon": "🧲"},
  {"id": "junior-gaming-circuit", "simulation": "circuit", "title": "Torch Circuit & Conductors Lab", "subject": "physics", "pack": "juniorGaming", "grades": [6], "icon": "💡"},
  {"id": "junior-gaming-area", "simulation": "area", "title": "Area & Perimeter Garden Architect", "subject": "maths", "pack": "juniorGaming", "grades": [6], "icon": "📏", "topic": "geometry"},
  {"id": "junior-gaming-indicators", "simulation": "indicators", "title": "Natural Indicators Lab", "subject": "chemistry", "pack": "juniorGaming", "grades": [7], "icon": "🧪"},
  {"id": "junior-gaming-heat", "simulation": "heat", "title": "Heat Transfer Arena", "subject": "physics", "pack": "juniorGaming", "grades": [7], "icon": "🔥"},
  {"id": "junior-gaming-triangle", "simulation": "triangle", "title": "Triangle Angle-Sum Proof", "subject": "maths", "pack": "juniorGaming", "grades": [7], "icon": "🔺", "topic": "geometry"},
  {"id": "junior-gaming-pressure", "simulation": "pressure", "title": "Pressure, Force & Area Lab", "subject": "physics", "pack": "juniorGaming", "grades": [8], "icon": "🌊"},
  {"id": "junior-gaming-sound", "simulation": "sound", "title": "Sound Waves: Pitch & Loudness", "subject": "physics", "pack": "juniorGaming", "grades": [8], "icon": "🎵"},
  {"id": "junior-gaming-microbe", "simulation": "microbe", "title": "Microorganism Friend or Foe Lab", "subject": "biology", "pack": "juniorGaming", "grades": [8], "icon": "🔬"},
  {"id": "junior-gaming-newton", "simulation": "newton", "title": "Newton's 2nd Law & Rocket Thrust", "subject": "physics", "pack": "juniorGaming", "grades": [9], "icon": "🚀"},
  {"id": "junior-gaming-bohr", "simulation": "bohr", "title": "Bohr Atom & Valency Builder", "subject": "chemistry", "pack": "juniorGaming", "grades": [9], "icon": "⚛️"},
  {"id": "junior-gaming-osmosis", "simulation": "osmosis", "title": "Osmosis & Cell Turgidity Microscope", "subject": "biology", "pack": "juniorGaming", "grades": [9], "icon": "🌿"},
  {"id": "senior-gaming-lcr", "simulation": "lcr", "title": "LCR Series Resonance & AC Circuit", "subject": "physics", "pack": "seniorGaming", "grades": [12], "icon": "📡"},
  {"id": "senior-gaming-cyclotron", "simulation": "cyclotron", "title": "Cyclotron Particle Accelerator", "subject": "physics", "pack": "seniorGaming", "grades": [12], "icon": "🌀"},
  {"id": "senior-gaming-optics", "simulation": "optics", "title": "Compound Microscope & Telescope Optics", "subject": "physics", "pack": "seniorGaming", "grades": [12], "icon": "🔭"},
  {"id": "senior-gaming-rutherford", "simulation": "rutherford", "title": "Rutherford Gold Foil & Bohr Hydrogen Spectrum", "subject": "physics", "pack": "seniorGaming", "grades": [12], "icon": "⚛️"},
  {"id": "senior-gaming-escape", "simulation": "escape", "title": "Escape Velocity & Satellite Orbits", "subject": "physics", "pack": "seniorGaming", "grades": [11], "icon": "🚀"},
  {"id": "senior-gaming-doppler", "simulation": "doppler", "title": "Doppler Effect & Sonic Boom", "subject": "physics", "pack": "seniorGaming", "grades": [11], "icon": "✈️"},
  {"id": "senior-gaming-logic", "simulation": "logic", "title": "Logic Gates Cyber-Vault", "subject": "physics", "pack": "seniorGaming", "grades": [12], "icon": "🔐"},
  {"id": "senior-gaming-vsepr", "simulation": "vsepr", "title": "VSEPR 3D Molecular Geometry", "subject": "chemistry", "pack": "seniorGaming", "grades": [11], "icon": "💠"},
  {"id": "senior-gaming-buffer", "simulation": "buffer", "title": "Buffer Solution & pH Defender", "subject": "chemistry", "pack": "seniorGaming", "grades": [11, 12], "icon": "🛡️"},
  {"id": "senior-gaming-electroplating", "simulation": "electroplating", "title": "Electroplating & Faraday's Laws", "subject": "chemistry", "pack": "seniorGaming", "grades": [12], "icon": "🔑"},
  {"id": "senior-gaming-maxwell", "simulation": "maxwell", "title": "Maxwell-Boltzmann & Catalyst Arena", "subject": "chemistry", "pack": "seniorGaming", "grades": [12], "icon": "📈"},
  {"id": "senior-gaming-lattice", "simulation": "lattice", "title": "Crystal Lattice 3D Unit Cell", "subject": "chemistry", "pack": "seniorGaming", "grades": [12], "icon": "🧊"},
  {"id": "senior-gaming-sn1sn2", "simulation": "sn1sn2", "title": "SN1 vs SN2 Reaction Mechanism", "subject": "chemistry", "pack": "seniorGaming", "grades": [12], "icon": "☂️"},
  {"id": "senior-gaming-carnot", "simulation": "carnot", "title": "Carnot Heat Engine & P-V Cycle", "subject": "chemistry", "pack": "seniorGaming", "grades": [11], "icon": "⚙️"},
  {"id": "senior-gaming-dogma", "simulation": "dogma", "title": "Central Dogma: Transcription & Translation", "subject": "biology", "pack": "seniorGaming", "grades": [12], "icon": "🧬"},
  {"id": "senior-gaming-action", "simulation": "action", "title": "Action Potential & Nerve Impulse", "subject": "biology", "pack": "seniorGaming", "grades": [11], "icon": "⚡"},
  {"id": "senior-gaming-pcr", "simulation": "pcr", "title": "PCR Thermal Cycler (DNA Amplification)", "subject": "biology", "pack": "seniorGaming", "grades": [12], "icon": "🧫"},
  {"id": "senior-gaming-cardiac", "simulation": "cardiac", "title": "Cardiac Cycle & Live ECG Monitor", "subject": "biology", "pack": "seniorGaming", "grades": [11], "icon": "❤️"},
  {"id": "senior-gaming-lightrxn", "simulation": "lightrxn", "title": "Photosynthesis Light Reaction & ATP Synthase", "subject": "biology", "pack": "seniorGaming", "grades": [11], "icon": "⚡"},
  {"id": "senior-gaming-lacoperon", "simulation": "lacoperon", "title": "Lac Operon Gene Switch (Jacob & Monod)", "subject": "biology", "pack": "seniorGaming", "grades": [12], "icon": "🎛️"},
  { id: "transformer", simulation: "transformer", title: "Transformer Playground", subject: "physics", pack: 1, grades: [10, 12], boards: ["CBSE", "TNMATRIC"] },
  { id: "ohms-law", simulation: "ohms", title: "Ohm’s Law and Circuit Builder", subject: "physics", pack: 1, grades: [10, 12], boards: ["CBSE", "TNMATRIC"] },
  { id: "convex-lens", simulation: "optics", title: "Ray Optics with a Convex Lens", subject: "physics", pack: 1, grades: [10, 12], boards: ["CBSE", "TNMATRIC"] },
  { id: "pendulum", simulation: "pendulum", title: "Simple Pendulum and Gravity", subject: "physics", pack: 1, grades: [7, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "alkali-metals", simulation: "metals", title: "Alkali Metals and Water", subject: "chemistry", pack: 1, grades: [8, 10, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "indicator", simulation: "ph", title: "Colour and pH / Acid–Base Titration", subject: "chemistry", pack: 1, grades: [7, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "states-of-matter", simulation: "states", title: "States of Matter and Molecular Motion", subject: "chemistry", pack: 1, grades: [6, 9], boards: ["CBSE", "TNMATRIC"] },
  { id: "photosynthesis", simulation: "photosynthesis", title: "Photosynthesis and Oxygen", subject: "biology", pack: 1, grades: [7, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "heart", simulation: "heart", title: "Human Heart and Blood Flow", subject: "biology", pack: 1, grades: [7, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "cell-explorer", simulation: "cell", title: "Plant and Animal Cell Explorer", subject: "biology", pack: 1, grades: [8, 9], boards: ["CBSE", "TNMATRIC"] },
  { id: "electromagnet", simulation: "electromagnet", title: "Electromagnet and Magnetic Field", subject: "physics", pack: 2, grades: [7, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "prism", simulation: "prism", title: "Prism and Light Dispersion", subject: "physics", pack: 2, grades: [10, 12], boards: ["CBSE", "TNMATRIC"] },
  { id: "sound", simulation: "sound", title: "Sound Waves, Pitch and Loudness", subject: "physics", pack: 2, grades: [8, 9, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "newton", simulation: "newton", title: "Newton’s Laws and Motion", subject: "physics", pack: 2, grades: [9, 10, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "electrolysis", simulation: "electrolysis", title: "Electrolysis of Water", subject: "chemistry", pack: 2, grades: [8, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "atom", simulation: "atom", title: "Atom Builder and Bohr Model", subject: "chemistry", pack: 2, grades: [9, 10, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "displacement", simulation: "displacement", title: "Metal Reactivity and Displacement", subject: "chemistry", pack: 2, grades: [8, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "lungs", simulation: "lungs", title: "Human Lungs and Breathing", subject: "biology", pack: 2, grades: [7, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "digestion", simulation: "digestion", title: "Human Digestive System", subject: "biology", pack: 2, grades: [7, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "osmosis", simulation: "osmosis", title: "Osmosis and Plant Turgidity", subject: "biology", pack: 2, grades: [9, 10, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "buoyancy", simulation: "buoyancy", title: "Buoyancy and Archimedes’ Principle", subject: "physics", pack: 3, grades: [9, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "eclipse", simulation: "eclipse", title: "Solar System Orbits and Eclipses", subject: "physics", pack: 3, grades: [6, 8], boards: ["CBSE", "TNMATRIC"] },
  { id: "projectile", simulation: "projectile", title: "Projectile Motion and Gravity", subject: "physics", pack: 3, grades: [9, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "circuits", simulation: "circuits", title: "Series and Parallel Circuits", subject: "physics", pack: 3, grades: [7, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "kinetics", simulation: "kinetics", title: "Reaction Rate and Catalyst Energy", subject: "chemistry", pack: 3, grades: [10, 12], boards: ["CBSE", "TNMATRIC"] },
  { id: "distillation", simulation: "distillation", title: "Distillation and Mixture Separation", subject: "chemistry", pack: 3, grades: [6, 9], boards: ["CBSE", "TNMATRIC"] },
  { id: "bonding", simulation: "bonding", title: "Ionic and Covalent Bonding", subject: "chemistry", pack: 3, grades: [10, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "reflex", simulation: "reflex", title: "Reflex Arc and Neuron Impulses", subject: "biology", pack: 3, grades: [10, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "dna", simulation: "dna", title: "DNA Double Helix and Base Pairing", subject: "biology", pack: 3, grades: [10, 12], boards: ["CBSE", "TNMATRIC"] },
  { id: "pollination", simulation: "pollination", title: "Flower Pollination and Fertilisation", subject: "biology", pack: 3, grades: [7, 10, 12], boards: ["CBSE", "TNMATRIC"] },
  { id: "roller-coaster-energy", simulation: "coaster", title: "Roller Coaster Energy", subject: "physics", pack: 4, grades: [9, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "seesaw-torque", simulation: "lever", title: "Seesaw Lever and Torque", subject: "physics", pack: 4, grades: [6, 10, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "static-electricity", simulation: "static", title: "Static Electricity and Lightning", subject: "physics", pack: 4, grades: [8, 12], boards: ["CBSE", "TNMATRIC"] },
  { id: "heat-transfer", simulation: "heat", title: "Heat Transfer", subject: "physics", pack: 4, grades: [7, 9, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "flame-test", simulation: "flame", title: "Flame Test Fireworks", subject: "chemistry", pack: 4, grades: [10, 11, 12], boards: ["CBSE", "TNMATRIC"] },
  { id: "fire-triangle", simulation: "fire", title: "Fire Triangle and Extinguishers", subject: "chemistry", pack: 4, grades: [8], boards: ["CBSE", "TNMATRIC"] },
  { id: "crystal-growing", simulation: "crystal", title: "Crystal Growing and Solubility", subject: "chemistry", pack: 4, grades: [7, 9], boards: ["CBSE", "TNMATRIC"] },
  { id: "gas-laws", simulation: "gaslaw", title: "Gas Laws Syringe and Balloon", subject: "chemistry", pack: 4, grades: [9, 10, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "vision-corrector", simulation: "eye", title: "Human Eye and Vision Corrector", subject: "biology", pack: 4, grades: [8, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "water-cycle", simulation: "watercycle", title: "Water Cycle and Cloud Maker", subject: "biology", pack: 4, grades: [6, 7], boards: ["CBSE", "TNMATRIC"] },
  { id: "food-web", simulation: "foodweb", title: "Ecosystem and Food Web Balance", subject: "biology", pack: 4, grades: [7, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "immune-system", simulation: "immune", title: "Immune System Defender", subject: "biology", pack: 4, grades: [8, 12], boards: ["CBSE", "TNMATRIC"] },
  { id: "fraction-pizza", simulation: "pizza", title: "Fraction Pizza Chef", subject: "maths", pack: "maths", topic: "numbers", grades: [4, 5, 6], boards: ["CBSE", "TNMATRIC"] },
  { id: "integer-frog", simulation: "frog", title: "Number Line Frog Jump", subject: "maths", pack: "maths", topic: "numbers", grades: [6, 7], boards: ["CBSE", "TNMATRIC"] },
  { id: "prime-factor", simulation: "prime", title: "Prime Factor Rocket Blaster", subject: "maths", pack: "maths", topic: "numbers", grades: [5, 6, 7], boards: ["CBSE", "TNMATRIC"] },
  { id: "angle-archer", simulation: "archer", title: "Angle Archer and Protractor Arena", subject: "maths", pack: "maths", topic: "geometry", grades: [5, 6, 7], boards: ["CBSE", "TNMATRIC"] },
  { id: "pythagoras", simulation: "pythagoras", title: "Pythagoras Square Builder", subject: "maths", pack: "maths", topic: "geometry", grades: [7, 8, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "circle-pi", simulation: "circlepi", title: "Circle Pi Unroller and Area Slicer", subject: "maths", pack: "maths", topic: "geometry", grades: [7, 8, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "algebra-balance", simulation: "algebra", title: "Algebra Balance Scale Ninja", subject: "maths", pack: "maths", topic: "algebra", grades: [6, 7, 8], boards: ["CBSE", "TNMATRIC"] },
  { id: "coordinate-rescue", simulation: "coords", title: "Coordinate Plane Space Rescue", subject: "maths", pack: "maths", topic: "algebra", grades: [8, 9, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "linear-slope", simulation: "slope", title: "Linear Slope Roller Coaster", subject: "maths", pack: "maths", topic: "algebra", grades: [9, 10, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "trig-lighthouse", simulation: "trig", title: "Trigonometry Wave and Unit Circle", subject: "maths", pack: "maths", topic: "trig3d", grades: [10, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "probability-spinner", simulation: "prob", title: "Carnival Probability Spinner", subject: "maths", pack: "maths", topic: "trig3d", grades: [8, 9, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "volume-nets", simulation: "volume3d", title: "3D Volume and Net Folder Factory", subject: "maths", pack: "maths", topic: "trig3d", grades: [6, 7, 8, 9], boards: ["CBSE", "TNMATRIC"] },
  { id: "meter-bridge", simulation: "meterbridge", title: "Meter Bridge and Wheatstone Null Point", subject: "physics", pack: "senior", grades: [12] },
  { id: "pn-junction", simulation: "diode", title: "P–N Junction Diode", subject: "physics", pack: "senior", grades: [12] },
  { id: "photoelectric-effect", simulation: "photoelectric", title: "Photoelectric Effect", subject: "physics", pack: "senior", grades: [12] },
  { id: "resonance-column", simulation: "resonance", title: "Resonance Column and Speed of Sound", subject: "physics", pack: "senior", grades: [11] },
  { id: "galvanic-cell", simulation: "galvanic", title: "Daniell Cell and the Nernst Equation", subject: "chemistry", pack: "senior", grades: [12] },
  { id: "chemical-equilibrium", simulation: "equilibrium", title: "Chemical Equilibrium and Le Chatelier’s Principle", subject: "chemistry", pack: "senior", grades: [11] },
  { id: "salt-analysis", simulation: "saltanalysis", title: "Qualitative Salt Analysis", subject: "chemistry", pack: "senior", grades: [11, 12] },
  { id: "organic-functional-groups", simulation: "organic", title: "Organic Functional Group Tests", subject: "chemistry", pack: "senior", grades: [12] },
  { id: "mitosis", simulation: "mitosis", title: "Mitosis in Onion Root Tips", subject: "biology", pack: "senior", grades: [11, 12] },
  { id: "gel-electrophoresis", simulation: "electrophoresis", title: "DNA Gel Electrophoresis and Fingerprinting", subject: "biology", pack: "senior", grades: [12] },
  { id: "mendelian-genetics", simulation: "genetics", title: "Mendelian Genetics and Punnett Squares", subject: "biology", pack: "senior", grades: [12] },
  { id: "human-nephron", simulation: "nephron", title: "Human Nephron and Urine Formation", subject: "biology", pack: "senior", grades: [11] },
  { id: "potentiometer", simulation: "potentiometer", title: "Potentiometer and Comparing EMFs", subject: "physics", pack: "senior2", grades: [12] },
  { id: "screw-gauge", simulation: "screwgauge", title: "Screw Gauge Micrometer", subject: "physics", pack: "senior2", grades: [11, 12] },
  { id: "ac-generator", simulation: "acgen", title: "AC Generator and Fleming’s Right-Hand Rule", subject: "physics", pack: "senior2", grades: [10, 11, 12] },
  { id: "double-slit-interference", simulation: "ydse", title: "Young’s Double-Slit Interference", subject: "physics", pack: "senior2", grades: [12] },
  { id: "redox-titration", simulation: "titration", title: "Redox Titration", subject: "chemistry", pack: "senior2", grades: [12] },
  { id: "paper-chromatography", simulation: "chromatography", title: "Paper Chromatography", subject: "chemistry", pack: "senior2", grades: [11, 12] },
  { id: "colligative-properties", simulation: "colligative", title: "Colligative Properties", subject: "chemistry", pack: "senior2", grades: [12] },
  { id: "food-biomolecules", simulation: "biomolecules", title: "Food Biomolecules Tests", subject: "chemistry", pack: "senior2", grades: [10, 11, 12] },
  { id: "stomata-transpiration", simulation: "stomata", title: "Stomata and Transpiration", subject: "biology", pack: "senior2", grades: [10, 11, 12] },
  { id: "pollen-germination", simulation: "pollen", title: "Pollen Germination", subject: "biology", pack: "senior2", grades: [12] },
  { id: "salivary-amylase", simulation: "amylase", title: "Salivary Amylase and Starch", subject: "biology", pack: "senior2", grades: [12] },
  { id: "blood-group-testing", simulation: "bloodgroup", title: "ABO and Rh Blood Group Testing", subject: "biology", pack: "senior2", grades: [11, 12] },
  { id: "arena-tug-of-war", simulation: "tugofwar", title: "Tug-of-War Net Force Arena", subject: "physics", pack: "arena", grades: [8, 9], boards: ["CBSE", "TNMATRIC"] },
  { id: "arena-trajectory", simulation: "cannon", title: "Foam-Ball Trajectory Duel", subject: "physics", pack: "arena", grades: [9, 11], boards: ["CBSE", "TNMATRIC"] },
  { id: "arena-circuit", simulation: "circuit", title: "Circuit Voltage Race", subject: "physics", pack: "arena", grades: [7, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "arena-ph", simulation: "phduel", title: "pH Neutralisation Duel", subject: "chemistry", pack: "arena", grades: [7, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "arena-equations", simulation: "eqbalance", title: "Equation Balancer Speed Arena", subject: "chemistry", pack: "arena", grades: [9, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "arena-atom", simulation: "atomduel", title: "Atom Builder Bohr Duel", subject: "chemistry", pack: "arena", grades: [9, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "arena-immune", simulation: "immune", title: "Immune Defender vs. Virus Blitz", subject: "biology", pack: "arena", grades: [8, 12], boards: ["CBSE", "TNMATRIC"] },
  { id: "arena-oxygen", simulation: "heartbeat", title: "Heartbeat and Oxygen Relay Race", subject: "biology", pack: "arena", grades: [7, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "arena-photosynthesis", simulation: "photo", title: "Photosynthesis Sun and Water Grow-Off", subject: "biology", pack: "arena", grades: [7, 10], boards: ["CBSE", "TNMATRIC"] },
  { id: "arena-fractions", simulation: "pizza", title: "Fraction Pizza Showdown", subject: "maths", pack: "arena", topic: "numbers", grades: [4, 5, 6], boards: ["CBSE", "TNMATRIC"] },
  { id: "arena-angles", simulation: "laser", title: "Angle Laser Duel", subject: "maths", pack: "arena", topic: "geometry", grades: [5, 6, 7], boards: ["CBSE", "TNMATRIC"] },
  { id: "arena-algebra", simulation: "algebra", title: "Algebra Balance Scale Sprint", subject: "maths", pack: "arena", topic: "algebra", grades: [6, 7, 8], boards: ["CBSE", "TNMATRIC"] },
];

export function VirtualLabWorkbench({ entry, back }: { entry: Entry; back: string }) {
  const s = useSettings();
  const { mode } = s;
  const defaultBoard = String(s.get("virtualLab.defaultBoardMode") || "light");
  const audioOn = s.get("virtualLab.audio.enabled") !== false ? "1" : "0";
  const audioSpd = String(Number(s.get<number>("virtualLab.audio.defaultSpeed")) || 0.85);
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(980);
  const [, navigate] = useLocation();
  const query = useSearch();
  const params = new URLSearchParams(query);
  const subject = params.get("subject");
  const topic = params.get("topic");
  const grade = Number(params.get("grade"));
  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow || event.data?.source !== "sharpstudy-lab") return;
      if (event.data.briefingOpened === true && window.matchMedia("(max-width: 720px)").matches) {
        frame.current?.scrollIntoView({ block: "start" });
      }
      const measured = event.data.height;
      if (typeof measured === "number" && Number.isInteger(measured) && measured >= 300 && measured <= 5000) setHeight(measured);
      const target = workbenches.find(candidate => candidate.pack === entry.pack && candidate.simulation === event.data.lab);
      if (target && target.id !== entry.id) {
        const selected = new URLSearchParams();
        if (target.topic && event.data.topic === target.topic) selected.set("topic", target.topic);
        else if (event.data.subject === target.subject) selected.set("subject", target.subject);
        if (target.grades?.includes(grade)) selected.set("grade", String(grade));
        if (target.pack === "arena" || target.pack === "juniorGaming" || target.pack === "seniorGaming") selected.set("pack", "arena");
        navigate("/virtual-lab/" + target.id + (selected.size ? "?" + selected : ""));
      }
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [entry, grade, navigate]);
  const filter = entry.topic
    ? (topic === entry.topic ? "&topic=" + entry.topic : "")
    : (subject === entry.subject ? "&subject=" + entry.subject : "");
  const url = packs[entry.pack] + "?lab=" + entry.simulation + filter + "&theme=" + mode + "&board=" + defaultBoard + "&audio=" + audioOn + "&speed=" + audioSpd;
  return <section className="vl-workbench-page">
    <div className="vl-workbench-nav">
      <Link href={"/virtual-lab?subject=" + entry.subject + (entry.topic ? "&topic=" + entry.topic : "") + (entry.grades?.includes(grade) ? "&grade=" + grade : "") + ((entry.pack === "arena" || entry.pack === "juniorGaming" || entry.pack === "seniorGaming") ? "&pack=" + entry.pack : "")}>← {back}</Link>
      <a href={url} target="_blank" rel="noopener">Open workbench in a new tab ↗</a>
    </div>
    <h1 className="sr">{entry.title}</h1>
    <iframe ref={frame} title={entry.title + " workbench"} className="vl-workbench-frame" style={{ height }}
      src={url + "&embedded=1&v=20261201f"} referrerPolicy="no-referrer" />
    {(entry.id === "transformer" || entry.id === "indicator") &&
      <Link className="vl-compact-link" href={"/virtual-lab/" + entry.id + "?view=compact"}>Open compact lab view</Link>}
  </section>;
}
