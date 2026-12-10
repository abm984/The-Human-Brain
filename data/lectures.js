import p1 from './lectures/part1.js';
import p2 from './lectures/part2.js';
import p3 from './lectures/part3.js';
import p4 from './lectures/part4.js';
import p5 from './lectures/part5.js';

export const PARTS = [
  { n: 1, title: 'Foundations', blurb: 'Why study the brain, and how it is built.' },
  { n: 2, title: 'Methods & Experimental Design', blurb: 'The toolbox of cognitive neuroscience, applied to faces and categories.' },
  { n: 3, title: 'Space & Navigation', blurb: 'Scenes, cognitive maps, place and grid cells.' },
  { n: 4, title: 'Development & Plasticity', blurb: 'Nature vs. nurture, wiring, and brain–machine interfaces.' },
  { n: 5, title: 'Number, Sound & Music', blurb: 'Approximate number, hearing, speech and music.' },
  { n: 6, title: 'Language & Social Minds', blurb: 'Language, thought and understanding other people.' },
  { n: 7, title: 'Networks, Models & Attention', blurb: 'Connectivity, deep networks, attention — and the big picture.' },
];

export const LECTURES = [...p1, ...p2, ...p3, ...p4, ...p5].sort((a, b) => a.n - b.n);
export const lectureByNum = n => LECTURES.find(l => l.n === +n);
