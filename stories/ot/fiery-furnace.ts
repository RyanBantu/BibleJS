import type { Story } from '@/lib/engine/types';

const NEB = 'king robe=red sash=gold';
const SH = 'man robe=blue sash=gold head=cloth:cream beard=none';
const ME = 'man robe=green sash=gold head=cloth:cream beard=none hair=hblack';
const AB = 'man robe=rust sash=gold head=cloth:cream beard=none hair=hbrown';

const story: Story = {
  id: 'fiery-furnace',
  title: 'The Fiery Furnace',
  ref: 'Daniel 3',
  testament: 'old',
  blurb: 'Three friends would not bow to a golden statue — and God walked with them in the fire.',
  cover: [6, 0.6],
  scenes: [
    {
      bg: 'city', sky: 'day',
      lines: [
        'Long ago, God\'s people were taken far away to the great city of Babylon.',
        'The king of Babylon, Nebuchadnezzar, built a gigantic golden statue, ninety feet tall!',
        'It shone in the sun so brightly that people had to squint.',
      ],
      cast: {
        statue: 'statue x=960 s=1.1',
        king: `${NEB} x=600 pose=pointup`,
      },
      do: `
        statue glow 0 1 0.4
        cam 0 1 0.9 960 480
      `,
    },
    {
      bg: 'city', sky: 'day',
      lines: [
        'The king commanded, "When you hear the music play, everyone must bow down and worship my statue!',
        'Anyone who doesn\'t bow will be thrown into a blazing furnace!"',
        'The music played, and all the people bowed down low.',
      ],
      cast: {
        statue: 'statue x=1500 s=0.9',
        crowd: 'crowd x=900 y=730 n=24 w=1300 s=0.8',
        player: 'man x=300 robe=purple item=harp pose=hold',
        b1: 'man x=600 robe=olive',
        b2: 'woman x=760 robe=rust',
        b3: 'man x=920 robe=tan',
        king: `${NEB} x=1150 f=l pose=point`,
      },
      do: `
        statue glow 0 1 0.3
        fx sparkle .5 1 x=300 y=520 r=80
        b1 pose .6 bow
        b2 pose .62 bow
        b3 pose .64 bow
      `,
    },
    {
      bg: 'city', sky: 'day',
      lines: [
        'But three young men stayed standing.',
        'Their names were Shadrach, Meshach and Abednego. They loved God, and they would only worship Him.',
        'The king\'s officers pointed at them. "Look! Those three are not bowing!"',
      ],
      cast: {
        statue: 'statue x=1600 s=0.9',
        p1: 'man x=400 robe=tan pose=bow',
        p2: 'woman x=550 robe=plum pose=bow',
        sh: `${SH} x=740`,
        me: `${ME} x=960`,
        ab: `${AB} x=1180`,
        p3: 'man x=1380 robe=olive pose=bow',
      },
      do: `
        sh label .3 .95 Shadrach
        me label .4 .95 Meshach
        ab label .5 .95 Abednego
        cam 0 1 1.2 960 560
      `,
    },
    {
      bg: 'palace', sky: 'day',
      lines: [
        'The king was furious! "Bow down, or you will be thrown into the fire! What god could save you then?"',
        'The three friends said, "Our God is able to save us. But even if He doesn\'t, we will never bow to your statue."',
      ],
      cast: {
        throne: 'throne x=1450 s=0.9',
        king: `${NEB} x=1300 f=l`,
        sh: `${SH} x=600`,
        me: `${ME} x=740`,
        ab: `${AB} x=880`,
      },
      do: `
        king pose .05 point
        king shake .1 .3 5
        sh pose .55 pointup
        me pose .6 pray
        ab pose .62 pray
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'The king was so angry that he ordered the furnace heated seven times hotter than usual!',
        'Soldiers tied up the three friends and threw them into the roaring flames.',
        'The flames roared so fiercely that even the soldiers had to run back from the heat.',
      ],
      cast: {
        furnace: 'furnace x=1250 s=1.1',
        king: `${NEB} x=500 pose=point`,
        sol: 'soldier x=750',
      },
      do: `
        fx fire 0 1 x=1250 y=760 w=200
        fx glow .2 1 x=1250 y=650 r=500
        fx dark .55 .75 a=0.6
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'Then the king looked into the furnace, and jumped up in amazement.',
        '"Didn\'t we throw three men in? Look! I see four men, walking around in the fire, unharmed!',
        'And the fourth one looks like a son of the gods!"',
      ],
      cast: {
        furnace: 'furnace x=1250 s=1.1',
        sh: `${SH} x=1150 s=0.55 y=770 z=3`,
        me: `${ME} x=1230 s=0.55 y=770 z=3`,
        ab: `${AB} x=1310 s=0.55 y=770 z=3`,
        angel: 'angel x=1390 s=0.55 y=770 z=3 glow=1',
        king: `${NEB} x=600 pose=cower`,
      },
      do: `
        sh walk .2 .9 1180 770
        me walk .2 .9 1260 770
        ab walk .2 .9 1330 770
        king jump .02 .12 30
        king pose .3 point
        cam .2 1 1.4 1150 560
      `,
    },
    {
      bg: 'desert', sky: 'golden',
      lines: [
        '"Shadrach, Meshach and Abednego, servants of the Most High God, come out!"',
        'The three friends walked out of the fire. Not a hair on their heads was burned!',
        'Their clothes weren\'t scorched, and they didn\'t even smell of smoke!',
        'The ropes that tied them were gone, burned away, but they were not hurt at all.',
      ],
      cast: {
        furnace: 'furnace x=1350 s=1.1',
        sh: `${SH} x=1250 o=0`,
        me: `${ME} x=1350 o=0`,
        ab: `${AB} x=1450 o=0`,
        king: `${NEB} x=500`,
      },
      do: `
        fx fire 0 .4 x=1350 y=770 w=150
        sh in .2 .3
        me in .22 .32
        ab in .24 .34
        sh walk .3 .6 800
        me walk .3 .62 950
        ab walk .3 .64 1100
        sh pose .7 armsup
        me pose .72 cheer
        ab pose .74 armsup
        king pose .75 shrug
      `,
    },
    {
      bg: 'palace', sky: 'golden',
      lines: [
        'King Nebuchadnezzar said, "Praise the God of Shadrach, Meshach and Abednego! He sent His angel and rescued them!',
        'No other god can save like this!"',
        'When we stay faithful to God, even in the fire, He is right there with us.',
      ],
      cast: {
        king: `${NEB} x=1250 f=l pose=armsup`,
        sh: `${SH} x=700`,
        me: `${ME} x=850`,
        ab: `${AB} x=1000`,
      },
      do: `
        fx rays .1 1 x=960 y=60 a=0.5
        sh pose .5 cheer
        me pose .52 cheer
        ab pose .54 cheer
        fx sparkle .5 1 x=850 y=520 r=250
      `,
    },
  ],
};

export default story;
