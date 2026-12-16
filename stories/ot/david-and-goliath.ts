import type { Story } from '@/lib/engine/types';

const DAVID = 'boy s=1.25 robe=tan sash=brown hair=hred';
const SAUL = 'king robe=purple sash=gold';

const story: Story = {
  id: 'david-and-goliath',
  title: 'David and Goliath',
  ref: '1 Samuel 17',
  testament: 'old',
  blurb: 'A young shepherd boy trusted God and faced a giant.',
  cover: [7, 0.55],
  scenes: [
    {
      bg: 'hills', sky: 'day',
      lines: [
        'David was the youngest son in his family. He looked after his father\'s sheep in the hills near Bethlehem.',
        'He played his harp and sang songs to God.',
        'When lions or bears came to snatch a lamb, David chased them away with his sling. God kept him brave.',
      ],
      cast: {
        tree: 'tree x=1600 s=0.8 type=olive',
        david: `${DAVID} x=760 item=harp pose=hold`,
        s1: 'sheep x=1050',
        s2: 'sheep x=1200 f=l',
        s3: 'lamb x=500',
      },
      do: `
        s1 walk 0 .5 1150
        s3 walk .2 .7 400
        fx sparkle .1 .5 x=800 y=500 r=120
        cam .5 1 1.15 850 560
      `,
    },
    {
      bg: 'hills', sky: 'day',
      lines: [
        'One day, David\'s father sent him with bread and cheese for his big brothers, who were soldiers in King Saul\'s army.',
        'The army was camped on a hill, facing their enemies, the Philistines, across a valley.',
      ],
      cast: {
        t1: 'tent x=1300 s=1.1',
        t2: 'tent x=1650 s=1',
        david: `${DAVID} x=-100 item=basket pose=hold`,
        b1: 'soldier x=1100 f=l robe=blue',
        b2: 'soldier x=1450 f=l robe=green',
      },
      do: `
        david walk 0 .6 850
        b1 pose .65 wave
        david pose .7 cheer
      `,
    },
    {
      bg: 'hills', sky: 'day',
      lines: [
        'Then out stepped a giant! His name was Goliath. He was nearly three metres tall, with bronze armour and a huge spear.',
        '"Send someone to fight me!" he roared. "If he wins, we will be your servants!"',
        'King Saul\'s soldiers were so afraid. They ran and hid.',
      ],
      cast: {
        goliath: 'giant x=1350 f=l',
        s1: 'soldier x=450 robe=blue',
        s2: 'soldier x=600 robe=green',
      },
      do: `
        goliath walk 0 .25 1250
        goliath pose .3 point
        goliath shake .35 .5 4
        s1 pose .6 cower
        s2 pose .62 cower
        s1 walk .75 1 -150 back
        s2 walk .78 1 -50 back
      `,
    },
    {
      bg: 'hills', sky: 'day',
      lines: [
        'David couldn\'t believe it. "Who is this giant who makes fun of the army of the living God?"',
        '"I will fight him!" said David. "The Lord saved me from the lion and the bear. He will save me from this giant too!"',
      ],
      cast: {
        david: `${DAVID} x=800`,
        saul: `${SAUL} x=1150 f=l`,
      },
      do: `
        david pose .1 point
        saul pose .4 shrug
        david pose .55 pointup
        david glow .6 1 0.4
        cam 0 1 1.25 960 580
      `,
    },
    {
      bg: 'palace', sky: 'day',
      lines: [
        'King Saul gave David his own armour and his heavy helmet to wear.',
        'But it was far too big! David could hardly walk. "I can\'t fight in this," he said, and took it off.',
      ],
      cast: {
        saul: `${SAUL} x=1200 f=l`,
        david: `${DAVID} x=800 head=helmet armor=1`,
        david2: `${DAVID} x=800 o=0`,
      },
      do: `
        david shake .2 .45 5
        david walk .3 .45 860
        david out .6 .65
        david2 move .6 .62 860
        david2 in .6 .65
        david2 pose .7 shrug
        saul pose .5 sad
      `,
    },
    {
      bg: 'river', sky: 'day',
      lines: [
        'Instead, David took his shepherd\'s staff and his sling.',
        'He went down to the stream and chose five smooth stones, and put them in his bag.',
      ],
      cast: {
        david: `${DAVID} x=400 y=850 staff=1`,
        st: 'pebbles x=960 y=860',
      },
      do: `
        david walk 0 .3 880 850
        david pose .35 kneel
        david pose .5 reach
        david pose .7 hold
        cam .3 1 1.3 900 650
      `,
    },
    {
      bg: 'hills', sky: 'day',
      lines: [
        'Goliath laughed when he saw David. "Am I a dog, that you come at me with sticks?"',
        'David answered, "You come with a sword and a spear, but I come in the name of the Lord!"',
        'Then David ran towards the giant, put a stone in his sling, and swung it round and round.',
      ],
      cast: {
        goliath: 'giant x=1450 f=l',
        david: `${DAVID} x=400 item=sling`,
      },
      do: `
        goliath pose .1 point
        goliath shake .15 .3 3
        david pose .35 pointup
        david walk .65 .85 700
        david pose .86 sling
      `,
    },
    {
      bg: 'hills', sky: 'day',
      lines: [
        'Whoosh! The stone flew through the air and hit Goliath right on the forehead.',
        'The giant toppled over and fell flat on the ground. Thud!',
      ],
      cast: {
        goliath: 'giant x=1350 f=l s=0.7',
        david: `${DAVID} x=500 s=0.8 pose=sling`,
        stone: 'stone x=560 y=560 s=0.12',
      },
      do: `
        stone move .02 .2 1330 420
        stone out .2 .22
        goliath shake .2 .35 6
        goliath pose .4 fall
        fx dust .45 .8 x=1250 y=800 w=500
        cam 0 1 0.9 960 540
      `,
    },
    {
      bg: 'hills', sky: 'golden',
      lines: [
        'The Philistines ran away, and King Saul\'s army cheered and cheered!',
        'David didn\'t win because he was big or strong. He won because he trusted God.',
        'Whatever giants you face, remember: the battle belongs to the Lord.',
      ],
      cast: {
        david: `${DAVID} x=900 pose=armsup`,
        s1: 'soldier x=600 robe=blue pose=cheer',
        s2: 'soldier x=1200 f=l robe=green pose=cheer',
        saul: `${SAUL} x=1400 f=l pose=cheer`,
      },
      do: `
        s1 jump .1 .2 30
        s2 jump .2 .3 30
        david glow .3 .7 0.5
        fx sparkle .3 1 x=900 y=500 r=300
      `,
    },
  ],
};

export default story;
