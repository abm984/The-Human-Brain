// Part V — Number, Sound & Music (Lectures 13–17)
export default [
{ n: 13, title: 'Number', part: 5, status: 'slides', video: 'W2PY6z1Wddg',
  tagline: 'The approximate number system: a “number sense” shared by animals, infants and adults, rooted in the parietal lobe.',
  big: 'Humans and animals represent number approximately, with precision governed by the ratio of the two quantities (Weber’s law) — a system linked to the intraparietal sulcus and to later maths ability.',
  regions: ['ips', 'dlpfc'],
  sections: [
  { h: 'Number in the wild', html: `
    <p>Number and quantity matter for survival: foraging (maximise amount, probability and rate), forming teams (schooling fish join the more numerous group; lions, hyenas and wolves assess how many opponents are calling and respond to numerical advantage), mating (a male túngara frog matches or one-ups the number of “chucks” in its neighbour’s call). How is this computed in mind and brain?</p>
    <div class="callout"><p>Dehaene et al. (1998): animals, young infants and adult humans possess a biologically determined, domain-specific representation of numerical quantity, with a neural substrate in the left and right intraparietal areas.</p></div>`},
  { h: 'What “number sense” means', html: `
    <ul>
      <li>Adults can represent large numerosities <b>without verbal counting</b>.</li>
      <li>The representations are <b>approximate</b>: discriminability depends on the <b>ratio</b> of two numerosities (<b>Weber’s law</b>).</li>
      <li>They are <b>abstract</b> across vision, audition, space and time (cross-modal comparisons are almost as accurate as within vision).</li>
      <li>They <b>enter into arithmetic</b>: adults can add and compare approximate numbers non-symbolically.</li>
      <li>They are based on discrete <i>number</i>, not continuous quantities like total area.</li>
    </ul>
    <div class="exp"><p><b>Barth, Kanwisher &amp; Spelke (2003).</b> “Is the array fewer or more than 16?” Accuracy depended on the ratio (16 vs 32 is easy; 16 vs 17 is near chance), not on the absolute difference, across set sizes. See the <b>Weber widget</b>.</p></div>`},
  { h: 'Individual differences and development', html: `
    <ul>
      <li>There are big individual differences in “number sense” (Weber fraction); the ANS develops slowly.</li>
      <li><b>Developmental dyscalculia</b>: a specific deficit in the ANS and other number tasks despite normal intelligence.</li>
      <li>Reeve et al. (2012) followed children from kindergarten to age 11: the “slow” group on a dot-enumeration task in kindergarten did worse at arithmetic four years later; speed was not associated with non-verbal intelligence or letter/digit naming. This suggests possible specific interventions for dyscalculia.</li>
      <li>Even <b>symbolic (Arabic) numbers</b> tap into analogue magnitude: reaction times to decide whether a number is larger or smaller than 65 grow when the number is close to 65 (the “distance effect”).</li>
    </ul>`},
  { h: 'Brain basis: the intraparietal sulcus', html: `
    <p>Evidence for a specific brain region for number comes from several sources: neuropsychological patients who lose number abilities with preserved other functions; fMRI activation in the <b>IPS</b> when comparing or calculating quantities; and single-neuron recordings in monkeys of “number neurons” tuned to specific numerosities, with tuning that is broader for larger numbers (see Lecture 14). The IPS is also a node of the fronto-parietal attention network (Lecture 24), so separating “number” from general magnitude, attention and difficulty is a key challenge.</p>
    <div class="warn"><p>Note that the participants in these studies have spent years learning to count and do arithmetic; separate experiments (e.g. with people from cultures with few number words, see Lecture 18) test how much is learned.</p></div>`},
  ],
  terms: [['Approximate number system (ANS)', 'A non-verbal system representing numerosity approximately, shared with animals and infants.'],
    ['Weber’s law', 'The just-noticeable difference is a constant proportion of the magnitude: discriminability depends on the ratio.'],
    ['Weber fraction', 'A measure of the precision of the ANS: smaller means finer discrimination.'],
    ['Dyscalculia', 'A developmental deficit in number processing and arithmetic.'],
    ['Distance effect', 'Numbers closer together are harder to compare.']],
  think: ['Why is 16 vs 17 harder than 8 vs 16 even though both differ by a small amount?', 'How might you control for total dot area in a numerosity experiment, and why does it matter?'],
  widgets: ['weber'] },

{ n: 14, title: 'New Methods Applied to Number', part: 5, status: 'notes', video: null,
  tagline: 'A workshop: how would you use each method from the course to study the neural basis of number?',
  big: 'The same “number” question looks different through each method — and each method has its own confounds to control.',
  regions: ['ips', 'dlpfc', 'hippocampus'],
  missing: 'This lecture was student breakout groups; there is no video or notes. The table below is a study guide that applies the course’s methods to number — it is not a record of what the groups produced.',
  sections: [
  { h: 'Method-by-method brainstorm', html: `
    <table class="t"><tr><th>Method</th><th>A question about number</th><th>What to watch out for</th></tr>
      <tr><td><b>fMRI localizer / fROI</b></td><td>Is there an IPS region that responds more to number tasks than to other magnitude tasks?</td><td>Task difficulty and attention also drive the IPS.</td></tr>
      <tr><td><b>fMRI adaptation</b></td><td>Repeat the same numerosity, then change it — does the IPS “recover” more for larger ratio changes? (Piazza et al.)</td><td>Controls for dot size, density, convex hull.</td></tr>
      <tr><td><b>MVPA / RSA</b></td><td>Can the pattern in IPS tell 4 from 8? Does the same code serve dots, digits and number words (format-invariance)?</td><td>Train on one format, test on another.</td></tr>
      <tr><td><b>TMS</b></td><td>Does disrupting right IPS impair number comparison but not colour comparison?</td><td>Need a control site and control task.</td></tr>
      <tr><td><b>Intracranial / single neurons</b></td><td>Are there neurons tuned to specific numerosities (“number neurons”), and are tunings broader for larger numbers?</td><td>Only in patients or animals; sampling is sparse.</td></tr>
      <tr><td><b>EEG / MEG</b></td><td>How early is numerosity extracted — before or after other visual features?</td><td>Low-level stimulus differences produce early responses.</td></tr>
      <tr><td><b>Patients</b></td><td>Is there a dissociation between number and language or other magnitudes?</td><td>Large lesions; compensation.</td></tr>
      <tr><td><b>Development / cross-cultural</b></td><td>Do infants, animals and people with few number words show the ANS?</td><td>Habituation methods, task demands.</td></tr></table>`},
  { h: 'Number neurons', html: `
    <p>In monkeys, single neurons in parietal and prefrontal cortex respond maximally to a <b>preferred numerosity</b> (e.g. 3) and progressively less to its neighbours (2, 4), with broader tuning for larger numbers — a neural basis for Weber’s law (Nieder and colleagues). Plot such tuning curves on a linear and on a logarithmic axis in the <b>widget</b> below: on a log axis the curves have a constant width, which is exactly what Weber’s law predicts.</p>`},
  ],
  terms: [['fMRI adaptation', 'Reduced response to repeated stimuli; recovery after a change shows the region distinguishes the new stimulus.'], ['Format invariance', 'A representation that is the same for dots, digits and words.'], ['Number neuron', 'A neuron with a preferred numerosity.']],
  think: ['Design an fMRI experiment that dissociates number from difficulty.', 'Which non-numerical visual features covary with numerosity?'],
  widgets: ['number-neurons'] },

{ n: 15, title: 'Hearing and Speech', part: 5, status: 'slides', video: '9Bz-5-RC690',
  tagline: 'Sound as pressure waves, why hearing is computationally hard, how speech is structured, and the auditory pathway to cortex.',
  big: 'Like vision, hearing solves ill-posed problems — separating sources, undoing reverberation — using built-in knowledge of the statistics of natural sound, and the auditory cortex is organised by frequency and contains speech-selective regions.',
  regions: ['auditory', 'stg_sts', 'thalamus', 'brainstem'],
  sections: [
  { h: 'What is hearing good for?', html: `
    <p>Just by listening we can identify the scene and what is going on; localise events; recognise environmental sounds, speech (<i>what</i> is said) and voices (<i>who</i> is saying it); selectively attend to one source among many (the cocktail party effect); and determine what things are made of — all from variations in pressure arriving at the ear. To understand how, we characterise the input and the computational problems, characterise abilities behaviourally, and measure neural responses.</p>`},
  { h: 'Why audition is computationally hard', html: `
    <ol>
      <li><b>Invariance.</b> The same source sounds different in different situations: different people say the same word; the same voice says different things.</li>
      <li><b>The cocktail party problem.</b> The ear receives a <i>sum</i> of sources (they add linearly), but the listener wants the individual sources — “X + Y = 9, solve for X and Y”: ill-posed. It can only be solved using knowledge of the properties of natural sounds.</li>
      <li><b>Reverberation.</b> Sound interacts with the environment on its way to the ear: echoes pile on top of the original. The room’s <b>impulse response</b> (direct sound, early reflections, decaying tail) filters the source. The listener wants the source and the space, not their combination — analogous to R × I = L in colour (Lecture 4).</li>
    </ol>
    <div class="exp"><p><b>Reverb is tractable because real-world reverb has regular physics</b> (frequency-dependent exponential decay). Listeners’ auditory systems “know” this: they can decompose sounds into source and space — but only for reverb that has realistic properties, not for reverb that violates them.</p></div>`},
  { h: 'The structure of speech', html: `
    <p><b>Phonemes</b> are the speech sounds that distinguish words in a language. <b>Vowels</b> have regularly spaced harmonics shaped by vocal-tract resonances called <b>formants</b> (the same vowel can be sung at a high or low pitch, with the formant peaks staying put); <b>consonants</b> have few harmonics. Speech perception is hard because of <b>talker variability</b> (every voice differs) and interdependence of voice and speech. Make vowels in the <b>vowel widget</b> below.</p>`},
  { h: 'From ear to cortex', html: `
    <ul>
      <li><b>Cochlea.</b> Sound vibrates the basilar membrane; different positions resonate to different frequencies (high at the base, low at the apex), and hair cells transduce vibration into neural signals. The result is a <b>tonotopic</b> map that is preserved through the auditory pathway.</li>
      <li><b>Pathway.</b> Cochlear nuclei → inferior colliculus (brainstem/midbrain) → medial geniculate nucleus (thalamus) → primary auditory cortex.</li>
      <li><b>Primary auditory cortex (A1).</b> Located in Heschl’s gyrus; it is tonotopic (a high–low–high gradient) and its responses are well modelled by linear <b>spectro-temporal receptive fields (STRFs)</b> — but not as well for natural sounds, hence the need for higher-order selective regions.</li>
      <li><b>Speech-selective cortex.</b> Beyond A1, parts of the superior temporal cortex respond more to speech than to other sounds — independent of its meaning.</li>
    </ul>`},
  ],
  terms: [['Cocktail party problem', 'Separating individual sources from the sum of sounds arriving at the ears.'],
    ['Reverberation', 'Sound reflecting from surfaces, adding echoes to the source.'],
    ['Impulse response', 'The recorded response of a room to a brief click; characterises reverb.'],
    ['Phoneme', 'The smallest unit of speech sound that distinguishes words.'],
    ['Formant', 'A resonance peak of the vocal tract that defines vowel identity.'],
    ['Tonotopy', 'Orderly mapping of sound frequency across the cochlea and auditory cortex.'],
    ['STRF', 'Spectro-temporal receptive field: a linear filter describing which frequencies and timing drive a neuron.']],
  think: ['What makes the cocktail-party problem ill-posed, and what knowledge helps solve it?', 'Why might it be important that speech-selective cortex responds regardless of meaning?'],
  widgets: ['cochlea', 'vowel'] },

{ n: 16, title: 'Music', part: 5, status: 'slides', video: 'YVHM8dSkimo',
  tagline: 'Is music an evolved capacity? Is it innate, universal, and carried out by dedicated brain machinery?',
  big: 'Music is a uniquely and universally human capacity — but whether it is an evolutionary adaptation, an innate specialisation, or a byproduct of other machinery is still debated; the brain data suggest dedicated music-selective cortex, while amusia seems to be a pitch deficit.',
  regions: ['auditory', 'stg_sts', 'motor'],
  sections: [
  { h: 'Why bother with music?', html: `
    <p>Music is present in some form in every human society and differs substantially from its closest animal analogues. We have been doing it for a long time (40,000-year-old bone flutes; singing is probably far older); young infants are very interested in it. It marks a transition in the course: from perception (hearing, speech) to <b>uniquely human functions</b> — the coolest to study (it’s who we are) and the hardest (why?).</p>`},
  { h: 'The evolutionary puzzle', html: `
    <ul>
      <li><b>Darwin:</b> music is “amongst the most mysterious” of faculties (of no direct use in ordinary life) — possibly sexual selection: ancestors “endeavoured to charm each other with musical notes and rhythm”.</li>
      <li><b>Mehr &amp; Krasnow (2017):</b> infant-directed song arose from parent–offspring conflict (infants need to know the parent is attending; parents have other needs).</li>
      <li><b>Pinker (1994):</b> music is “auditory cheesecake” — a confection crafted to tickle sensitive spots of at least six mental faculties; if it vanished, the rest of our lifestyle would be virtually unchanged — i.e. not an adaptation but a byproduct.</li>
    </ul>
    <div class="callout"><p>If music is an evolved capacity, it should be (a) <b>innate</b> and (b) found in <b>all human societies</b> — an empirical question.</p></div>`},
  { h: 'Is music innate?', html: `
    <p>Specialised adult brain machinery for music would not prove innateness; finding sensitivity in newborns would not either, since fetuses can hear in the womb. But we can ask how early infants respond:</p>
    <ul>
      <li>2–3-day-old sleeping infants show <b>beat induction</b> (ERPs).</li>
      <li>By 5–6 months infants recognise a familiar melody shifted in pitch — they use <b>relative pitch</b>, like adults and unlike animals — and 5-month-olds recognise a melody 8 months later.</li>
      <li>Newborn appreciation is not culture-specific: infants <b>do not prefer consonance over dissonance</b>, are insensitive to key, and detect timing changes in complex foreign rhythms. 6-month-olds “get” unfamiliar rhythmic meters; by 12 months only their own culture’s — <b>perceptual narrowing</b> (as in speech).</li>
    </ul>`},
  { h: 'Is music universal?', html: `
    <p>It is notoriously hard to define music (John Cage’s <i>Water Walk</i>). Music is fundamentally <b>social</b> — a solitary iPod is a very recent invention. Savage et al. (2015) analysed 304 recordings from around the world: <b>no absolute universals, but many statistical regularities</b>: melodies use a limited set of discrete pitches (seven or fewer) on a scale with unequal, small intervals; and a regular pulse (isochronous beat) with 2 or 3 subdivisions. Three examples from Papua New Guinea lacked both.</p>
    <div class="exp"><p><b>Consonance vs. dissonance.</b> Westerners prefer consonant intervals — biology or culture? McDermott et al. (2016) tested the <b>Tsimane’</b>, an Amazonian society with little exposure to Western music: <b>the preference for consonance was completely absent</b>, consistent with infants’ lack of preference.</p></div>
    <p>Hear the intervals yourself in the <b>interval widget</b>.</p>`},
  { h: 'Is music a distinct capacity in the brain?', html: `
    <ul>
      <li><b>Acquired amusia</b> — brain damage that impairs melody recognition without impairing speech perception (and the reverse cases): a (partial) <b>double dissociation</b>.</li>
      <li><b>Congenital amusia</b> (~4% of people): trouble recognising familiar melodies and “wrong notes”, intact rhythm, relatively intact language. But it seems to arise from a <b>fine-grained pitch deficit</b> — also seen in tasks with speech intonation (statement vs. question; Liu et al., 2010) — so it may be a general pitch-perception deficit, not music-specific.</li>
      <li><b>Cortical specialisation.</b> Component analysis of fMRI responses to many natural sounds (Norman-Haignere et al., 2015) revealed cortical populations selective for <b>music</b> that are distinct from speech-selective ones, in addition to tonotopic ones.</li>
    </ul>`},
  ],
  terms: [['Beat induction', 'Perceiving a regular pulse in a rhythm.'], ['Relative pitch', 'Recognising a melody by the pattern of pitch intervals, independent of absolute pitch.'], ['Consonance / dissonance', 'Intervals perceived as pleasant/stable vs. rough/tense; related to simple frequency ratios.'], ['Amusia', 'Impairment in music perception; acquired (brain damage) or congenital.'], ['Perceptual narrowing', 'Loss of sensitivity to distinctions not used in one’s own culture or language.'], ['Meter', 'The hierarchical grouping of beats, e.g. 2s or 3s.']],
  think: ['What evidence would convince you that music is an evolutionary adaptation rather than “auditory cheesecake”?', 'Why does a pitch deficit not equal a music-specific deficit?'],
  widgets: ['intervals'] },

{ n: 17, title: 'MEG Decoding and RSA', part: 5, status: 'notes', video: null,
  tagline: 'Reading out what the brain represents, millisecond by millisecond, and comparing representational spaces across brains, methods and models.',
  big: 'Decoding tells us whether information is present and when; representational similarity analysis (RSA) tells us the geometry of how stimuli relate to each other — and lets us compare brains, behaviour, species and models.',
  regions: ['lateral_occipital', 'fusiform', 'early_visual'],
  missing: 'No video or notes exist for this lecture in the resources. This guide draws on the RSA review at the start of Lecture 18 and on standard methods background.',
  sections: [
  { h: 'MEG decoding over time', html: `
    <p>MEG/EEG give millisecond resolution, so a classifier can be trained <b>at each time point</b> to ask: when does information about a stimulus become available? Typically, image identity or category emerges within about 100 ms of onset and evolves over hundreds of milliseconds; <b>temporal generalisation</b> (train at time <i>t</i>, test at <i>t′</i>) asks whether the code is stable or changing. Combined with fMRI, correlating representational geometries across time (MEG) and space (fMRI) maps “what happens where and when”.</p>`},
  { h: 'MVPA vs. RSA', html: `
    <p>MVPA asks a <b>binary</b> question: can this region tell dogs from cats (<code>r(within) &gt; r(between)</code>)? That is worth knowing but somewhat arbitrary. <b>RSA</b> instead measures the pattern of similarities across <i>many</i> conditions — the <b>representational dissimilarity matrix (RDM)</b> — a richer characterisation of the representational space.</p>
    <ul>
      <li>Compute the RDM from fMRI voxels, MEG sensors, single-neuron firing, behavioural similarity ratings, or a computational model (e.g. a deep net layer).</li>
      <li>Correlate RDMs with each other. Because only the matrix of similarities is compared, <b>no spatial registration</b> is needed: you can compare ROIs, subjects, species (200 neurons in monkeys vs. 1000 voxels in humans), methods, and hypothesised models.</li>
      <li>Requirement: <b>same stimuli</b> in all data sets.</li>
    </ul>
    <p>Build one in the <b>RSA widget</b> below.</p>`},
  ],
  terms: [['Time-resolved decoding', 'Classifier accuracy as a function of time after stimulus onset.'], ['Temporal generalisation', 'Training a decoder at one time and testing at others to see if a code is stable.'], ['RDM', 'Representational dissimilarity matrix: pairwise dissimilarities among the neural patterns for a set of conditions.'], ['RSA', 'Representational similarity analysis: comparing RDMs across regions, methods, species or models.']],
  think: ['What can RSA do that a two-way classification cannot?', 'Why can you compare monkey neurons with human voxels using RSA?'],
  widgets: ['rsa'] },
];
