// Part VI — Language & Social Minds (18–20); Part VII — Networks, Models & Attention (21–25)
export default [
{ n: 18, title: 'Language I', part: 6, status: 'slides', video: 'XRdJ5mXBo8A',
  tagline: 'What is language, and is it distinct from thought? Evidence from patients, from fMRI — and why individual localizers matter.',
  big: 'Language is universal and uniquely human, open-ended and compositional; evidence from global aphasia suggests you can think without language, and the specialised cortex for language is revealed only when you look in individual brains.',
  regions: ['broca', 'stg_sts', 'mtg_itg', 'temporal_pole', 'tpj'],
  sections: [
  { h: 'Review: representational similarity analysis', html: `
    <p>MVPA asks binary questions (<code>r(within) &gt; r(between)</code>). RSA looks at the full matrix of correlations among many conditions and lets you correlate that matrix with RSA matrices from behaviour (similarity ratings), neural recordings, or model predictions — without requiring spatial alignment. See Lecture 17.</p>`},
  { h: 'What is language?', html: `
    <ul>
      <li><b>Universal</b>: about 7,000 languages, all richly expressive (including sign languages).</li>
      <li><b>Uniquely human</b>: chimps and parrots achieve impressive feats, and Chaser the border collie knows over 1,000 nouns — but she cannot understand <i>who did what to whom, or why</i>. Animal communication is about narrow, restricted domains. Human language is <b>open-ended and compositional</b>: we combine words to say things never said before.</li>
    </ul>
    <p>What you know when you know a language:</p>
    <table class="t"><tr><th>Component</th><th>Example</th></tr>
      <tr><td><b>Phonology</b> — the sounds</td><td>“ba” vs. “pa” (or the sign equivalent)</td></tr>
      <tr><td><b>Semantics</b> — meanings of words and combinations</td><td>“cat” vs. “dog”</td></tr>
      <tr><td><b>Syntax</b> — structure/rules of sentences</td><td>“Shark bites man” vs. “Man bites shark”</td></tr>
      <tr><td><b>Pragmatics</b> — use of language</td><td>“It would be awesome if you would pass the salt.” ≈ “Please pass the salt.”</td></tr></table>
    <p>The next two lectures ask three questions: (1) Is language distinct from the rest of thought? (2) Does the language system have distinct components? (3) How is meaning represented in the brain?</p>`},
  { h: 'Could you think without language?', html: `
    <p>Some thinking clearly occurs without language: animals (e.g. numerosity), infants, and people whose language lacks the relevant words — such as the Pirahã, an Amazonian hunter-gatherer group whose language has no number words (Frank, Everett, Fedorenko &amp; Gibson, 2008): they handle some approximate-number tasks but make characteristic errors on exact matching, much like smart undergraduates prevented from counting.</p>
    <h3>Evidence from brain disorders</h3>
    <ul>
      <li><b>Intact language, impaired cognition</b> in some developmental disorders (Williams syndrome, language savants…), with partial overlap in others.</li>
      <li><b>Intact cognition, impaired language.</b> Broca (1861) studied patient “Tan” who lost speech but retained thought — language was the first mental function localised to a brain region (left frontal lobe). Tom Lubbock, an art critic with a brain tumour, wrote: “My language to describe things in the world is very small, limited. My thoughts when I look at the world are vast, limitless and normal, same as they ever were.”</li>
    </ul>
    <div class="exp"><p><b>Global aphasia (Varley et al.).</b> People with almost total loss of language (patients S.A., S.O., P.R.) can still do causal reasoning, judge nonverbal meaning and plausible events, do arithmetic, understand music, reorient, and think about other minds. <b>You can still think after you lose most of language.</b></p></div>
    <div class="warn"><p>Caveats: global aphasics <i>had</i> language during development (language is a key way we learn); deaf children given language late have trouble understanding others’ thoughts; and even if not necessary for thought, language can <i>influence</i> thought by making information salient — e.g. speakers of languages with absolute compass terms (“you have a bug on your southeast leg”) always know compass headings.</p></div>`},
  { h: 'What does fMRI say?', html: `
    <p>If language and thought are distinct in patients, language regions should respond only to language. Surprisingly, early imaging studies reported overlap with <b>arithmetic</b>, <b>music</b> (Broca’s and Wernicke’s areas activated by aspects of music), and <b>cognitive control</b> (Broca’s as a general resolver of competing representations). Their conclusion: language areas are not domain-specific.</p>
    <div class="callout"><p>How to resolve the contradiction? A methodological flaw in almost all of this prior work: <b>group averaging</b>. Language regions vary in exact location from person to person, so averaging blurs neighbouring but distinct regions together. Using <b>individual functional localizers</b> (as in Lecture 6) shows a language network that is selectively engaged by language and not by arithmetic, music or cognitive control — see Language II.</p></div>`},
  ],
  terms: [['Compositionality', 'Meaning of a complex expression is built from the meanings of its parts and how they are combined.'], ['Phonology / Syntax / Semantics / Pragmatics', 'Sounds / structure / meanings / use of language.'], ['Aphasia', 'Impairment of language after brain damage; global aphasia is severe loss of both production and comprehension.'], ['Broca’s area', 'Left inferior frontal region first linked to speech production.'], ['Individual localizer', 'A functional scan used to define a region in each person; avoids blurring caused by group averaging.']],
  think: ['What would it mean if language were not needed for thought, yet language regions were also used for thinking?', 'Why might group-averaged fMRI produce spurious overlap?'],
  widgets: ['garden-path'] },

{ n: 19, title: 'Language II', part: 6, status: 'notes', video: null,
  tagline: 'The language network, how it is organised, and how meaning might be represented.',
  big: 'A set of left frontal and temporal regions responds selectively to language across modalities; within it, syntax and word meaning are hard to pull apart, and the network is distinct from the domain-general multiple-demand system.',
  regions: ['broca', 'stg_sts', 'mtg_itg', 'temporal_pole', 'tpj', 'dlpfc'],
  missing: 'This class was cancelled — no video or notes exist. This study guide follows the question outline of Lecture 18 and standard findings in the field.',
  sections: [
  { h: 'A selective language network', html: `
    <p>Defining the language regions <i>in each person</i> by contrasting sentences with strings of non-words reveals a set of <b>left-lateralised frontal and temporal regions</b> (inferior frontal gyrus, middle frontal gyrus, anterior and posterior temporal cortex including the superior temporal sulcus and angular gyrus). These regions respond whether language is read, heard or signed; they respond little to arithmetic, music, working memory, cognitive-control tasks, or theory-of-mind stories — so the selectivity is strong.</p>
    <p>The same logic as the FFA applies: <b>localize functionally in each individual</b>, then measure responses to new conditions.</p>`},
  { h: 'Is there a division of labour inside the language network?', html: `
    <p>An obvious guess is that one region does syntax and another does word meaning. Surprisingly, most studies find that <b>every part of the language network responds to both</b> sentence structure and word meaning — with word-list and jabberwocky (“the florp glimmed the snabbit”) conditions yielding graded, overlapping responses. The network may implement combined lexical and syntactic processing rather than separate modules.</p>
    <p>Practise the structure/meaning distinction in the <b>widget</b> below.</p>`},
  { h: 'How is meaning represented?', html: `
    <ul>
      <li><b>Distributed semantic maps.</b> Encoding models show that words with related meanings activate neighbouring patches of cortex across a large swathe of temporal, parietal and prefrontal cortex.</li>
      <li><b>Amodal or linguistic?</b> Meaning seems to be coded in a way that is shared across reading and listening and, to a degree, between words and pictures.</li>
      <li><b>Decoding.</b> Sentence and concept meaning can be decoded from fMRI patterns using multi-voxel methods (Lecture 7) and compared across regions with RSA (Lecture 17).</li>
    </ul>`},
  { h: 'Language vs. other networks', html: `
    <p>Resting-state and task studies indicate that the language network is spatially adjacent to, but distinct from, the <b>multiple-demand (MD) network</b>, which responds to difficulty in all kinds of tasks (Lecture 21), and that it is correlated with, but separable from, the <b>theory-of-mind network</b> (Lecture 20).</p>`},
  ],
  terms: [['Language network', 'Left-lateralised frontal and temporal regions selectively engaged by language comprehension.'], ['Jabberwocky', 'Sentences with real syntax and function words but nonsense content words.'], ['Multiple-demand network', 'Domain-general frontoparietal network engaged by diverse demanding tasks.']],
  think: ['What would you predict if syntax and semantics had separate regions?', 'Why is a selective language network at odds with the early overlap claims?'],
  widgets: ['who-did-what'] },

{ n: 20, title: 'Mentalizing and Theory of Mind', part: 6, status: 'slides', video: 'pfZY5aDJazA',
  tagline: 'How do we understand other minds — and is there a part of the brain just for that?',
  big: 'The right temporo-parietal junction responds selectively when we think about other people’s thoughts, and it is critical for moral judgment.',
  regions: ['tpj', 'mpfc', 'precuneus', 'stg_sts', 'temporal_pole', 'insula'],
  sections: [
  { h: 'Why social cognition?', html: `
    <p>Humans are profoundly social. Other people are the source of our deepest happiness and greatest suffering (solitary confinement is among the worst punishments), much of what we know, and the greatest feats of humanity. Social cognition is a major driver of brain evolution and a large share of human cognition; impairment in understanding others (autism) is devastating.</p>
    <p>To understand an action you need (1) <i>what</i> is the person doing (observable), and (2) <i>why</i> — which requires inferring hidden mental states: <b>percepts</b> (what they can see or hear — what <i>we infer</i> they can see), <b>desires</b>, and <b>beliefs</b>.</p>
    <div class="callout"><p>Why did Romeo reach for the bottle? Observed: a hand reaching for a bottle. To understand: he <i>believes</i> the liquid is poison, he <i>wants</i> to die, he <i>believes</i> Juliet is dead. No computer system can do all this; no animal can (except in very restricted cases).</p></div>`},
  { h: 'The false-belief paradigm', html: `
    <p>The classic test: <b>Sally–Anne</b> (Wimmer &amp; Perner, 1983). Sally puts her ball in the basket and leaves; Anne moves it to the box. Where will Sally look? Typical children say “in the basket” (correctly using her false belief) by age <b>5</b>, whereas 3-year-olds fail, answering from reality. Children with autism pass false-belief tasks late or not at all — yet pass comparable <b>false photo</b> tasks (where the representation is an out-of-date photograph), so their difficulty is specific to mental representations, not to representing false things generally. Step through it in the <b>widget</b>.</p>`},
  { h: 'A brain region for thinking about thoughts', html: `
    <div class="exp"><p><b>Saxe &amp; Kanwisher (2003).</b> Subjects read false-belief stories (“Susie parked her sports car in the driveway… Nathan moved it into the garage… She expects to see her sports car”) and false-photo stories (“Satellite photos show the island as it was before the eruption”). Belief &gt; photo activated the <b>right TPJ</b> and the <b>mPFC</b> (25 subjects, p&lt;0.0001).</p></div>
    <p>Three hypotheses for what the region does: anything about a person, any internal invisible state, or thinking about thoughts specifically. <b>Saxe &amp; Powell (2006)</b> compared stories about a person’s external appearance, visceral body states (hunger), and thoughts. The rTPJ responded <b>significantly more to thoughts</b> than to external or visceral descriptions — so it is about <i>mental states</i>, not about people or bodily sensations.</p>
    <p>Is it only verbal? No: the rTPJ also responds when watching nonverbal animated films (Pixar shorts) at moments depicting characters’ mental states — a very general mechanism.</p>`},
  { h: 'Moral reasoning as a test case', html: `
    <p>Judging whether an act is blameworthy depends heavily on the agent’s intentions and beliefs (we forgive accidental harm). In people with autism, <b>less weight is given to beliefs</b> (less forgiveness of accidental harm). <b>TMS to the rTPJ disrupts moral judgment</b>, and MVPA in the TPJ can distinguish intentional from accidental harm — but not in ASD.</p>
    <p>The lecture closes with other facets of social cognition, e.g. perceiving not just individuals but <b>interactions between two people</b>. Lecture 21 then reviews theory of mind and turns to networks.</p>`},
  ],
  terms: [['Theory of mind (ToM) / mentalizing', 'Attributing beliefs, desires and intentions to others.'], ['False-belief task', 'Tests whether someone understands that others can hold beliefs that differ from reality.'], ['False-photo task', 'A control task with an outdated representation (a photo) rather than a mind.'], ['rTPJ', 'Right temporo-parietal junction: most selective region for mental-state reasoning.'], ['mPFC', 'Medial prefrontal cortex, part of the ToM and default networks.']],
  think: ['Why is the false-photo condition a good control for the false-belief condition?', 'What does the “external vs. visceral vs. thoughts” experiment rule out?'],
  widgets: ['sally-anne'] },

{ n: 21, title: 'Brain Networks', part: 7, status: 'slides', video: 'SchmVoc5NzY',
  tagline: 'White matter, tractography, and the networks revealed by correlations at rest.',
  big: 'Regions do not act alone: their connections define their function, and large-scale networks — default mode, fronto-parietal (multiple demand), language and others — can be found from structural and resting-state functional connectivity.',
  regions: ['dlpfc', 'mpfc', 'retrosplenial', 'precuneus', 'ips', 'tpj', 'stg_sts', 'broca', 'acc', 'insula'],
  sections: [
  { h: 'Review: theory of mind', html: `
    <p>Sally–Anne tests belief understanding (typical children pass by 5; late in high-functioning autism); the rTPJ is selective for mentalizing in fMRI (false belief vs. false photo; specific to thoughts, not bodily sensations; generalises to nonverbal movies); and the moral-reasoning results of Lecture 20.</p>`},
  { h: 'Who cares about white matter?', html: `
    <ol>
      <li><b>It is 45% of the human brain</b> — myelinated fibres from one human brain laid end to end would circle the globe more than three times; only 10% of the mouse brain.</li>
      <li>You can’t understand cortex without its connections: “the inputs to a brain region determine the information available to it, whereas its outputs dictate the influence that brain region can have over other areas” (Johansen-Berg &amp; Rushworth, 2009). Connections are part of a region’s identity.</li>
      <li>Connections act as a <b>fingerprint</b> across species, enabling homologies and justifying animal models.</li>
      <li>Connections may <b>cause</b> development (rewired ferrets, VWFA; Lecture 11).</li>
      <li>White-matter disruptions are key to disorders: dyslexia, autism, developmental prosopagnosia, amusia; aging loses about 10% of white-matter fibres per decade from 20 to 80.</li>
      <li>Changing connections may mediate learning and plasticity.</li>
      <li>Wiring cost constrains design: connected neurons are placed nearby, giving cortical maps and multiple areas.</li>
      <li>Cool new methods: CLARITY, EM reconstruction.</li>
    </ol>`},
  { h: 'How do we find connections in humans?', html: `
    <p>The macaque wiring diagram (Felleman &amp; Van Essen, 1991) came from tracer studies, which can’t be done in people. For humans we have three imperfect methods:</p>
    <ul>
      <li><b>Gross dissection</b> (post-mortem): white-matter tracts visible in layered dissections.</li>
      <li><b>Diffusion tractography</b> (MRI in vivo): water diffuses along axons, so the principal diffusion direction in each voxel traces fibre bundles. Fractional anisotropy (FA) summarises how directional diffusion is; head motion creates artefacts; reconstructions of small or crossing fibres are error-prone.</li>
      <li><b>Resting-state functional MRI</b> (in vivo): correlations between regions’ spontaneous activity.</li>
    </ul>
    <p>Connectivity fingerprints from tractography predict function (Lecture 11).</p>`},
  { h: 'Resting-state correlations and networks', html: `
    <p>Resting-state correlations are <b>not</b> strong evidence for direct structural connectivity — they can be driven by shared inputs and indirect paths — but they reveal robust <b>networks</b>:</p>
    <ul>
      <li><b>Default mode network (DMN):</b> medial prefrontal, posterior cingulate/precuneus, angular gyrus/TPJ; active when not engaged in an external task, anticorrelated with task-positive networks.</li>
      <li><b>Fronto-parietal / multiple-demand network:</b> dlPFC, IPS, anterior cingulate; engaged by many different demanding tasks.</li>
      <li><b>Language network:</b> left inferior frontal and lateral temporal cortex — adjacent to, but <b>distinct from</b>, the MD network (Blank et al.), and correlated with (but distinct from) the ToM network (Paunov et al.).</li>
    </ul>
    <p>Switch networks on in the <b>3D brain</b> beside the text with the buttons below.</p>`},
  ],
  terms: [['White-matter tract', 'A bundle of axons connecting regions, e.g. the arcuate fasciculus.'], ['Fractional anisotropy (FA)', 'A diffusion-MRI measure of how directional water diffusion is in a voxel.'], ['Resting-state functional connectivity', 'Correlations between spontaneous activity of regions while at rest.'], ['Default mode network', 'Network active at rest and in self-referential, social and memory tasks.'], ['Multiple-demand network', 'Fronto-parietal network recruited by diverse cognitively demanding tasks.']],
  think: ['Why is a strong resting-state correlation not the same as a direct anatomical connection?', 'What distinguishes the language network from the multiple-demand network in function?'],
  widgets: ['networks'] },

{ n: 22, title: 'Experimental Design (Breakouts)', part: 7, status: 'notes', video: null,
  tagline: 'A workshop: practise designing an experiment from scratch, then critique it.',
  big: 'Almost every design flaw can be spotted by asking: what else differs between my conditions, and what would each outcome mean?',
  regions: ['fusiform', 'lateral_occipital', 'tpj', 'ips'],
  missing: 'This was a group breakout; no video or notes exist. The guide below consolidates the design principles from Lectures 6, 7 and 20.',
  sections: [
  { h: 'A recipe for a design critique', html: `
    <ol>
      <li><b>State the question as a prediction.</b> “If region X is selective for Y, then the response to Y will exceed the response to Z, and will not depend on W.”</li>
      <li><b>Choose a minimal pair</b> of conditions that differ in one mental process.</li>
      <li><b>List confounds</b> — low-level features (luminance, contrast, size), task difficulty, attention, arousal, familiarity, eye movements. For each, say how you will control for it.</li>
      <li><b>Pick a task</b> that is the same for all conditions (1-back, passive viewing) and keeps the subject awake and attentive.</li>
      <li><b>Pick a baseline</b> and justify it.</li>
      <li><b>Design:</b> within-subjects, all conditions in each run, counterbalanced order, blocks or events.</li>
      <li><b>Define regions functionally</b> with an independent localizer in each subject.</li>
      <li><b>Think about alternative hypotheses</b> and how each would change the data — an experiment worth running has outcomes that distinguish them.</li>
      <li><b>Consider causality:</b> would you need TMS, patients or stimulation to say the region is necessary?</li>
    </ol>
    <p>Work through the interactive <b>checklist</b> below with your own idea — for example a region selective for snakes, or for an object category of your choice.</p>`},
  { h: 'Worked example: a theory-of-mind localizer', html: `
    <table class="t"><tr><th>Decision</th><th>Choice</th><th>Why</th></tr>
      <tr><td>Conditions</td><td>False-belief vs. false-photo stories</td><td>Matched for length, sentence structure and representational complexity; differ in whether a mind is involved.</td></tr>
      <tr><td>Task</td><td>Read and answer a true/false question</td><td>Same task and difficulty for both conditions.</td></tr>
      <tr><td>Design</td><td>Event-related, interleaved</td><td>Keeps the subject from guessing the condition.</td></tr>
      <tr><td>Analysis</td><td>Individual fROIs, then test new conditions</td><td>The region varies in location across people.</td></tr></table>`},
  ],
  terms: [['Confound', 'A variable that differs between conditions in addition to the one you intend.'], ['Counterbalancing', 'Varying the order or assignment of conditions across runs or subjects.'], ['Localizer', 'An independent scan defining a functional region.']],
  think: ['Take the “snake region” question and list five ways your contrast could be confounded.'],
  widgets: ['design-checklist'] },

{ n: 23, title: 'Deep Networks (2021)', part: 7, status: 'notes', video: null,
  tagline: 'Artificial neural networks as models of the ventral visual stream — and where they fall short.',
  big: 'Convolutional deep nets trained to recognise objects are the best current computational models of high-level vision: their layers resemble the hierarchy of visual cortex — but they fail in ways humans do not.',
  regions: ['early_visual', 'lateral_occipital', 'mtg_itg', 'fusiform'],
  missing: 'The notes and video for this lecture were not available in the course resources (“to be added soon”). This guide builds on Lecture 1 (Katz & Barbu), Lecture 4 (VGG-face), Lecture 11 (face patches in deep nets) and the “review of big points” that opens Lecture 24.',
  sections: [
  { h: 'What is a deep network?', html: `
    <p>A <b>convolutional neural network (CNN)</b> stacks layers: each applies many small learned filters (convolutions) over the image, then a non-linearity and pooling, so that early layers detect edges, middle layers textures and parts, and late layers whole objects. The network is trained on a big labelled set (ImageNet; faces for VGG-face) to minimise classification error. Try filters in the <b>widget</b>: a bank of oriented edge filters is the V1-like first layer.</p>`},
  { h: 'Deep nets as models of the visual system', html: `
    <ul>
      <li>Task-optimised CNNs predict responses in <b>macaque V4 and IT</b> and in human ventral cortex better than previous models; <b>early layers</b> match early visual cortex and <b>later layers</b> match IT (compared with RSA; Lecture 17).</li>
      <li>Because they are computationally precise, they can be <b>analysed and manipulated</b> in ways brains cannot — e.g. asking what experience a network needs to develop face-selective units (Lecture 11).</li>
      <li>Networks trained on faces do well on faces (VGG-face), making them possible models of human face recognition.</li>
    </ul>`},
  { h: 'Where deep nets fall short', html: `
    <ul>
      <li><b>Generalisation:</b> accuracy of ResNet-200 drops from 71% on ImageNet to 25% on images with more variable locations and orientations (Katz &amp; Barbu), while humans stay good.</li>
      <li><b>Adversarial and texture biases:</b> tiny image perturbations can flip a net’s answer; nets lean on texture where humans lean on shape.</li>
      <li><b>Understanding:</b> pattern recognition is not understanding. The net does not know why a photo is funny (Lecture 1).</li>
      <li><b>Learning:</b> nets need millions of labelled examples; infants learn from far less.</li>
    </ul>
    <div class="callout"><p>Deep nets are <b>models</b>, not explanations: a model that predicts brain data doesn’t by itself tell you how the brain does it, but it gives the field computationally precise hypotheses to test (Marr’s algorithmic level).</p></div>`},
  ],
  terms: [['CNN', 'Convolutional neural network: a layered network with shared local filters, used for image recognition.'], ['ImageNet', 'A large labelled image dataset used to train object-recognition networks.'], ['Out-of-distribution generalisation', 'Performance on images unlike the training set.'], ['Adversarial example', 'An image altered imperceptibly to fool a network.']],
  think: ['What does a deep net’s success at predicting IT tell you — and what does it not tell you?'],
  widgets: ['conv-filters'] },

{ n: 24, title: 'Attention and Awareness', part: 7, status: 'slides', video: 'B4a0WdGp52g',
  tagline: 'Capacity limits and selection, where attention acts in the brain, and the search for neural correlates of awareness.',
  big: 'We can fully process only a small amount of what falls on our retina, so attention selects — boosting responses in sensory cortex through signals from a domain-general fronto-parietal network.',
  regions: ['ips', 'dlpfc', 'early_visual', 'fusiform', 'lateral_occipital', 'thalamus', 'acc'],
  sections: [
  { h: 'Capacity limits and selection', html: `
    <p>Is it okay to drive while talking on a (hands-free) phone? The lecture frames attention as the <b>“toaster model”</b>: plug in the toaster and the lights dim — mental processes share limited resources. Two properties go hand in hand:</p>
    <ul><li><b>Limited capacity</b> — only a small amount of information can be fully processed.</li><li><b>Selectivity</b> — we filter out unwanted information.</li></ul>
    <p>Demo: in a display of blue and red letters, the probability of reporting an “N” depends only on the number of <i>blue</i> (attended) letters, not on how many red ones are present. Why is capacity limited? Full analysis of everything is impossible; and since we can only <i>act</i> on one object at a time, extra information might complicate later stages (a pike catches a stickleback faster when one is present than when five are).</p>`},
  { h: 'We miss a lot', html: `
    <ul>
      <li><b>Change blindness:</b> when a picture flickers with a gap, big changes go unnoticed until you attend to the changing object.</li>
      <li><b>Inattentional blindness:</b> in the selective-attention video (“Whodunnit?”) people miss obvious events while counting passes.</li>
      <li>It happens to experts too: in a simulator, two of several commercial airline pilots with thousands of hours landed right through another plane sitting on their runway.</li>
    </ul>`},
  { h: 'Kinds of attention', html: `
    <ul>
      <li><b>Overt</b> attention = eye movements (2–4 per second), the most powerful selection mechanism thanks to the fovea (high cone density, large cortical magnification). <b>Covert</b> attention = changing how the same retinal image is processed, without eye movements. Helmholtz (c. 1860) noted that attention is independent of eye position. Covert attention matters because overt attention is visible to others, can’t be applied to two things at once, and can be awkward.</li>
      <li><b>Exogenous</b> (stimulus-driven, automatic: web pop-ups, “pop-out” in visual search) vs. <b>endogenous</b> (voluntary, goal-driven).</li>
    </ul>
    <p>Run your own attention experiment in the <b>Posner cueing widget</b>.</p>`},
  { h: 'Brain mechanisms of attention', html: `
    <ul>
      <li>Attention <b>modulates neural responses</b> in many regions: LGN, V1, FFA, MT, A1 and more — attending to a face boosts the FFA; to motion, MT.</li>
      <li>The <b>source</b> of attentional signals is the frontal and parietal lobes: the <b>fronto-parietal attention network</b>, which is the same as the <b>multiple-demand system</b> — a very <i>domain-general</i> system, unlike the highly selective FFA, MT or TPJ.</li>
    </ul>
    <h3>Neural correlates of awareness</h3>
    <p>How do we study conscious perception? <b>Binocular rivalry</b> (a different image to each eye produces alternating awareness while the stimulus stays constant — so you can look for brain activity that tracks perception, not stimulation) and the <b>attentional blink</b> (a second target shortly after the first goes undetected). These show which brain responses go with awareness and which can occur without it.</p>`},
  ],
  terms: [['Covert attention', 'Attending without moving the eyes.'], ['Overt attention', 'Attending by moving the eyes to fixate.'], ['Exogenous / endogenous', 'Stimulus-driven / goal-driven attention.'], ['Inattentional blindness', 'Failure to notice an unexpected object while attending elsewhere.'], ['Change blindness', 'Failure to notice large changes across a visual interruption.'], ['Binocular rivalry', 'Alternating perception when different images are shown to each eye.'], ['Attentional blink', 'A deficit in detecting a second target shortly after a first.']],
  think: ['Why does the pilots’ result matter for the claim that inattention only affects unimportant things?', 'What evidence says attention changes processing in early visual areas?'],
  widgets: ['posner'] },

{ n: 25, title: 'Recap of Course & Final Review', part: 7, status: 'notes', video: null,
  tagline: 'The whole course in one place: functions, regions, methods and big ideas.',
  big: 'The human brain is organised: dozens of regions have specific functions that we can identify by converging methods — and the open questions are about what each computes, how it develops, and what is uniquely human.',
  regions: ['fusiform', 'parahippocampal', 'lateral_occipital', 'retrosplenial', 'ips', 'auditory', 'broca', 'tpj', 'dlpfc', 'hippocampus'],
  missing: 'No recording or notes exist for the review session; this page is a synthesis of the other lectures.',
  sections: [
  { h: 'Five big ideas', html: `
    <ol>
      <li><b>Structure ↔ function.</b> Parts of the brain do different, sometimes very specific, things (FFA, PPA, rTPJ, language network…).</li>
      <li><b>Start with the mind.</b> Marr’s levels: first ask what is computed and why; many problems are ill-posed and need assumptions.</li>
      <li><b>Converging methods.</b> Behaviour, fMRI, ERP/MEG, intracranial recording, patients, stimulation, TMS, animals, modelling — only manipulation tests causality.</li>
      <li><b>Nature and nurture interact.</b> Connectivity and experience shape regions; innate structure constrains learning.</li>
      <li><b>Specific systems and general ones.</b> Highly selective regions coexist with domain-general networks (multiple demand, default mode) — and both matter.</li>
    </ol>`},
  { h: 'The map: function → region → evidence', html: `<p>Use the <b>concept map</b> below: filter by lecture, brain region or method, then click a row to open the lecture or the region in 3D.</p>`},
  { h: 'What we did not cover / open questions', html: `
    <ul>
      <li>Motor control, basal ganglia and habits, decision making, emotion, memory consolidation.</li>
      <li>What exactly do selective regions <i>compute</i>? How do networks interact in real time?</li>
      <li>How are specialised regions wired up in development — and how much is uniquely human?</li>
      <li>Can deep networks, trained with human-like experience, explain the brain’s organisation?</li>
    </ul>`},
  ],
  terms: [],
  think: ['Pick one region from the course and describe three methods that would test its function and their blind spots.'],
  widgets: ['big-map'] },
];
