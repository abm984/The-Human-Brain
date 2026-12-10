// Part I — Foundations (Lectures 1–3)
export default [
{ n: 1, title: 'Introduction', part: 1, status: 'slides', video: 'ba-HMvDn_vU',
  tagline: 'Why study the human brain, and how to ask the right questions about it.',
  big: 'The brain is not amorphous mush: it has structure, with different parts doing different (sometimes strikingly specific) things — and that organization reveals the architecture of the mind.',
  regions: ['fusiform', 'parahippocampal', 'lateral_occipital', 'tpj', 'broca', 'auditory', 'ips'],
  sections: [
  { h: 'Why study the human brain at all?', html: `
    <p>The course opens with four reasons, from the personal to the profound:</p>
    <ol>
      <li><b>To know thyself.</b> You would die without your heart, but your <i>identity</i> lives in your brain — which is why we do heart transplants and not brain transplants.</li>
      <li><b>To understand the origins and limits of human knowledge.</b> Does the structure of our brain shape the structure of our thought? This is “empirical epistemology”.</li>
      <li><b>To advance AI.</b> Deep networks are astonishing at pattern recognition — but when ResNet-200 was tested on photos with objects in unusual positions and orientations (Katz &amp; Barbu), accuracy dropped from about 71% to about 25%, while humans stayed good. What people do that machines do not is <i>build models to understand the world</i> — why is the man on the scale in the famous photo funny? Why is the president smiling?</li>
      <li><b>Because it is the greatest intellectual quest of all time.</b> No current AI can navigate new situations, learn from the brain’s example, infer what others believe, use language to communicate, write music to express feelings, or invent mathematics to build bridges and medicines.</li>
    </ol>`},
  { h: 'The central question: how does the brain give rise to the mind?', html: `
    <p>You can study the brain at many levels — molecules, single neurons, circuits, regions, networks of regions. This course asks a somewhat different question: <b>how does the brain give rise to the mind?</b> To answer it you must <i>start with the mind</i>: the mental functions (perception, cognition, language, thinking about people) and what each one computes.</p>
    <p>For each mental function the course asks two things: (1) how does it work in minds — what is computed and how? — and (2) what is its brain basis — is there specialised machinery, what information is represented, when and how?</p>
    <div class="callout"><p>Kanwisher’s analogy: studying the biology of the brain without the mental functions it implements would be like studying the physical properties of a book without considering the meaning of its text. That is why a large part of the course is really <b>cognitive science</b>.</p></div>`},
  { h: 'Themes you will see again and again', html: `
    <ul>
      <li><b>Specificity.</b> After damage, a person does not just become “overall dumber”. Different parts do different things; some parts do <i>extremely</i> specific things (not all parts, but some). Good news for science: divide and conquer.</li>
      <li><b>Not where, but what.</b> The point is a precise <i>functional characterisation</i> of each part — what it represents and computes — not just a location on a map.</li>
      <li><b>Change.</b> How do brains change over development, with learning and experience, and after injury?</li>
      <li><b>Methods.</b> “So many methods!” — each with strengths and limitations. Knowing which method can answer which question is a core skill.</li>
    </ul>
    <p>All of this is quite recent. Around 1990 we knew very little about the functional organisation of the human brain; today we know the approximate function of <b>dozens</b> of brain regions, which has made a great deal of progress possible.</p>`},
  { h: 'What the course covers', html: `
    <p>The course focuses on mental functions whose brain bases are best understood:</p>
    <ul>
      <li>visual perception of colour, shape, and motion;</li>
      <li>visual recognition of <b>faces, places, bodies and words</b>;</li>
      <li>perceiving scenes and <b>navigation</b>;</li>
      <li>representing numerical quantity;</li>
      <li>perceiving <b>speech and music</b>;</li>
      <li>understanding <b>language</b>;</li>
      <li>understanding <b>other minds</b>.</li>
    </ul>
    <p>For each one you will ask five questions: <b>A.</b> Is it implemented in its own specialised hardware? <b>B.</b> Do multiple regions contribute? <b>C.</b> What does each region do? <b>D.</b> How does the system develop? <b>E.</b> Are there homologues in other species, or is it uniquely human?</p>
    <p>Along the way: What is special about the human brain? Where does knowledge come from — how much is genetic and how much is experience? How plastic are brains? Can we think without language? Can we perceive, understand and decide without awareness?</p>
    <div class="warn"><p>Topics that are <i>not</i> covered in depth: motor control, subcortical function (basal ganglia, habits), and decision making. They are important — they were just outside the scope.</p></div>`},
  { h: 'Tools of the trade (preview)', html: `
    <p>To understand a mental function you can use <b>psychophysics</b> (reaction time, accuracy, illusions), <b>neuropsychology</b> (patients with brain damage), <b>fMRI</b>, <b>neurophysiology</b> (recording from neurons in animals, and in humans via ECoG), <b>EEG/ERPs</b>, <b>MEG</b> and <b>diffusion tractography</b>. The next lectures introduce each with the same running example: face perception.</p>
    <p class="srcline">Bonus listening: the “Chalk Radio” podcast with Prof. Kanwisher (<i>Sketching a Picture of the Mind</i>) is included in the course resources as a transcript.</p>`},
  ],
  terms: [['Cognitive neuroscience', 'The study of how brain activity gives rise to mental functions such as perception, memory, language and thought.'],
    ['Functional specificity', 'The idea that some brain regions respond selectively to — and are specialised for — a particular kind of information, such as faces.'],
    ['Localization of function', 'Linking particular mental functions to particular brain regions; Broca’s 1861 case was the first major example.']],
  think: ['What would you expect to happen to a person’s abilities if a brain region were specialised for just one mental function and it were damaged?', 'Why might “where” a function is located be less important than “what” the region computes?'],
  widgets: ['scales'] },

{ n: 2, title: 'Neuroanatomy', part: 1, status: 'slides', video: 'bAkuNXtgrLA',
  tagline: 'The bare basics of the brain — and what it takes to call a patch of cortex a “visual area”.',
  big: 'A cortical area is a region distinct from its neighbours in function, connectivity and (sometimes) cell structure — and area MT, the motion area, meets all the criteria.',
  regions: ['early_visual', 'lateral_occipital', 'somatosensory', 'thalamus', 'hippocampus', 'amygdala', 'cerebellum', 'brainstem'],
  sections: [
  { h: 'Why do we need to see motion?', html: `
    <p>The lecture opens with a motion demo and a question that Marr (the assigned reading) teaches us to ask of any perceptual ability: <i>what is it for, ecologically, and what is computationally hard about it?</i> We use motion to see where things are going — to avoid predators or catch prey, to catch a ball, to segment objects from background. If you had to write code that takes video and decides whether an object is moving and in which direction, what would it look like? Might this ability be important enough that the brain builds special machinery for it? (Spoiler: yes.)</p>`},
  { h: 'Bare basics', html: `
    <ul>
      <li>About <b>100 billion neurons</b> (10<sup>11</sup>), each with thousands of synapses.</li>
      <li>The brain runs on about <b>20 watts</b> — IBM’s Watson used about 20,000.</li>
      <li>The main focus of the course is the <b>cortex</b>: the folded outer sheet, with roughly the area of a large pizza.</li>
    </ul>
    <h3>Four major components</h3>
    <table class="t"><tr><th>Component</th><th>What it is</th></tr>
      <tr><td><b>Brainstem &amp; cerebellum</b></td><td>Vital functions, relay of sensory/motor pathways; the cerebellum coordinates movement.</td></tr>
      <tr><td><b>Limbic / subcortical regions</b></td><td>Thalamus, hippocampus, amygdala, basal ganglia and more.</td></tr>
      <tr><td><b>White matter</b></td><td>Bundles of myelinated axons connecting regions. About <b>45%</b> of the human brain (10% of a mouse brain).</td></tr>
      <tr><td><b>Cerebral cortex</b></td><td>The outer sheet of cell bodies where much information processing happens.</td></tr></table>
    <p>Try these in the <a href="#/brain">3D Brain Explorer</a>: switch off the cortex and the deep structures appear.</p>
    <h3>Finding your way around: anatomical directions</h3>
    <table class="t"><tr><th>Term</th><th>Meaning</th></tr>
      <tr><td>Anterior / posterior (rostral / caudal)</td><td>Toward the front / toward the back</td></tr>
      <tr><td>Dorsal / ventral</td><td>Toward the top / toward the bottom</td></tr>
      <tr><td>Medial / lateral</td><td>Toward the midline / toward the side</td></tr>
      <tr><td>Sagittal / coronal / axial (horizontal)</td><td>Slices: left–right split / front–back split / top–bottom split</td></tr></table>
    <p>The four lobes: <b>frontal</b> (planning, language production, movement), <b>parietal</b> (space, number, attention), <b>temporal</b> (hearing, language, object recognition, memory), <b>occipital</b> (vision). The <b>central sulcus</b> separates frontal from parietal; the <b>lateral (Sylvian) fissure</b> separates the temporal lobe from the frontal and parietal lobes.</p>`},
  { h: 'Why white matter matters', html: `
    <ol>
      <li>It is 45% of the human brain.</li>
      <li>We cannot understand cortex without knowing the connections between regions.</li>
      <li>A region’s connections act as a “fingerprint” that can reveal homologies across species.</li>
      <li>Connections may play a causal role in a region’s development.</li>
      <li>Disruptions of white matter may underlie clinical disorders.</li>
      <li>Structural connectivity strongly constrains circuit and brain design.</li>
    </ol>
    <p>(These ideas return in Lecture 11 and Lecture 21.)</p>`},
  { h: 'Receptive fields and retinotopic maps', html: `
    <div class="exp"><p>Place an electrode next to a cell in monkey visual cortex while the monkey stares at a fixation spot. Stimulate different parts of visual space. The cell responds more to one part of space than to others — its <b>receptive field</b>. Many cells are also tuned to shape, colour, or direction of motion.</p></div>
    <p>Nearby cells in cortex have nearby receptive fields, producing <b>retinotopic maps</b>: adjacent parts of the visual scene map to adjacent parts of cortex. V1 (“primary visual cortex”, “striate cortex”) in macaques (Tootell et al., 1982, deoxyglucose) and in humans (fMRI at 7T, Polimeni et al.) both show this.</p>`},
  { h: 'What is a cortical area?', html: `
    <p>A region of cortex counts as an <b>area</b> if it is distinct from its neighbours in:</p>
    <ul><li><b>Function</b> (what it responds to / computes)</li><li><b>Connectivity</b> to other areas (a “connectivity fingerprint”)</li><li>(Sometimes) <b>cytoarchitecture</b> — layer structure and cell types</li></ul>
    <p>The cytoarchitecture idea is old: Korbinian Brodmann (1868–1918) identified 52 areas, thinking of them as like organs: “The specific histological differentiation of the cortical areas proves irrefutably their specific functional differentiation.” It is very clear for primary sensory and motor cortex and less clear elsewhere.</p>`},
  { h: 'Case study: motion area MT (V5)', html: `
    <p>MT meets all three criteria — and the <i>function</i> story shows how many methods converge:</p>
    <table class="t"><tr><th>Method</th><th>Finding</th></tr>
      <tr><td>Single-unit recording (monkey)</td><td>Neurons tuned to direction of motion; nearby neurons share direction preference.</td></tr>
      <tr><td>fMRI (human)</td><td>An area selectively engaged by motion.</td></tr>
      <tr><td>Psychophysics (motion aftereffect)</td><td>Adaptation to one direction biases perception — evidence for direction-selective channels.</td></tr>
      <tr><td>Microstimulation (monkey)</td><td>Stimulating MT biases motion perception — a causal role.</td></tr>
      <tr><td>Lesions (human)</td><td>Bilateral damage causes <b>akinetopsia</b>: the patient can no longer perceive motion (Zihl et al., 1983).</td></tr></table>
    <p>MT also has distinctive <b>connectivity</b> (Felleman &amp; Van Essen, 1991) and <b>cytoarchitecture</b> (heavily stained for cytochrome oxidase, a marker of high metabolic activity).</p>
    <div class="callout"><p>Remember the logic: <b>converging evidence from several methods</b> is how a function gets assigned to a region. No single method, on its own, nails it.</p></div>`},
  ],
  terms: [['Receptive field', 'The region of visual space (or body surface, or sound frequency) in which a stimulus makes a particular neuron respond.'],
    ['Retinotopy', 'Orderly mapping in which neighbouring points on the retina are represented by neighbouring points in visual cortex.'],
    ['V1 / striate cortex', 'Primary visual cortex, in the calcarine sulcus; first cortical stage of vision.'],
    ['Cytoarchitecture', 'The cellular organisation (layers and cell types) of a piece of cortex.'],
    ['Akinetopsia', 'Inability to perceive visual motion, caused by bilateral damage to area MT.'],
    ['White matter', 'Myelinated axon bundles that connect brain regions; about 45% of human brain volume.'],
    ['Grey matter', 'Cell bodies and dendrites, e.g. the cortex.'],
    ['LGN', 'Lateral geniculate nucleus of the thalamus, relaying retinal input to V1.']],
  think: ['A neuron fires when a bar is moving up-and-right in one part of the visual field. What would you need to show to conclude that its area is “MT”?', 'Why is a lesion study stronger evidence of a region’s role than a single-neuron recording?'],
  widgets: ['mt-tuning'] },

{ n: 3, title: 'Master Class: Human Brain Dissection', part: 1, status: 'notes', video: null,
  tagline: 'A guided tour of the structures you would see in a real dissection — now in 3D.',
  big: 'Gross anatomy gives you the map: lobes, landmarks and deep structures that every later lecture refers to.',
  regions: ['motor', 'somatosensory', 'early_visual', 'auditory', 'thalamus', 'caudate', 'putamen', 'pallidum', 'hippocampus', 'amygdala', 'brainstem', 'cerebellum'],
  missing: 'This lecture was an in-class dissection: there is no video, no slides and no notes in the course resources. The text below is a study guide based on standard neuroanatomy and on what Lecture 2 said it would prepare you for — not a transcript of the class.',
  sections: [
  { h: 'What a dissection shows you', html: `
    <p>A real human brain dissection moves from outside to inside. Use the <b>guided tour</b> below to step through the same sequence on the 3D model.</p>
    <ol>
      <li><b>Membranes.</b> The brain is wrapped in three meninges — <i>dura</i> (tough outer), <i>arachnoid</i> (spider-web middle), <i>pia</i> (thin layer sticking to the surface). Cerebrospinal fluid fills the space under the arachnoid.</li>
      <li><b>Surface landmarks.</b> The cortex is folded into <b>gyri</b> (ridges) and <b>sulci</b> (grooves). Key landmarks: the <b>central sulcus</b> (frontal | parietal; motor in front, somatosensory behind), the <b>lateral fissure</b> (temporal lobe below), the <b>calcarine sulcus</b> on the medial occipital lobe (primary visual cortex), and the <b>parieto-occipital sulcus</b>.</li>
      <li><b>Grey vs. white matter.</b> A slice shows the thin dark cortex (grey) over pale white matter. White matter is myelinated axons — including the <b>corpus callosum</b>, the great bridge of roughly 200 million axons between the hemispheres.</li>
      <li><b>Ventricles.</b> Fluid-filled chambers (lateral, third, fourth) hollowed out inside the brain.</li>
      <li><b>Deep nuclei.</b> The <b>thalamus</b> (sensory relay), the <b>basal ganglia</b> (caudate, putamen, pallidum — movement and habits), and in the temporal lobe the <b>hippocampus</b> (named for the sea horse) and the <b>amygdala</b>.</li>
      <li><b>Brainstem and cerebellum.</b> Midbrain, pons and medulla lead down to the spinal cord; the cerebellum sits behind, with finely folded folia.</li>
    </ol>`},
  { h: 'How this connects to the rest of the course', html: `
    <ul>
      <li>The thalamus’s <b>LGN</b> carries vision to V1 (Lecture 2), the <b>MGN</b> carries sound to A1 (Lecture 15).</li>
      <li>The hippocampus contains <b>place cells</b> (Lecture 9).</li>
      <li>White-matter bundles are what <b>diffusion tractography</b> reconstructs (Lectures 11, 21).</li>
      <li>The cortex is the focus of nearly every lecture; the deep structures are mostly seen in dissection and are only touched on in the course.</li>
    </ul>
    <div class="callout"><p>Tip: a <b>coronal</b> slice at the level of the thalamus is the classic dissection image: you can see cortex, white matter, lateral ventricles, caudate, putamen, and the corpus callosum on top. In the 3D explorer, cut the brain with the <b>coronal slider</b> to imitate it.</p></div>`},
  ],
  terms: [['Gyrus / sulcus', 'A ridge / a groove of the folded cortex.'], ['Corpus callosum', 'The large white-matter bundle connecting the two hemispheres.'], ['Meninges', 'The three membranes (dura, arachnoid, pia) that cover the brain.'], ['Basal ganglia', 'Subcortical nuclei (caudate, putamen, pallidum…) involved in movement and habit learning.']],
  think: ['Which structures could you see only after removing the cortex? Which only after slicing through it?'],
  widgets: ['dissection-tour'] },
];
