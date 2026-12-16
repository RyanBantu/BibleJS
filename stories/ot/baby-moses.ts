import type { Story } from '@/lib/engine/types';

const MOM = 'woman robe=blue sash=tan head=veil:cream';
const MIRIAM = 'girl robe=rust head=veil:cream';
const PRINCESS = 'woman robe=white sash=gold head=band:gold hair=hblack';

const story: Story = {
  id: 'baby-moses',
  title: 'Baby Moses in the Basket',
  ref: 'Exodus 1–2',
  testament: 'old',
  blurb: 'A brave mother hid her baby in a basket on the river — and God kept him safe.',
  cover: [3, 0.6],
  scenes: [
    {
      bg: 'city', sky: 'day',
      lines: [
        'Many years after Joseph, God\'s people, the Israelites, were still living in Egypt.',
        'There were so many of them now that the new Pharaoh became afraid of them.',
        'He made them slaves. They had to make bricks all day long in the hot sun.',
      ],
      cast: {
        pyr: 'pyramids x=1500 y=700 s=0.7',
        s1: 'man x=500 robe=tan sash=brown pose=dig',
        s2: 'man x=760 robe=cream sash=brown pose=carry item=stone',
        s3: 'man x=1000 robe=tan sash=brown pose=dig',
        guard: 'soldier x=1350 f=l',
      },
      do: `
        s1 shake 0 1 3
        s3 shake .1 1 3
        s2 walk .1 .5 1100
        s2 walk .55 .95 700 back
        guard pose .5 point
      `,
    },
    {
      bg: 'palace', sky: 'day',
      lines: [
        'Then Pharaoh gave a terrible order. "Every baby boy born to the Israelites must be taken away!"',
        'But God had not forgotten His people. He was already working on a plan.',
        'The Israelite families were very frightened. They cried out to God for help.',
      ],
      cast: {
        throne: 'throne x=1350 s=0.9',
        pharaoh: 'king x=1350 f=l robe=white sash=gold pose=sit',
        s1: 'soldier x=700',
        s2: 'soldier x=850',
      },
      do: `
        pharaoh pose .1 point
        s1 pose .3 bow
        s2 pose .32 bow
        s1 walk .5 .9 -200
        s2 walk .52 .92 -100
        fx dark .6 1 a=0.4
      `,
    },
    {
      bg: 'room', sky: 'night',
      lines: [
        'One Israelite mother, named Jochebed, had a beautiful baby boy.',
        'She loved him so much. She hid him at home for three whole months.',
        'But as he grew bigger and louder, she knew she couldn\'t hide him much longer.',
      ],
      cast: {
        mom: `${MOM} x=900 item=baby pose=hold`,
        miriam: `${MIRIAM} x=1150 f=l`,
      },
      do: `
        mom shake .3 .4 2
        miriam pose .6 pray
        mom pose .8 hug
        cam 0 1 1.3 980 600
      `,
    },
    {
      bg: 'river', sky: 'morning',
      lines: [
        'So she made a basket out of reeds and covered it with tar, so it wouldn\'t leak.',
        'She laid her baby inside and gently set it among the tall reeds by the river Nile.',
        'His big sister Miriam hid nearby to watch what would happen.',
      ],
      cast: {
        reeds: 'reeds x=1100 y=790 w=500 z=2',
        basket: 'basketboat x=1050 y=775 s=0.8 o=0',
        mom: `${MOM} x=700 item=basket pose=hold y=850`,
        miriam: `${MIRIAM} x=300 y=850`,
        bush: 'bush x=380 y=850 s=0.9 z=1',
      },
      do: `
        mom walk 0 .3 900
        mom pose .35 kneel
        basket in .4 .5
        mom pose .55 kneelpray
        mom pose .8 stand
        mom walk .85 1 -100
        miriam pose .5 cower
      `,
    },
    {
      bg: 'river', sky: 'day',
      lines: [
        'Soon, Pharaoh\'s daughter came down to the river to bathe, with her servants.',
        'She saw the basket floating in the reeds and sent a servant to fetch it.',
        'She opened it, and there was a baby, crying! She felt sorry for him.',
        '"This must be one of the Hebrew babies," she said gently.',
      ],
      cast: {
        reeds: 'reeds x=1100 y=790 w=500 z=2',
        basket: 'basketboat x=1050 y=775 s=0.8',
        princess: `${PRINCESS} x=1700 f=l y=850`,
        maid: 'woman x=1850 f=l robe=cream y=850',
        miriam: `${MIRIAM} x=300 pose=cower y=850`,
        bush: 'bush x=380 y=850 s=0.9 z=1',
      },
      do: `
        princess walk 0 .3 1350
        maid walk 0 .3 1500
        princess pose .35 point
        basket move .45 .6 1250 790
        princess pose .65 reach
        basket label .7 .95 Waaah!
        princess pose .85 hug
      `,
    },
    {
      bg: 'river', sky: 'day',
      lines: [
        'Miriam ran up bravely. "Shall I find a Hebrew woman to nurse the baby for you?"',
        '"Yes, go," said the princess. And Miriam ran to fetch... the baby\'s own mother!',
        'So Jochebed got to care for her own son, safe from harm.',
        'She could sing to him, and teach him about the one true God.',
      ],
      cast: {
        princess: `${PRINCESS} x=1250 f=l item=baby pose=hold y=850`,
        miriam: `${MIRIAM} x=300 y=850`,
        mom: `${MOM} x=-150 o=1 y=850`,
      },
      do: `
        miriam walk 0 .2 1000
        miriam pose .25 point
        miriam walk .45 .6 400 back
        mom walk .55 .8 900
        mom pose .85 hug
        fx hearts .85 1 x=1050 y=520
      `,
    },
    {
      bg: 'palace', sky: 'golden',
      lines: [
        'When the boy was older, he went to live in the palace as the princess\'s son.',
        'She named him Moses, which means "drawn out," because she drew him out of the water.',
        'Pharaoh wanted to hurt God\'s people, but God was quietly protecting the boy who would one day set them free.',
      ],
      cast: {
        princess: `${PRINCESS} x=1000 f=l`,
        moses: 'boy x=800 robe=white sash=gold head=band:gold',
      },
      do: `
        moses walk 0 .3 860
        princess pose .3 bless
        moses label .4 .8 Moses
        moses glow .6 1 0.6
        fx sparkle .7 1 x=900 y=520 r=200
      `,
    },
  ],
};

export default story;
