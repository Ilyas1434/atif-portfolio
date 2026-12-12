// All site copy lives here. Edit text, rerun `node src/build.mjs`.
// f(slug, caption, alt?) = figure, v(slug, caption) = video, d(file, title, meta, thumb?) = document.
const f = (slug, cap, alt) => ({ slug, cap, alt: alt || cap });
const v = (slug, cap) => ({ video: slug, cap });
const d = (file, title, meta, thumb) => ({ file, title, meta, thumb });

export const person = {
  name: 'Atif Mohamed Vavanan',
  short: 'Atif',
  role: 'Aerospace Engineering student, UIUC',
  now: 'Structural Mechanics & Concepts Branch Intern, NASA Langley Research Center',
  availability: 'Looking for a Summer 2027 internship',
  email: 'atifmoh11@gmail.com',
  emailSchool: 'amoha226@illinois.edu',
  phone: '630-854-1240',
  phoneHref: '+16308541240',
  linkedin: 'https://www.linkedin.com/in/atifmv/',
  github: 'https://github.com/atifmoh11-commits',
  resume: 'assets/docs/Atif_Mohamed_Vavanan_Resume.pdf',
  location: 'Naperville, Illinois',
};

export const stats = [
  { n: '<1.4%', l: 'apogee error', d: 'My 6DOF simulator vs. real flight telemetry on a 13.6 kg rocket' },
  { n: '25+', l: 'custom interfaces', d: 'Designed, printed and test-fit for a lunar truss shelter at NASA Langley' },
  { n: '120+', l: 'part CubeSat', d: 'Siemens NX assembly I maintain and analyze in Simcenter NASTRAN' },
  { n: '3.85', l: 'GPA', d: 'Dean’s List ×2, Engineering Visionary Scholar' },
];

export const revisions = [
  { rev: 'A', date: 'Feb 2021', title: 'Ignition', text: 'Watched the Mars 2020 Perseverance rover land. Decided I wanted to build the machines that do that.' },
  { rev: 'B', date: '2021 – 2024', title: 'First hardware', text: 'High school in Naperville: an RC Mars rover, a 3D-printed F1 car, a first model rocket. Graduated summa cum laude.', href: 'archive/#early-builds' },
  { rev: 'C', date: 'Fall 2024', title: 'Illinois Aerospace', text: 'Started at UIUC and joined the Spaceshot high-power rocketry team in my first month.', href: 'work/spaceshot/' },
  { rev: 'D', date: 'Summer 2025', title: 'A rover, for real this time', text: 'Led mechanical design of a Mars rover concept through a NASA-style PDR at the L’SPACE Mission Concept Academy.', href: 'work/lspace-mars-rover/' },
  { rev: 'E', date: 'Spring 2026', title: 'Analysis meets flight', text: 'CubeSat FEM at LASSI, a Level 1 certification flight, and a 6DOF simulator that lands within 1.4% of real telemetry.', href: 'projects/6dof-flight-simulator/' },
  { rev: 'F', date: 'Fall 2026', title: 'NASA Langley', text: 'Turned space-telescope truss modules into a lunar shelter prototype and rebuilt the robot end effector that assembles it.', href: 'work/nasa-langley/' },
  { rev: 'G', date: 'Summer 2027', title: 'Open', text: 'Pending approval. Looking for a structures, mechanical design or integration internship.', href: '#contact', open: true },
];

export const skills = [
  { item: 'Siemens NX', kind: 'CAD', where: 'LASSI CubeSat, Spaceshot avionics, L’SPACE rover, MQ-9 model' },
  { item: 'Creo', kind: 'CAD', where: 'NASA Langley TriTruss shelter and end effector' },
  { item: 'SolidWorks + SolidCAM', kind: 'CAD / CAM', where: 'CNC flywheel. Certified SolidCAM Academic Associate' },
  { item: 'Simcenter NASTRAN', kind: 'FEA', where: 'CubeSat modal (SOL 103) and quasi-static analysis' },
  { item: 'ANSYS Mechanical', kind: 'FEA', where: 'Fin-can stress at Max Q, 363 kPa' },
  { item: 'Python', kind: 'Code', where: '6DOF simulator: NumPy, SciPy, PyVista, Pandas' },
  { item: 'OpenRocket / RASAero', kind: 'Flight sim', where: 'Stability, CG and ballast work on Stargazer 1.4, L1 rocket' },
  { item: 'CNC machining', kind: 'Fabrication', where: 'Haas 3-axis mill, 2.5D toolpaths, GD&T' },
  { item: '3D printing, laser cutting', kind: 'Fabrication', where: 'NASA interfaces, nose cones, fins' },
  { item: 'Soldering, wiring, AI&T', kind: 'Integration', where: '8 avionics bays, Arduino + XBee RF control link' },
];

export const honors = [
  'Dean’s List, Grainger College of Engineering (Spring 2025, Spring 2026)',
  'Engineering Visionary Scholar, merit scholarship (2025 – present)',
  'NAR Level 1 High-Power Rocketry Certification (Apr 2026)',
  'Certified SolidCAM Academic Associate (Mar 2026)',
  'AP Scholar with Distinction; summa cum laude, Metea Valley High School',
];

/* ---------- Case studies ---------- */
export const pages = [
  {
    sheet: '02', kind: 'work', slug: 'work/nasa-langley', nav: 'NASA Langley',
    title: 'NASA Langley internship',
    h1: 'NASA Langley: lunar TriTruss shelter',
    org: 'NASA Langley Research Center', role: 'Structural Mechanics & Concepts Branch Intern',
    dates: 'Sep – Dec 2026', place: 'Hampton, Virginia',
    card: 'I built a lunar shelter prototype out of TriTruss modules and modified the robot end effector that assembles it.',
    seo: 'Atif Mohamed Vavanan’s NASA Langley internship: a lunar TriTruss shelter prototype in Creo, 25+ 3D-printed interfaces, a redesigned robotic end effector and a power-beaming demo.',
    lede: 'I interned in the Structural Mechanics and Concepts Branch in fall 2026 and had two projects. The main one tested whether TriTruss modules, which were designed for assembling telescopes in space, could be put together by a robot into a structure on the Moon. The other was a turntable for a lunar power beaming demo.',
    cover: f('nasa-assembly-lunar', 'Test assembly of the shelter section in front of a lunar surface backdrop at Langley.', 'Black carbon-fiber truss structure on a blue aluminum frame in a NASA lab with a lunar mural behind it'),
    points: [
      'Repurposed 6 TriTruss modules into a lunar shelter prototype and modeled it in Creo.',
      'Designed and 3D printed 25+ truss-to-truss and truss-to-ground interfaces, then checked them in a physical test assembly.',
      'Redesigned the robot arm end effector, including a drive-bit mount angled 22.5° for the smaller truss node.',
      'Added wireless direction control to a turntable with an Arduino Due for the power beaming demo.',
    ],
    tools: ['Creo', '3D printing', 'UR robotic arm', 'Arduino Due', 'XBee RF', 'Vention T-slot', 'MATLAB', 'Power tools'],
    sections: [
      {
        h: 'Goal',
        p: ['Can TriTruss modules, built for in-space telescope assembly, be assembled autonomously into structures on the lunar surface?'],
        ul: [
          'Develop a prototype lunar structure section from existing subscale TriTrusses.',
          'Modify the existing TriTruss end effector to run on a UR robotic arm.',
          'Demonstrate autonomous assembly of the structure as a proof of concept.',
        ],
        figs: [f('nasa-cad-iso', 'Final Creo assembly: six TriTrusses on a Vention mounting frame.', 'CAD isometric view of a black truss arch section on a blue frame')],
      },
      {
        h: 'Parts I designed',
        p: ['A TriTruss is a modular truss that packs flat for launch and can be connected to other TriTrusses by a robot. To join six of them into an arch section I designed two parts in Creo, using points from an existing parametric MATLAB script.'],
        ul: [
          '<b>Multinut.</b> Ties multiple TriTrusses together. Inside-arch and outside-arch versions set the structure geometry, with guide features that help the robot’s end effector find the joint.',
          '<b>Floor mounting interface.</b> Adapts a TriTruss node to the frame. A “dog bone” footprint bolts straight onto Vention extrusions.',
        ],
        figs: [
          f('nasa-tritruss', 'The TriTruss building block.', 'CAD of a single triangular truss module'),
          f('nasa-multinut', 'Multinut with guide features.', 'CAD of a multinut connector with four round pads'),
          f('nasa-floor-interface', 'Floor mounting interface with dog-bone base.', 'CAD of a flat dog-bone shaped mounting plate'),
        ],
      },
      {
        h: 'CAD assembly',
        p: ['I measured the lab’s available Vention extrusion inventory, modeled the mounting frame in Vention’s builder, and combined the TriTrusses, multinuts, floor interfaces and frame into one Creo assembly.'],
        figs: [
          f('nasa-cad-side', 'Side view: the arch profile.', 'CAD side view of a curved truss arch'),
          f('nasa-cad-front', 'Front view.', 'CAD front view of stacked triangular trusses'),
          f('nasa-cad-top', 'Top view on the frame.', 'CAD top view of trusses on a blue rectangular frame'),
          f('nasa-cad-iso2', 'Isometric view.', 'CAD isometric of the truss shelter section'),
          f('nasa-cad-link', 'Link between upper and lower nodes.', 'CAD close-up of a strut connecting two truss nodes'),
          f('nasa-cad-multinut-detail', 'Multinut seated between nodes.', 'CAD close-up of a multinut joining several truss nodes'),
          f('nasa-cad-floor-detail', 'Floor interface on the extrusion.', 'CAD close-up of the floor interface bolted to a blue extrusion'),
        ],
      },
      {
        h: '3D printing',
        p: ['I 3D printed the multinuts, floor interfaces and drill bit mounts, and changed the designs and print settings (infill, walls, supports) to get stronger parts and better clearance.'],
        figs: [
          f('nasa-prints-floor', 'Floor mounting interface iterations.', 'Eight 3D-printed floor interface prototypes in different colors on a desk'),
          f('nasa-prints-multinut', 'Inside-arch multinut iterations.', 'Three 3D-printed multinut prototypes'),
          f('nasa-prints-arch', 'Outside-arch multinut print-setting trials.', 'Two long 3D-printed struts, one orange and one gray'),
          f('nasa-prints-drillmount', 'Drill-bit mount iterations.', 'Five 3D-printed drill bit mounts lined up'),
        ],
      },
      {
        h: 'Physical test assembly',
        p: ['I built the structure on the Vention frame from the CAD and checked clearances and fit against the model.'],
        figs: [
          f('nasa-assembly-wide', 'The mockup in the high bay.', 'Truss shelter mockup standing in a large NASA lab'),
          f('nasa-assembly-joint', 'Printed multinut and floor interface in place.', 'Close-up of carbon fiber struts meeting printed connectors on a blue frame'),
          f('nasa-assembly-base', 'Node at the base.', 'Close-up of truss node attached to the frame'),
          f('nasa-assembly-floor', 'Floor interface carrying a link.', 'Blue printed strut on a green floor interface'),
          f('me-drill', 'Drilling mounting holes for the structure.', 'Atif using a power drill on truss hardware at NASA Langley'),
        ],
      },
      {
        h: 'End effector changes',
        p: ['The existing end effector was built for the larger “bottom” node of the tapered truss. The shelter needed it to grab the smaller “top” node, where the drill bit pointed the wrong way and the arms were too long.'],
        ul: [
          'Designed and printed a new drill-bit mount that re-angles the bit 22.5° to engage the top node.',
          'Cut shorter carbon-fiber tubes to match the smaller face.',
          'Rebuilt the arms: test-fit printed mounts and tubes, rerouted the wiring, reattached the arms to the central node.',
          'Made final adjustments with a TriTruss in hand, then mounted it on the UR arm.',
        ],
        figs: [
          f('nasa-ee-taper', 'TriTruss taper: top and bottom faces differ.', 'CAD side view of a tapered truss'),
          f('nasa-ee-node-bottom', 'Bottom (outside) node.', 'CAD of a truss node'),
          f('nasa-ee-node-top', 'Top (inside) node.', 'CAD of a smaller truss node'),
          f('nasa-ee-original', 'Original end effector.', 'CAD of a three-armed robotic end effector'),
          f('nasa-ee-original-detail', 'Original drill-bit angle.', 'CAD close-up of the original drill mount'),
          f('nasa-ee-mount', 'Redesigned mount.', 'CAD of the redesigned drill bit mount'),
          f('nasa-ee-new', 'New end effector with shortened arms.', 'CAD of the modified end effector'),
          f('nasa-ee-on-truss', 'New end effector engaging the top node.', 'CAD of the end effector gripping a truss'),
          f('nasa-ee-build-1', 'Arms disassembled on the bench.', 'End effector parts and wiring on a workbench'),
          f('nasa-ee-build-2', 'Rebuild in progress.', 'End effector being reassembled on a workbench'),
          f('nasa-ee-on-arm', 'Finished end effector on the UR arm.', 'Robotic arm with the end effector next to the truss structure'),
        ],
      },
      {
        h: 'Assembly sequence',
        p: ['I worked with the autonomy team on the order of operations the arm would follow.'],
        figs: [
          f('nasa-conops-1', 'Step 1. Pre-assembled base structure.', 'CAD of three base trusses on the frame'),
          f('nasa-conops-2', 'Step 2. First TriTruss attached.', 'CAD with the end effector placing a truss'),
          f('nasa-conops-3', 'Step 3. Top multinut added after each truss.', 'CAD of the structure with one upper truss'),
          f('nasa-conops-4', 'Step 4. Second TriTruss attached.', 'CAD with the end effector placing a second truss'),
          f('nasa-conops-5', 'Step 5. Top multinut attached.', 'CAD of the structure with two upper trusses'),
          f('nasa-conops-6', 'Step 6. Final TriTruss in place.', 'CAD of the completed truss section'),
        ],
      },
      {
        h: 'Proof of concept',
        p: ['The arm picked up a TriTruss, carried it over, and attached it to the structure.'],
        figs: [
          f('nasa-poc-pickup', 'TriTruss picked up.', 'Robotic arm lifting a truss module'),
          f('nasa-poc-carry', 'Carried to the structure.', 'Robotic arm carrying a truss module'),
          f('nasa-poc-attach', 'Attached.', 'Robotic arm attaching the truss to the structure'),
          v('nasa-truss', 'The proof-of-concept run.'),
        ],
      },
      {
        h: 'Power beaming turntable',
        p: ['My first project was for a mockup of beaming power into permanently shadowed regions of the Moon. The transmitter mockup sat on a turntable that only spun in one direction at a fixed speed, and the team needed to start, stop and reverse it wirelessly.'],
        ul: [
          'Wired an Arduino Due into the turntable’s power supply and motor controller (PWM and CW/CCW lines) for start/stop and direction control.',
          'Built a wireless command link from my laptop with a pair of Arduinos and XBee radios.',
          'Assembled Vention T-slot supports for the transmitter and receiver and drilled the interface plates from CAD hole patterns.',
          'Helped install the enclosure and receiver plates on the towers for a demo presented to Moon Base leadership.',
        ],
        figs: [
          f('nasa-pb-motor', 'Inside the turntable.', 'Open turntable showing motor and wiring'),
          f('nasa-pb-arduino', 'Arduino and RF controller wired in.', 'Arduino boards wired inside the turntable base'),
          f('nasa-pb-turntable', 'Testing rotation code.', 'Opened turntable beside a laptop running code'),
          f('nasa-pb-frame', 'T-slot supports on the interface plate.', 'Aluminum T-slot frame and wiring seen from above'),
          f('nasa-pb-tower', 'Mockup going up in the high bay.', 'Tall truss tower in a NASA Langley high bay'),
          f('nasa-pb-chamber', 'Transmitter mockup in place.', 'Transmitter mockup on a stand in a dark test chamber'),
          v('nasa-powerbeam-tower', 'The turntable rotating the transmitter mockup.'),
        ],
      },
      {
        h: 'Future work',
        ul: [
          'Redesign the TriTruss with a higher taper, and the multinut to be stiffer and smaller.',
          'Redesign the end effector for both truss faces: telescoping arms, adjustable bit angle, new guide grippers.',
          'Expand to a full arch and bring full autonomy into the assembly.',
        ],
        figs: [f('nasa-future', 'The structure and the robot arm.', 'Truss structure and robotic arm in the lab')],
      },
    ],
    docs: [d('NASA_Langley_Internship_Exit_Presentation.pptx', 'Internship exit presentation', 'PowerPoint · 10 MB')],
  },

  {
    sheet: '03', kind: 'work', slug: 'work/lassi-cubesat', nav: 'LASSI CubeSat',
    title: 'LASSI CubeSat research',
    h1: 'MonARCH CubeSat structures and FEA',
    org: 'Laboratory for Advanced Space Systems at Illinois', role: 'Structures Undergraduate Researcher',
    dates: 'Jan 2026 – Present', place: 'Urbana, Illinois',
    card: 'I maintain the CAD assembly of the MonARCH CubeSat and run its structural analysis.',
    seo: 'CubeSat structures research at LASSI: a 120+ component Siemens NX assembly, modal and quasi-static FEA in Simcenter NASTRAN with RBE2, RBE3 and CBUSH elements.',
    lede: 'I am a structures researcher on the MonARCH CubeSat at the Laboratory for Advanced Space Systems at Illinois. I maintain the CAD assembly in Siemens NX and work on the finite element model in Simcenter NASTRAN.',
    cover: f('lassi-03', 'MonARCH with solar panels deployed.', 'CAD render of a CubeSat with two deployed solar panel wings'),
    points: [
      'Maintain a 120+ component CAD assembly in Siemens NX and update it from PDR feedback.',
      'Redesigned support structures for 10+ components, which added about 5% usable volume.',
      'Refined RBE2 connections and added RBE3 and CBUSH elements so the FEM represents the dispenser interface.',
      'Ran quasi-static and free-free modal analysis. The lowest margin of safety was +0.41, in the Z axis.',
    ],
    tools: ['Siemens NX', 'Simcenter NASTRAN', 'SOL 103 modal', 'Quasi-static FEA', 'Thermal Desktop support'],
    sections: [
      {
        h: 'CAD assembly',
        p: ['I maintain the full CubeSat assembly in Siemens NX, folding in structural updates from PDR feedback, keeping components aligned, and extracting geometry for thermal and structural simulations.'],
        figs: [
          f('lassi-01', 'MonARCH, deployed configuration.', 'CAD render of the CubeSat from below with antennas'),
          f('lassi-04', 'Two more solar faces added under the deployable panels after PDR feedback.', 'CAD of the CubeSat with panels swung open showing body-mounted cells'),
          f('lassi-08', 'Patch antenna set flush with the +Z plate and the star tracker exposed, per PDR feedback.', 'CAD top view of the CubeSat with a copper patch antenna'),
          f('lassi-05', 'Rail positions, surface areas and bolt holes extracted for Thermal Desktop.', 'CAD of CubeSat internals with yellow rails'),
        ],
      },
      {
        h: 'Support structures',
        p: ['I redesigned the support structures for more than ten onboard components after parts were moved and added. This increased the usable volume inside the CubeSat by about 5%.'],
        figs: [
          f('lassi-06', 'A revised support structure in place.', 'CAD close-up of a yellow support bracket inside the CubeSat'),
          f('lassi-07', 'The bracket on its own.', 'CAD of a gray stepped bracket'),
        ],
      },
      {
        h: 'Finite element model',
        p: ['The CubeSat launches inside a dispenser, so the FEM needs to model how the dispenser holds it. I refined the RBE2 connections and added RBE3 connections and CBUSH elements to represent the dispenser interface forces and constraints. I then ran free-free modal (SOL 103) and quasi-static analysis for the launch and deployed states.'],
        ul: [
          'Positive margins of safety on principal stresses, minimum +0.41 in the Z axis.',
          'Fundamental frequency confirmed from mode shapes.',
        ],
        figs: [
          f('lassi-02', 'Full-body FEM with 1D connections.', 'Green finite element mesh of the CubeSat body with connection spiders'),
          f('lassi-09', 'RBE2 spiders (pink) for the new solar panel faces.', 'Finite element mesh of the frame with pink RBE2 elements'),
          f('lassi-10', 'RBE3 on the Z faces to model the dispenser’s normal-force constraint.', 'Finite element mesh of the frame with RBE3 elements'),
          f('lassi-11', 'CBUSH elements for the dispenser’s springs.', 'Close-up of spring elements on a mesh corner'),
        ],
      },
    ],
  },

  {
    sheet: '04', kind: 'work', slug: 'work/spaceshot', nav: 'Spaceshot',
    title: 'Spaceshot rocketry team',
    h1: 'Spaceshot: avionics bays and structural analysis',
    org: 'Illinois Space Society · Spaceshot', role: 'Avionics-Structures & Structural Design Engineer',
    dates: 'Sep 2024 – Present', place: 'Champaign, Illinois',
    card: 'I design and build avionics bays for a student rocket team and do structural analysis on the airframe.',
    seo: 'Spaceshot high-power rocketry at UIUC: avionics bay redesign in NX, fin-can FEA in ANSYS at 363 kPa Max Q, stability analysis and launch operations.',
    lede: 'Spaceshot is the high-power rocketry team in the Illinois Space Society. I have been on it since my first semester. I work on the avionics bay structures and on structural design and analysis.',
    cover: f('spaceshot-01', 'Avionics bay in hand at the launch site.', 'Atif smiling while holding a wired avionics bay outdoors with teammates'),
    points: [
      'Modeled avionics bay components in NX and cut the bay footprint inside the airframe by 50%.',
      'Assembled 8 avionics bays, including soldering, altimeter wiring, bulkheads and mounts.',
      'Got Stargazer 1.4 to 11% static stability with CG and ballast calculations within a 1% margin.',
      'Ran FEA in ANSYS Mechanical on the aluminum fin can at a Max Q of 363 kPa.',
    ],
    tools: ['Siemens NX', 'ANSYS Mechanical', 'OpenRocket', 'RASAero', 'Soldering', '3D printing'],
    sections: [
      {
        h: 'Avionics bay redesign',
        p: ['I modeled the avionics bay components in NX to cut the bay’s footprint inside the airframe by 50% while keeping it rigid and easy to get into at the pad.'],
        figs: [
          f('spaceshot-02', 'Last year’s bay (left, 2025) next to the optimized bay (right, 2026).', 'Two avionics bays side by side, the right one visibly shorter'),
          f('spaceshot-05', 'What is inside: bulkheads, threaded rods, altimeters, camera, batteries, GPS antenna and charge cups.', 'Close-up of a densely wired avionics bay'),
          f('spaceshot-09', 'One of the NX assemblies we build and integrate from.', 'CAD of a full avionics bay assembly'),
          f('spaceshot-07', 'Bulkhead.', 'CAD of a green circular bulkhead'),
          f('spaceshot-08', 'Charge cup assembly.', 'CAD of charge cups on a bulkhead'),
        ],
      },
      {
        h: 'Assembly',
        p: ['I have assembled 8 bays so far. That includes soldering, altimeter wiring, and installing bulkheads and component mounts.'],
        figs: [
          f('spaceshot-03', 'Wiring a bay at the bench.', 'Atif assembling an avionics bay at a workbench with teammates'),
          f('spaceshot-04', 'Weekly build session.', 'Team members working on avionics hardware'),
          f('spaceshot-06', 'Integration work.', 'Two team members leaning over an avionics bay'),
        ],
      },
      {
        h: 'Structures and stability',
        ul: [
          'Reduced drag by 2% on Stargazer 1.4 with nose cone tips modeled in NX from the Von Kármán equation.',
          'Reached 11% static stability on Stargazer 1.4 with post-integration CG and ballast calculations within a 1% margin, so the trajectory could be modeled in OpenRocket and RASAero.',
          'Ran FEA in ANSYS Mechanical on the aluminum fin can to find maximum stress and deformation at a Max Q of 363 kPa.',
        ],
        figs: [f('spaceshot-10', 'Nose cone tip: a custom Von Kármán spline, revolved.', 'CAD of a slender nose cone tip')],
      },
      {
        h: 'Launch operations',
        p: ['On launch day I run avionics-to-airframe integration: bay coupling, altimeter continuity checks and hardware torquing, alongside 50+ launch-ops members across five subteams.'],
        figs: [
          f('spaceshot-13', 'Pre-flight checks in the field.', 'Team gathered around a table of avionics at a launch site'),
          f('spaceshot-12', 'Continuity checks.', 'Team members working on avionics with a multimeter outdoors'),
          f('spaceshot-14', 'Final wiring.', 'Hands wiring an avionics bay on a field table'),
          f('spaceshot-11', 'Bay ready for integration.', 'Assembled avionics bay resting on bubble wrap'),
          f('spaceshot-15', 'Flight-ready.', 'Avionics bay with antenna on a table'),
          v('spaceshot-ejection', 'Ejection test after an integration dry run.'),
        ],
      },
      {
        h: 'Launches',
        figs: [
          f('spaceshot-17', 'Liftoff.', 'Rocket lifting off on a column of white smoke'),
          f('spaceshot-16', 'Climbing out.', 'Rocket trailing smoke into a blue sky'),
          v('spaceshot-launch', 'Launch from the flight line.'),
          v('spaceshot-gopro', 'Pad camera.'),
          v('spaceshot-cassie-onboard', 'Onboard view from the CASSIE vehicle near apogee.'),
        ],
      },
    ],
  },

  {
    sheet: '05', kind: 'work', slug: 'work/lspace-mars-rover', nav: 'L’SPACE Rover',
    title: 'Mars rover concept',
    h1: 'Mars rover concept, NASA L’SPACE Academy',
    org: 'NASA L’SPACE Mission Concept Academy', role: 'Mechanical Engineer',
    dates: 'May – Aug 2025', place: 'Remote',
    card: 'I led the mechanical design of a Mars rover concept and took it to a Preliminary Design Review.',
    seo: 'NASA L’SPACE Mission Concept Academy: mechanical subsystem design of a Mars rover concept in Siemens NX, 30+ trade studies and a Preliminary Design Review.',
    lede: 'In summer 2025 I was the mechanical engineer on a 16-person team in the NASA L’SPACE Mission Concept Academy. We designed a Mars rover concept and presented a Preliminary Design Review. Watching Perseverance land is what got me into aerospace, so I was glad to work on a rover.',
    cover: f('lspace-01', 'Rover assembly, modeled in Siemens NX.', 'CAD isometric of a six-wheeled Mars rover with mast, arm and solar panels'),
    points: [
      'Led the mechanical subsystem design and modeled the rover assembly in Siemens NX.',
      'Ran trade studies on 30+ components, which reduced mass by 12% and power use by 5%.',
      'Worked with the power, thermal and science subteams on interfaces.',
      'Helped write a 240+ page report and present the PDR.',
    ],
    tools: ['Siemens NX', 'Trade studies', 'Heritage research', 'NASA mission lifecycle', 'PDR'],
    sections: [
      {
        h: 'What I did',
        ul: [
          'Led mechanical subsystem design and completed the rover CAD assembly in Siemens NX.',
          'Optimized 30+ components through trade studies and heritage research: 12% less mass, 5% power savings, $50k in cost avoidance and 36 days off the mission timeline.',
          'Kept interfaces compatible across power, thermal and science subteams with 16 teammates.',
          'Co-wrote a 240+ page technical report and presented the Preliminary Design Review.',
        ],
        figs: [
          f('lspace-02', 'Front.', 'CAD front view of the rover'),
          f('lspace-03', 'Right side.', 'CAD right side view of the rover'),
          f('lspace-04', 'Left side.', 'CAD left side view of the rover'),
          f('lspace-05', 'Back.', 'CAD back view of the rover'),
          f('lspace-07', 'Top.', 'CAD top view of the rover'),
          f('lspace-06', 'Bottom.', 'CAD bottom view of the rover'),
        ],
      },
      {
        h: 'Design choices',
        dl: [
          ['Chassis', 'Hybrid multi-material, balancing mass, rigidity, thermal resistance and manufacturing risk.'],
          ['Mobility', 'Six-wheel rocker-bogie for proven Mars heritage and terrain adaptability.'],
          ['Wheels', 'Perseverance-inspired rigid aluminum with improved tread for traction and wear.'],
          ['Suspension', 'Passive rocker-bogie: simple, capable over obstacles, reliable for long missions.'],
          ['Actuation', 'Brushless DC motors for drivetrain and arm: efficient, long-lived, low maintenance.'],
          ['Braking', 'Passive, using gearbox holding torque to save mass, power and complexity.'],
          ['Mast', 'Motor-driven telescoping mast for stiff, dust-protected sensor deployment.'],
          ['Solar deployment', 'Passive spring actuation: maximum reliability, minimum actuators.'],
          ['Dust mitigation', 'Hybrid of passive sealing and mechanical cleaning.'],
        ],
      },
    ],
    docs: [
      d('LSPACE_WALL-E_Mars_Rover_PDR.pdf', 'Final PDR document', 'PDF · 243 pages · 42 MB', 'doc-pdr'),
      d('LSPACE_Mechanical_Trade_Studies.pdf', 'Mechanical trade study tables', 'PDF · 21 pages', 'doc-trades'),
    ],
  },

  {
    sheet: '06', kind: 'project', slug: 'projects/6dof-flight-simulator', nav: '6DOF Simulator',
    title: '6DOF rocket flight simulator',
    h1: '6DOF rocket flight simulator',
    org: 'Personal project', role: 'Python', dates: 'May 2026', place: '',
    card: 'I wrote a rocket flight simulator in Python. It predicted a real 31,000 ft flight within 1.4%.',
    seo: 'A custom 6-degree-of-freedom rocket flight simulator in Python with quaternion kinematics, Barrowman aerodynamics and a PyVista 3D visualizer, validated to under 1.4% against flight telemetry.',
    lede: 'I wrote a 6 degree of freedom rocket flight simulator in Python. It uses quaternions, Barrowman aerodynamics, changing mass properties and an atmosphere model. I compared it with telemetry from a Spaceshot flight and with OpenRocket.',
    cover: f('sim-visualizer', 'The 3D visualizer replaying a flight. The cyan arrow is wind direction.', 'Green rocket model on a launch pad in a 3D visualizer with a cyan wind arrow'),
    points: [
      'Predicted an apogee of 31,424 ft for the 13.6 kg CASSIE rocket. The real flight reached 30,994 ft, a 1.38% error.',
      'For my L1 rocket it came within 2.6 m of OpenRocket.',
      'Includes a 3D visualizer built with PyVista that replays the flight.',
    ],
    tools: ['Python', 'NumPy', 'SciPy', 'PyVista', 'Matplotlib', 'Pandas', 'OpenRocket data'],
    links: [{ href: 'https://github.com/atifmoh11-commits/6DOF-Python-Files', label: 'Code and README on GitHub' }],
    sections: [
      {
        h: 'Visualizer',
        p: ['The visualizer replays the simulated telemetry on a 1:1 model of the rocket. Next to launch footage of CASSIE, the simulated weathercocking, pitch and roll track the real vehicle closely.'],
        figs: [
          v('sim-cassie-visualizer', 'Spaceshot’s CASSIE vehicle, simulated.'),
          v('sim-l1-visualizer', 'My L1 rocket, simulated.'),
        ],
      },
      {
        h: 'Physics',
        dl: [
          ['Translation', 'Newton’s second law with thrust along the body axis, gravity scaled to the burning mass, and drag opposing velocity.'],
          ['Rotation', 'Euler’s rigid-body equations with an inertia tensor that updates as propellant burns.'],
          ['Attitude', 'Quaternions, renormalized every step. No gimbal lock when the rocket points straight up.'],
          ['Aerodynamics', 'Barrowman equations for normal force and center of pressure. The CP-to-CG lever arm drives weathercocking.'],
          ['Drag', 'Mach-dependent drag coefficient curves, with a speed of sound that changes with altitude.'],
          ['Atmosphere', 'ISA lapse rate with a surface temperature offset that washes out by the tropopause.'],
          ['Integration', 'SciPy solve_ivp, with mass, CG, thrust and moments of inertia interpolated through the burn.'],
          ['Safety', 'Automatic abort above 25° angle of attack during rail clearance and early ascent.'],
        ],
      },
      {
        h: 'Development',
        p: ['I checked each stage against OpenRocket before adding the next one.'],
        figs: [
          f('sim-04', 'Started with 1DOF. It overshot OpenRocket: 767.5 m.', 'Plot of a 1DOF altitude curve peaking at 767.5 meters'),
          f('sim-05', 'First 6DOF run landed within about a meter of OpenRocket. Barrowman aerodynamics came next.', 'Plot of a 6DOF altitude curve peaking at 711.4 meters'),
          f('sim-02', 'Telemetry dashboard, L1 rocket: trajectory, altitude, velocity and weathercocking angles.', 'Dashboard with a 3D trajectory and altitude, velocity and orientation plots'),
          f('sim-03', 'Telemetry dashboard, CASSIE.', 'Dashboard of a high-altitude flight with trajectory and orientation plots'),
        ],
      },
      {
        h: 'Using other rockets',
        p: ['The physics code is separate from the rocket data. To simulate a different rocket, I export the thrust, drag, mass, CG and inertia curves from OpenRocket, add an .obj model, and update the config file. I plan to add .ork file parsing, parachute physics and staging.'],
      },
    ],
  },

  {
    sheet: '07', kind: 'project', slug: 'projects/l1-rocket', nav: 'L1 Rocket',
    title: 'Level 1 certification rocket',
    h1: 'Level 1 certification rocket',
    org: 'National Association of Rocketry', role: 'Level 1 certification flight', dates: 'Feb – Apr 2026', place: '',
    card: 'I designed and built a 3-inch rocket and flew it for my NAR Level 1 certification.',
    seo: 'A Level 1 high-power certification rocket: designed in OpenRocket, 3D-printed Von Kármán nose cone, laser-cut fins, flown on an Aerotech H195 to about 2,300 ft.',
    lede: 'I designed this rocket in OpenRocket and built it for my Level 1 high-power certification. It has a 3-inch cardboard airframe, a 3D printed Von Kármán nose cone and laser-cut fins. It flew on an Aerotech H195 motor in April 2026.',
    cover: f('l1-01', 'Liftoff on the certification flight.', 'Green rocket lifting off from a launch pad on a purple flame'),
    points: [
      '3-inch diameter, about 2,300 ft apogee.',
      '3D printed nose cone and laser-cut fins.',
      'Passed the NAR Level 1 certification flight in April 2026.',
    ],
    tools: ['OpenRocket', '3D printing', 'Laser cutting', 'Epoxy', 'Power tools'],
    sections: [
      {
        h: 'Flight',
        figs: [
          v('l1-launch', 'The certification flight.'),
          f('l1-02', 'Recovered and intact.', 'Green rocket lying on a sidewalk'),
          f('l1-03', 'Final result.', 'Green rocket with orange speckles lying on concrete'),
        ],
      },
      {
        h: 'Design and simulation',
        figs: [
          f('l1-05', 'OpenRocket model.', 'OpenRocket screenshot with a rocket side profile'),
          f('l1-04', 'Simulated altitude, velocity and acceleration.', 'OpenRocket plot of altitude over time peaking near 2,300 feet'),
        ],
      },
      {
        h: 'Fabrication',
        figs: [
          f('l1-12', 'Laser cutting the fins.', 'Laser cutter cutting fin shapes'),
          f('l1-11', '3D-printed nose cone on a Von Kármán profile.', 'Blue 3D-printed nose cone standing on a desk'),
          f('l1-06', 'Airframe slotted for fins.', 'Cardboard airframe tube and cut fins on a workbench'),
          f('l1-07', 'Fin jig holding alignment.', 'Rocket standing upright in a plywood fin jig'),
          f('l1-08', 'Fins bonding in the jig.', 'Airframe tube with a fin alignment guide'),
          f('l1-10', 'Epoxy fillets on the fins.', 'Close-up of epoxy fillets where fins meet the tube'),
          f('l1-13', 'Aerotech H195 motor.', 'Aerotech H195 rocket motor next to a parachute'),
          f('l1-09', 'Packing the parachute before launch.', 'Parachute, nose cone and airframe laid out for packing'),
        ],
      },
    ],
  },

  {
    sheet: '08', kind: 'project', slug: 'projects/cnc-flywheel', nav: 'CNC Flywheel',
    title: 'CNC flywheel mechanism',
    h1: 'CNC machined flywheel mechanism',
    org: 'CNC Milling & Turning final project', role: 'Design, CAM and machining', dates: 'Mar – Jul 2026', place: '',
    card: 'I designed an aluminum flywheel mechanism in SolidWorks and machined it on a Haas 3-axis mill.',
    seo: 'A CNC-machined aluminum hand-actuated flywheel mechanism: designed in SolidWorks, programmed with SolidCAM 2.5D toolpaths, machined on a Haas 3-axis mill.',
    lede: 'This was my final project for a CNC milling and turning course. I designed the parts and assembly in SolidWorks, programmed 2.5D toolpaths in SolidCAM, and machined the parts from aluminum on a Haas 3-axis mill.',
    cover: f('cnc-10', 'The assembly in SolidWorks, engraving included.', 'CAD render of a flywheel mechanism on an octagonal base engraved with Atif Mohamed Vavanan'),
    points: [
      'Designed in SolidWorks with fully constrained geometry and motion.',
      'Programmed SolidCAM 2.5D toolpaths.',
      'Machined on a Haas 3-axis mill.',
      'Earned the Certified SolidCAM Academic Associate credential.',
    ],
    tools: ['SolidWorks', 'SolidCAM', 'Haas 3-axis mill', 'GD&T', 'CNC machining'],
    sections: [
      {
        h: 'Design and CAM',
        figs: [
          f('cnc-01', 'Assembly model with fully constrained geometry and motion.', 'CAD render of the flywheel mechanism'),
          f('cnc-11', 'Toolpath simulation of the flywheel.', 'SolidCAM simulation of a flywheel in purple and yellow'),
          f('cnc-12', 'SolidCAM programming.', 'SolidCAM screenshot with a green flywheel and operations list'),
        ],
      },
      {
        h: 'Machining',
        figs: [
          f('cnc-02', 'Cutting on the Haas.', 'End mill cutting aluminum under coolant'),
          f('cnc-03', 'Haas control during the run.', 'Haas CNC control panel'),
        ],
      },
      {
        h: 'Parts',
        figs: [
          f('cnc-06', 'Flywheel, base and thumb pad before assembly.', 'Machined aluminum flywheel, octagonal base and knurled pad'),
          f('cnc-05', 'Flywheel.', 'Machined aluminum flywheel with triangular cutouts'),
          f('cnc-08', 'Flywheel, reverse side.', 'Machined flywheel on a mat'),
          f('cnc-04', 'Engraved base.', 'Hand holding a machined octagonal base'),
          f('cnc-07', 'Base, standing.', 'Octagonal aluminum base standing on a desk'),
          f('cnc-09', 'The set.', 'Machined parts laid out on a mat'),
        ],
      },
    ],
  },

  {
    sheet: '09', kind: 'project', slug: 'projects/mq-9-reaper', nav: 'MQ-9 Reaper',
    title: 'MQ-9 Reaper CAD model',
    h1: 'MQ-9 Reaper CAD model',
    org: 'AE 140, University of Illinois', role: 'CAD final project', dates: 'Oct – Dec 2024', place: '',
    card: 'A full-scale model of the MQ-9 Reaper that I built in Siemens NX for my first CAD course.',
    seo: 'A 1:1 CAD model of the General Atomics MQ-9 Reaper built in Siemens NX as a first-semester aerospace CAD project.',
    lede: 'This was my final project for AE 140, the CAD course I took my first semester. I modeled the General Atomics MQ-9 Reaper at 1:1 scale in Siemens NX.',
    cover: f('mq9-01', 'Render 1.', 'CAD model of an MQ-9 Reaper rendered over a mountain landscape'),
    points: [
      '1:1 scale, 20 m wingspan.',
      'Modeled and rendered in Siemens NX.',
    ],
    tools: ['Siemens NX', 'Rendering'],
    sections: [
      {
        h: 'Model',
        figs: [
          f('mq9-02', 'Render 2.', 'CAD model of an MQ-9 Reaper rendered over a desert'),
          f('mq9-nx', 'The model in NX.', 'Gray CAD model of an MQ-9 Reaper in Siemens NX'),
          v('mq9-sequence', 'Assembly sequence inside NX.'),
        ],
      },
    ],
    docs: [d('AE140_MQ-9_Reaper_Final_Presentation.pptx', 'Final presentation', 'PowerPoint · 9 MB')],
  },
];

/* ---------- Archive (coursework + early builds) ---------- */
export const archive = {
  sheet: '10', slug: 'archive',
  title: 'Earlier Sheets',
  h1: 'Coursework and early projects',
  seo: 'Coursework and early projects by Atif Mohamed Vavanan: DebRISat debris-removal CubeSat concept, Titan lander structural design, a glider, and high-school builds.',
  lede: 'Class projects from Illinois and things I built in high school.',
  groups: [
    {
      id: 'coursework', h: 'Coursework',
      items: [
        {
          h: 'DebRISat: debris-removal CubeSat concept',
          meta: 'AE 298, Introduction to Nanosatellite Design · team of 4',
          p: 'A semester-long mission concept for a CubeSat that rendezvouses with, captures and deorbits debris in low Earth orbit. Presented at a Mission Concept Review to LASSI administrators.',
          figs: [
            f('class-01', 'Concept of operations, 700–1000 km LEO.', 'Diagram of a satellite’s debris removal sequence around Earth'),
            f('class-02', 'Internal layout.', 'Labeled CAD of CubeSat internal components'),
          ],
          docs: [d('DebRISat_Mission_Concept_Review.pdf', 'Mission Concept Review', 'PDF · 45 pages', 'doc-debrisat')],
        },
        {
          h: 'Titan lander: structural design',
          meta: 'AE 202, Group Vehicle Design Term Project · structures lead',
          p: 'Structural design, internal layout, CAD and materials selection for a spacecraft that carries a rover to Saturn’s moon Titan: a heat shield for 2,500 °F entry, a chassis for −291 °F on the surface, and Whipple shielding for the cruise.',
          figs: [
            f('class-03', 'Cruise stage with aeroshell.', 'CAD of a cylindrical spacecraft with a brown heat shield'),
            f('class-05', 'Entry vehicle.', 'CAD of a conical aeroshell'),
            f('class-04', 'Surface rover.', 'CAD of a six-wheeled rover with solar panels'),
          ],
          docs: [d('Titan_Lander_Structural_Design_Report.pdf', 'Structural design report', 'PDF · 5 pages', 'doc-titan')],
        },
        {
          h: 'AE 100 glider',
          meta: 'AE 100, Introduction to Aerospace Engineering · group project',
          p: 'A group project to learn flight fundamentals. We designed and built a glider.',
          figs: [f('class-06', 'Three-view drawing.', 'Engineering drawing of a glider with dimensions')],
          docs: [d('AE100_Glider_Report.pdf', 'Glider report', 'PDF · 12 pages', 'doc-glider')],
        },
      ],
    },
    {
      id: 'early-builds', h: 'High school projects',
      items: [
        {
          h: 'Remote-controlled Mars rover',
          meta: 'High school · “Mars rover Mark IV”',
          p: 'A remote-controlled rover I drove through a simulated Martian environment. I printed a phone mount for it so I could use the camera remotely to mark points of interest.',
          figs: [v('hs-rover-1', 'Mark IV on the bench.'), v('hs-rover-2', 'Driving.')],
          link: { href: 'work/lspace-mars-rover/', label: 'See the L’SPACE Mars rover concept' },
        },
        {
          h: '3D-printed Formula 1 car',
          meta: 'High school',
          p: 'I modeled a Formula 1 car in CAD and 3D printed it.',
          figs: [
            f('f1-07', 'Printed car.', 'Red 3D-printed Formula 1 car, side view'),
            f('f1-03', 'CAD model.', 'CAD model of a Formula 1 car on a monitor'),
            f('f1-05', 'Three-quarter view.', 'Red 3D-printed Formula 1 car'),
            f('f1-06', 'Front.', 'Red 3D-printed Formula 1 car from the front'),
            f('f1-09', 'Rear.', 'Red 3D-printed Formula 1 car from the rear'),
            f('f1-08', 'A failed print.', 'Broken 3D-printed car parts on a desk'),
            f('f1-01', 'Side profile in CAD.', 'CAD side view of the car on a monitor'),
            f('f1-02', 'Top view in CAD.', 'CAD top view of the car on a monitor'),
            f('f1-04', 'Front view in CAD.', 'CAD front view of the car on a monitor'),
            f('f1-10', 'On its display stand.', 'Red 3D-printed car on a display stand'),
          ],
        },
        {
          h: 'First model rocket',
          meta: 'High school',
          p: 'My first model rocket.',
          figs: [
            f('model-rocket', 'The rocket.', 'Black model rocket with a red, white and blue nose standing on a desk'),
            v('hs-model-rocket-launch', 'Its flight.'),
          ],
        },
      ],
    },
  ],
};

/* ---------- Resume ---------- */
export const resume = {
  sheet: '11',
  education: {
    school: 'University of Illinois Urbana-Champaign', degree: 'B.S. Aerospace Engineering', when: 'Expected Dec 2028', gpa: 'GPA 3.85',
    notes: ['Dean’s List (Spring 2025, Spring 2026); Engineering Visionary Scholar, merit scholarship (2025 – present)', 'Intramural Sports Official, Campus Recreation; Board Member, Muslim Student Association'],
  },
  blocks: [
    {
      h: 'Experience',
      items: [
        {
          org: 'NASA Langley Research Center', role: 'Structural Mechanics and Concepts Branch Intern', when: 'Sep 2026 – Dec 2026', href: 'work/nasa-langley/',
          ul: [
            'Repurposed 6 TriTruss modules designed for a space telescope structure into a lunar shelter prototype, modeling it in Creo and designing 25+ custom 3D-printed truss-to-truss and truss-to-ground interfaces, validated through physical test assembly.',
            'Redesigned a robotic arm end effector in Creo to assemble TriTrusses, shortening the arms to match strut length and fabricating a 3D-printed drive-bit mount that re-angles the bit 22.5° to engage the TriTruss nodes for autonomous assembly.',
            'Integrated wireless RF direction control into a turntable motor using an Arduino Due to rotate a transmitter mockup, and assembled T-slot supports for a lunar power-beaming demo targeting permanently shadowed regions.',
          ],
        },
        {
          org: 'Illinois Department of Transportation', role: 'Seasonal Engineering Intern', when: 'May 2026 – Aug 2026',
          ul: [
            'Performed delamination sounding and visual inspections on concrete bridge approaches, identifying 35+ structural deficiencies and flagging 20+ defective barrier walls for contractor-coordinated repair.',
            'Compiled 10+ BOMs for contract pay items by reviewing plan sheets and field measurements to verify design conformance.',
          ],
        },
      ],
    },
    {
      h: 'Research and engineering teams',
      items: [
        {
          org: 'Laboratory for Advanced Space Systems at Illinois (LASSI)', role: 'Structures Undergraduate Researcher', when: 'Jan 2026 – Present', href: 'work/lassi-cubesat/',
          ul: [
            'Maintained a 120+ component CubeSat CAD assembly in Siemens NX by integrating structural updates from PDR feedback, ensuring component alignment, and extracting geometry to support thermal and structural simulations.',
            'Increased usable CubeSat volume by ~5% by redesigning CAD models of support structures for 10+ onboard components.',
            'Enhanced CubeSat FEM load-transfer accuracy in Simcenter NASTRAN by refining RBE2 connections and introducing RBE3 connections and CBUSH elements to represent dispenser interface forces and constraints during launch.',
            'Characterized CubeSat structural performance via quasi-static and free-free modal FEA, confirming positive margins of safety for principal stresses (minimum +0.41 in the Z axis) and fundamental frequency using mode shapes.',
          ],
        },
        {
          org: 'Spaceshot High-Powered Rocketry Team', role: 'Avionics-Structures & Structural Design Engineer', when: 'Sep 2024 – Present', href: 'work/spaceshot/',
          ul: [
            'Modeled avionics bay components in NX to reduce inner airframe footprint by 50% while retaining rigidity and accessibility.',
            'Assembled 8 avionics bays through soldering, altimeter wiring, and installation of bulkheads and component mounts.',
            'Executed pre-launch avionics-to-airframe integration through bay coupling, continuity checks, and hardware torquing.',
            'Achieved 11% static stability for the Stargazer 1.4 rocket through post-integration CG and ballast mass calculations within a 1% margin, enabling accurate trajectory modeling via OpenRocket and RASAero.',
            'Determined max stress and deformation during a Max Q of 363 kPa for an aluminum fin can using FEA in ANSYS Mechanical.',
          ],
        },
      ],
    },
    {
      h: 'Projects',
      items: [
        { org: 'Hand-Actuated Flywheel Mechanism', role: 'CNC Milling & Turning final project', when: 'Mar 2026 – Jul 2026', href: 'projects/cnc-flywheel/', ul: ['Manufactured a CNC aluminum hand-actuated flywheel mechanism on a Haas 3-axis mill by programming SolidCAM 2.5D toolpaths and designing components and assembly in SolidWorks with fully constrained geometry and motion.'] },
        { org: 'Custom 6 Degree of Freedom Rocket Flight Simulator', role: 'Python', when: 'May 2026', href: 'projects/6dof-flight-simulator/', ul: ['Developed a Python 6DOF rocket flight simulator using quaternion kinematics, dynamic atmospheric modeling, shifting mass properties, and Barrowman aerodynamics to predict flight with <1.4% margin of error against actual launch telemetry.'] },
        { org: 'Level 1 High-Powered Rocketry Certification Flight', role: 'National Association of Rocketry', when: 'Feb 2026 – Apr 2026', href: 'projects/l1-rocket/', ul: ['Built a 3-inch diameter high-power rocket (apogee ~2,300 ft) using OpenRocket, integrating a 3D-printed Von Kármán nose cone with a cardboard airframe and custom laser-cut fins for a successful L1 certification flight on an Aerotech H195 motor.'] },
        { org: 'WALL-E Mars Rover Mission Concept', role: 'NASA L’SPACE Mission Concept Academy', when: 'May 2025 – Aug 2025', href: 'work/lspace-mars-rover/', ul: ['Led mechanical subsystem design for a conceptual Mars rover while ensuring subsystem compatibility across 4 subteams.', 'Optimized 30+ components via trade studies and heritage system research to reduce mass, power, cost, and timeline.'] },
      ],
    },
  ],
  skills: [
    ['CAD & analysis', 'Siemens NX, Creo, SolidCAM (CSAA), Simcenter NASTRAN, ANSYS Mechanical, SolidWorks, Python'],
    ['Fabrication & technical', 'CNC machining, 3D printing, laser cutting, power and hand tools, GD&T, AI&T, soldering'],
    ['Languages', 'English, Tamil, Spanish (working)'],
  ],
};

/* ---------- Home ---------- */
export const recent = [
  { href: 'work/nasa-langley/', where: 'NASA Langley', text: 'Built a lunar shelter prototype from six TriTruss modules and designed 25+ 3D printed interfaces for it.' },
  { href: 'work/lassi-cubesat/', where: 'LASSI', text: 'I run the structural analysis on a 120-part CubeSat in Simcenter NASTRAN.' },
  { href: 'projects/6dof-flight-simulator/', where: 'Personal project', text: 'Wrote a flight simulator in Python that predicted a 31,000 ft rocket flight within 1.4%.' },
];

export const story = [
  'I have liked space since I was a kid. I was in high school when I watched the Perseverance rover land on Mars in February 2021, and that is when I decided to study aerospace engineering.',
  'In high school I built a remote-controlled Mars rover and my first model rocket. At Illinois I joined the Spaceshot rocketry team in my first semester and later the LASSI CubeSat lab. In fall 2026 I interned at NASA Langley.',
  'I grew up in Naperville, Illinois, and I have an identical twin brother. I am a big football fan, I lift, and I referee intramural sports on campus. I want to work on spacecraft structures for missions to the Moon and Mars.',
];

// Chronological. The flight view shows them in this order; the list view reverses it.
export const journey = [
  {
    when: 'Sep 2024 – present', org: 'Spaceshot, Illinois Space Society', role: 'Avionics-Structures and Structural Design Engineer', href: 'work/spaceshot/', img: 'spaceshot-01', alt: 'Atif holding an avionics bay at a launch site',
    ul: ['Redesigned the avionics bay in NX so it takes up half the space inside the airframe.', 'Assembled 8 avionics bays, including the soldering and altimeter wiring.', 'Ran FEA in ANSYS on the aluminum fin can at a Max Q of 363 kPa.'],
  },
  {
    when: 'May – Aug 2025', org: 'NASA L’SPACE Mission Concept Academy', role: 'Mechanical Engineer', href: 'work/lspace-mars-rover/', img: 'lspace-01', alt: 'CAD model of a six-wheeled Mars rover',
    ul: ['Led the mechanical design of a Mars rover concept and modeled the rover in NX.', 'Ran trade studies on 30+ components, which cut the rover mass by 12%.', 'Presented a Preliminary Design Review with a team of 16.'],
  },
  {
    when: 'Jan 2026 – present', org: 'Laboratory for Advanced Space Systems at Illinois', role: 'Structures Undergraduate Researcher', href: 'work/lassi-cubesat/', img: 'lassi-03', alt: 'CAD render of the MonARCH CubeSat with solar panels deployed',
    ul: ['Maintain the 120+ part NX assembly of the MonARCH CubeSat.', 'Reworked the FEM connections (RBE2, RBE3, CBUSH) to model how the dispenser holds the satellite during launch.', 'Modal and quasi-static analysis in Simcenter NASTRAN showed positive margins. The lowest was +0.41.'],
  },
  {
    when: 'May – Aug 2026', org: 'Illinois Department of Transportation', role: 'Seasonal Engineering Intern',
    ul: ['Inspected concrete bridge approaches and found 35+ structural deficiencies.', 'Compiled 10+ BOMs from plan sheets and field measurements.'],
  },
  {
    when: 'Sep – Dec 2026', org: 'NASA Langley Research Center', role: 'Structural Mechanics and Concepts Branch Intern', href: 'work/nasa-langley/', img: 'nasa-assembly-lunar', alt: 'Truss shelter prototype in a NASA Langley lab',
    ul: ['Turned 6 TriTruss modules built for a space telescope into a lunar shelter prototype, modeled in Creo.', 'Designed and 3D printed 25+ interfaces and checked them in a physical test assembly.', 'Rebuilt a robot arm end effector so it could pick up and attach the trusses.'],
  },
];

// Clickable things in the sky of the flight view. `at` is how far through the flight (0 to 1) each one passes.
export const eggs = [
  { id: 'l1', at: 0.075, x: '27%', xm: '50%', w: 34, label: 'Green model rocket', text: 'My Level 1 rocket. I built it and flew it to about 2,300 ft in April 2026.', href: 'projects/l1-rocket/', link: 'See the build' },
  { id: 'mq9', at: 0.2, x: '23%', xm: '52%', w: 150, label: 'MQ-9 Reaper drone', text: 'An MQ-9 Reaper. I modeled one at full scale in Siemens NX during my first semester.', href: 'projects/mq-9-reaper/', link: 'See the model' },
  { id: 'cassie', at: 0.325, x: '29%', xm: '48%', w: 30, label: 'Spaceshot rocket', text: 'CASSIE, a Spaceshot rocket. It flew to 30,994 ft. The simulator I wrote predicted 31,424 ft.', href: 'projects/6dof-flight-simulator/', link: 'See the simulator' },
  { id: 'cubesat', at: 0.535, x: '26%', xm: '52%', w: 120, label: 'CubeSat', text: 'MonARCH, the CubeSat I work on at LASSI. I maintain its CAD and run the structural analysis.', href: 'work/lassi-cubesat/', link: 'See the CubeSat' },
  { id: 'debris', at: 0.64, x: '6%', xm: '46%', w: 96, label: 'Space debris', text: 'Space debris. For a class project my team designed DebRISat, a CubeSat that captures debris and deorbits it.', href: 'archive/#coursework', link: 'See the concept' },
  { id: 'moon', at: 0.715, x: '25%', xm: '50%', w: 132, label: 'The Moon', text: 'The Moon. At NASA Langley I built a prototype lunar shelter out of TriTruss modules.', href: 'work/nasa-langley/', link: 'See the shelter' },
  { id: 'mars', at: 0.795, x: '8%', xm: '50%', w: 104, label: 'Mars', text: 'Mars. Watching Perseverance land here in 2021 is why I chose aerospace. In 2025 I led the mechanical design of a rover concept.', href: 'work/lspace-mars-rover/', link: 'See the rover' },
  { id: 'saturn', at: 0.875, x: '27%', xm: '50%', w: 140, label: 'Saturn and Titan', text: 'Saturn and its moon Titan. I did the structural design of a Titan lander for a class project.', href: 'archive/#coursework', link: 'See the lander' },
];
