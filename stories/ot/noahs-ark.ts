import type { Story } from '@/lib/engine/types';

const NOAH = 'elder robe=blue sash=gold head=cloth:cream';

const story: Story = {
  id: 'noahs-ark',
  title: "Noah's Ark",
  ref: 'Genesis 6–9',
  testament: 'old',
  blurb: 'God told Noah to build a giant boat — and kept him safe through the great flood.',
  cover: [3, 0.6],
  scenes: [
    {
      bg: 'city', sky: 'dusk',
      lines: [
        'Long ago, the world had become full of people who were unkind to each other.',
        'They were busy and selfish, and they forgot all about God.',
        'This made God very sad.',
        'He saw that their hearts were full of wrong things, all the time.',
      ],
      cast: {
        crowd: 'crowd x=960 y=760 n=22 w=1500',
        m1: 'man x=600 robe=dark sash=red',
        m2: 'man x=820 f=l robe=maroon sash=black',
      },
      do: `
        m1 pose .2 point
        m2 pose .25 shrug
        m1 shake .5 .7 3
        m2 face .7 r
        m2 walk .7 1 1300
      `,
    },
    {
      bg: 'hills', sky: 'day',
      lines: [
        'But one man still loved God. His name was Noah.',
        'God said to Noah, "Build a huge boat, an ark, out of wood. A great flood is coming.',
        'You and your family will be safe inside, with two of every animal."',
      ],
      cast: {
        tree: 'tree x=1600 s=0.8',
        noah: `${NOAH} x=820 pose=kneelpray`,
      },
      do: `
        fx rays 0 1 x=1300 y=40 a=0.55
        noah pose .35 kneelup
        noah pose .75 pray
        cam .2 1 1.2 900 560
      `,
    },
    {
      bg: 'hills', sky: 'day',
      lines: [
        'So Noah and his sons got to work. They sawed and hammered, day after day.',
        'The neighbours laughed. "A boat? There isn\'t even any water here!"',
        'But Noah kept on building, because he trusted God.',
      ],
      cast: {
        ark: 'ark x=1180 y=760 s=0.2',
        noah: `${NOAH} x=520 item=rod pose=dig`,
        son: 'man x=760 robe=green sash=tan pose=dig item=rod',
        n1: 'man x=1750 f=l robe=dark sash=red',
        n2: 'woman x=1860 f=l robe=plum',
      },
      do: `
        ark scale 0 .75 0.65
        noah shake 0 .7 4
        son shake .1 .8 4
        n1 pose .35 point
        n1 jump .4 .5 20
        n2 jump .45 .55 20
        n1 jump .55 .65 20
        noah pose .8 stand
      `,
    },
    {
      bg: 'hills', sky: 'golden',
      lines: [
        'When the ark was finished, the animals came, two by two.',
        'Elephants and giraffes, lions and sheep, camels, birds and even tiny rabbits!',
      ],
      cast: {
        ark: 'ark x=1450 y=760 s=0.65 open=1',
        e1: 'elephant x=-300 s=0.6',
        e2: 'elephant x=-520 s=0.55',
        g1: 'giraffe x=-760 s=0.5',
        l1: 'lion x=-150 s=0.6',
        l2: 'lion x=-300 s=0.55',
        sh: 'sheep x=-80',
        sh2: 'sheep x=-180',
        noah: `${NOAH} x=1050 f=l pose=wave`,
      },
      do: `
        l1 walk 0 .55 1250
        l2 walk .05 .6 1130
        l1 out .55 .65
        l2 out .6 .7
        sh walk .1 .7 1180
        sh2 walk .12 .72 1080
        sh out .7 .8
        sh2 out .72 .82
        e1 walk .2 1 820
        e2 walk .25 1 560
        g1 walk .3 1 300
      `,
    },
    {
      bg: 'hills', sky: 'storm',
      lines: [
        'Then Noah and his family went in, and God shut the door.',
        'Dark clouds rolled in. The rain began to fall, and it rained for forty days and forty nights.',
      ],
      cast: {
        ark: 'ark x=960 y=760 s=0.65 open=1',
      },
      do: `
        ark set .1 .3 open 0
        fx storm .25 1
        fx flood .35 1 to=560
        fx lightning .5 1
      `,
    },
    {
      bg: 'sea', sky: 'storm',
      lines: [
        'The water rose higher and higher, until even the mountains were covered.',
        'The rain drummed on the roof, and the animals snuggled close together.',
        'The ark rocked on the great waves, but everyone inside was safe.',
      ],
      cast: {
        ark: 'ark x=960 y=760 s=0.55 bob=12',
      },
      do: `
        fx storm 0 1
        fx waves 0 1 y=820 amp=50
        fx lightning .2 .8
        ark rot 0 .3 -4
        ark rot .3 .6 4
        ark rot .6 1 -2
      `,
    },
    {
      bg: 'sea', sky: 'morning',
      lines: [
        'At last the rain stopped, and the water became calm.',
        'Noah sent out a dove. It came back carrying a fresh olive leaf in its beak!',
        'That meant dry land was appearing again.',
      ],
      cast: {
        ark: 'ark x=760 y=740 s=0.55 bob=5',
        dove: 'dove x=900 y=420',
        dove2: 'dove x=2000 y=250 f=l o=0 item=leaf',
      },
      do: `
        dove fly 0 .35 2100 200
        dove2 in .45 .5
        dove2 fly .45 .85 900 420
        dove2 label .8 1 Olive_leaf!
      `,
    },
    {
      bg: 'mountain', sky: 'morning',
      lines: [
        'Slowly the water went down, and the ark came to rest on a mountain.',
        'God said, "Come out of the ark, everyone!"',
      ],
      cast: {
        ark: 'ark x=960 y=345 s=0.32',
      },
      do: `
        fx flood 0 .6 to=500 down=1
        cam .5 1 1.2 960 520
      `,
    },
    {
      bg: 'hills', sky: 'day',
      lines: [
        'The animals ran and hopped and flew out into the fresh new world.',
        'Noah built an altar and thanked God for keeping them safe.',
      ],
      cast: {
        ark: 'ark x=1550 y=720 s=0.45 open=1',
        altar: 'altar x=700 s=0.9',
        fire: 'fire x=700 y=700 w=50',
        noah: `${NOAH} x=520 pose=kneelpray`,
        rab: 'rabbit x=1300 f=l',
        sh: 'sheep x=1350 f=l',
        bird: 'bird x=1500 y=500',
      },
      do: `
        rab walk 0 .6 200
        sh walk .1 .8 1000
        bird fly 0 .7 400 150
      `,
    },
    {
      bg: 'hills', sky: 'day',
      lines: [
        'Then God put a beautiful rainbow in the sky.',
        'He said, "This is my promise. I will never again flood the whole earth."',
        'Every time you see a rainbow, remember: God always keeps His promises.',
      ],
      cast: {
        noah: `${NOAH} x=800 pose=armsup`,
        wife: 'woman x=960 robe=rust',
        son: 'man x=1120 robe=green sash=tan',
        sh: 'sheep x=1350',
      },
      do: `
        fx rainbow 0 1
        wife pose .3 cheer
        son pose .35 cheer
        cam .5 1 1.1 960 500
      `,
    },
  ],
};

export default story;
