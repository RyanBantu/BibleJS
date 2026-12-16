import type { Story } from '@/lib/engine/types';

const W1 = 'king robe=purple sash=gold head=crown beard=hgrey';
const W2 = 'man robe=teal sash=gold head=band:gold beard=hblack skin=dark';
const W3 = 'man robe=rust sash=gold head=cloth:gold beard=hbrown';
const MARY = 'woman robe=blue head=veil:sky';
const JOSEPH = 'man robe=brown sash=tan head=cloth:cream beard=hbrown';

const story: Story = {
  id: 'wise-men',
  title: 'The Wise Men Follow the Star',
  ref: 'Matthew 2',
  testament: 'new',
  blurb: 'Wise men travel from far away, following a star to find the newborn King.',
  cover: [4, 0.6],
  scenes: [
    {
      bg: 'desert', sky: 'night',
      lines: [
        'Far away in the East lived some wise men who studied the stars.',
        'One night, they saw a bright new star shining in the sky. "Look!" they said.',
        '"This star means a great King has been born. Let\'s go and find him, and worship him!"',
      ],
      cast: {
        star: 'star x=1050 y=200 s=1 o=0',
        w1: `${W1} x=700 f=r`,
        w2: `${W2} x=860 f=r`,
        w3: `${W3} x=1020 f=r item=scroll`,
      },
      do: `
        fx stars 0 1
        star in .15 .3
        star glow .3 1 1
        w3 pose .3 pointup
        w1 pose .35 pointup
        w2 pose .4 armsup
        w1 pose .75 cheer
      `,
    },
    {
      bg: 'desert', sky: 'night',
      lines: [
        'So they packed up precious gifts, climbed onto their camels and set off.',
        'Day after day they rode. At night they camped under the stars and looked up to check the way.',
        'They travelled for many weeks, across deserts and mountains, always following the star.',
      ],
      cast: {
        star: 'star x=1250 y=210 s=0.9',
        c1: 'camel x=-200 y=760 s=0.8 saddle=1',
        c2: 'camel x=-500 y=760 s=0.8 saddle=1',
        c3: 'camel x=-800 y=760 s=0.8 saddle=1',
        w1: `${W1} x=-180 y=660 s=0.7 z=3 pose=sit`,
        w2: `${W2} x=-480 y=660 s=0.7 z=3 pose=sit`,
        w3: `${W3} x=-780 y=660 s=0.7 z=3 pose=sit`,
        palm: 'palm x=1500 y=700 s=0.5',
      },
      do: `
        fx stars 0 1
        star glow 0 1 1
        c1 walk 0 1 1400 760
        w1 move 0 1 1420 660
        c2 walk 0 1 1100 760
        w2 move 0 1 1120 660
        c3 walk 0 1 800 760
        w3 move 0 1 820 660
      `,
    },
    {
      bg: 'palace', sky: 'day',
      lines: [
        'At last they came to Jerusalem, to the palace of King Herod.',
        '"Where is the baby born to be King of the Jews? We saw his star!"',
        'Herod was worried and jealous. He wanted to be the only king.',
        'He called his advisors. They read from the old scrolls: "The King will be born in Bethlehem."',
        'Secretly he said, "Go and find the child, then tell me where he is, so I can worship him too."',
      ],
      cast: {
        throne: 'throne x=1400 y=700',
        herod: 'king x=1400 y=700 f=l pose=sit robe=#5a2a3a sash=gold head=crown beard=hblack',
        w1: `${W1} x=600 y=720 f=r`,
        w2: `${W2} x=760 y=720 f=r`,
        w3: `${W3} x=440 y=720 f=r`,
      },
      do: `
        w1 pose .15 bow
        w1 pose .3 point
        herod pose .4 sad
        herod shake .42 .5 3
        herod pose .7 point
        cam .4 1 1.2 1150 480
      `,
    },
    {
      bg: 'desert', sky: 'night',
      lines: [
        'The wise men set off again, and there was the star, going ahead of them!',
        'It moved across the sky until it stopped right over the house where the child was.',
        'They were filled with joy!',
        'God had led them all the way, and now their long journey was nearly over.',
      ],
      cast: {
        house: 'house x=1450 y=780 s=1',
        star: 'star x=300 y=200 s=1',
        w1: `${W1} x=200 f=r`,
        w2: `${W2} x=60 f=r`,
        w3: `${W3} x=-80 f=r`,
      },
      do: `
        fx stars 0 1
        star glow 0 1 1
        star move 0 .6 1450 220
        w1 walk 0 .6 950
        w2 walk 0 .6 810
        w3 walk 0 .6 670
        w1 pose .7 cheer
        w2 pose .72 armsup
        w3 pose .74 cheer
        fx rays .6 1 x=1450 y=220 a=0.5
      `,
    },
    {
      bg: 'room', sky: 'night',
      lines: [
        'They went inside and saw the young child Jesus with His mother Mary.',
        'The great wise men bowed down low and worshipped Him.',
      ],
      cast: {
        mary: `${MARY} x=1300 y=760 f=l item=baby pose=hold`,
        joseph: `${JOSEPH} x=1500 y=760 f=l item=staff`,
        w1: `${W1} x=300 y=760 f=r`,
        w2: `${W2} x=150 y=760 f=r`,
        w3: `${W3} x=0 y=760 f=r`,
      },
      do: `
        fx glow 0 1 x=1300 y=560 r=220
        w1 walk 0 .35 950
        w2 walk 0 .38 800
        w3 walk 0 .4 650
        w1 pose .45 kneelpray
        w2 pose .48 kneel
        w3 pose .5 kneelpray
        cam .4 1 1.2 1100 520
      `,
    },
    {
      bg: 'room', sky: 'night',
      lines: [
        'Then they opened their treasure boxes and gave Him gifts:',
        'shining gold, fit for a King; sweet-smelling frankincense, used in worship;',
        'and myrrh, a precious perfume. They were gifts for a very special King.',
      ],
      cast: {
        mary: `${MARY} x=1300 y=760 f=l item=baby pose=hold`,
        joseph: `${JOSEPH} x=1500 y=760 f=l item=staff`,
        w1: `${W1} x=1050 y=760 f=r item=coins pose=hold`,
        w2: `${W2} x=850 y=760 f=r item=jar pose=hold`,
        w3: `${W3} x=650 y=760 f=r item=oil pose=hold`,
      },
      do: `
        fx glow 0 1 x=1300 y=560 r=220
        w1 label .05 .35 Gold
        w2 label .35 .65 Frankincense
        w3 label .65 .95 Myrrh
        fx sparkle .1 .4 x=1050 y=600 r=80
        w1 pose .3 kneel
        w2 pose .6 kneel
        w3 pose .9 kneel
      `,
    },
    {
      bg: 'desert', sky: 'night',
      lines: [
        'That night, God warned the wise men in a dream: "Don\'t go back to Herod."',
        'So they went home to their own country by another road.',
        'They never told Herod where the child was, because God was protecting Him.',
      ],
      cast: {
        tent: 'tent x=500 y=780 s=1',
        w1: `${W1} x=900 pose=sleep`,
        c1: 'camel x=-300 y=760 s=0.8 saddle=1 f=l',
      },
      do: `
        fx stars 0 1
        fx glow .1 .5 x=900 y=500 r=200
        w1 label .15 .45 Don't_go_back_to_Herod
        w1 pose .55 stand
        w1 walk .65 1 -200 back
        cam 0 .5 1.2 900 560
        cam .5 1 1 960 540
      `,
    },
    {
      bg: 'desert', sky: 'dawn',
      lines: [
        'An angel also warned Joseph in a dream. "Get up! Take the child and His mother to Egypt, where you will be safe."',
        'So Joseph got up in the night and took them safely away. God was watching over Jesus.',
      ],
      cast: {
        pyr: 'pyramids x=1600 y=700 s=0.6',
        donkey: 'donkey x=100 saddle=1',
        mary: `${MARY} x=185 y=690 s=0.8 z=3 pose=sit item=baby`,
        joseph: `${JOSEPH} x=250 item=staff`,
      },
      do: `
        donkey walk 0 1 1100
        mary move 0 1 1185 690
        joseph walk 0 1 1250
        fx hearts .7 1 x=1150 y=450
      `,
    },
  ],
};

export default story;
