import type { Story } from '@/lib/engine/types';

const PHILIP = 'man robe=olive sash=tan beard=hbrown hair=hbrown';
const ANDREW = 'man robe=teal sash=tan head=band:cream beard=hblack';

const story: Story = {
  id: 'feeding-5000',
  title: 'Feeding the 5,000',
  ref: 'John 6:1–14',
  testament: 'new',
  blurb: 'A boy shares his lunch, and Jesus feeds a huge crowd with it.',
  cover: [4, 0.6],
  scenes: [
    {
      bg: 'hills', sky: 'day',
      lines: [
        'Everywhere Jesus went, people followed Him. They had seen Him heal the sick, and they wanted to hear more.',
        'One day, Jesus went up a grassy hillside with His disciples.',
        'Soon a huge crowd came streaming up the hill after Him. There were five thousand men, plus women and children too!',
      ],
      cast: {
        jesus: 'jesus x=600 y=780 f=r',
        philip: `${PHILIP} x=450 y=780 f=r`,
        crowd: 'crowd x=2600 y=820 n=24 w=1300 s=0.9',
        crowd2: 'crowd x=3200 y=860 n=20 w=1200 s=1',
      },
      do: `
        jesus walk 0 .3 800
        philip walk 0 .3 650
        crowd move .2 .9 1300 820
        crowd2 move .3 1 1500 860
        jesus pose .7 bless
        jesus face .3 r
      `,
    },
    {
      bg: 'hills', sky: 'golden',
      lines: [
        'Jesus taught them all day long. As the sun began to go down, everyone grew very hungry.',
        'Jesus asked Philip, "Where can we buy bread for all these people to eat?"',
        'Philip shook his head. "Even if we worked for half a year, we couldn\'t buy enough for everyone to have one bite!"',
      ],
      cast: {
        crowd: 'crowd x=1300 y=820 n=24 w=1300 s=0.9',
        jesus: 'jesus x=700 y=820 f=r',
        philip: `${PHILIP} x=520 y=820 f=r`,
      },
      do: `
        jesus face .3 l
        jesus pose .35 point
        philip pose .6 shrug
        philip shake .62 .7 3
        cam .3 1 1.3 620 560
      `,
    },
    {
      bg: 'hills', sky: 'golden',
      lines: [
        'Then Andrew came over with a small boy.',
        '"Here is a boy with five little barley loaves and two small fish," he said.',
        '"But how far will they go among so many?"',
        'The boy held up his basket. It wasn\'t much, but he was happy to give all he had to Jesus.',
      ],
      cast: {
        jesus: 'jesus x=700 y=820 f=r',
        andrew: `${ANDREW} x=1500 y=820 f=l`,
        boy: 'boy x=1620 y=820 f=l robe=sand sash=tan item=basket',
      },
      do: `
        andrew walk 0 .3 1050
        boy walk 0 .32 900
        andrew pose .4 point
        andrew pose .7 shrug
        boy pose .75 hold
        cam .3 1 1.3 850 560
      `,
    },
    {
      bg: 'hills', sky: 'golden',
      lines: [
        'Jesus said, "Have the people sit down." So everyone sat on the soft green grass.',
        'Jesus took the bread and the fish, looked up to heaven, and thanked God for them.',
        'Then He broke the bread into pieces.',
        'He gave the pieces to His disciples, and they started to share them with the crowd.',
      ],
      cast: {
        crowd: 'crowd x=1300 y=860 n=26 w=1300 s=0.8',
        jesus: 'jesus x=700 y=800 f=r item=bread',
        boy: 'boy x=560 y=810 f=r robe=sand sash=tan',
      },
      do: `
        crowd by .1 .25 0 30
        jesus pose .35 pointup
        fx rays .35 .7 x=700 y=0 a=0.4
        jesus pose .7 hold
        fx sparkle .7 1 x=760 y=600 r=80
      `,
    },
    {
      bg: 'hills', sky: 'golden',
      lines: [
        'The disciples began to hand out the food. They gave bread and fish to the first family, and the next, and the next...',
        'But the baskets never ran out! Every time they reached in, there was more.',
      ],
      cast: {
        crowd: 'crowd x=1100 y=860 n=26 w=1500 s=0.8',
        philip: `${PHILIP} x=300 y=830 f=r item=basket pose=hold`,
        andrew: `${ANDREW} x=200 y=830 f=r item=basket pose=hold`,
      },
      do: `
        philip walk 0 .9 1500 830
        andrew walk .1 1 1300 830
        fx sparkle .2 1 x=1000 y=700 r=500
      `,
    },
    {
      bg: 'hills', sky: 'golden',
      lines: [
        'Everyone ate, and ate, until they were all completely full!',
        'The children laughed, the grown-ups smiled, and the whole hillside cheered.',
        'They had never seen anything like it. "This must be the One God promised to send!"',
      ],
      cast: {
        crowd: 'crowd x=960 y=860 n=28 w=1700 s=0.85 cheer=0.8',
        jesus: 'jesus x=960 y=740 f=r pose=bless',
        boy: 'boy x=1120 y=760 f=l robe=sand sash=tan pose=cheer',
      },
      do: `
        fx hearts .2 1 x=960 y=500
        boy jump .3 .4 30
        boy jump .5 .6 30
      `,
    },
    {
      bg: 'hills', sky: 'dusk',
      lines: [
        'Then Jesus told His disciples, "Gather up the leftover pieces, so that nothing is wasted."',
        'They filled twelve whole baskets with leftovers! There was far more at the end than at the start.',
        'When we give what we have to Jesus, even if it seems small, He can do amazing things with it.',
      ],
      cast: {
        b1: 'basket x=700 y=790 s=0.55',
        b2: 'basket x=805 y=790 s=0.55',
        b3: 'basket x=910 y=790 s=0.55',
        b4: 'basket x=1015 y=790 s=0.55',
        b5: 'basket x=1120 y=790 s=0.55',
        b6: 'basket x=1225 y=790 s=0.55',
        b7: 'basket x=752 y=830 s=0.55',
        b8: 'basket x=857 y=830 s=0.55',
        b9: 'basket x=962 y=830 s=0.55',
        b10: 'basket x=1067 y=830 s=0.55',
        b11: 'basket x=1172 y=830 s=0.55',
        b12: 'basket x=1277 y=830 s=0.55',
        jesus: 'jesus x=400 y=800 f=r',
        boy: 'boy x=1600 y=810 f=l robe=sand sash=tan pose=cheer',
      },
      do: `
        b1 label .3 .45 12_baskets!
        fx sparkle .3 .6 x=1000 y=760 r=480
        jesus pose .6 bless
        fx hearts .65 1 x=1000 y=520
      `,
    },
  ],
};

export default story;
