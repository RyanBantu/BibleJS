import type { Story } from '@/lib/engine/types';

const JOSHUA = 'soldier robe=blue sash=gold head=cloth:cream spear=0 beard=hbrown';
const PRIEST = 'priest robe=white sash=blue item=trumpet';

const story: Story = {
  id: 'jericho',
  title: 'The Walls of Jericho',
  ref: 'Joshua 6',
  testament: 'old',
  blurb: "God's people marched, shouted — and the great walls came tumbling down.",
  cover: [6, 0.6],
  scenes: [
    {
      bg: 'desert', sky: 'day',
      lines: [
        'After Moses, a brave man named Joshua led God\'s people into the promised land.',
        'But in their way stood the city of Jericho.',
        'It had enormous, thick walls, and its gates were shut tight. Nobody could go in or out.',
        'The people of Jericho felt very safe behind their great walls.',
      ],
      cast: {
        wall: 'wall x=1300 w=1000 s=1.5',
        joshua: `${JOSHUA} x=200`,
        crowd: 'crowd x=-200 y=800 n=12 w=500',
      },
      do: `
        joshua walk 0 .5 500
        crowd move 0 .5 150
        joshua pose .55 point
        cam .5 1 0.95 1000 520
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'Near Jericho, Joshua met a mighty man holding a sword. "Are you for us, or for our enemies?"',
        '"I am the commander of the Lord\'s army," he said. Joshua fell on his face and worshipped.',
        '"Take off your sandals, for the place where you are standing is holy."',
      ],
      cast: {
        joshua: `${JOSHUA} x=700`,
        angel: 'angel x=1150 f=l item=sword pose=hold o=0',
      },
      do: `
        angel in .05 .2
        angel glow .05 .3 1
        joshua pose .5 kneel
        joshua pose .7 kneelpray
        cam .3 1 1.25 920 560
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'God told Joshua His plan. It was a very strange plan!',
        '"March around the city once a day for six days. The priests will carry trumpets.',
        'On the seventh day, march around seven times. Then blow the trumpets and shout!"',
        'Joshua didn\'t understand how that could work, but he trusted God.',
      ],
      cast: {
        joshua: `${JOSHUA} x=860`,
      },
      do: `
        fx rays 0 1 x=1300 y=40 a=0.5
        joshua pose .2 pray
        joshua pose .7 shrug
      `,
    },
    {
      bg: 'desert', sky: 'morning',
      lines: [
        'So the people obeyed. The soldiers and the priests marched around the city walls, in silence.',
        'Not a word was spoken. The people of Jericho watched from the top of the walls and laughed.',
        'Day one, day two, day three... all the way to day six.',
      ],
      cast: {
        wall: 'wall x=960 w=1000 s=1.5',
        p1: `${PRIEST} x=-100`,
        p2: `${PRIEST} x=-250`,
        p3: `${PRIEST} x=-400`,
        joshua: `${JOSHUA} x=-560`,
        s1: 'soldier x=-720',
      },
      do: `
        p1 walk 0 1 2300
        p2 walk 0 1 2150
        p3 walk 0 1 2000
        joshua walk 0 1 1840
        s1 walk 0 1 1680
        wall label .2 .4 Day_1
        wall label .45 .65 Day_3
        wall label .7 .95 Day_6
      `,
    },
    {
      bg: 'desert', sky: 'golden',
      lines: [
        'On the seventh day, they got up early and marched around the city again.',
        'Their feet were tired, but they kept on going.',
        'Once, twice, three times... six times... seven times!',
      ],
      cast: {
        wall: 'wall x=960 w=1000 s=1.5',
        p1: `${PRIEST} x=-100`,
        p2: `${PRIEST} x=-250`,
        joshua: `${JOSHUA} x=-420`,
        s1: 'soldier x=-580',
      },
      do: `
        p1 walk 0 .9 2300
        p2 walk 0 .9 2150
        joshua walk 0 .9 2000
        s1 walk 0 .9 1840
        wall label .3 .6 7_times!
      `,
    },
    {
      bg: 'desert', sky: 'golden',
      lines: [
        'Then the priests blew a long, loud blast on their trumpets.',
        'Joshua shouted, "Shout! For the Lord has given you the city!"',
        'All the people gave a great, enormous shout!',
      ],
      cast: {
        wall: 'wall x=960 w=1000 s=1.5',
        p1: `${PRIEST} x=400 pose=point`,
        p2: `${PRIEST} x=560 pose=point`,
        joshua: `${JOSHUA} x=800 pose=armsup`,
        crowd: 'crowd x=1300 y=860 n=24 w=1300',
      },
      do: `
        joshua pose .4 cheer
        crowd set .6 .8 cheer 1
        fx quake .7 1
      `,
    },
    {
      bg: 'desert', sky: 'golden',
      lines: [
        'And the mighty walls of Jericho shook, and cracked, and came tumbling down flat!',
        'Dust flew everywhere. God\'s people walked straight into the city.',
      ],
      cast: {
        wall: 'wall x=960 w=1000 s=1.5',
        crowd: 'crowd x=960 y=880 n=24 w=1500',
      },
      do: `
        fx quake 0 .5
        wall set .1 .55 fall 1
        fx dust .3 .9 x=960 y=760 w=1400
        crowd move .6 1 960 820
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'Everyone cheered and praised God!',
        'It wasn\'t their swords or their strength that won. It was God, and they trusted Him.',
        'When we trust and obey God, even when His plan seems strange, nothing is impossible for Him.',
      ],
      cast: {
        rub: 'rubble x=960 y=760 s=2.6',
        joshua: `${JOSHUA} x=700 pose=armsup`,
        p1: `${PRIEST} x=500 pose=cheer`,
        kid: 'child x=1150 robe=green pose=cheer',
        mom: 'woman x=1300 robe=rust pose=cheer',
      },
      do: `
        kid jump .2 .3 30
        kid jump .5 .6 30
        fx sparkle .3 1 x=960 y=520 r=400
      `,
    },
  ],
};

export default story;
