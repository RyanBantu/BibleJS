import type { Story } from '@/lib/engine/types';

const ZAC = 'man s=0.78 robe=purple sash=gold head=cloth:gold beard=hblack';

const story: Story = {
  id: 'zacchaeus',
  title: 'Zacchaeus',
  ref: 'Luke 19:1–10',
  testament: 'new',
  blurb: 'A short man climbs a tree to see Jesus, and his whole life changes.',
  cover: [3, 0.5],
  scenes: [
    {
      bg: 'city', sky: 'day',
      lines: [
        'In the city of Jericho lived a man named Zacchaeus. He was a chief tax collector, and he was very rich.',
        'But he got rich by cheating. He took far more money from people than he should have, and kept it for himself.',
        'Nobody in Jericho liked Zacchaeus. He had lots of money, but no friends.',
        'He lived in a big house, all alone, counting his coins.',
      ],
      cast: {
        table: 'table x=900 y=840 s=0.8',
        zac: `${ZAC} x=780 y=840 f=r item=coins pose=hold`,
        m1: 'man x=1150 y=840 f=l robe=olive sash=tan head=cloth:cream beard=hgrey',
        w1: 'woman x=1300 y=840 f=l robe=rose head=veil:cream',
      },
      do: `
        m1 pose .2 reach
        zac pose .3 point
        m1 pose .45 sad
        m1 walk .55 .8 1700 back
        w1 pose .6 shrug
        zac pose .75 hold
        cam .6 1 1.2 800 560
      `,
    },
    {
      bg: 'city', sky: 'day',
      lines: [
        'One day, there was big news: "Jesus is coming to Jericho!" Crowds filled the streets.',
        'Zacchaeus wanted to see Jesus too. But he was very short, and the crowd was so tall!',
        'He jumped up and down, he stood on tiptoe, but all he could see were people\'s backs.',
      ],
      cast: {
        crowd: 'crowd x=1100 y=830 n=18 w=1100 s=1.05',
        zac: `${ZAC} x=300 y=860 f=r`,
      },
      do: `
        zac walk 0 .3 560 860
        zac jump .35 .45 40
        zac jump .5 .6 40
        zac walk .62 .72 400 860
        zac jump .75 .85 40
        zac pose .9 sad
      `,
    },
    {
      bg: 'city', sky: 'day',
      lines: [
        'Then Zacchaeus had an idea. He ran ahead of the crowd to a big sycamore tree beside the road.',
        'Up, up, up he climbed, and sat on a branch. Now he could see everything!',
        'Hidden among the leaves, he waited. Would Jesus really come this way?',
      ],
      cast: {
        tree: 'tree type=wide x=1300 y=820 s=1.3',
        zac: `${ZAC} x=200 y=860 f=r z=3`,
      },
      do: `
        zac walk 0 .35 1200 860
        zac move .4 .65 1300 560
        zac pose .65 sit
        zac face .7 l
        zac pose .85 point
      `,
    },
    {
      bg: 'city', sky: 'day',
      lines: [
        'Jesus came walking along the road with the crowd. When He reached the tree, He stopped and looked up.',
        '"Zacchaeus! Come down quickly! I must stay at your house today."',
        'Zacchaeus nearly fell out of the tree! Jesus knew his name! He scrambled down, full of joy.',
        'Nobody had ever been so kind to him before.',
      ],
      cast: {
        tree: 'tree type=wide x=1300 y=820 s=1.3',
        zac: `${ZAC} x=1300 y=560 f=l pose=sit z=3`,
        crowd: 'crowd x=-200 y=830 n=12 w=600 s=1',
        jesus: 'jesus x=-50 y=860 f=r',
      },
      do: `
        jesus walk 0 .3 1050
        crowd move 0 .3 600 830
        jesus pose .35 pointup
        jesus label .4 .62 Zacchaeus!
        zac shake .62 .7 4
        zac pose .72 stand
        zac move .74 .9 1200 860
        zac pose .92 cheer
      `,
    },
    {
      bg: 'city', sky: 'day',
      lines: [
        'But the people in the crowd began to grumble.',
        '"Why is Jesus going to his house? Zacchaeus is a cheat and a sinner!"',
        'But Jesus didn\'t listen to the grumbling. He went home with Zacchaeus anyway.',
      ],
      cast: {
        crowd: 'crowd x=500 y=830 n=14 w=700 s=1',
        p1: 'man x=900 y=850 f=r robe=navy sash=tan head=cloth:grey beard=hgrey pose=point',
        p2: 'woman x=1030 y=850 f=r robe=olive head=veil:cream pose=shrug',
        jesus: 'jesus x=1350 y=850 f=l',
        zac: `${ZAC} x=1500 y=860 f=l pose=cheer`,
      },
      do: `
        p1 shake .1 .3 3
        jesus pose .45 bless
        jesus face .7 r
        jesus walk .72 1 2100 850
        zac face .7 r
        zac walk .72 1 2250 860
      `,
    },
    {
      bg: 'room', sky: 'golden',
      lines: [
        'At dinner, Zacchaeus stood up. His heart had been changed by Jesus\' love.',
        '"Lord, I will give half of everything I own to the poor.',
        'And if I have cheated anyone, I will pay them back four times as much!"',
      ],
      cast: {
        table: 'table x=960 y=760',
        bread: 'bread x=900 y=705',
        cup: 'cup x=1040 y=705',
        jesus: 'jesus x=700 y=760 f=r pose=sit',
        zac: `${ZAC} x=1220 y=760 f=l item=coins pose=hold`,
      },
      do: `
        zac pose .25 armsup
        zac label .35 .6 Half_to_the_poor!
        zac label .65 .95 Four_times_back!
        fx sparkle .4 .9 x=1220 y=600 r=100
        cam .2 1 1.2 960 540
      `,
    },
    {
      bg: 'room', sky: 'golden',
      lines: [
        'Jesus smiled. "Today, salvation has come to this house!',
        'For I came to look for the lost, and to save them."',
        'Nobody is too small, or too bad, for Jesus to love. He knows your name too!',
      ],
      cast: {
        jesus: 'jesus x=860 y=760 f=r pose=bless',
        zac: `${ZAC} x=1080 y=760 f=l pose=hug`,
      },
      do: `
        jesus pose .35 hug
        jesus glow .2 1 0.5
        fx hearts .3 1 x=960 y=480
        cam 0 1 1.3 960 540
      `,
    },
  ],
};

export default story;
