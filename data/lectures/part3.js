// Part III — Space & Navigation (8–9); Part IV — Development & Plasticity (10–12)
export default [
{ n: 8, title: 'Navigation I', part: 3, status: 'slides', video: 'MuRVOQY8KoY',
  tagline: 'What do we need to know to get around? Cognitive maps, ants, and the brain’s scene network (PPA, RSC, OPA).',
  big: 'Navigation poses two problems — where am I, and how do I get from A to B? — and the brain handles them with a dedicated network that perceives scenes (PPA, OPA) and anchors you in your mental map (RSC, hippocampus).',
  regions: ['parahippocampal', 'retrosplenial', 'opa', 'hippocampus', 'fusiform'],
  sections: [
  { h: 'Review: Haxby and MVPA applied to scenes', html: `
    <p>Haxby’s challenge: selective regions contain information about “non-preferred” stimuli, so they may not care <i>only</i> about the preferred category. Evidence about causality comes from prosopagnosia, stimulation and TMS. To test whether the PPA can tell beach scenes from city scenes: localize the PPA (scenes &gt; objects), collect patterns for beach scenes and city scenes in even and odd runs, and predict <code>r(BE,BO) + r(CE,CO) &gt; r(BE,CO) + r(CE,BO)</code>.</p>`},
  { h: 'Feats of animal navigation', html: `
    <p>The Tunisian desert ant forages along a winding random path, then runs <b>straight home</b>. If the ant is picked up and displaced after finding food, it follows exactly the right vector home — direction and extent — then searches around the “correct” spot where the nest should be. It knows the vector home <i>without landmarks</i>: this is <b>path integration</b> (dead reckoning). Try it in the widget below.</p>`},
  { h: 'What is navigation?', html: `
    <p>Two fundamental problems:</p>
    <ol>
      <li><b>Where am I?</b> Recognise a specific familiar place (this is my living room); or, even in an unfamiliar place, recognise <i>what kind of place</i> it is (city street, desert), and the <i>geometry</i> of the current location.</li>
      <li><b>How do I get from A to B?</b> If you can see or hear B, you can “beacon” toward it. Otherwise you need a <b>mental map</b>, your location and heading on it, and knowledge of which routes are possible (“navigational affordances” such as doors, halls, barriers).</li>
    </ol>
    <div class="exp"><p><b>Cognitive maps (Tolman, Ritchie &amp; Kalish, 1946).</b> A rat is trained on a winding maze. When the learned route is blocked, it chooses a path that heads <i>toward the goal</i> — it must have something like a map in its head. You do too: close your eyes and plan a route across town. You need your current position, your current <b>heading</b>, the desired heading, and a way to regain bearings when lost (“reorientation”, Lecture 9).</p></div>`},
  { h: 'The parahippocampal place area (PPA)', html: `
    <p>Scenes &gt; objects reveals a region in the parahippocampal cortex in every subject: the <b>PPA</b>. <i>Why</i> does it respond more to scenes than objects? Is the contrast a minimal pair? Candidate reasons: visual/semantic complexity, multiplicity of objects, or <b>spatial layout</b>.</p>
    <div class="exp"><p><b>Furniture vs. empty rooms.</b> Predictions differ: complexity/multiplicity predict furniture &gt; empty; layout predicts furniture &lt; or ≈ empty. The localizer-defined PPA responded 1.3 (scenes), 0.5 (furniture <i>without</i> a room), and 1.2 (empty rooms) % signal change: <b>layout</b> is what drives it.</p></div>
    <div class="exp"><p><b>Familiar vs. unfamiliar.</b> Do MIT students’ PPAs respond more to MIT scenes than Tufts scenes (and vice versa for Tufts students)? Result: 1.9 vs 1.8, not significant. The PPA does <i>not</i> do anything that requires knowing the specific place.</p></div>`},
  { h: 'The rest of the scene network', html: `
    <ul>
      <li><b>PPA</b> — perceiving the scene (what kind of place, its layout).</li>
      <li><b>OPA / TOS</b> (occipital place area, transverse occipital sulcus) — layout and navigational affordances.</li>
      <li><b>RSC</b> (retrosplenial complex) — getting your bearings: location and orientation with respect to your mental map. Patients with RSC damage recognise their neighbourhood’s landmarks and feel familiar, yet can’t find their way in familiar places and can’t learn new routes.</li>
    </ul>
    <p>Explore the three regions in 3D: click the chips on the right to focus each.</p>
    <p class="srcline">The lecture also introduces <b>fMRI adaptation</b> (reduced response to a repeated stimulus) as a tool for asking what a scene region treats as “the same”.</p>`},
  ],
  terms: [['Path integration', 'Keeping track of your position by integrating your own movement (speed and direction) over time; also “dead reckoning”.'],
    ['Cognitive map', 'An internal representation of the layout of the environment.'],
    ['PPA', 'Parahippocampal place area: scene-selective cortex that responds to spatial layout.'],
    ['RSC', 'Retrosplenial complex: links the current view to your cognitive map (location and heading).'],
    ['OPA', 'Occipital place area (also TOS): scene-selective region involved in layout and path affordances.'],
    ['Beaconing', 'Navigating toward a visible or audible goal.'],
    ['Navigational affordances', 'The routes that are possible from where you are (doorways, paths).']],
  think: ['What does the furniture vs. empty-room result tell us about what the PPA computes?', 'Why can you navigate in a new city even though you’ve never been there?'],
  widgets: ['path-integration'] },

{ n: 9, title: 'Navigation II', part: 3, status: 'slides', video: 'ppxK4R8XWfU',
  tagline: 'Place cells, head-direction cells, grid cells, border cells — and how we regain our bearings when lost.',
  big: 'A family of neurons in the hippocampal formation — place, head-direction, grid and border cells — implements a cognitive map, and the same machinery may represent more than physical space.',
  regions: ['hippocampus', 'retrosplenial', 'parahippocampal', 'opa'],
  sections: [
  { h: 'Four kinds of space cells', html: `
    <ul>
      <li><b>Place cells</b> (hippocampus CA1/CA3): a cell fires when the animal is in a particular location, its <b>place field</b> (compare a visual neuron’s receptive field). Place cells have been recorded in rats, bats (including 3D space), and humans (Ekstrom et al., 2003: neurosurgery patients navigating a virtual town).</li>
      <li><b>Head-direction cells</b> (e.g. subiculum): the brain’s compass. Each cell prefers one direction; a population represents all 360°. They combine vision, vestibular and other inputs. Bats keep their sense of direction over 30–50 miles of flight, even after flipping upside-down.</li>
      <li><b>Grid cells</b> (entorhinal cortex): firing at the vertices of a hexagonal lattice tiling the environment. Thought to support the coding of <b>metric distance</b>; with head-direction cells they can compute a displacement vector for path integration. Shared the 2014 Nobel Prize with place cells.</li>
      <li><b>Border cells</b>: code your position relative to boundaries/obstacles — the shape of surrounding space (see reorientation, below).</li>
    </ul>
    <p>Try all four in the <b>cell simulator</b> below.</p>`},
  { h: 'Reorientation: getting your bearings after being lost', html: `
    <p>You come up from the subway in Manhattan and you know your stop but not which way is which. You have a map and your location in it, but how should the map be aligned with the street? An evolutionarily old system solves this:</p>
    <div class="exp"><p><b>The geometric module (Cheng &amp; Gallistel, 1986).</b> Disoriented rats searching for food in a rectangular room use the <b>room’s shape</b> (long wall vs. short wall) and make “rotational errors” — even when colour or stripe <i>features</i> would disambiguate. The same holds in 18–24-month-old infants and in adults under verbal shadowing. The idea: the geometric module uses only layout, and is “informationally encapsulated” — the info exists but this system doesn’t have access to it. (Some pushback, but it is partly true.)</p></div>
    <p><b>Julian et al. (2015):</b> mice use features to identify <i>which place</i> they’re in, yet use only geometry to determine <i>orientation</i> in that known place.</p>
    <p><b>Keinath et al. (2017):</b> disoriented mice foraging in a rectangular box have place fields that are sometimes off by 180° — and when one cell rotates, they all do. The rotation of the place-cell map predicts where the mouse searches for food: a strong link between place cells and behaviour.</p>`},
  { h: 'Not “just” for space', html: `
    <ul>
      <li><b>Time and memory.</b> Nielsen et al. (2015): participants wore a lifelogging device for a month. Hippocampal fMRI patterns for re-lived experiences were more similar for events nearby in space (100 m–30 km) and in time (15 h–1 month).</li>
      <li><b>Conceptual spaces.</b> Grid-like responses appear for 2D conceptual spaces in many regions (Constantinescu et al., 2016); hippocampal activity fits a 2D “social space” of power × affiliation in a role-playing game (Tavares et al., 2015).</li>
      <li><b>Social place cells.</b> Bat hippocampal neurons also represent the <i>location of another bat</i> (Omer et al., 2018).</li>
      <li><b>Thinking, not just representing.</b> As rats pause at a maze junction, the position decoded from place cells sweeps ahead down alternative paths (Johnson &amp; Redish, 2007) — a possible mechanism of deliberation.</li>
    </ul>`},
  { h: 'Putting the network together', html: `
    <p><b>PPA</b> and <b>OPA</b> perceive the scene; <b>RSC</b> gets your bearings relative to the map; <b>hippocampus / entorhinal cortex</b> hold the map itself, with place, grid, head-direction and border cells.</p>`},
  ],
  terms: [['Place cell', 'Hippocampal neuron firing when the animal is in a specific place (its place field).'],
    ['Grid cell', 'Entorhinal neuron that fires at the nodes of a hexagonal lattice covering the environment.'],
    ['Head-direction cell', 'Neuron that fires when the animal faces a particular direction.'],
    ['Border cell', 'Neuron that fires near a boundary (wall) of the environment.'],
    ['Geometric module', 'A system that reorients using the shape of the environment only, ignoring surface features.'],
    ['Reorientation', 'Regaining your heading after disorientation.']],
  think: ['Why would an animal need both grid cells and place cells?', 'If the same cells code “space” for social relations, what does that suggest about the hippocampus’ role?'],
  widgets: ['spatial-cells'] },

{ n: 10, title: 'Development, Nature & Nurture I', part: 4, status: 'slides', video: 'kAX_PRnliMo',
  tagline: 'Where does knowledge come from? Kant vs. empiricists, brain development basics, and the first test case: faces.',
  big: 'Most neurons and long-range connections are in place at birth, but the brain grows and rewires dramatically in the first years — so “innate vs. learned” is an empirical question that must be asked region by region.',
  regions: ['fusiform', 'early_visual'],
  sections: [
  { h: 'Where does knowledge come from?', html: `
    <p><b>Empiricists</b> (Locke, Hume): all knowledge comes from experience. <b>Kant</b>: experience alone is not enough; we need “a priori conditions” of cognition given before experience — space and time are organising principles of the mind, not the result of experience. Is this just empty philosophy? <b>No: it’s an empirical question</b>. Which aspects of the brain are innate and which learned?</p>
    <p>Consider the systematic structure of visual cortex: regions specialised for shape, colour, motion, faces, places and bodies are found in approximately the same location in nearly every normal person. How does it get wired up? Innately specified, or learned from experience — or both?</p>`},
  { h: 'Basics of brain development', html: `
    <ul>
      <li><b>At birth:</b> most neurons are already generated (prenatally) and most long-range connections are in place.</li>
      <li><b>Rapid change in the first 1–2 years:</b> brain volume doubles in the first year; cortical thickness and surface area increase sharply; neurons become far more complex and synapse counts rise greatly; <b>myelination</b> starts before birth, proceeds rapidly in the first years, then continues more slowly through adolescence.</li>
    </ul>
    <p><b>Grey vs. white matter reminder:</b> grey matter = cell bodies (cortex); white matter = myelinated axons — long-distance “wires”, visible in gross dissection.</p>
    <p>Slide a development timeline in the <b>widget</b> below (schematic).</p>`},
  { h: 'Test case A: faces and the FFA', html: `
    <p>Theoretical poles: (A) a very simple innate “precursor” plus learning (e.g. an innate face-like template that grabs attention), versus (B) a nearly adult-like system present at birth, needing only light tuning. What data can constrain it? (1) the initial state; (2) change over time; (3) the causal roles of experience and maturation — which are deeply confounded in normal development (puberty, for instance, arises long after birth but is innate).</p>
    <h3>What can newborns do?</h3>
    <ul>
      <li><b>Face detection and preferential attention to faces</b> (Goren et al., 1975; Johnson et al., 1991, tested within an hour of birth). It may use simple cues, and only during the first ~2 months — perhaps enough to bootstrap learning.</li>
      <li>Discrimination of identity and recognition across view change.</li>
      <li>Signatures of <b>holistic processing</b>: the inversion effect and the <b>composite face effect</b> (Young et al., 1987): you’re slower to identify the top half of a face when it is aligned with a different bottom half than when misaligned, because you can’t ignore the whole.</li>
    </ul>
    <div class="callout"><p>Spoiler from the lecture: <b>lots of fascinating findings, but a clear story is not yet available.</b> Lecture 11 continues.</p></div>`},
  ],
  terms: [['Nature vs. nurture', 'The question of how much of the mind and brain’s organisation is genetic versus due to experience.'],
    ['Myelination', 'Fatty insulation of axons that speeds conduction, developing through adolescence.'],
    ['Composite face effect', 'Difficulty in identifying half of a face when it is aligned with another half — evidence for holistic processing.'],
    ['A priori', 'Prior to experience (Kant).']],
  think: ['What would count as evidence for a “simple innate precursor plus learning” account of face perception?', 'Why are experience and maturation hard to disentangle in normal development?'],
  widgets: ['dev-curves'] },

{ n: 11, title: 'Development, Nature & Nurture II (2018)', part: 4, status: 'slides', video: 'xA00vkxG3lE',
  tagline: 'Connectivity fingerprints, rewired ferrets, the visual word form area — and what happens after damage or blindness.',
  big: 'Cortical function seems to depend on both experience and innate connectivity: long-range connections present at birth may “instruct” where specialised regions emerge.',
  regions: ['fusiform', 'thalamus', 'auditory', 'early_visual', 'parahippocampal'],
  sections: [
  { h: 'Recap: what is innate about face perception?', html: `
    <p>Maybe not that much. There’s a bias to look at faces (a simple template may suffice); newborns — and face-deprived monkeys — discriminate faces well, perhaps without face-specific mechanisms; and <b>face patches apparently need experience to develop</b>. But then why do they always arise in the same place — pre-existing selectivity? connectivity? Deep-net models can ask what must be built in, what experience is needed, and why computationally we have such regions at all.</p>`},
  { h: 'Connectivity fingerprints', html: `
    <p><b>Diffusion tractography</b> follows the restricted diffusion of water along axon bundles to reconstruct structural connections. It works well for big fibre bundles, is fallible for small ones, and is the best method we have in humans. Each voxel has a <b>connectivity fingerprint</b>: its connection strength to a set of anatomical regions.</p>
    <div class="exp"><p><b>Saygin et al. (2012, 2016); Osher et al. (2016).</b> A voxel’s connectivity fingerprint predicts its function in adults — whether it is face-, scene- or body-selective. The FFA is distinct from its neighbours in connectivity. And since most long-range connections are present at birth, connectivity might <i>play a role in development</i>.</p></div>`},
  { h: 'Rewired ferrets', html: `
    <div class="exp"><p><b>Sur et al.; Roe et al.; von Melchner et al.</b> At birth, visual input is surgically redirected to the auditory pathway (auditory thalamus → A1). If input alone determined cortical function, A1 should now take on V1’s function. It does: A1 responds to visual input, develops orientation columns, and the ferret “sees” — when these neurons are active the animal behaves as if it saw. So visual input <b>instructs</b> the region.</p></div>
    <p>But experience and connectivity together determine cortical function — and this is a ferret. What about humans?</p>`},
  { h: 'The visual word form area (VWFA)', html: `
    <p>Humans have been reading for only a few thousand years — far too short for natural selection to craft innate machinery for letters. Yet a small left-hemisphere region responds more to words than to line drawings: the <b>VWFA</b>. If it must be wired up by experience, how does it end up in the <i>same place</i> in everyone?</p>
    <div class="exp"><p><b>Saygin et al. (2016).</b> The location of a child’s VWFA at age 8 can be predicted from the connectivity fingerprint of cortex at age 5 — before the region even arises. <b>Connectivity instructs functional development</b>.</p></div>`},
  { h: 'Taking stock', html: `
    <ul>
      <li>The basic structure of the brain is innate: most neurons and long-range connections exist at birth.</li>
      <li>Selective cortical regions appear to depend on experience: face-deprived monkeys lack face patches; ferret A1 “sees”; the VWFA can’t be innate.</li>
      <li>Innate long-range connectivity may specify <i>where</i> experience-dependent specialisation arises.</li>
    </ul>
    <div class="callout"><p>So is it all over for Kant? The lecture’s answer: not exactly. Some structure is given before experience (connections, perhaps basic knowledge of space) — which parts, and how much, remains an empirical question that the course keeps asking.</p></div>
    <h3>What if brain organisation could differ?</h3>
    <p>The outline continues with two natural experiments: <b>reorganisation after brain damage</b> and <b>very different input, e.g. blindness</b>. Studies of people blind from birth find that “visual” cortex is recruited by other tasks such as language and Braille reading, while some category-related organisation survives without vision — evidence that regional specialisation reflects both innate constraints and experience.</p>
    <p class="srcline">The 2018 lecture also revisits navigation development and reorientation (see Lecture 9).</p>`},
  ],
  terms: [['Diffusion tractography', 'MRI method that infers white-matter pathways from the direction of water diffusion.'],
    ['Connectivity fingerprint', 'A region’s pattern of connections to other regions; predicts its function.'],
    ['VWFA', 'Visual word form area, a left ventral temporal region selective for written words.'],
    ['Rewired ferret', 'Ferrets whose visual input was redirected to auditory cortex at birth; A1 develops visual properties.']],
  think: ['Why does the VWFA result argue against a purely innate “reading module”, yet also against a purely experience-driven account?', 'What does the rewired-ferret experiment show about the role of input?'],
  widgets: ['rewired'] },

{ n: 12, title: 'Brain-Machine Interface', part: 4, status: 'notes', video: null,
  tagline: 'Reading the brain to move a cursor, a robotic arm — or a voice.',
  big: 'Because populations of neurons in motor cortex encode movement intentions, we can decode them in real time and turn thought into action.',
  regions: ['motor', 'somatosensory', 'dlpfc'],
  missing: 'No video, slides or notes exist for this lecture in the course resources. This is a study guide written from general knowledge of the field, linked to the course’s decoding ideas (Lectures 7 and 17).',
  sections: [
  { h: 'The idea', html: `
    <p>A <b>brain–machine (or brain–computer) interface</b> records neural activity, <b>decodes</b> the user’s intention, and uses it to control an external device — and sometimes feeds sensory information back. It is neural decoding (Lecture 7) put to work in real time.</p>
    <h3>Population coding in motor cortex</h3>
    <p>Individual motor-cortex neurons are broadly tuned to movement direction: each fires most for a “preferred” direction, less for others (a cosine-like tuning curve). No single neuron is precise, but the <b>population vector</b> — the sum of each neuron’s preferred direction weighted by its firing — points quite accurately in the movement direction (Georgopoulos et al., 1980s). Try it in the <b>decoder widget</b>.</p>`},
  { h: 'How a BMI works', html: `
    <ol>
      <li><b>Record</b> — implanted microelectrode arrays (e.g. Utah arrays with ~100 electrodes), surface ECoG, or non-invasive EEG.</li>
      <li><b>Decode</b> — a model (population vector, Kalman filter, neural network) maps firing rates to cursor velocity or intended movement.</li>
      <li><b>Act</b> — the output drives a cursor, a robotic arm, a speller, or a speech synthesiser.</li>
      <li><b>Feedback</b> — the user sees the result and adapts: brain and decoder learn together (closed loop). Sensory feedback by stimulating somatosensory cortex can add a sense of touch.</li>
    </ol>
    <h3>What has been achieved</h3>
    <ul>
      <li>People with paralysis moving cursors and controlling robotic arms with intracortical arrays (BrainGate and other groups).</li>
      <li>Decoding attempted handwriting, and attempted speech, from sensorimotor cortex into text at conversational speeds (recent studies).</li>
    </ul>
    <div class="warn"><p>The decoding is trained per person, drifts over days (neural signals change), and needs surgery. Non-invasive EEG interfaces are safer but far slower and noisier — the same spatial-resolution trade-off as in Lecture 5.</p></div>`},
  { h: 'Why it matters for understanding the brain', html: `
    <ul>
      <li>It shows that information is <b>distributed</b> across populations, as MVPA assumes.</li>
      <li>Learning to control a BMI shows the plasticity of motor cortex.</li>
      <li>It raises ethical questions: privacy of neural data, agency, equitable access.</li>
    </ul>`},
  ],
  terms: [['Brain–machine interface', 'A system that decodes neural activity to control a device (and possibly feeds back sensation).'], ['Population vector', 'Sum of neurons’ preferred directions weighted by firing rate; estimates the intended movement.'], ['Tuning curve', 'A neuron’s response as a function of a stimulus or movement parameter.'], ['Closed loop', 'The user sees the effect of the decoder output and adapts.']],
  think: ['Why does averaging many broadly-tuned neurons give a precise estimate?', 'What differences in what can be decoded would you expect between EEG and an implanted array?'],
  widgets: ['pop-vector'] },
];
