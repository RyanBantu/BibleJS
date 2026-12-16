import type { Story } from '@/lib/engine/types';

const JOSEPH = 'man robe=url(#coatStripes) beard=none hair=hblack';
const JOSEPH_RULER = 'man robe=white sash=gold head=band:gold beard=none hair=hblack';
const BRO = (c: string, extra = '') => `man robe=${c} sash=tan head=cloth:tan ${extra}`;

const story: Story = {
  id: 'joseph',
  title: 'Joseph and His Coat of Many Colours',
  ref: 'Genesis 37–45',
  testament: 'old',
  blurb: "Joseph's brothers sold him as a slave — but God had a plan to save them all.",
  cover: [0, 0.6],
  scenes: [
    {
      bg: 'field', sky: 'day',
      lines: [
        'Jacob had twelve sons, and he loved Joseph most of all.',
        'He gave Joseph a beautiful coat of many colours.',
        'When his brothers saw it, they were jealous, and they would not say a kind word to him.',
      ],
      cast: {
        jacob: 'elder x=600 robe=brown',
        joseph: `${JOSEPH} x=820 f=l`,
        b1: BRO('olive', 'x=1300 f=l'),
        b2: BRO('rust', 'x=1450 f=l'),
        b3: BRO('green', 'x=1600 f=l'),
      },
      do: `
        jacob pose .2 bless
        joseph pose .3 cheer
        joseph face .6 r
        b1 pose .6 sad
        b2 pose .62 point
        b3 shake .65 .8 3
      `,
    },
    {
      bg: 'field', sky: 'day',
      lines: [
        'Joseph had dreams. "I dreamed our bundles of wheat bowed down to my bundle!"',
        '"And I dreamed the sun, moon and eleven stars bowed down to me!"',
        '"Do you think you will rule over us?" his brothers said. They hated him even more.',
      ],
      cast: {
        w1: 'sheaf x=560 s=2.2',
        w2: 'sheaf x=760 s=2.2',
        wj: 'sheaf x=960 s=2.8',
        w3: 'sheaf x=1160 s=2.2',
        w4: 'sheaf x=1360 s=2.2',
      },
      do: `
        w1 rot .1 .4 20
        w2 rot .12 .42 25
        w3 rot .14 .44 -25
        w4 rot .16 .46 -20
        wj glow .1 .5 0.6
        cam 0 .5 1.15 960 620
        cam .55 1 1 960 540
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'One day, far from home, the brothers grabbed Joseph, took his coat and threw him into a dry well.',
        'Then some traders came by with camels, and the brothers sold Joseph to be a slave in Egypt.',
        'Then they took Joseph\'s torn coat home and told their father a wild animal had taken him.',
      ],
      cast: {
        well: 'well x=700 s=0.9',
        b1: BRO('olive', 'x=520 item=coat'),
        b2: BRO('rust', 'x=900 f=l pose=point'),
        c1: 'camel x=2200 f=l s=0.75 saddle=1',
        t1: 'man x=2350 f=l robe=dark sash=gold head=cloth:white',
        joseph: 'man x=880 f=l o=0 robe=cream beard=none hair=hblack',
      },
      do: `
        c1 walk 0 .6 1500
        t1 walk 0 .6 1300
        joseph in .55 .65
        b2 pose .6 hold
        t1 pose .7 hold
        joseph walk .75 1 2100
        t1 walk .78 1 2250
        c1 walk .8 1 2400
      `,
    },
    {
      bg: 'city', sky: 'day',
      lines: [
        'In Egypt, Joseph worked in the house of an important man named Potiphar.',
        'Joseph worked hard and was honest, and God was with him in everything he did.',
        'Potiphar put him in charge of his whole house.',
      ],
      cast: {
        pyr: 'pyramids x=1500 y=700 s=0.7',
        house: 'house x=600 s=0.9',
        joseph: 'man x=900 robe=cream sash=tan beard=none hair=hblack item=basket pose=hold',
        pot: 'man x=420 robe=white sash=gold head=band:gold',
      },
      do: `
        joseph walk 0 .5 1300
        joseph walk .55 1 760 back
        pot pose .7 bless
      `,
    },
    {
      bg: 'room', sky: 'night',
      lines: [
        'But Potiphar\'s wife told a lie about Joseph, and he was thrown into prison.',
        'Even there, Joseph stayed faithful.',
        'God helped him understand the meaning of other prisoners\' dreams.',
      ],
      cast: {
        joseph: 'man x=820 robe=cream sash=tan beard=none hair=hblack pose=sad',
        p1: 'man x=1150 f=l robe=grey sash=dark pose=sit',
      },
      do: `
        joseph pose .35 kneelpray
        joseph pose .65 point
        p1 pose .75 cheer
      `,
    },
    {
      bg: 'palace', sky: 'day',
      lines: [
        'One night Pharaoh, the king of Egypt, had a strange dream about seven fat cows and seven thin cows.',
        'Joseph said, "God is showing you that seven good years are coming, and then seven years of famine."',
      ],
      cast: {
        throne: 'throne x=1350 s=0.9',
        pharaoh: 'king x=1350 f=l robe=white sash=gold pose=sit',
        joseph: 'man x=700 robe=cream sash=tan beard=none hair=hblack',
        c1: 'ox x=450 y=450 s=0.9 o=0',
        c2: 'ox x=780 y=450 s=0.9 o=0',
        c3: 'ox x=1110 y=450 s=0.7 o=0 color=#9a8a7a',
      },
      do: `
        c1 in .05 .15
        c2 in .08 .18
        c3 in .2 .3
        c1 out .4 .5
        c2 out .4 .5
        c3 out .4 .5
        joseph pose .5 point
        pharaoh pose .8 shrug
      `,
    },
    {
      bg: 'palace', sky: 'golden',
      lines: [
        'Pharaoh was amazed. He made Joseph the ruler over all of Egypt!',
        'During the good years, Joseph stored up huge piles of grain, so no one would go hungry.',
      ],
      cast: {
        joseph: `${JOSEPH_RULER} x=760`,
        pharaoh: 'king x=1100 f=l robe=white sash=gold pose=bless',
        b1: 'basket x=1500 full=1',
        b2: 'basket x=1620 full=1',
        b3: 'basket x=1560 y=740 full=1',
      },
      do: `
        joseph glow .1 .4 0.6
        joseph glow .4 .7 0
        joseph pose .5 point
        cam .5 1 1.1 1100 560
      `,
    },
    {
      bg: 'palace', sky: 'day',
      lines: [
        'Then the famine came. Joseph\'s brothers travelled to Egypt to buy food.',
        'They bowed down low before the ruler. They didn\'t recognise him, but Joseph knew them!',
      ],
      cast: {
        joseph: `${JOSEPH_RULER} x=1350 f=l`,
        b1: BRO('olive', 'x=-100'),
        b2: BRO('rust', 'x=-250'),
        b3: BRO('green', 'x=-400'),
      },
      do: `
        b1 walk 0 .4 800
        b2 walk 0 .42 650
        b3 walk 0 .44 500
        b1 pose .48 kneel
        b2 pose .5 kneel
        b3 pose .52 kneel
        cam .55 1 1.2 1100 560
      `,
    },
    {
      bg: 'palace', sky: 'golden',
      lines: [
        'Joseph could not hold back his tears. "I am Joseph, your brother!"',
        'His brothers were afraid, but Joseph hugged them and forgave them.',
        '"You meant to harm me, but God meant it for good, to save many lives."',
      ],
      cast: {
        joseph: `${JOSEPH_RULER} x=1000 f=l`,
        b1: BRO('olive', 'x=800 pose=kneel'),
        b2: BRO('rust', 'x=650 pose=kneel'),
        b3: BRO('green', 'x=500 pose=kneel'),
      },
      do: `
        joseph pose .1 armsup
        b1 pose .3 stand
        b2 pose .32 stand
        b3 pose .34 stand
        joseph pose .35 hug
        b1 pose .38 hug
        fx hearts .4 1 x=900 y=520
        b2 pose .6 cheer
        b3 pose .65 cheer
      `,
    },
  ],
};

export default story;
