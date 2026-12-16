import type { Story } from '@/lib/engine/types';

const JONAH = 'man robe=teal sash=tan head=cloth:cream beard=hbrown';

const story: Story = {
  id: 'jonah',
  title: 'Jonah and the Big Fish',
  ref: 'Jonah 1–4',
  testament: 'old',
  blurb: 'Jonah ran away from God — but God gave him a second chance.',
  cover: [4, 0.6],
  scenes: [
    {
      bg: 'city', sky: 'day',
      lines: [
        'God spoke to a prophet named Jonah. "Go to the great city of Nineveh.',
        'The people there are doing very bad things. Tell them to turn back to me."',
        'But Jonah didn\'t like the people of Nineveh. He didn\'t want them to be forgiven.',
      ],
      cast: {
        jonah: `${JONAH} x=860`,
      },
      do: `
        fx rays 0 .6 x=1300 y=40 a=0.5
        jonah pose .4 shrug
        jonah face .7 l
        jonah pose .8 sad
      `,
    },
    {
      bg: 'shore', sky: 'day',
      lines: [
        'So Jonah ran away, in the opposite direction!',
        'He went down to the sea and paid for a ride on a ship sailing far, far away.',
      ],
      cast: {
        boat: 'boat x=1500 y=740 s=1 bob=4',
        jonah: `${JONAH} x=-100 y=880 item=basket pose=hold`,
        sailor: 'man x=1250 y=880 f=l robe=navy sash=tan head=band:red',
      },
      do: `
        jonah walk 0 .55 1000 880
        sailor pose .5 hold
        jonah pose .6 hold
        jonah walk .7 1 1450 760
        jonah out .9 1
      `,
    },
    {
      bg: 'sea', sky: 'storm',
      lines: [
        'But you can\'t run away from God. He sent a great wind, and a terrible storm crashed over the sea!',
        'The waves were so big, the ship was about to break apart. The sailors were terrified!',
        'And where was Jonah? Fast asleep, down below!',
      ],
      cast: {
        boat: 'boat x=960 y=760 s=1.1 bob=14',
        s1: 'man x=880 y=690 s=0.7 robe=navy sash=tan head=band:red pose=cower',
        s2: 'man x=1060 y=690 s=0.7 robe=dark sash=tan head=band:red pose=armsup',
      },
      do: `
        fx storm 0 1
        fx waves 0 1 y=830 amp=60
        fx lightning .1 .9
        boat rot 0 .25 -8
        boat rot .25 .5 8
        boat rot .5 .75 -6
        boat rot .75 1 6
      `,
    },
    {
      bg: 'sea', sky: 'storm',
      lines: [
        'The sailors woke Jonah up. "Who are you? What have you done?"',
        'Jonah said, "I am running from God. It\'s my fault. Throw me into the sea, and it will become calm."',
        'So they did. And at once, the storm stopped!',
      ],
      cast: {
        boat: 'boat x=960 y=760 s=1.1 bob=10',
        jonah: `${JONAH} x=960 y=690 s=0.7 pose=sad`,
        s1: 'man x=830 y=690 s=0.7 robe=navy sash=tan head=band:red',
      },
      do: `
        fx storm 0 .75
        fx waves 0 .8 y=830 amp=60
        jonah pose .3 point
        jonah move .6 .7 1250 640
        jonah move .7 .8 1300 900
        jonah out .78 .82
        fx sparkle .8 1 x=960 y=500 r=400
        sky .8 1 day
      `,
    },
    {
      bg: 'deep', sky: 'day',
      lines: [
        'Down, down, down sank Jonah, into the deep, dark sea.',
        'But God sent a huge fish. It opened its giant mouth... and gulp! It swallowed Jonah whole!',
      ],
      cast: {
        jonah: `${JONAH} x=760 y=200 s=0.6 pose=fall`,
        fish: 'bigfish x=2300 y=700 s=0.9 f=l',
      },
      do: `
        fx bubbles 0 1 x=760 y=600
        jonah move 0 .5 760 560
        jonah rot 0 .5 40
        fish move .2 .55 1200 700
        fish set .45 .55 open 1
        jonah move .55 .65 1050 620
        jonah out .62 .66
        fish set .66 .72 open 0
        fish move .72 1 -600 700
      `,
    },
    {
      bg: 'belly', sky: 'day',
      lines: [
        'It was dark and smelly inside the fish. Seaweed was wrapped around Jonah\'s head!',
        'For three days and three nights, Jonah prayed. "I\'m sorry, Lord. You saved me. I will do what you ask."',
      ],
      cast: {
        jonah: `${JONAH} x=960 y=880 pose=kneelpray`,
      },
      do: `
        fx bubbles 0 1 x=960 y=700
        jonah pose .5 kneelup
        jonah glow .55 1 0.5
        cam 0 1 1.3 960 640
      `,
    },
    {
      bg: 'shore', sky: 'morning',
      lines: [
        'Then God spoke to the fish, and it swam to the shore and... BLEURGH!',
        'It spat Jonah right out onto the dry sand! He was safe.',
      ],
      cast: {
        fish: 'bigfish x=1500 y=690 s=0.6 f=l',
        jonah: `${JONAH} x=1300 y=690 o=0 pose=fall`,
      },
      do: `
        fish set .15 .25 open 1
        jonah in .25 .27
        jonah move .25 .45 800 880
        jonah rot .25 .45 -360
        fish set .45 .55 open 0
        fish move .55 1 2400 700
        jonah pose .6 stand
        jonah shake .65 .8 3
      `,
    },
    {
      bg: 'city', sky: 'day',
      lines: [
        'God said again, "Go to Nineveh." This time, Jonah went!',
        'He walked through the city, shouting, "Turn back to God!"',
        'And the people of Nineveh listened! Even the king was sorry. God saw their hearts, and He forgave them.',
      ],
      cast: {
        jonah: `${JONAH} x=500 pose=point`,
        king: 'king x=1250 f=l robe=red sash=gold',
        crowd: 'crowd x=1300 y=780 n=22 w=1100',
      },
      do: `
        jonah walk 0 .3 750
        jonah pose .32 armsup
        king pose .6 kneelpray
        crowd fade .6 .8 0.8
      `,
    },
    {
      bg: 'desert', sky: 'golden',
      lines: [
        'But Jonah sat outside the city, grumpy that God had been kind to them.',
        'God gave him a plant for shade, and then let it wither. Jonah was sad about the plant.',
        'God said, "You cared about a little plant. Shouldn\'t I care about a whole city of people?" God loves everyone.',
      ],
      cast: {
        tree: 'bush x=1050 s=0.9',
        jonah: `${JONAH} x=900 pose=sit`,
      },
      do: `
        tree grow 0 .25 1.1
        tree set .5 .7 o 0.4
        jonah pose .6 sad
        fx rays .75 1 x=1400 y=40 a=0.5
        jonah pose .85 pray
      `,
    },
  ],
};

export default story;
