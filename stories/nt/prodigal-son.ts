import type { Story } from '@/lib/engine/types';

const DAD = 'elder robe=navy sash=gold head=cloth:cream beard=hgrey';
const SON = 'man robe=teal sash=tan hair=hbrown beard=none';
const SONRAG = 'man robe=#7a6a5a sash=#5a4a3a hair=hbrown beard=hbrown';
const BRO = 'man robe=rust sash=tan head=band:cream beard=hblack';

const story: Story = {
  id: 'prodigal-son',
  title: 'The Lost Son',
  ref: 'Luke 15:11–32',
  testament: 'new',
  blurb: 'A son runs away, and a loving father waits for him to come home.',
  cover: [5, 0.5],
  scenes: [
    {
      bg: 'field', sky: 'day',
      lines: [
        'Jesus told another story. "There was once a man who had two sons. They lived on a big farm.',
        'The older son worked hard in the fields every day.',
        'But the younger son was restless. He dreamed of faraway cities and exciting adventures."',
      ],
      cast: {
        house: 'house x=300 y=780 s=0.9',
        dad: `${DAD} x=600 y=800 f=r`,
        bro: `${BRO} x=1350 y=820 f=l item=staff pose=dig`,
        son: `${SON} x=850 y=800 f=l`,
        ox: 'ox x=1650 y=810 f=l s=0.8',
      },
      do: `
        son face .6 r
        son pose .65 pointup
        son walk .75 1 1000
      `,
    },
    {
      bg: 'room', sky: 'day',
      lines: [
        '"One day the younger son said, "Father, give me my share of the family money now."',
        'That made his father very sad. But he divided everything between his two sons.',
        'A few days later, the younger son packed his bags and left home, without even looking back."',
      ],
      cast: {
        dad: `${DAD} x=1200 y=760 f=l`,
        son: `${SON} x=800 y=760 f=r`,
        bag: 'man x=800 y=760 f=r o=0 robe=teal sash=tan hair=hbrown beard=none item=coins pose=hold',
      },
      do: `
        son pose .1 reach
        dad pose .35 sad
        son out .5 .52
        bag in .5 .52
        bag face .7 l
        bag walk .72 1 -200 760
        cam 0 .5 1.2 1000 520
      `,
    },
    {
      bg: 'city', sky: 'night',
      lines: [
        '"He travelled to a far-off country and wasted all his money on wild parties.',
        'He had lots of "friends" while his money lasted. But soon, every last coin was gone.',
      ],
      cast: {
        crowd: 'crowd x=1100 y=820 n=12 w=700 s=0.9 cheer=0.8',
        son: `${SON} x=700 y=840 f=r item=cup pose=cheer`,
      },
      do: `
        fx torches 0 1 n=5 x0=400 x1=1500 y=600 s=0.8
        son jump .1 .2 20
        son jump .3 .4 20
        crowd fade .6 .8 0
        son pose .7 sad
        son face .8 l
      `,
    },
    {
      bg: 'field', sky: 'storm',
      lines: [
        '"Then a terrible famine came to that land. There was no food anywhere.',
        'The young man got a job feeding pigs. He was so hungry, he wished he could eat the pigs\' food!',
        'Nobody gave him anything."',
      ],
      cast: {
        son: `${SONRAG} x=700 y=820 f=r item=pot pose=hold`,
        p1: 'pig x=1000 y=830 s=0.9 f=l',
        p2: 'pig x=1180 y=840 s=0.9',
        p3: 'pig x=1350 y=820 s=0.8 f=l',
      },
      do: `
        fx wind 0 1
        p1 jump .3 .35 10
        son pose .5 sad
        son pose .8 sit
        cam .4 1 1.25 900 580
      `,
    },
    {
      bg: 'field', sky: 'dusk',
      lines: [
        '"At last, he came to his senses. "Even my father\'s servants have plenty of food, and here I am, starving!',
        'I will go home and say, Father, I have sinned against God and against you.',
        'I\'m not good enough to be your son. Please let me be your servant."',
        'So he got up and started the long walk home."',
      ],
      cast: {
        son: `${SONRAG} x=900 y=820 f=r pose=sit`,
        p1: 'pig x=1300 y=830 s=0.9 f=l',
      },
      do: `
        son pose .3 kneelpray
        son pose .75 stand
        son face .8 l
        son walk .82 1 300 820
      `,
    },
    {
      bg: 'hills', sky: 'golden',
      lines: [
        '"But while he was still a long way off, his father saw him. He had been watching the road every day!',
        'The father was filled with love. He picked up his robe and RAN to his son,',
        'threw his arms around him and kissed him."',
      ],
      cast: {
        house: 'house x=200 y=780 s=0.8',
        dad: `${DAD} x=400 y=800 f=r`,
        son: `${SONRAG} x=1900 y=800 f=l pose=sad`,
      },
      do: `
        son walk 0 .35 1300
        dad pose .2 point
        dad walk .3 .55 1180
        son pose .55 hug
        dad pose .55 hug
        fx hearts .58 1 x=1240 y=520
      `,
    },
    {
      bg: 'room', sky: 'golden',
      lines: [
        '"The son began, "Father, I have sinned. I\'m not good enough to be your son..."',
        'But the father called to his servants. "Quick! Bring the best robe, and put a ring on his finger and sandals on his feet!',
        'Let\'s have a feast! My son was lost, and now he is found!"',
      ],
      cast: {
        table: 'table x=1000 y=760',
        bread: 'bread x=950 y=700',
        dad: `${DAD} x=700 y=760 f=r pose=cheer`,
        son: `${SON} x=860 y=760 f=l robe=gold`,
        sv: 'man x=1400 y=760 f=l robe=cream sash=tan head=cloth:tan beard=hblack item=lyre pose=hold',
      },
      do: `
        son pose .05 kneelpray
        son pose .45 stand
        fx sparkle .4 .6 x=860 y=600 r=100
        fx hearts .6 1 x=900 y=480
        son pose .8 cheer
      `,
    },
    {
      bg: 'field', sky: 'dusk',
      lines: [
        '"But the older brother came in from the fields and heard the music. He was angry and wouldn\'t go in.',
        'The father came out and said, "My son, you are always with me, and everything I have is yours.',
        'But we had to celebrate, because your brother was lost, and now he is found!"',
        'God is like that father. No matter how far we wander, He runs to welcome us home.',
      ],
      cast: {
        house: 'house x=500 y=780 s=1',
        bro: `${BRO} x=1500 y=820 f=l item=staff`,
        dad: `${DAD} x=700 y=820 f=r`,
      },
      do: `
        bro walk 0 .2 1200
        bro pose .22 sad
        bro face .25 r
        dad walk .3 .45 1000
        dad pose .5 reach
        bro face .6 l
        dad pose .8 hug
        bro pose .85 hug
        fx hearts .85 1 x=1100 y=520
      `,
    },
  ],
};

export default story;
