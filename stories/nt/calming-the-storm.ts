import type { Story } from '@/lib/engine/types';

const PETER = 'man robe=sky sash=tan head=band:navy beard=hgrey hair=hgrey';
const D2 = 'man robe=olive sash=tan beard=hbrown hair=hbrown';
const D3 = 'man robe=rust sash=tan head=band:cream beard=hblack';

const story: Story = {
  id: 'calming-the-storm',
  title: 'Jesus Calms the Storm',
  ref: 'Mark 4:35–41',
  testament: 'new',
  blurb: 'A terrible storm, a sleeping Saviour, and three words that stop the wind.',
  cover: [4, 0.6],
  scenes: [
    {
      bg: 'shore', sky: 'dusk',
      lines: [
        'All day long, Jesus had been teaching crowds of people by the Sea of Galilee.',
        'When evening came, He was very tired. He said to His disciples, "Let\'s go over to the other side of the lake."',
        'So they left the crowd behind, and everyone climbed into the fishing boat.',
        'A few other little boats came along behind them.',
      ],
      cast: {
        boat: 'boat x=1450 y=740 s=1',
        crowd: 'crowd x=500 y=880 n=12 w=700 s=0.9',
        jesus: 'jesus x=900 y=880 f=r',
        peter: `${PETER} x=1050 y=880 f=l`,
        d2: `${D2} x=1180 y=880 f=l`,
      },
      do: `
        jesus pose .1 wave
        jesus pose .35 point
        peter walk .5 .8 1530 690
        peter scale .5 .8 0.7
        d2 walk .55 .85 1600 690
        d2 scale .55 .85 0.7
        jesus walk .6 .95 1400 690
        jesus scale .6 .95 0.7
      `,
    },
    {
      bg: 'sea', sky: 'dusk',
      lines: [
        'The disciples raised the sail, and the boat glided out across the calm water.',
        'Jesus went to the back of the boat, laid His head on a cushion, and fell fast asleep.',
        'The waves gently rocked Him, like a baby in a cradle.',
        'The disciples talked quietly as the sun went down and the first stars appeared.',
      ],
      cast: {
        boat: 'boat x=960 y=760 s=1.1 bob=4',
        jesus: 'jesus x=960 y=705 s=0.7 pose=sleep',
        peter: `${PETER} x=1000 y=690 s=0.7 f=l pose=row`,
        d2: `${D2} x=1100 y=690 s=0.7 f=r pose=row`,
      },
      do: `
        boat move 0 1 1060 760
        jesus move 0 1 1060 705
        peter move 0 1 1100 690
        d2 move 0 1 1200 690
        jesus label .5 .9 Zzz...
        cam .3 1 1.3 1000 600
      `,
    },
    {
      bg: 'sea', sky: 'storm',
      lines: [
        'Suddenly, a fierce wind began to blow. Dark clouds rolled across the sky.',
        'Huge waves crashed over the side of the boat, and it began to fill with water!',
        'The boat tossed up and down. Even the fishermen, who knew the sea so well, were terrified.',
        '"Bail out the water!" someone shouted. "Hold on tight!"',
      ],
      cast: {
        boat: 'boat x=960 y=760 s=1.1 bob=14',
        jesus: 'jesus x=960 y=705 s=0.7 pose=sleep',
        peter: `${PETER} x=1000 y=690 s=0.7 f=l pose=cower`,
        d2: `${D2} x=1100 y=690 s=0.7 f=r pose=armsup`,
      },
      do: `
        fx storm 0 1
        fx rain 0 1
        fx waves 0 1 y=830 amp=60
        fx lightning .1 .9
        fx wind 0 1
        boat rot 0 .25 -9
        boat rot .25 .5 9
        boat rot .5 .75 -8
        boat rot .75 1 8
        d2 shake .3 1 4
      `,
    },
    {
      bg: 'sea', sky: 'storm',
      lines: [
        'And Jesus? He was still asleep!',
        'The disciples shook Him awake. "Teacher! Don\'t you care that we are going to drown?"',
        '"Wake up, Lord! Save us!" They were sure the boat was going to sink.',
      ],
      cast: {
        boat: 'boat x=960 y=760 s=1.1 bob=12',
        jesus: 'jesus x=960 y=705 s=0.7 pose=sleep',
        peter: `${PETER} x=1000 y=690 s=0.7 f=l pose=reach`,
        d2: `${D2} x=1100 y=690 s=0.7 f=l pose=cower`,
      },
      do: `
        fx storm 0 1
        fx rain 0 1
        fx waves 0 1 y=830 amp=60
        fx lightning .2 .8
        boat rot 0 .5 -7
        boat rot .5 1 7
        peter shake .4 .7 5
        jesus pose .75 sit
        cam 0 1 1.3 900 600
      `,
    },
    {
      bg: 'sea', sky: 'storm',
      lines: [
        'Jesus got up. He looked out at the wild wind and the crashing waves.',
        'Then He spoke to the storm: "Peace! Be still!"',
        'His voice was strong and calm, like a father speaking to a child.',
      ],
      cast: {
        boat: 'boat x=960 y=760 s=1.1 bob=12',
        jesus: 'jesus x=900 y=690 s=0.7 f=r',
        peter: `${PETER} x=1060 y=690 s=0.7 f=l pose=cower`,
        d2: `${D2} x=780 y=690 s=0.7 f=r pose=cower`,
      },
      do: `
        fx storm 0 .75
        fx rain 0 .7
        fx waves 0 .8 y=830 amp=60
        boat rot 0 .4 -6
        boat rot .4 .7 4
        boat rot .7 .8 0
        jesus pose .45 armsup
        jesus glow .45 1 0.8
        jesus label .5 .9 Peace!_Be_still!
        sky .7 1 night
      `,
    },
    {
      bg: 'sea', sky: 'night',
      lines: [
        'At once, the wind stopped. The waves lay down flat. Everything was completely calm.',
        'The clouds rolled away, and the stars came out, twinkling over the still water.',
        'Jesus turned to His friends and asked, "Why are you so afraid? Do you still not trust me?"',
      ],
      cast: {
        boat: 'boat x=960 y=760 s=1.1 bob=2',
        jesus: 'jesus x=900 y=690 s=0.7 f=r',
        peter: `${PETER} x=1060 y=690 s=0.7 f=l pose=sit`,
        d2: `${D2} x=780 y=690 s=0.7 f=r pose=sit`,
      },
      do: `
        fx stars 0 1
        fx sparkle 0 .4 x=960 y=700 r=600
        jesus face .6 l
        jesus pose .7 bless
        cam .4 1 1.3 940 600
      `,
    },
    {
      bg: 'sea', sky: 'night',
      lines: [
        'The disciples were amazed, and a little bit afraid.',
        'They whispered to each other, "Who is this? Even the wind and the waves obey Him!"',
        'Jesus is with us in every storm. We can trust Him, even when we are scared.',
        'Next time you feel afraid, remember that Jesus is bigger than any storm.',
      ],
      cast: {
        boat: 'boat x=960 y=760 s=1.1 bob=2',
        jesus: 'jesus x=900 y=690 s=0.7 f=l',
        peter: `${PETER} x=1060 y=690 s=0.7 f=l pose=kneelpray`,
        d2: `${D2} x=780 y=690 s=0.7 f=r pose=kneel`,
        moon: 'moon x=1500 y=200',
      },
      do: `
        fx stars 0 1
        jesus glow 0 1 0.5
        fx hearts .65 1 x=960 y=480
        cam 0 1 1.2 960 600
      `,
    },
  ],
};

export default story;
