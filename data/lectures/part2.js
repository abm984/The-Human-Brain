// Part II — Methods & Experimental Design (Lectures 4–7)
export default [
{ n: 4, title: 'Cognitive Neuroscience Methods I', part: 2, status: 'slides', video: 'vFZY--lgmHs',
  tagline: 'Marr’s three levels of analysis, ill-posed problems, and the first tools for studying faces.',
  big: 'Before studying brains, ask what problem the mind is solving: what are the inputs, the outputs, and what makes the inference hard? Many perceptual problems are ill-posed and can only be solved with extra assumptions.',
  regions: ['fusiform', 'early_visual'],
  sections: [
  { h: 'What is a mind, anyway?', html: `
    <p>The working framework: <b>the mind is a set of computations that extract representations</b> (percepts, thoughts). If we truly understood the mind we could write code that carries out the same computations and extracts the same representations. We mostly cannot yet — but that is the goal, and Marr’s big insight is that the first step is to think about <i>what is computed and why</i>, before looking at minds or brains.</p>
    <div class="callout"><p>Marr (1982): “Trying to understand perception by studying only neurons is like trying to understand bird flight by studying only feathers… To understand bird flight, you need to understand aerodynamics; only then can one make sense of the structure of feathers and the shape of wings.”</p></div>`},
  { h: 'Marr’s three levels', html: `
    <table class="t"><tr><th>Level</th><th>Question</th><th>Applied to colour vision</th></tr>
      <tr><td><b>I. Computational theory</b></td><td>What is computed and why? What are the inputs/outputs and the constraints?</td><td>Output: surface reflectance <i>R</i> (useful for characterising objects, e.g. is the fruit ripe?). Input: only the light <i>L</i> reaching the eye.</td></tr>
      <tr><td><b>II. Algorithm / representation</b></td><td>How does the system do it — which assumptions and representations?</td><td>Behaviour and illusions reveal the assumptions used about the illuminant.</td></tr>
      <tr><td><b>III. Hardware implementation</b></td><td>How is it physically realised in neurons and brains?</td><td>Colour-selective regions in the brain (Lafer-Sousa et al., 2016).</td></tr></table>
    <p>Why colour? One standard story: to find fruit and tell if it is ripe. Macaques with three kinds of cone photoreceptors (like us) find fruit faster than those with only two.</p>`},
  { h: 'An ill-posed problem: L = R × I', html: `
    <p>The light reaching your eye (<b>L</b>) depends on the object’s reflectance (<b>R</b>) <i>and</i> the light shining on it (the illuminant <b>I</b>): L(λ) = R(λ) × I(λ). Given L, what is R? It is like “A × B = 48 — solve for A and B”: there are many solutions. This is an <b>ill-posed</b> (underdetermined) problem, and solving it needs extra assumptions about the world.</p>
    <p>Many problems in perception and cognition are ill-posed. Two more examples from the lecture:</p>
    <ul>
      <li><b>Shape:</b> each retinal image could have been cast by many different 3D objects (“inverse optics”).</li>
      <li><b>Word learning:</b> hearing “gavagai” while a rabbit runs by — does it mean rabbit, fur, ears, motion, “undetached rabbit-parts”? Infants need other constraints.</li>
    </ul>
    <p>Try it yourself in the <b>illuminant widget</b> below.</p>`},
  { h: 'Starting on faces: why and what do we want to know?', html: `
    <p>Why study faces? They carry information about identity, age, sex, mood, direction of attention, even trustworthiness; we look at them constantly; and face skills mattered for our ancestors. The lecture also describes <b>prosopagnosia</b> (face blindness) through a student’s experience — from his freshman year, everyone was a stranger.</p>
    <p>Six key questions will be asked about face recognition, each tied to a method:</p>
    <ol>
      <li>What is the computational problem? (theory)</li>
      <li>What representations do humans extract? (behaviour)</li>
      <li>Is face perception a distinct system? (behaviour, fMRI, patients)</li>
      <li>How fast are faces detected and recognised? (ERP, MEG)</li>
      <li>How is it implemented in neurons and circuits? (intracranial recording, animals)</li>
      <li>What is the causal role of each region? (lesions, stimulation, TMS)</li>
    </ol>`},
  { h: 'Computational theory of face recognition', html: `
    <p>The same person casts <i>infinitely many</i> different images as position, distance, viewpoint, lighting, expression and hair change — yet we recognise them. Two ideas: memorise lots of templates, or extract an <b>invariant</b> representation. Machine face recognition was poor until recently; deep networks such as <b>VGG-face</b> now work well, making them <i>possible</i> models of human face recognition — but it is not clear exactly how they work, or whether humans work the same way.</p>
    <div class="exp"><p><b>Matching unfamiliar faces (Jenkins et al., 2011).</b> Participants sorted many web photos of two Dutch politicians into piles by identity. For unfamiliar people, subjects badly overestimate the number of different identities: different photos of the same unfamiliar person look like different people. So we are bad at extracting an invariant representation of unfamiliar faces — the sameness across photos only becomes obvious once a face is familiar.</p></div>`},
  ],
  terms: [['Computational theory', 'Marr’s level I: what is computed, what information is available, and what constraints make the inference possible.'],
    ['Ill-posed problem', 'A problem with many possible solutions given the input, e.g. inferring reflectance from the light reaching the eye.'],
    ['Illuminant', 'The light source shining on a surface.'],
    ['Reflectance', 'The fraction of light of each wavelength a surface reflects — the “true colour” of an object.'],
    ['Prosopagnosia', 'Severe impairment in recognising faces, despite normal vision and object recognition.'],
    ['Invariance', 'Recognising something across changes in viewpoint, lighting, size, etc.']],
  think: ['Where else in perception or language do you meet an underdetermined problem like L = R × I?', 'If a deep net recognises faces as well as humans, does that tell us how humans do it?'],
  widgets: ['illuminant'] },

{ n: 5, title: 'Cognitive Neuroscience Methods II', part: 2, status: 'slides', video: 'YD7QG4G7WVg',
  tagline: 'fMRI, EEG, MEG, intracranial recordings, patients, stimulation: what each can and cannot tell you about faces.',
  big: 'Every method has strengths and blind spots; strong conclusions come from converging evidence — and only manipulating a brain region can reveal its causal role.',
  regions: ['fusiform', 'lateral_occipital', 'amygdala'],
  sections: [
  { h: 'Behaviour first: the face inversion effect', html: `
    <p>A low-tech but profound result from a 1969 MIT thesis (Yin): errors rise when stimuli are upside-down, and the effect is <b>much larger for faces</b> than for houses or stick figures. That suggests face recognition works differently from object recognition and that face representations are orientation-specific. Behaviour is cheap and good for characterising representations qualitatively, but has no direct link to the brain and gives only the output of the final stage.</p>`},
  { h: 'fMRI: finding a face region', html: `
    <div class="exp"><p><b>Is there a face-selective region?</b> Contrast faces vs. objects. A region in the fusiform gyrus responds more to faces — the <b>fusiform face area (FFA)</b>, found in a similar place in almost every normal subject. But what exactly does it respond to? Generate alternative hypotheses (any human thing? any body part? anything attended? anything curvy?) and test them by using the faces&gt;objects contrast as a <b>localizer</b> to find the region in each subject, then measuring its response to new conditions (profile faces, cat faces, cartoon faces, hands, bodies, back of head…). It responds most to faces — more than to anything else tested.</p></div>
    <p><b>Advantages of fMRI:</b> best spatial resolution available in normal humans (~1 mm at best), non-invasive. <b>Disadvantages:</b> cannot tell whether the activity plays a <i>causal</i> role; the BOLD signal’s physiology is unclear (synaptic activity vs spikes); expensive (&gt;$600/hour); loud; susceptibility artefacts near sinuses and ear canals; and slow — BOLD peaks 5–6 s after neural activity.</p>
    <p>Does an FFA prove face perception is innate? That the region is necessary? How faces are recognised? No — these need other methods.</p>`},
  { h: 'EEG, ERPs and MEG: how fast?', html: `
    <ul>
      <li><b>EEG/ERPs.</b> 12–100+ scalp electrodes sum over huge numbers of neurons; poor spatial resolution (“a microphone on the roof of a football stadium”) but excellent temporal resolution. Thorpe et al. (1996): animal-vs-no-animal images give differences over frontal electrodes at ~150 ms. A face-specific response (the <b>N170</b>) appears about 170 ms after onset (Bentin et al., 1996).</li>
      <li><b>MEG.</b> 300+ SQUID sensors, cooled to −269 °C, measure the tiny magnetic fields from neuronal currents (≈10<sup>-13</sup> T, a million times weaker than Earth’s field); it “sees” mainly activity in sulci. A face-selective <b>M170</b> over occipitotemporal sensors implicates specialised cortical machinery.</li>
      <li>Both are non-invasive with excellent timing but share an ill-posed <b>inverse problem</b> for locating sources. Newer machine-learning “decoding” can tell what a person saw from EEG/MEG (Lectures 7, 17).</li>
    </ul>`},
  { h: 'Intracranial recording: high resolution in both space and time', html: `
    <p>In neurosurgery patients with electrodes on the brain surface, ~2 mm patches of cortex respond exclusively to faces starting around 150 ms. Single neurons in human FFA have been recorded and are face-selective. This is the only human method with high spatial <i>and</i> temporal resolution — but it is invasive, limited to patients, and data are rare and hard to control.</p>`},
  { h: 'Causality: patients, stimulation and TMS', html: `
    <p>Correlation is not causation: to test the causal role of region X you must <b>mess with X</b>.</p>
    <ul>
      <li><b>Patients with focal damage.</b> A patient missing an FFA (Wada &amp; Yamamoto, 2001) cannot recognise faces but has normal object recognition. Patient CK (Moscovitch et al., 1997) shows the opposite: severely impaired object recognition, perfectly normal faces. Together these form a <b>double dissociation</b> — strong evidence that the machinery for faces is not needed for objects and vice versa. Weakness: lesions are large, natural experiments, no before/after, and compensation is possible.</li>
      <li><b>Direct electrical stimulation.</b> Stimulating FFA can produce distorted or hallucinated face percepts, evidence for a causal role in faces but not objects. Reversible and temporally precise, but only in a few patients with abnormal brains.</li>
      <li><b>TMS</b> (transcranial magnetic stimulation; continued in Lecture 6).</li>
    </ul>
    <div class="callout"><p><b>Double dissociation</b> (A impaired / B spared in one patient; B impaired / A spared in another) is stronger than a single dissociation, because a single one could just mean that A is harder than B.</p></div>`},
  ],
  terms: [['fMRI', 'Functional MRI: measures blood-oxygen-level-dependent (BOLD) signal as an indirect proxy of neural activity.'],
    ['Localizer', 'An fMRI scan used to find a functional region (e.g. faces>objects) in each subject so its response to new conditions can be measured.'],
    ['FFA', 'Fusiform face area: a face-selective region in the ventral temporal cortex.'],
    ['ERP / N170', 'Event-related potential from averaged EEG; the N170 is a face-sensitive negative peak ~170 ms after onset.'],
    ['MEG / M170', 'Magnetoencephalography; M170 is the magnetic counterpart of the N170.'],
    ['Double dissociation', 'Two patients with opposite patterns of deficit, showing two functions rely on separable machinery.'],
    ['Inverse problem', 'Inferring where in the brain a signal came from given only measurements outside the head — mathematically ill-posed.']],
  think: ['Why does an FFA found by fMRI not prove that it is necessary for face recognition?', 'Which single method in this lecture gives the best combination of spatial and temporal resolution, and what is its cost?'],
  widgets: ['methods-map'] },

{ n: 6, title: 'Experimental Design', part: 2, status: 'slides', video: 'Nk0H3o-hRMA',
  tagline: 'TMS and animal studies, then the logic of designing an fMRI experiment: conditions, blocks, events, and factors.',
  big: 'A good experiment compares minimal pairs that manipulate one mental process, and the BOLD signal’s slow, sluggish shape determines how you can arrange your trials.',
  regions: ['lateral_occipital', 'fusiform', 'early_visual'],
  sections: [
  { h: 'Wrapping up the methods: TMS', html: `
    <p>Transcranial magnetic stimulation induces a brief strong magnetic field over the scalp that transiently disrupts neural activity in the cortex below. It is the only method that can disrupt specific regions of <i>normal</i> brains, giving strong evidence of a causal role with good temporal information, and reorganisation is unlikely in such a short time. But its spatial resolution is poor (~1–2 cm), the mechanism is not fully understood, and it does not reach far below the scalp. The FFA is out of reach, so David Pitcher’s idea: <i>“If you cannot zap the region you love, love the region you can”</i> — the occipital face area (OFA). TMS to the OFA impairs face discrimination, a causal role in perception.</p>
    <p>Animal studies add single-neuron recording, tracers and direct manipulations impossible in people (see the lecture notes for the macaque face patches).</p>
    <table class="t"><tr><th>Method</th><th>Spatial</th><th>Temporal</th><th>Causal?</th></tr>
      <tr><td>Behaviour</td><td>none</td><td>—</td><td>no</td></tr><tr><td>fMRI</td><td>~1 mm</td><td>seconds</td><td>no</td></tr>
      <tr><td>EEG/MEG</td><td>poor</td><td>ms</td><td>no</td></tr><tr><td>Intracranial</td><td>mm / single neurons</td><td>ms</td><td>no (stimulation: yes)</td></tr>
      <tr><td>Lesion patients</td><td>large</td><td>—</td><td>yes</td></tr><tr><td>TMS</td><td>1–2 cm</td><td>ms</td><td>yes</td></tr></table>`},
  { h: 'The BOLD response is sluggish', html: `
    <p>Neurons fire, then blood flow changes: the <b>hemodynamic response function (HRF)</b> rises, peaks about 5–6 s after neural activity, and returns to baseline slowly. So it is hard to separate neural events within about a second — but, remarkably, the responses to successive events <b>add up almost linearly</b>, so with enough repetitions you can pull out the response to each condition.</p>
    <p>Play with this in the <b>BOLD simulator</b> below.</p>`},
  { h: 'Decisions on the way to an actual experiment', html: `
    <ol>
      <li><b>Which conditions?</b> Strive for <i>minimal pairs</i> that manipulate just one mental process — this is the crux of experimental design.</li>
      <li><b>What task?</b> For vision, usually passive viewing or 1-back. Do <i>not</i> use different tasks for different stimuli — it introduces a confound.</li>
      <li><b>A baseline?</b> E.g. staring at a cross. You need some baseline to measure selectivity, though no baseline is perfect.</li>
      <li><b>Within or between subjects?</b> Run all conditions within each subject whenever possible (like graders: it would be unfair if one grader always graded one third of the class — likewise it is unfair to use different brains for different conditions).</li>
      <li><b>All conditions in every run</b> so that run-to-run differences (sleepiness!) affect all conditions equally.</li>
      <li><b>Blocked (clumped) vs. event-related (interleaved)?</b> Blocked designs give big effects with little data; event-related designs give unpredictable conditions but need more data.</li>
      <li><b>Presentation rate, order, and analysis plan.</b></li>
    </ol>`},
  { h: 'Why use functional ROIs?', html: `
    <p>Brains differ and cannot be aligned perfectly — like aligning faces, someone’s mouth will land on someone else’s chin. If you were a dermatologist studying cancers on the upper lip, you would not align photos and pick one location; you would find each person’s upper lip, then study that. Likewise, find each person’s FFA with a <b>localizer scan</b>, then measure its response to new conditions (a <b>functional region of interest</b>, fROI).</p>`},
  { h: 'Factorial designs: main effects and interactions', html: `
    <p>Manipulate two factors orthogonally (a 2×2 design), e.g. stimulus category (faces/objects) × attention (attended/unattended). This asks three questions: Does the response depend on category (<b>main effect</b> of category)? On attention (main effect of attention)? Does the effect of category <i>depend on</i> attention — an <b>interaction</b>, i.e. a “difference of differences”?</p>
    <p>The key sign of an interaction: the effect of one factor <i>differs</i> across levels of the other (the lines in the plot are not parallel — they need not cross!). Experiment with it below.</p>`},
  { h: 'The snake-region assignment', html: `
    <p>The course assignment asks you to design an experiment to test for a brain region selective for snakes: what exact conditions, what controls, what task, what baseline, how many subjects/runs, and how would the data differ if you were right? Discussing it forces each of the choices above.</p>`},
  ],
  terms: [['TMS', 'Transcranial magnetic stimulation: transient, focal disruption of cortical activity via a brief magnetic pulse.'],
    ['HRF / BOLD response', 'The slow blood-flow response to neural activity, peaking ~5–6 s after.'],
    ['Minimal pair', 'Two conditions that differ in only one mental process or stimulus property.'],
    ['Blocked design', 'Conditions presented in clumps (blocks) of several seconds.'],
    ['Event-related design', 'Short individual trials of different conditions interleaved.'],
    ['fROI', 'A functional region of interest defined in each subject with a localizer.'],
    ['Main effect / interaction', 'An overall effect of one factor / an effect of one factor that depends on the level of another.']],
  think: ['In a 2×2 design, what pattern of means would tell you the region only cares about attention to faces?', 'Why not just average every subject’s brain and compare voxel by voxel?'],
  widgets: ['hrf', 'factorial'] },

{ n: 7, title: 'Category Selectivity, Controversies, and MVPA', part: 2, status: 'slides', video: 'otriwYhNtm0',
  tagline: 'Faces, places, bodies — and Haxby’s challenge: do “selective” regions also carry information about other categories?',
  big: 'Category-selective regions respond most to their preferred category, but pattern analysis (MVPA / decoding) shows they also carry some information about non-preferred categories — the debate is about what that information is used for.',
  regions: ['fusiform', 'parahippocampal', 'lateral_occipital', 'early_visual'],
  sections: [
  { h: 'Category-selective regions of visual cortex', html: `
    <p>Visual cortex contains regions that respond selectively to <b>faces</b> (FFA), <b>places</b> (PPA), <b>bodies</b> (EBA, fusiform body area), and <b>words</b> (VWFA). No one finds selective responses for cars, chairs, food or most other categories — so some categories appear to be “special”. There is some disagreement about <b>tool</b> regions, and ongoing controversies: discrete regions vs. gradients; categories vs. their correlated visual features; and how specific the selectivity really is.</p>`},
  { h: 'Haxby’s challenge', html: `
    <div class="exp"><p><b>Haxby et al. (2001).</b> Even if the FFA responds only weakly to chairs and cars, that does not mean it does not <i>represent</i> them. Collect the fMRI response to chairs and cars for each voxel in the FFA; repeat; ask whether the <b>pattern</b> across voxels is more similar within than between categories: <code>r(within) &gt; r(between)</code>. If so, the region contains information distinguishing cars from chairs.</p></div>
    <p>Haxby’s conclusion: regions such as the FFA “are not dedicated to representing only human faces… but, rather, are part of a more extended representation for all objects”.</p>
    <p>The pushback: Spiridon &amp; Kanwisher (2002): no; O’Toole, Haxby et al. (2005): the face and house regions are “not very” well suited to classifying non-face / non-house objects; Reddy &amp; Kanwisher (2007): “a little”. And information in a region does not prove the information is <i>used</i>: lesions, TMS and stimulation (Lecture 5) test whether a region is causally needed.</p>
    <p>Try the correlation method yourself in the <b>MVPA simulator</b> below.</p>`},
  { h: 'Neural decoding', html: `
    <p>Can you read the mind with fMRI? Train a pattern classifier (machine learning) to map voxel patterns to stimuli, then test it on held-out data. It works “a little bit” — good enough for science, not for forcing testimony. Decoding applies to many data types: firing rates across neurons, MEG across sensors (with time-courses of information), fMRI across voxels (MVPA).</p>
    <div class="exp"><p><b>Neurons vs. voxels.</b> In macaque face patch AM, 167 neurons can decode face identity, but 100 voxels in the same region (monkey fMRI) cannot. fMRI averages over neurons, so a failure to decode with fMRI does not mean the information is absent.</p></div>
    <p><b>Testing invariance:</b> train on one stimulus set, test on another (e.g. a shoe in different positions). Generalisation reveals abstract rather than specific representations.</p>`},
  { h: 'Leftovers from experimental design', html: `
    <p>The lecture also summarises the design decisions from Lecture 6 (blocked vs. event-related, fROIs, factorial designs), and notes a pop quiz. A good reminder: with 10 subjects × 1 hour each, spending the scanning time well is the whole game.</p>`},
  ],
  terms: [['MVPA', 'Multi-voxel pattern analysis: using the pattern of response across voxels to ask whether a region contains information.'],
    ['Decoding', 'Training a classifier to predict stimulus or condition from neural data.'],
    ['PPA / EBA', 'Parahippocampal place area / extrastriate body area.'],
    ['Invariance test', 'Train on one set (e.g. position) and test on another to probe abstract representations.']],
  think: ['If the FFA contains information about cars, is that evidence it is “not specialised for faces”? What other evidence would you want?', 'Why can neurons decode what voxels cannot?'],
  widgets: ['mvpa'] },
];
