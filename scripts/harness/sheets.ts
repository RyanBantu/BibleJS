// Model sheets: render every character, pose, animal, prop and background for reference.
import type { Story, Scene } from '@/lib/engine/types';

const LONG = Array(40).fill('word').join(' ');
const sheet = (id: string, scenes: Scene[]): Story => ({ id, title: id, ref: '', testament: 'old', blurb: '', scenes });

function grid(items: [string, string][], cols: number, x0 = 170, dx = 230, y0 = 470, dy = 420, bg = 'desert', sky = 'day'): Scene {
  const cast: Record<string, string> = {};
  let d = '';
  items.forEach(([name, spec], i) => {
    const x = x0 + (i % cols) * dx;
    const y = y0 + Math.floor(i / cols) * dy;
    const id = 'a' + i;
    cast[id] = `${spec} x=${x} y=${y}`;
    d += `${id} label 0 1 ${name.replace(/ /g, '_')}\n`;
  });
  return { bg, sky, lines: [LONG], cast, do: d };
}

const people: [string, string][] = [
  ['man', 'man'], ['woman', 'woman'], ['elder', 'elder'], ['shepherd', 'shepherd'], ['king', 'king'], ['queen', 'queen'], ['jesus', 'jesus'], ['priest', 'priest'],
  ['angel', 'angel'], ['soldier', 'soldier'], ['child', 'child'], ['girl', 'girl'], ['baby', 'baby'], ['joseph coat', 'man robe=url(#coatStripes) beard=none hair=hblack'], ['giant', 'giant s=0.55'], ['god (light)', 'god s=0.5 y=330'],
];
const poses = ['stand', 'armsup', 'pray', 'kneel', 'kneelpray', 'kneelup', 'point', 'pointup', 'hold', 'carry', 'reach', 'bless', 'hug', 'bow', 'sad', 'cower', 'throw', 'cheer', 'shrug', 'dig', 'lie', 'cross'];
const animals: [string, string][] = [
  ['sheep', 'sheep'], ['lamb', 'lamb'], ['goat', 'goat'], ['donkey', 'donkey saddle=1 s=0.7'], ['camel', 'camel saddle=1 s=0.7'], ['horse', 'horse s=0.7'],
  ['lion', 'lion s=0.8'], ['ox', 'ox s=0.7'], ['pig', 'pig'], ['elephant', 'elephant s=0.5'], ['giraffe', 'giraffe s=0.45'], ['rabbit', 'rabbit'],
  ['dove', 'dove y=-'], ['raven', 'raven'], ['bird', 'bird'], ['fish', 'fish'], ['snake', 'snake'], ['big fish', 'bigfish s=0.3'],
];
const props1: [string, string][] = [
  ['tree', 'tree s=0.6'], ['tree apple', 'tree fruit=red s=0.6'], ['olive', 'tree type=olive s=0.6'], ['wide tree', 'tree type=wide s=0.5'], ['palm', 'palm s=0.6'], ['cedar', 'cedar s=0.5'],
  ['bush', 'bush s=0.8'], ['rock', 'rock s=0.5'], ['stone', 'stone s=0.6'], ['house', 'house s=0.6'], ['inn', 'inn s=0.6'], ['tent', 'tent s=0.6'],
  ['well', 'well s=0.7'], ['altar', 'altar s=0.8'], ['manger', 'manger'], ['basket full', 'basket full=1'], ['table', 'table w=260'], ['jar', 'jar'],
];
const props2: [string, string][] = [
  ['ark', 'ark s=0.25'], ['boat', 'boat s=0.5'], ['basketboat', 'basketboat'], ['tower', 'tower s=0.28'], ['stable', 'stable s=0.35'], ['wall', 'wall w=300 s=0.5'],
  ['gate', 'gate s=0.5'], ['temple', 'temple s=0.28'], ['palace', 'palace s=0.28'], ['throne', 'throne s=0.6'], ['statue', 'statue s=0.25'], ['furnace', 'furnace s=0.4'],
  ['tomb', 'tomb s=0.3'], ['cross', 'cross s=0.45'], ['tablets', 'tablets'], ['star', 'star s=0.5 y=-'], ['wheat', 'wheat w=180'], ['crowd', 'crowd w=200 n=8 s=0.8'],
];
// Held items (item=) on people, then the newer props.
const items: [string, string][] = [
  ['item torch', 'man item=torch pose=hold s=0.8'], ['item tambourine', 'woman item=tambourine pose=cheer s=0.8'], ['item sceptre', 'king item=sceptre pose=point s=0.8'],
  ['item harp', 'boy item=harp pose=hold robe=olive'], ['chariot', 'chariot s=0.6'], ['harp', 'harp s=0.8'],
  ['tambourine', 'tambourine'], ['sceptre', 'sceptre s=0.7'], ['chariot gold', 'chariot color=gold s=0.6'],
];

const poseScene: Scene = (() => {
  const cast: Record<string, string> = {};
  let d = '';
  poses.forEach((p, i) => {
    const x = 150 + (i % 8) * 230;
    const y = 400 + Math.floor(i / 8) * 330;
    cast['p' + i] = `man x=${x} y=${y} s=0.8 pose=${p} robe=teal`;
    d += `p${i} label 0 1 ${p}\n`;
  });
  return { bg: 'hills', sky: 'day', lines: [LONG], cast, do: d };
})();

const fixY = (sc: Scene) => {
  for (const k of Object.keys(sc.cast!)) sc.cast![k] = sc.cast![k].replace(/y=- (x=\d+) y=(\d+)/, (_m, x, y) => `${x} y=${+y - 150}`);
  return sc;
};

export const SHEETS: Story[] = [
  sheet('sheet-people', [grid(people, 8, 150, 230, 420, 470, 'hills', 'day')]),
  sheet('sheet-poses', [poseScene]),
  sheet('sheet-animals', [fixY(grid(animals, 6, 200, 300, 330, 350, 'field', 'day'))]),
  sheet('sheet-props1', [grid(props1, 6, 200, 300, 330, 350, 'hills', 'day')]),
  sheet('sheet-props2', [fixY(grid(props2, 6, 200, 300, 330, 350, 'desert', 'day'))]),
  sheet('sheet-items', [grid(items, 5, 200, 380, 430, 420, 'desert', 'golden')]),
  sheet('sheet-fx-frogs', [{ bg: 'river', sky: 'day', lines: [LONG], cast: { k: 'king x=1500 f=l pose=cower' }, do: 'fx frogs 0 1 n=26' }]),
  sheet('sheet-fx-torches', [{ bg: 'hills', sky: 'night', lines: [LONG], do: 'fx torches 0 1 n=8 y=560\nfx stars 0 1' }]),
  ...['desert:day', 'hills:morning', 'garden:day', 'field:golden', 'sea:storm', 'shore:day', 'river:day', 'city:dusk', 'mountain:day', 'desert:night', 'hills:dawn', 'palace:day', 'room:day', 'temple:day', 'den:day', 'deep:day', 'belly:day', 'void:void'].map((k) => {
    const [bg, sky] = k.split(':');
    return sheet('bg-' + bg + '-' + sky, [{ bg, sky, lines: [LONG] }]);
  }),
];
