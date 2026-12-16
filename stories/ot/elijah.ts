import type { Story } from '@/lib/engine/types';

const ELIJAH = 'elder robe=#6b4a32 sash=tan head=cloth:brown';
const BAAL = (x: number, c: string) => `man x=${x} robe=${c} sash=gold head=band:red`;

const story: Story = {
  id: 'elijah',
  title: 'Elijah and the Fire from Heaven',
  ref: '1 Kings 18',
  testament: 'old',
  blurb: 'On Mount Carmel, God showed everyone that He is the one true God.',
  cover: [6, 0.6],
  scenes: [
    {
      bg: 'desert', sky: 'day',
      lines: [
        'In the days of wicked King Ahab, many people in Israel stopped worshipping God.',
        'They prayed to a made-up god called Baal instead.',
        'So God sent no rain for three whole years. The rivers dried up and the plants wilted.',
      ],
      cast: {
        tree: 'tree x=600 s=0.7 type=olive',
        bush: 'bush x=1400 s=0.6',
        man: 'man x=1000 robe=tan pose=sad',
      },
      do: `
        tree set 0 1 o 0.7
        cam 0 1 1.1 960 560
      `,
    },
    {
      bg: 'mountain', sky: 'day',
      lines: [
        'God\'s prophet Elijah called all the people to Mount Carmel, with the 450 prophets of Baal.',
        '"How long will you go back and forth?" Elijah asked. "If the Lord is God, follow Him!"',
        'But the people said nothing.',
      ],
      cast: {
        crowd: 'crowd x=960 y=820 n=24 w=1500',
        elijah: `${ELIJAH} x=600`,
        b1: BAAL(1300, 'red'),
        b2: BAAL(1450, 'orange'),
      },
      do: `
        elijah pose .1 point
        elijah pose .5 armsup
        b1 pose .7 shrug
      `,
    },
    {
      bg: 'mountain', sky: 'day',
      lines: [
        'So Elijah said, "Let\'s have a test. Build two altars, one for Baal and one for the Lord.',
        'Put wood on each, but don\'t light it.',
        'The god who answers with fire from heaven, He is the true God!" Everyone agreed.',
      ],
      cast: {
        a1: 'altar x=500 s=1.6',
        a2: 'altar x=1400 s=1.6',
        elijah: `${ELIJAH} x=1150`,
        b1: BAAL(750, 'red'),
      },
      do: `
        a1 label .2 .5 Baal
        a2 label .2 .5 The_Lord
        elijah pose .6 pointup
      `,
    },
    {
      bg: 'mountain', sky: 'golden',
      lines: [
        'The prophets of Baal went first. They danced around their altar from morning until noon.',
        '"Baal, answer us!" they shouted. But there was no answer. Not a whisper.',
        'Elijah teased them. "Shout louder! Maybe he\'s asleep!" They shouted all afternoon, but nothing happened.',
      ],
      cast: {
        a1: 'altar x=900 s=1.6',
        b1: BAAL(600, 'red'),
        b2: BAAL(750, 'orange'),
        b3: BAAL(1100, 'maroon'),
        b4: BAAL(1250, 'red'),
        elijah: `${ELIJAH} x=1650 f=l`,
      },
      do: `
        b1 pose 0 armsup
        b2 pose .1 cheer
        b3 pose .05 armsup
        b4 pose .15 cheer
        b1 jump .1 .2 30
        b2 jump .2 .3 30
        b3 jump .3 .4 30
        b4 jump .4 .5 30
        b1 jump .5 .6 30
        b3 jump .6 .7 30
        elijah pose .65 shrug
        b2 pose .85 sad
        b4 pose .87 sad
      `,
    },
    {
      bg: 'mountain', sky: 'golden',
      lines: [
        'Then it was Elijah\'s turn. He rebuilt the altar of the Lord with twelve stones.',
        'Then he did something surprising. "Pour water all over it!" Once, twice, three times!',
        'The wood was soaking wet, and water filled the ditch around the altar.',
      ],
      cast: {
        altar: 'altar x=1000 s=1.7',
        elijah: `${ELIJAH} x=1350 f=l`,
        h1: 'man x=700 robe=blue item=jar pose=reach',
        h2: 'man x=540 robe=green item=jar pose=hold',
        pool: 'pool x=1000 y=812 w=200',
      },
      do: `
        fx rain .2 .7 n=0.3
        h1 shake .2 .4 3
        h1 pose .45 hold
        h2 walk .45 .6 700
        h2 pose .62 reach
        elijah pose .3 point
      `,
    },
    {
      bg: 'mountain', sky: 'golden',
      lines: [
        'Elijah stepped forward and prayed a simple prayer.',
        '"Lord, show these people that you are God, and that their hearts can come back to you."',
      ],
      cast: {
        altar: 'altar x=1000 s=1.7',
        elijah: `${ELIJAH} x=700 pose=armsup`,
      },
      do: `
        elijah pose .5 pray
        cam 0 1 1.3 850 600
      `,
    },
    {
      bg: 'mountain', sky: 'golden',
      lines: [
        'Whoosh! Fire fell from heaven!',
        'It burned up the wood, the stones, and even the water in the ditch!',
        'The people fell on their faces and cried, "The Lord, He is God! The Lord, He is God!"',
      ],
      cast: {
        altar: 'altar x=1000 s=1.7',
        elijah: `${ELIJAH} x=650 pose=armsup`,
        crowd: 'crowd x=960 y=880 n=24 w=1600',
      },
      do: `
        fx firefall .05 .5 x=1000 y=760 w=220
        fx fire .3 1 x=1000 y=760 w=180
        fx light .05 .2 a=0.6
        crowd set .55 .8 cheer 1
        elijah glow .1 .5 0.7
      `,
    },
    {
      bg: 'hills', sky: 'storm',
      lines: [
        'Then Elijah climbed to the top of the mountain and prayed for rain.',
        'Soon a tiny cloud, as small as a man\'s hand, rose over the sea. Then the sky grew black,',
        'and a great rain began to fall! God had ended the drought, and He had shown His people who He really is.',
      ],
      cast: {
        cloud: 'cloud x=1500 y=260 s=0.3',
        elijah: `${ELIJAH} x=700 pose=kneelpray`,
      },
      do: `
        cloud grow .2 .5 1.8
        cloud move .2 .6 1100
        fx rain .45 1
        elijah pose .7 kneelup
        elijah pose .85 cheer
      `,
    },
  ],
};

export default story;
