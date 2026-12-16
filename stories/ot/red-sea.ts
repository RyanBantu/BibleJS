import type { Story } from '@/lib/engine/types';

const MOSES = 'elder robe=brown sash=tan head=cloth:cream staff=1';
const AARON = 'man robe=blue sash=gold head=cloth:white beard=hgrey';
const PHARAOH = 'king robe=white sash=gold';

const story: Story = {
  id: 'red-sea',
  title: 'Crossing the Red Sea',
  ref: 'Exodus 5–15',
  testament: 'old',
  blurb: 'God set His people free from Egypt and made a path right through the sea.',
  cover: [6, 0.7],
  scenes: [
    {
      bg: 'palace', sky: 'day',
      lines: [
        'Moses and Aaron went to Pharaoh and said, "The Lord says: Let my people go!"',
        'But Pharaoh folded his arms. "Who is the Lord? I will not let them go!"',
      ],
      cast: {
        throne: 'throne x=1400 s=0.9',
        pharaoh: `${PHARAOH} x=1400 f=l pose=sit`,
        moses: `${MOSES} x=700`,
        aaron: `${AARON} x=540`,
      },
      do: `
        moses walk 0 .2 820
        aaron walk 0 .2 660
        moses pose .25 point
        pharaoh pose .6 shrug
        pharaoh shake .7 .85 3
      `,
    },
    {
      bg: 'river', sky: 'storm',
      lines: [
        'So God sent plagues on Egypt, one after another, to show His power.',
        'Frogs hopped everywhere, in beds and ovens! Then came flies, hail and great storms.',
        'Then thick darkness covered the land for three days. Still Pharaoh\'s heart stayed hard.',
      ],
      cast: {
        house: 'house x=1400 s=0.9',
        man: 'man x=700 robe=white sash=gold head=band:gold pose=cower',
      },
      do: `
        fx frogs 0 .45 n=30
        man jump .2 .3 30
        fx storm .4 .7
        fx lightning .45 .7
        fx dark .7 1 a=0.85
      `,
    },
    {
      bg: 'city', sky: 'night',
      lines: [
        'Then came the last and most terrible plague.',
        'God told His people to mark their doorways with the blood of a lamb, and to stay inside, ready to leave.',
        'That night God passed over their houses and kept them safe. At last Pharaoh said, "Go!"',
      ],
      cast: {
        h1: 'house x=400 s=0.8 lit=1',
        h2: 'house x=900 s=0.8 lit=1',
        h3: 'house x=1400 s=0.8 lit=1',
        fam: 'man x=1150 robe=blue sash=tan item=staff',
        mom: 'woman x=1250 robe=rust item=jar pose=hold',
      },
      do: `
        fx glow .3 .8 x=900 y=650 r=420
        fam pose .8 point
        fam walk .85 1 1900
        mom walk .87 1 2050
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'The Israelites marched out of Egypt, free at last!',
        'There were thousands and thousands of families, with their sheep, goats and camels.',
        'God led them with a pillar of cloud by day and a pillar of fire by night.',
      ],
      cast: {
        cloud: 'cloud x=1500 y=250 s=1.4',
        crowd: 'crowd x=700 y=780 n=30 w=1400',
        moses: `${MOSES} x=1250`,
        camel: 'camel x=300 s=1 saddle=1',
        s1: 'sheep x=500',
        s2: 'goat x=620',
      },
      do: `
        crowd move 0 1 1100
        moses walk 0 1 1650
        camel walk 0 1 800
        s1 walk 0 1 950
        s2 walk 0 1 1050
        cloud move 0 1 1750
      `,
    },
    {
      bg: 'shore', sky: 'dusk',
      lines: [
        'But Pharaoh changed his mind. He chased after them with his army and chariots!',
        'The people were trapped, with the sea in front and the army behind. They were terrified.',
        'Moses said, "Don\'t be afraid. Stand still and watch the Lord rescue you!"',
      ],
      cast: {
        crowd: 'crowd x=1300 y=860 n=26 w=900',
        moses: `${MOSES} x=950 f=l y=880`,
        ch: 'chariot x=-300 y=840 s=0.7',
        horse: 'horse x=-60 y=840 s=0.75',
        sol: 'soldier x=-400 y=880',
      },
      do: `
        ch move 0 .5 250
        horse walk 0 .5 490
        sol walk 0 .5 100
        crowd shake .3 .5 4
        moses pose .7 armsup
      `,
    },
    {
      bg: 'shore', sky: 'night',
      lines: [
        'Moses lifted his staff over the sea.',
        'All night long, God sent a strong wind, and the water split apart!',
        'Two great walls of water stood up on each side, with dry ground in between.',
      ],
      cast: {
        moses: `${MOSES} x=960 y=960 pose=armsup`,
      },
      do: `
        moses glow 0 .3 0.7
        fx wind .1 1
        fx part .2 .9 w=420
        cam .5 1 1.1 960 560
      `,
    },
    {
      bg: 'desert', sky: 'night',
      lines: [
        'The people walked right through the middle of the sea on dry land!',
        'Mums and dads, children and grandparents, sheep and goats, all walked safely to the other side.',
      ],
      cast: {
        crowd: 'crowd x=960 y=640 n=10 w=300 s=0.5',
        moses: `${MOSES} x=930 y=660 s=0.5`,
        kid: 'child x=1010 y=640 s=0.45 robe=green',
        mom: 'woman x=900 y=640 s=0.45 robe=rust',
        s1: 'sheep x=1000 y=650 s=0.5',
      },
      do: `
        fx part 0 1 w=420
        moses walk 0 .7 930 1000
        moses scale 0 .7 1.15
        mom walk .15 .85 880 960
        mom scale .15 .85 1
        kid walk .2 .9 1030 980
        kid scale .2 .9 1
        s1 walk .3 1 1000 1000
        s1 scale .3 1 1.1
        crowd move 0 1 960 760
        crowd scale 0 1 1
        cam 0 1 1.6 960 640
      `,
    },
    {
      bg: 'shore', sky: 'dawn',
      lines: [
        'Pharaoh\'s army tried to follow them into the sea.',
        'But when everyone was safe, Moses stretched out his hand again, and the waters rushed back.',
        'The army was gone. God had saved His people.',
      ],
      cast: {
        moses: `${MOSES} x=1500 f=l pose=armsup o=0 y=880`,
        crowd: 'crowd x=1700 y=880 n=14 w=500 o=0',
      },
      do: `
        moses in .55 .7
        crowd in .55 .7
        fx part 0 .5 w=420 close=1
        fx wind 0 .5
        cam 0 1 1.05 1100 540
      `,
    },
    {
      bg: 'shore', sky: 'morning',
      lines: [
        'Moses\' sister Miriam picked up her tambourine and began to dance.',
        'All the women joined her, singing, "Sing to the Lord, for He has won a great victory!"',
        'Whatever we face, our God is strong enough to make a way.',
      ],
      cast: {
        miriam: 'woman x=800 robe=rust head=veil:cream item=tambourine pose=cheer y=880',
        w1: 'woman x=1050 robe=blue head=veil:cream item=tambourine pose=cheer y=880',
        w2: 'woman x=560 robe=green head=veil:cream pose=cheer y=880',
        moses: `${MOSES} x=1350 f=l pose=armsup y=880`,
        crowd: 'crowd x=960 y=820 n=20 w=1500',
      },
      do: `
        miriam jump .1 .2 30
        w1 jump .2 .3 30
        miriam jump .35 .45 30
        w2 jump .4 .5 30
        w1 jump .55 .65 30
        miriam jump .7 .8 30
        crowd set .2 .4 cheer 1
        fx sparkle .5 1 x=900 y=500 r=400
      `,
    },
  ],
};

export default story;
