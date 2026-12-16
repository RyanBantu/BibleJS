import type { Story } from '@/lib/engine/types';

const MARY = 'woman robe=blue head=veil:sky';
const SERVANT1 = 'man robe=cream sash=tan head=cloth:tan beard=hblack';
const SERVANT2 = 'boy robe=sand sash=tan';

const story: Story = {
  id: 'water-into-wine',
  title: 'Water into Wine',
  ref: 'John 2:1–11',
  testament: 'new',
  blurb: 'At a wedding party, Jesus does His very first miracle.',
  cover: [5, 0.6],
  scenes: [
    {
      bg: 'city', sky: 'day',
      lines: [
        'In the little town of Cana, there was a wedding! Everyone was invited.',
        'There was music and dancing, and lots of good food to share. A wedding party could last for a whole week!',
        'Jesus was there with His disciples, and His mother Mary came too.',
      ],
      cast: {
        crowd: 'crowd x=960 y=760 n=16 w=1300 s=0.9 cheer=0.6',
        bride: 'woman x=900 y=820 f=r robe=snow head=veil:snow',
        groom: 'man x=1030 y=820 f=l robe=gold sash=rust head=band:gold beard=hblack',
        harp: 'man x=520 y=840 f=r robe=teal sash=gold item=harp pose=hold',
        tamb: 'girl x=1400 y=840 f=l robe=rose item=tambourine',
        jesus: 'jesus x=1650 y=850 f=l',
        mary: `${MARY} x=1780 y=850 f=l`,
      },
      do: `
        tamb jump .1 .2 20
        tamb jump .3 .4 20
        tamb jump .5 .6 20
        bride pose .2 cheer
        groom pose .25 cheer
        fx hearts .1 .6 x=960 y=500
        jesus walk .6 1 1500 850
        mary walk .62 1 1640 850
      `,
    },
    {
      bg: 'room', sky: 'day',
      lines: [
        'But then, something terrible happened. The wine ran out!',
        'In those days, running out of wine at a wedding was very embarrassing for the family.',
        'The servants looked at each other. What could they do? There was no shop to buy more.',
      ],
      cast: {
        table: 'table x=960 y=760',
        cup: 'cup x=900 y=700',
        jar: 'jar x=1050 y=700 s=0.8',
        s1: `${SERVANT1} x=1200 y=760 f=l item=jar pose=hold`,
        s2: `${SERVANT2} x=700 y=760 f=r`,
      },
      do: `
        s1 shake .2 .3 4
        s1 pose .35 sad
        s2 pose .4 shrug
        s1 label .1 .4 No_more_wine!
      `,
    },
    {
      bg: 'room', sky: 'day',
      lines: [
        'Mary noticed. She went to Jesus and said quietly, "They have no more wine."',
        'Then she turned to the servants and said, "Do whatever He tells you."',
        'Mary trusted that Jesus could help.',
        'Jesus said, "My time has not yet come." But Mary knew her son would not let these people down.',
      ],
      cast: {
        jesus: 'jesus x=1250 y=760 f=l',
        mary: `${MARY} x=500 y=760 f=r`,
        s1: `${SERVANT1} x=300 y=760 f=r`,
        s2: `${SERVANT2} x=170 y=760 f=r`,
      },
      do: `
        mary walk 0 .25 1050
        mary pose .3 point
        jesus pose .45 bless
        mary face .55 l
        mary pose .6 point
        s1 pose .75 bow
        cam .2 1 1.2 900 520
      `,
    },
    {
      bg: 'room', sky: 'day',
      lines: [
        'Standing nearby were six big stone water jars. Each one could hold as much as a bathtub!',
        'Jesus said to the servants, "Fill the jars with water."',
        'So they filled them right up to the brim.',
        'It took a long time. Bucket after bucket, trip after trip to the well, until all six were full.',
      ],
      cast: {
        j1: 'jar x=600 y=760 s=1.4',
        j2: 'jar x=760 y=760 s=1.4',
        j3: 'jar x=920 y=760 s=1.4',
        j4: 'jar x=1080 y=760 s=1.4',
        j5: 'jar x=1240 y=760 s=1.4',
        j6: 'jar x=1400 y=760 s=1.4',
        jesus: 'jesus x=300 y=760 f=r pose=point',
        s1: `${SERVANT1} x=1800 y=760 f=l item=pot pose=carry`,
        s2: `${SERVANT2} x=1950 y=760 f=l item=pot pose=carry`,
      },
      do: `
        s1 walk .3 .55 1500
        s2 walk .35 .6 1650
        fx sparkle .55 .7 x=1400 y=640 r=60
        s1 walk .6 .85 1150
        fx sparkle .8 .95 x=1080 y=640 r=60
        s2 walk .65 .9 1330
      `,
    },
    {
      bg: 'room', sky: 'day',
      lines: [
        'Then Jesus said, "Now dip some out, and take it to the man in charge of the feast."',
        'The servants must have wondered. Would he be cross to taste plain water?',
        'But they had seen how Mary trusted Jesus, so they carried the cup to the master.',
      ],
      cast: {
        j4: 'jar x=1080 y=760 s=1.4',
        jesus: 'jesus x=700 y=760 f=r pose=point',
        s1: `${SERVANT1} x=1250 y=760 f=l`,
      },
      do: `
        s1 pose .3 reach
        s1 pose .5 hold
        s1 label .6 .95 Hmm...
        cam 0 1 1.2 960 540
      `,
    },
    {
      bg: 'room', sky: 'golden',
      lines: [
        'The master of the feast tasted it. His eyes grew wide.',
        'The water had become wine, and it was the very best wine of all!',
        'He called the groom over. "Most people serve the best wine first. But you have saved the best till now!"',
        'The groom smiled. He didn\'t know where the wine had come from, but the party could go on!',
      ],
      cast: {
        table: 'table x=1000 y=760',
        master: 'elder x=900 y=760 f=r robe=navy sash=gold head=cloth:gold item=cup pose=hold',
        groom: 'man x=1500 y=760 f=l robe=gold sash=rust head=band:gold beard=hblack',
        s1: `${SERVANT1} x=1250 y=760 f=l`,
      },
      do: `
        fx sparkle .15 .55 x=930 y=560 r=120
        master pose .4 cheer
        groom walk .5 .7 1150
        master pose .75 point
        groom pose .85 cheer
        s1 pose .9 cheer
      `,
    },
    {
      bg: 'city', sky: 'golden',
      lines: [
        'Only the servants knew what had really happened.',
        'This was the very first miracle Jesus did. It showed His glory, His power and His kindness.',
        'And His disciples believed in Him. Jesus cares about our joys, big and small!',
      ],
      cast: {
        crowd: 'crowd x=960 y=760 n=16 w=1300 s=0.9 cheer=0.6',
        jesus: 'jesus x=800 y=840 f=r',
        d1: 'man x=1000 y=840 f=l robe=sky sash=tan head=band:navy beard=hgrey',
        d2: 'man x=1150 y=840 f=l robe=teal sash=tan hair=hblack beard=none',
      },
      do: `
        fx hearts .3 1 x=960 y=520
        jesus glow .3 1 0.5
        d1 pose .5 kneelpray
        d2 pose .55 cheer
        cam .2 1 1.2 960 560
      `,
    },
  ],
};

export default story;
