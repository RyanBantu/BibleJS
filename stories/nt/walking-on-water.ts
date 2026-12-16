import type { Story } from '@/lib/engine/types';

const PETER = 'man robe=sky sash=tan head=band:navy beard=hgrey hair=hgrey';
const D2 = 'man robe=olive sash=tan beard=hbrown hair=hbrown';
const D3 = 'man robe=rust sash=tan head=band:cream beard=hblack';

const story: Story = {
  id: 'walking-on-water',
  title: 'Jesus Walks on Water',
  ref: 'Matthew 14:22–33',
  testament: 'new',
  blurb: 'Peter steps out of the boat to walk to Jesus across the waves.',
  cover: [3, 0.5],
  scenes: [
    {
      bg: 'sea', sky: 'night',
      lines: [
        'After feeding the five thousand, Jesus sent His disciples ahead in the boat, while He went up a mountain alone to pray.',
        'Night fell. Out on the lake, the wind was blowing hard against them.',
        'The disciples rowed and rowed, but the waves pushed them back. They were far from shore, and very tired.',
        'Hour after hour went by. Their arms ached, and the boat hardly moved at all.',
      ],
      cast: {
        boat: 'boat x=960 y=760 s=1.1 bob=10',
        peter: `${PETER} x=860 y=690 s=0.7 f=r pose=row`,
        d2: `${D2} x=980 y=690 s=0.7 f=r pose=row`,
        d3: `${D3} x=1080 y=690 s=0.7 f=r pose=row`,
      },
      do: `
        fx stars 0 1
        fx wind 0 1
        fx waves 0 1 y=840 amp=30
        boat rot 0 .5 -5
        boat rot .5 1 5
        d2 pose .7 sad
      `,
    },
    {
      bg: 'sea', sky: 'night',
      lines: [
        'Very early in the morning, before the sun came up, one of them saw something strange.',
        'A figure was coming towards them... walking right on top of the water!',
        'It glowed softly in the darkness, stepping over the waves as if they were a path.',
      ],
      cast: {
        boat: 'boat x=600 y=760 s=1.1 bob=10',
        peter: `${PETER} x=500 y=690 s=0.7 f=r`,
        d2: `${D2} x=620 y=690 s=0.7 f=r`,
        d3: `${D3} x=720 y=690 s=0.7 f=r`,
        jesus: 'jesus x=2100 y=780 s=0.8 f=l o=0.6',
      },
      do: `
        fx stars 0 1
        fx waves 0 1 y=840 amp=30
        jesus walk .2 1 1450 780
        jesus glow .2 1 0.8
        d3 pose .45 point
      `,
    },
    {
      bg: 'sea', sky: 'night',
      lines: [
        'The disciples were terrified. "It\'s a ghost!" they screamed.',
        'But at once Jesus called out to them, "Take courage! It is I. Don\'t be afraid."',
        'It was Jesus! The disciples peeked out, hardly daring to believe it.',
      ],
      cast: {
        boat: 'boat x=600 y=760 s=1.1 bob=10',
        peter: `${PETER} x=500 y=690 s=0.7 f=r pose=cower`,
        d2: `${D2} x=620 y=690 s=0.7 f=r pose=cower`,
        d3: `${D3} x=720 y=690 s=0.7 f=r pose=cower`,
        jesus: 'jesus x=1450 y=780 s=0.8 f=l',
      },
      do: `
        fx stars 0 1
        fx waves 0 1 y=840 amp=30
        jesus glow 0 1 0.8
        d2 shake .05 .4 4
        d3 shake .05 .4 4
        jesus pose .5 bless
        jesus label .55 .9 Don't_be_afraid
      `,
    },
    {
      bg: 'sea', sky: 'night',
      lines: [
        'Peter called back, "Lord, if it\'s really you, tell me to come to you on the water."',
        '"Come," said Jesus.',
        'So Peter climbed over the side of the boat, stepped onto the water... and walked! He was walking on the waves towards Jesus!',
      ],
      cast: {
        boat: 'boat x=600 y=760 s=1.1 bob=10',
        peter: `${PETER} x=700 y=690 s=0.7 f=r`,
        d2: `${D2} x=560 y=690 s=0.7 f=r`,
        d3: `${D3} x=460 y=690 s=0.7 f=r`,
        jesus: 'jesus x=1450 y=780 s=0.8 f=l',
      },
      do: `
        fx stars 0 1
        fx waves 0 1 y=840 amp=30
        jesus glow 0 1 0.8
        peter pose .1 point
        jesus pose .35 wave
        peter move .5 .6 820 780
        peter scale .5 .6 0.8
        peter walk .6 1 1100 780
        d2 pose .7 cheer
      `,
    },
    {
      bg: 'sea', sky: 'storm',
      lines: [
        'But then Peter looked around at the strong wind and the big waves, instead of looking at Jesus.',
        'He got scared, and began to sink! "Lord, save me!"',
        'Down he went into the cold, dark water, up to his knees, then up to his waist!',
      ],
      cast: {
        peter: `${PETER} x=1100 y=780 s=0.8 f=r`,
        jesus: 'jesus x=1450 y=780 s=0.8 f=l',
      },
      do: `
        fx storm 0 1
        fx wind 0 1
        fx waves 0 1 y=840 amp=50
        jesus glow 0 1 0.8
        peter face .2 l
        peter pose .3 cower
        peter by .45 .8 0 80
        peter pose .7 reach
        peter face .7 r
        peter label .75 1 Lord,_save_me!
      `,
    },
    {
      bg: 'sea', sky: 'storm',
      lines: [
        'Right away, Jesus reached out His hand and caught him.',
        '"You have so little faith," Jesus said gently. "Why did you doubt?"',
        'Then Jesus helped Peter back to the boat.',
        'Peter held on tight. With Jesus beside him, he wasn\'t afraid any more.',
      ],
      cast: {
        boat: 'boat x=600 y=760 s=1.1 bob=8',
        peter: `${PETER} x=1150 y=860 s=0.8 f=r pose=reach`,
        jesus: 'jesus x=1450 y=780 s=0.8 f=l',
      },
      do: `
        fx storm 0 .8
        fx waves 0 1 y=840 amp=40
        jesus glow 0 1 0.8
        jesus walk 0 .2 1260
        jesus pose .2 reach
        peter move .2 .35 1150 780
        peter pose .4 stand
        jesus pose .5 bless
        peter walk .75 1 800 780
        jesus walk .75 1 950 780
        sky .8 1 night
      `,
    },
    {
      bg: 'sea', sky: 'dawn',
      lines: [
        'As soon as they climbed into the boat, the wind stopped. All was calm.',
        'The disciples bowed down before Jesus and worshipped Him. "Truly, you are the Son of God!"',
        'They had seen Jesus feed thousands, calm the storm, and now walk on water.',
        'When we feel like we are sinking, we can call to Jesus. He will always reach out His hand.',
      ],
      cast: {
        boat: 'boat x=960 y=760 s=1.1 bob=2',
        jesus: 'jesus x=920 y=690 s=0.7 f=l',
        peter: `${PETER} x=1010 y=690 s=0.7 f=l`,
        d2: `${D2} x=840 y=690 s=0.7 f=r`,
        d3: `${D3} x=1090 y=690 s=0.7 f=l`,
      },
      do: `
        jesus glow 0 1 0.6
        peter pose .3 kneelpray
        d2 pose .33 kneelpray
        d3 pose .36 kneel
        fx rays .4 1 x=960 y=300 a=0.4
        fx hearts .7 1 x=960 y=460
        cam .2 1 1.3 1000 600
      `,
    },
  ],
};

export default story;
