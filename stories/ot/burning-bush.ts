import type { Story } from '@/lib/engine/types';

const MOSES = 'man robe=brown sash=tan head=cloth:cream beard=hbrown';

const story: Story = {
  id: 'burning-bush',
  title: 'Moses and the Burning Bush',
  ref: 'Exodus 3–4',
  testament: 'old',
  blurb: 'God spoke to Moses from a bush that burned but did not burn up.',
  cover: [1, 0.6],
  scenes: [
    {
      bg: 'desert', sky: 'day',
      lines: [
        'Moses grew up in Pharaoh\'s palace, but he never forgot that he was an Israelite.',
        'When he was grown, he had to run away from Egypt to the land of Midian.',
        'There he became a shepherd, looking after his father-in-law\'s sheep in the wilderness.',
        'Forty long years went by.',
      ],
      cast: {
        moses: `${MOSES} x=300 staff=1`,
        s1: 'sheep x=550',
        s2: 'sheep x=680',
        s3: 'lamb x=800',
        s4: 'sheep x=900',
      },
      do: `
        moses walk 0 1 1200
        s1 walk 0 1 1450
        s2 walk 0 1 1580
        s3 walk 0 1 1700
        s4 walk 0 1 1800
      `,
    },
    {
      bg: 'mountain', sky: 'day',
      lines: [
        'One day, near Mount Sinai, Moses saw something strange.',
        'He was leading his flock far into the desert, looking for green grass.',
        'A bush was on fire! But the flames didn\'t burn it up.',
        '"I must go closer and see this amazing sight," Moses said.',
      ],
      cast: {
        bush: 'bush x=1300 s=1.4',
        moses: `${MOSES} x=400 staff=1`,
        s1: 'sheep x=200',
      },
      do: `
        fx fire 0 1 x=1300 y=740 w=110
        fx glow 0 1 x=1300 y=680 r=260
        moses pose .3 point
        moses walk .55 1 800
      `,
    },
    {
      bg: 'mountain', sky: 'day',
      lines: [
        'Then God called to him from the bush. "Moses! Moses!"',
        '"Here I am," Moses answered.',
        '"Do not come any closer. Take off your sandals, because you are standing on holy ground."',
        'Moses hid his face. He was afraid to look.',
      ],
      cast: {
        bush: 'bush x=1300 s=1.4',
        moses: `${MOSES} x=850 staff=1`,
      },
      do: `
        fx fire 0 1 x=1300 y=740 w=110
        fx glow 0 1 x=1300 y=680 r=300
        moses pose .3 stand
        moses pose .55 kneel
        moses pose .8 kneelpray
        cam 0 1 1.25 1050 580
      `,
    },
    {
      bg: 'mountain', sky: 'day',
      lines: [
        'God said, "I have seen how my people are suffering in Egypt. I have heard them crying.',
        'I have come to rescue them and bring them to a good land.',
        'Now go. I am sending you to Pharaoh to bring my people out of Egypt."',
        'Moses felt very small. He was only a shepherd now.',
      ],
      cast: {
        bush: 'bush x=1300 s=1.4',
        moses: `${MOSES} x=850 pose=kneelpray`,
      },
      do: `
        fx fire 0 1 x=1300 y=740 w=110
        fx rays .1 1 x=1300 y=600 a=0.4
        moses pose .7 kneelup
      `,
    },
    {
      bg: 'mountain', sky: 'golden',
      lines: [
        'Moses was scared. "Who am I to go to Pharaoh?"',
        'God said, "I will be with you."',
        '"But what if they ask your name?" God said, "I AM WHO I AM. Tell them I AM has sent you."',
      ],
      cast: {
        bush: 'bush x=1300 s=1.4',
        moses: `${MOSES} x=850`,
      },
      do: `
        fx fire 0 1 x=1300 y=740 w=110
        fx glow .3 1 x=1300 y=680 r=320
        moses pose .05 shrug
        moses pose .5 pray
        moses glow .6 1 0.4
      `,
    },
    {
      bg: 'mountain', sky: 'golden',
      lines: [
        '"What is that in your hand?" God asked. "A staff," said Moses.',
        '"Throw it on the ground." Moses threw it down, and it became a snake! Moses jumped back.',
        'Then God told Moses to put his hand inside his cloak, and it was healed when he took it out.',
        '"Pick it up by the tail." When he did, it turned back into a staff.',
      ],
      cast: {
        moses: `${MOSES} x=700 item=staff pose=hold`,
        moses2: `${MOSES} x=700 o=0 pose=stand`,
        snake: 'snake x=1000 y=790 s=0.7 o=0 f=l',
      },
      do: `
        moses out .3 .32
        moses2 in .3 .32
        snake in .33 .4
        moses2 jump .4 .5 30
        moses2 walk .45 .55 560 back
        moses2 walk .7 .8 880
        moses2 pose .82 reach
        snake out .85 .88
        moses2 out .88 .9
        moses in .88 .9
        moses move .88 .9 880
      `,
    },
    {
      bg: 'desert', sky: 'dusk',
      lines: [
        'God also sent Moses\' brother, Aaron, to help him speak.',
        'So Moses picked up his staff and set off for Egypt, with God going with him.',
        'When God calls us to do something hard, He always goes with us.',
      ],
      cast: {
        moses: `${MOSES} x=400 staff=1`,
        aaron: 'man x=1800 f=l robe=blue sash=gold head=cloth:white beard=hgrey',
        pyr: 'pyramids x=1700 y=700 s=0.4 o=0',
      },
      do: `
        moses walk 0 .35 800
        aaron walk 0 .35 1050
        moses pose .4 hug
        aaron pose .4 hug
        aaron face .55 r
        moses walk .6 1 1500
        aaron walk .6 1 1650
        pyr in .5 .8
      `,
    },
  ],
};

export default story;
