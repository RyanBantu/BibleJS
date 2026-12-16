import type { Story } from '@/lib/engine/types';

const MOSES = 'elder robe=brown sash=tan head=cloth:cream';

const story: Story = {
  id: 'ten-commandments',
  title: 'The Ten Commandments',
  ref: 'Exodus 19–20, 32–34',
  testament: 'old',
  blurb: 'On Mount Sinai, God gave His people ten good rules to live by.',
  cover: [3, 0.6],
  scenes: [
    {
      bg: 'desert', sky: 'day',
      lines: [
        'After crossing the Red Sea, God\'s people travelled through the desert.',
        'They came to a huge mountain called Mount Sinai, and set up their tents at the bottom.',
        'God said, "I carried you out of Egypt like an eagle carrying its young. You are my special people."',
      ],
      cast: {
        t1: 'tent x=400 s=1.1',
        t2: 'tent x=800 s=1',
        t3: 'tent x=1500 s=1.1',
        crowd: 'crowd x=1100 y=780 n=20 w=900',
        moses: `${MOSES} x=1150 staff=1`,
      },
      do: `
        moses walk 0 .5 1000
        moses pose .6 pointup
        cam .4 1 0.9 960 480
      `,
    },
    {
      bg: 'mountain', sky: 'storm',
      lines: [
        'On the third day, thunder rumbled and lightning flashed.',
        'A thick cloud covered the mountain, and a loud trumpet blast sounded.',
        'The whole mountain shook. The people trembled.',
        'They stayed far back and said to Moses, "You talk to God for us."',
      ],
      cast: {
        cloud: 'cloud x=960 y=260 s=2',
        crowd: 'crowd x=960 y=820 n=26 w=1600',
      },
      do: `
        fx storm 0 1
        fx lightning 0 1 x=1000
        fx quake .6 .9
        crowd shake .6 .9 4
      `,
    },
    {
      bg: 'mountain', sky: 'storm',
      lines: [
        'God called Moses to come up the mountain.',
        'So Moses climbed up and up, all alone, into the cloud.',
        'Higher and higher he went, until the people below looked as small as ants.',
      ],
      cast: {
        moses: `${MOSES} x=300 y=800 s=0.6 staff=1`,
        cloud: 'cloud x=960 y=260 s=2',
      },
      do: `
        fx storm 0 1
        moses walk 0 1 900 340
        moses scale 0 1 0.3
      `,
    },
    {
      bg: 'mountain', sky: 'heaven',
      lines: [
        'On the mountain, God spoke with Moses for forty days and forty nights.',
        'Then God gave him two stone tablets. God Himself had written His commandments on them.',
      ],
      cast: {
        moses: `${MOSES} x=820 pose=kneelup`,
        tab: 'tablets x=1080 y=700 s=1.2 o=0',
      },
      do: `
        fx rays 0 1 x=960 y=100 a=0.7
        tab in .3 .5
        tab glow .3 .6 1
        moses pose .7 hold
        cam 0 1 1.3 960 600
      `,
    },
    {
      bg: 'mountain', sky: 'day',
      lines: [
        'God\'s commandments said: Love God most of all, and don\'t worship anything else.',
        'Don\'t make idols. Use God\'s name with respect. Keep one day a week to rest and worship.',
        'Honour your father and mother. Don\'t hurt others, steal, lie, or want what belongs to someone else.',
      ],
      cast: {
        tab: 'tablets x=960 y=760 s=2.2 glow=0.4',
      },
      do: `
        tab label 0 .3 Love_God
        tab label .33 .62 Rest_and_worship
        tab label .65 1 Love_others
        fx sparkle .1 1 x=960 y=520 r=300
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'But down at the bottom of the mountain, the people grew tired of waiting for Moses.',
        'They melted their gold earrings and made a golden statue of a calf.',
        'Then they bowed down to it and danced. They had already forgotten God!',
        'Even Aaron, Moses’ brother, went along with it.',
      ],
      cast: {
        calf: 'ox x=960 y=640 s=0.9 color=#e0b440',
        altar: 'altar x=960 s=1.2',
        p1: 'man x=600 robe=green pose=bow',
        p2: 'woman x=1300 f=l robe=rust pose=cheer',
        crowd: 'crowd x=960 y=800 n=18 w=1500',
      },
      do: `
        calf glow 0 1 0.3
        p2 jump .3 .4 30
        p2 jump .5 .6 30
        p1 pose .6 cheer
        crowd set .5 .7 cheer 1
      `,
    },
    {
      bg: 'desert', sky: 'dusk',
      lines: [
        'When Moses came down and saw the golden calf, he was very upset.',
        'He broke the tablets and destroyed the idol.',
        'The people saw how wrong they had been, and they were sorry.',
      ],
      cast: {
        moses: `${MOSES} x=400 item=tablets pose=carry`,
        crowd: 'crowd x=1300 y=800 n=18 w=900',
        rub: 'rubble x=900 s=0.4 o=0',
      },
      do: `
        moses walk 0 .3 700
        moses pose .4 throw
        rub in .45 .55
        moses pose .6 sad
        crowd shake .7 .9 2
      `,
    },
    {
      bg: 'mountain', sky: 'golden',
      lines: [
        'Moses prayed for the people, and God forgave them.',
        'God gave Moses two new tablets, and the people kept them safe in a special golden box.',
        'God\'s rules aren\'t there to spoil our fun. They show us how to love Him and love each other.',
      ],
      cast: {
        moses: `${MOSES} x=900 item=tablets pose=hold`,
        crowd: 'crowd x=960 y=820 n=22 w=1500',
      },
      do: `
        moses glow .1 .4 0.6
        fx rays .1 1 x=960 y=100 a=0.5
        crowd set .6 .8 cheer 1
        fx hearts .7 1 x=960 y=560
      `,
    },
  ],
};

export default story;
