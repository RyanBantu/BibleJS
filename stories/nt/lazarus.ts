import type { Story } from '@/lib/engine/types';

const MARTHA = 'woman robe=rust head=veil:tan';
const MARY = 'woman robe=teal head=veil:cream';
const LAZ = 'man robe=sand sash=tan hair=hbrown beard=hbrown';

const story: Story = {
  id: 'lazarus',
  title: 'Jesus Raises Lazarus',
  ref: 'John 11:1–44',
  testament: 'new',
  blurb: '"I am the resurrection and the life." Jesus calls His friend out of the tomb.',
  cover: [6, 0.5],
  scenes: [
    {
      bg: 'room', sky: 'day',
      lines: [
        'In the village of Bethany lived three of Jesus\' dear friends: Lazarus and his sisters, Mary and Martha.',
        'One day, Lazarus became very, very sick.',
        'The sisters sent a message to Jesus: "Lord, your friend whom you love is sick. Please come!"',
      ],
      cast: {
        bed: 'bed x=760 y=760',
        laz: `${LAZ} x=890 y=715 pose=lie z=3`,
        martha: `${MARTHA} x=1050 y=760 f=l pose=sad`,
        mary: `${MARY} x=1200 y=760 f=l pose=pray`,
        boy: 'boy x=1500 y=760 f=l robe=sand',
      },
      do: `
        martha pose .5 point
        boy pose .55 bow
        boy face .7 r
        boy walk .72 1 2100 760
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'When Jesus heard the news, He did something surprising. He stayed where He was for two more days.',
        'Jesus said, "This sickness will not end in death. It is for God\'s glory."',
        'Then He said to His disciples, "Let\'s go back to Bethany."',
      ],
      cast: {
        jesus: 'jesus x=900 y=800 f=r',
        d1: 'man x=700 y=800 f=r robe=sky sash=tan head=band:navy beard=hgrey',
        d2: 'man x=560 y=800 f=r robe=olive sash=tan beard=hbrown',
      },
      do: `
        jesus face .1 l
        jesus pose .2 bless
        d1 pose .35 shrug
        jesus face .7 r
        jesus walk .72 1 1700
        d1 walk .74 1 1500
        d2 walk .76 1 1360
      `,
    },
    {
      bg: 'hills', sky: 'dusk',
      lines: [
        'But by the time Jesus arrived, Lazarus had died. He had been in the tomb for four days.',
        'Martha ran to meet Jesus. "Lord, if you had been here, my brother would not have died."',
        'Jesus said, "I am the resurrection and the life. Whoever believes in me will live, even though they die."',
        '"Yes, Lord," said Martha. "I believe you are the Son of God."',
      ],
      cast: {
        house: 'house x=1650 y=780 s=0.8',
        jesus: 'jesus x=-100 y=800 f=r',
        martha: `${MARTHA} x=1500 y=800 f=l`,
      },
      do: `
        jesus walk 0 .25 700
        martha walk .1 .3 940
        martha pose .32 sad
        jesus pose .5 bless
        martha pose .85 kneelpray
        cam .3 1 1.3 820 540
      `,
    },
    {
      bg: 'hills', sky: 'dusk',
      lines: [
        'Then Mary came, weeping. She fell at Jesus\' feet. Her friends were crying too.',
        'When Jesus saw how sad they were, His heart was deeply moved.',
        'And Jesus wept.',
      ],
      cast: {
        jesus: 'jesus x=700 y=800 f=r',
        martha: `${MARTHA} x=1000 y=800 f=l pose=sad`,
        mary: `${MARY} x=1600 y=800 f=l pose=sad`,
        f1: 'woman x=1750 y=810 f=l robe=olive head=veil:grey pose=sad',
        f2: 'man x=1880 y=810 f=l robe=navy sash=tan beard=hgrey pose=sad',
      },
      do: `
        mary walk 0 .25 870
        mary pose .28 kneelpray
        f1 walk 0 .3 1180 810
        f2 walk 0 .32 1320 810
        jesus pose .6 sad
        cam .5 1 1.3 850 540
      `,
    },
    {
      bg: 'hills', sky: 'day',
      lines: [
        'They came to the tomb. It was a cave, with a great stone rolled across the entrance.',
        '"Take away the stone," said Jesus.',
        'Martha said, "But Lord, he has been dead four days!"',
        'Jesus said, "Didn\'t I tell you that if you believe, you will see God\'s glory?"',
        'So they rolled the heavy stone away.',
      ],
      cast: {
        tomb: 'tomb x=1300 y=800 s=0.9',
        stone: 'stone x=1300 y=805 r=90 z=2',
        jesus: 'jesus x=700 y=820 f=r',
        martha: `${MARTHA} x=520 y=820 f=r`,
        m1: 'man x=1500 y=830 f=l robe=olive sash=tan beard=hbrown',
        m2: 'man x=1620 y=830 f=l robe=rust sash=tan head=cloth:cream beard=hblack',
      },
      do: `
        jesus pose .2 point
        martha pose .35 shrug
        jesus pose .6 bless
        m1 pose .8 reach
        m2 pose .8 reach
        stone move .82 1 1520 805
        stone rot .82 1 120
      `,
    },
    {
      bg: 'hills', sky: 'day',
      lines: [
        'Jesus looked up and prayed, "Father, thank you that you always hear me."',
        'Then He called in a loud voice, "Lazarus, come out!"',
      ],
      cast: {
        tomb: 'tomb x=1300 y=800 s=0.9',
        stone: 'stone x=1520 y=805 r=90 z=2',
        jesus: 'jesus x=760 y=820 f=r',
        martha: `${MARTHA} x=520 y=820 f=r`,
        mary: `${MARY} x=400 y=820 f=r`,
      },
      do: `
        jesus pose .1 pointup
        fx rays .15 1 x=1300 y=500 a=0.6
        jesus pose .5 point
        jesus label .5 .9 Lazarus,_come_out!
        fx glow .55 1 x=1300 y=700 r=160
      `,
    },
    {
      bg: 'hills', sky: 'day',
      lines: [
        'And out he came! Lazarus walked out of the tomb, still wrapped in strips of white cloth.',
        'Jesus said, "Unwrap him, and let him go!"',
        'Lazarus was alive! Mary and Martha ran to hug their brother.',
      ],
      cast: {
        tomb: 'tomb x=1300 y=800 s=0.9',
        stone: 'stone x=1520 y=805 r=90 z=2',
        laz: `${LAZ} x=1300 y=760 s=0.9 robe=snow sash=snow head=cloth:snow o=0`,
        laz2: `${LAZ} x=1100 y=820 f=l o=0`,
        jesus: 'jesus x=760 y=820 f=r',
        martha: `${MARTHA} x=560 y=820 f=r`,
        mary: `${MARY} x=440 y=820 f=r`,
      },
      do: `
        laz in 0 .1
        laz walk .05 .35 1150 820
        laz scale .05 .35 1
        martha pose .2 cower
        jesus pose .4 point
        laz out .6 .65
        laz2 in .6 .65
        martha walk .65 .85 960
        mary walk .65 .9 820
        martha pose .87 hug
        laz2 pose .87 hug
        fx hearts .8 1 x=1000 y=500
      `,
    },
    {
      bg: 'hills', sky: 'golden',
      lines: [
        'Everyone was amazed. Many people who saw this believed in Jesus.',
        'Jesus has power even over death. Because He lives, everyone who trusts in Him will live forever with God.',
      ],
      cast: {
        crowd: 'crowd x=1300 y=830 n=14 w=900 s=0.9 cheer=0.6',
        jesus: 'jesus x=700 y=820 f=r pose=bless',
        laz: `${LAZ} x=900 y=820 f=l pose=cheer`,
      },
      do: `
        jesus glow .1 1 0.6
        fx rays .3 1 x=700 y=200 a=0.4
        fx hearts .5 1 x=900 y=480
      `,
    },
  ],
};

export default story;
