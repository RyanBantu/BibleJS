import type { Story } from '@/lib/engine/types';

const NAOMI = 'woman robe=plum sash=tan head=veil:grey hair=hwhite';
const RUTH = 'woman robe=green sash=gold head=veil:cream';
const ORPAH = 'woman robe=blue sash=tan head=veil:cream';
const BOAZ = 'man robe=navy sash=gold head=cloth:cream beard=hbrown';

const story: Story = {
  id: 'ruth',
  title: 'Ruth and Naomi',
  ref: 'Ruth 1–4',
  testament: 'old',
  blurb: 'Ruth stayed loyal to Naomi — and God gave them a happy ending.',
  cover: [2, 0.6],
  scenes: [
    {
      bg: 'desert', sky: 'dusk',
      lines: [
        'Long ago, a woman named Naomi lived far from home in the land of Moab.',
        'Her husband died, and then her two sons died too. Naomi was very sad.',
        'All she had left were her two kind daughters-in-law, Ruth and Orpah.',
      ],
      cast: {
        naomi: `${NAOMI} x=900 pose=sad`,
        ruth: `${RUTH} x=700`,
        orpah: `${ORPAH} x=1100 f=l`,
      },
      do: `
        ruth pose .5 hug
        orpah pose .55 sad
        cam 0 1 1.2 900 580
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'Naomi decided to go back to her home town, Bethlehem.',
        'She told Ruth and Orpah, "Go back to your own mothers. May the Lord be kind to you."',
        'Orpah cried, kissed Naomi goodbye and went home. But Ruth held on tight to Naomi.',
      ],
      cast: {
        naomi: `${NAOMI} x=900`,
        ruth: `${RUTH} x=1100 f=l`,
        orpah: `${ORPAH} x=700`,
      },
      do: `
        naomi pose .2 point
        orpah pose .45 hug
        orpah face .55 l
        orpah walk .55 1 -150
        ruth pose .7 hug
        naomi face .7 r
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'Ruth said, "Don\'t ask me to leave you!',
        'Where you go, I will go. Where you stay, I will stay.',
        'Your people will be my people, and your God will be my God."',
      ],
      cast: {
        naomi: `${NAOMI} x=1000 f=l`,
        ruth: `${RUTH} x=840`,
      },
      do: `
        ruth pose .2 pray
        naomi pose .6 hug
        ruth pose .62 hug
        fx hearts .65 1 x=920 y=540
        cam 0 1 1.35 920 600
      `,
    },
    {
      bg: 'field', sky: 'golden',
      lines: [
        'So they walked all the way to Bethlehem. It was harvest time.',
        'The barley fields were golden and ready to be cut.',
        'They were poor, so Ruth went to the fields to pick up the leftover grain the workers dropped.',
        'She worked hard all day long in the hot sun.',
      ],
      cast: {
        wheat: 'wheat x=1300 w=900',
        ruth: `${RUTH} x=500 item=basket pose=dig`,
        w1: 'man x=1200 robe=tan pose=dig',
        w2: 'man x=1500 robe=cream pose=dig',
      },
      do: `
        ruth walk .1 .5 750
        ruth pose .52 dig
        w1 shake 0 1 2
        w2 shake 0 1 2
      `,
    },
    {
      bg: 'field', sky: 'golden',
      lines: [
        'The field belonged to a kind man named Boaz. "Who is that young woman?" he asked.',
        '"She is Ruth, who came back with Naomi. She has been so kind to her."',
        'Boaz told his workers, "Drop some extra grain on purpose for her to find."',
      ],
      cast: {
        wheat: 'wheat x=1300 w=900',
        ruth: `${RUTH} x=750 item=basket pose=dig`,
        boaz: `${BOAZ} x=1700 f=l`,
        w1: 'man x=1150 f=l robe=tan',
      },
      do: `
        boaz walk 0 .2 1500
        boaz pose .25 point
        w1 pose .45 point
        boaz pose .7 bless
        wheat set .7 1 cut 0.5
      `,
    },
    {
      bg: 'room', sky: 'dusk',
      lines: [
        'That evening Ruth came home with a big basket of grain.',
        'Naomi was amazed. "Whose field were you in?" "A man named Boaz."',
        '"Boaz!" said Naomi. "He is part of our family! God has not forgotten us!"',
      ],
      cast: {
        naomi: `${NAOMI} x=1100 f=l`,
        ruth: `${RUTH} x=-120 item=basket pose=hold`,
      },
      do: `
        ruth walk 0 .25 850
        naomi pose .3 armsup
        naomi pose .7 cheer
        naomi jump .75 .85 20
      `,
    },
    {
      bg: 'city', sky: 'day',
      lines: [
        'Boaz loved Ruth for her loyal, kind heart, and he wanted to take care of her and Naomi.',
        'So Boaz and Ruth were married! Everyone in Bethlehem celebrated.',
      ],
      cast: {
        boaz: `${BOAZ} x=880`,
        ruth: `${RUTH} x=1040 f=l`,
        naomi: `${NAOMI} x=1250 f=l pose=cheer`,
        crowd: 'crowd x=960 y=760 n=20 w=1500',
      },
      do: `
        boaz pose .2 hug
        ruth pose .2 hug
        fx hearts .25 1 x=960 y=520
        crowd set .3 .5 cheer 1
      `,
    },
    {
      bg: 'room', sky: 'morning',
      lines: [
        'Soon Ruth and Boaz had a baby boy named Obed. Naomi held him in her arms, full of joy.',
        'Obed grew up to be the grandfather of King David, and from David\'s family came Jesus!',
        'God takes care of those who are faithful, and He can turn sadness into joy.',
      ],
      cast: {
        naomi: `${NAOMI} x=900 item=baby pose=hold`,
        ruth: `${RUTH} x=1100 f=l`,
        boaz: `${BOAZ} x=1260 f=l`,
      },
      do: `
        fx hearts .1 1 x=950 y=560
        ruth pose .5 pray
        fx sparkle .7 1 x=960 y=520 r=300
      `,
    },
  ],
};

export default story;
