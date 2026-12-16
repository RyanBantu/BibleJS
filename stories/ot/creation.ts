import type { Story } from '@/lib/engine/types';

const story: Story = {
  id: 'creation',
  title: 'The Creation',
  ref: 'Genesis 1–2:3',
  testament: 'old',
  blurb: 'In the beginning, God made the whole world — and He said it was very good.',
  cover: [7, 0.6],
  scenes: [
    {
      bg: 'void', sky: 'void',
      lines: [
        'In the very beginning, before anything else, there was only God.',
        'There were no trees, no animals and no people. There was no sun and no sky.',
        'Everything was dark and empty, and God\'s Spirit was moving over the deep waters.',
      ],
      do: `
        fx sparkle 0 1 x=960 y=540 r=420
        cam 0 1 1.15 960 540
      `,
    },
    {
      bg: 'void', sky: 'void',
      lines: [
        'Then God spoke. "Let there be light!"',
        'And there was light! God saw that the light was good.',
        'He called the light "day" and the darkness "night." That was the very first day.',
      ],
      do: `
        sky .12 .4 heaven
        fx rays .1 1 x=960 y=420 a=0.8
        fx light .1 .35 a=0.9
        fx glow .2 1 x=960 y=420 r=500
      `,
    },
    {
      bg: 'sea', sky: 'day',
      lines: [
        'On the second day, God made the sky.',
        'He put a great blue sky above, and the waters down below.',
        'Soft white clouds drifted across it. God saw that it was good.',
      ],
      cast: {
        c1: 'cloud x=300 y=220 s=0.9',
        c2: 'cloud x=1100 y=160 s=1.1',
        c3: 'cloud x=1700 y=260 s=0.8',
      },
      do: `
        sky 0 .3 day
        c1 move 0 1 520
        c2 move 0 1 1320
        c3 move 0 1 1500
      `,
    },
    {
      bg: 'hills', sky: 'morning',
      lines: [
        'On the third day, God gathered the waters together, and dry land appeared.',
        'Then He said, "Let the land grow plants!" Grass, flowers and fruit trees sprang up everywhere.',
      ],
      cast: {
        t1: 'tree x=380 s=0',
        t2: 'tree x=1500 s=0 fruit=red',
        t3: 'palm x=1000 s=0',
        b1: 'bush x=700 s=0',
        fl: 'flowers x=1220 w=300 s=0',
        fl2: 'flowers x=500 w=260 s=0',
      },
      do: `
        fx flood 0 .4 to=560 down=1
        t1 grow .35 .6 0.75
        t3 grow .4 .65 0.6
        b1 grow .45 .7 0.8
        t2 grow .5 .75 0.7
        fl grow .55 .8 1
        fl2 grow .6 .85 1
      `,
    },
    {
      bg: 'hills', sky: 'day',
      lines: [
        'On the fourth day, God made the sun to shine in the day,',
        'and the moon and the stars to give light at night.',
        'Now there were days and nights, seasons and years.',
      ],
      cast: {
        tree: 'tree x=300 s=0.7',
        palm: 'palm x=1650 s=0.6',
      },
      do: `
        sky .3 .6 night
        fx stars .55 1 n=320
        cam 0 1 1.05 960 480
      `,
    },
    {
      bg: 'sea', sky: 'day',
      lines: [
        'On the fifth day, God filled the sea with fish, big and small.',
        'And He filled the sky with birds that sing and fly.',
        'Whales splashed, little fish darted, and doves flapped their wings. God blessed them all.',
      ],
      cast: {
        f1: 'fish x=200 y=820 s=1.2',
        f2: 'fish x=-100 y=900 s=1.6',
        f3: 'fish x=600 y=980 s=1',
        bf: 'bigfish x=-500 y=1000 s=0.5',
        d1: 'dove x=-100 y=250',
        b1: 'bird x=-200 y=360',
        b2: 'bird x=2050 y=200 f=l',
      },
      do: `
        f1 move 0 1 1300
        f2 move 0 1 1100 860
        f3 move 0 1 1500
        bf move .2 1 900
        d1 fly .1 .9 1800 180
        b1 fly .2 1 1700 300
        b2 fly .3 1 300 260
      `,
    },
    {
      bg: 'garden', sky: 'day',
      lines: [
        'On the sixth day, God made all the animals.',
        'Lions and lambs, elephants and giraffes, rabbits that hop and sheep that say "baa."',
        'Every creature, big and small, was made by God\'s own hand.',
      ],
      cast: {
        tree: 'tree x=1750 s=0.8',
        lion: 'lion x=-200 s=0.8',
        ele: 'elephant x=-500 s=0.8',
        gir: 'giraffe x=2200 s=0.7 f=l',
        sheep: 'sheep x=2100 f=l',
        rab: 'rabbit x=900 o=0',
      },
      do: `
        lion walk 0 .6 600
        ele walk .1 .8 260
        gir walk .1 .7 1450
        sheep walk .2 .8 1150
        rab in .4 .5
        rab jump .5 .6 30
        rab jump .7 .8 30
      `,
    },
    {
      bg: 'garden', sky: 'morning',
      lines: [
        'Then God made something very special. He made people, in His own image.',
        'He formed the first man, Adam, and breathed life into him.',
        'Then He made the first woman, Eve. God blessed them and gave them the whole world to care for.',
      ],
      cast: {
        tree: 'tree x=300 s=0.8',
        tree2: 'tree x=1650 s=0.75 fruit=red',
        adam: 'man x=860 o=0 robe=tan sash=brown hair=hbrown beard=hbrown',
        eve: 'woman x=1060 f=l o=0 robe=cream sash=tan head=none hair=hbrown',
      },
      do: `
        fx glow 0 .6 x=960 y=600 r=380
        adam in .1 .3
        adam glow .1 .3 0.8
        adam glow .4 .6 0
        eve in .45 .6
        eve glow .45 .6 0.8
        eve glow .7 .85 0
        adam pose .75 wave
        eve pose .8 wave
        fx sparkle .7 1 x=960 y=620 r=200
      `,
    },
    {
      bg: 'garden', sky: 'golden',
      lines: [
        'God looked at everything He had made, and it was very good.',
        'On the seventh day, God rested from all His work.',
        'He made the world with love — and He made you with love, too.',
      ],
      cast: {
        tree: 'tree x=260 s=0.8',
        palm: 'palm x=1700 s=0.6',
        adam: 'man x=820 robe=tan sash=brown hair=hbrown beard=hbrown',
        eve: 'woman x=980 robe=cream sash=tan head=none hair=hbrown',
        sheep: 'sheep x=1250 f=l',
        lamb: 'lamb x=1340 f=l',
        rab: 'rabbit x=600',
        dove: 'dove x=1100 y=300 bob=6',
      },
      do: `
        adam pose .3 pray
        eve pose .32 pray
        fx sparkle .2 1 x=960 y=500 r=500
        fx hearts .65 1 x=900 y=550
        cam 0 1 1.15 960 560
      `,
    },
  ],
};

export default story;
