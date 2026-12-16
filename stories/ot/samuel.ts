import type { Story } from '@/lib/engine/types';

const HANNAH = 'woman robe=blue sash=gold head=veil:cream';
const ELI = 'priest robe=white sash=blue';
const SAMUEL = 'boy robe=cream sash=blue';

const story: Story = {
  id: 'samuel',
  title: 'God Calls Young Samuel',
  ref: '1 Samuel 1–3',
  testament: 'old',
  blurb: 'A young boy heard God calling his name in the night.',
  cover: [6, 0.6],
  scenes: [
    {
      bg: 'temple', sky: 'day',
      lines: [
        'A woman named Hannah wanted a baby more than anything.',
        'She went to God\'s house and prayed with all her heart. "Lord, please give me a son."',
        'God heard her prayer! Soon she had a baby boy, and she named him Samuel.',
        'Hannah sang a happy song: "My heart rejoices in the Lord!"',
      ],
      cast: {
        hannah: `${HANNAH} x=800 pose=kneelpray`,
        hannah2: `${HANNAH} x=1050 o=0 item=baby pose=hold`,
      },
      do: `
        fx rays .2 .6 x=960 y=0 a=0.4
        hannah out .6 .65
        hannah2 in .62 .7
        fx hearts .7 1 x=1050 y=540
      `,
    },
    {
      bg: 'temple', sky: 'day',
      lines: [
        'Hannah had promised to give her son to serve God.',
        'So when Samuel was old enough, he went to live at God\'s house with old Eli, the priest.',
        'Samuel helped Eli every day. He opened the doors and kept the lamps burning.',
        'Every year his mother came to visit, and she brought him a new little coat she had made.',
      ],
      cast: {
        eli: `${ELI} x=1250 f=l`,
        sam: `${SAMUEL} x=500`,
        hannah: `${HANNAH} x=380`,
      },
      do: `
        sam walk 0 .3 1000
        hannah pose .3 bless
        eli pose .35 bless
        sam walk .55 .75 700 back
        sam walk .78 .98 1000
      `,
    },
    {
      bg: 'temple', sky: 'night',
      lines: [
        'One night, Samuel was lying down to sleep near the lamp in God\'s house.',
        'Suddenly he heard a voice. "Samuel!"',
        'He sat up and rubbed his eyes. Who was that?',
      ],
      cast: {
        bed: 'bed x=900 s=0.8',
        sam: `${SAMUEL} x=1000 y=765 pose=sleep`,
        lamp: 'fire x=1300 y=700 w=26',
      },
      do: `
        sam label .6 .9 Samuel!
        sam pose .75 sit
        cam 0 1 1.3 960 620
      `,
    },
    {
      bg: 'temple', sky: 'night',
      lines: [
        'Samuel jumped up and ran to Eli. "Here I am! You called me."',
        'Eli yawned. "I didn\'t call you. Go back and lie down."',
        'So Samuel went back to bed, wondering who had called him.',
      ],
      cast: {
        bed2: 'bed x=1500 s=0.8',
        eli: `${ELI} x=1620 y=765 pose=sleep`,
        sam: `${SAMUEL} x=300`,
      },
      do: `
        sam walk 0 .25 1200
        eli pose .3 sit
        sam pose .3 point
        eli pose .6 shrug
        sam walk .8 1 200
      `,
    },
    {
      bg: 'temple', sky: 'night',
      lines: [
        'Then the voice called again. "Samuel!" Samuel ran back to Eli. "Here I am!"',
        '"I didn\'t call you, my son. Lie down."',
        'Then it happened a third time! Run, run, run! "Here I am! You did call me!"',
      ],
      cast: {
        eli: `${ELI} x=1500 pose=sit`,
        sam: `${SAMUEL} x=200`,
      },
      do: `
        sam walk 0 .15 1250
        eli pose .2 shrug
        sam walk .3 .45 200
        sam label .55 .65 Samuel!
        sam walk .65 .8 1250
        sam jump .82 .9 25
        eli pose .9 pointup
      `,
    },
    {
      bg: 'temple', sky: 'night',
      lines: [
        'Then Eli understood. It was God calling Samuel!',
        '"Go and lie down," said Eli. "If He calls again, say: Speak, Lord, your servant is listening."',
      ],
      cast: {
        eli: `${ELI} x=1150 f=l pose=bless`,
        sam: `${SAMUEL} x=850`,
      },
      do: `
        eli pose .4 pointup
        sam pose .7 pray
        cam 0 1 1.3 1000 600
      `,
    },
    {
      bg: 'temple', sky: 'night',
      lines: [
        'So Samuel lay down again. The Lord came and called, "Samuel! Samuel!"',
        'This time Samuel said, "Speak, Lord, your servant is listening."',
        'And God spoke to Samuel and told him what He was going to do.',
      ],
      cast: {
        bed: 'bed x=900 s=0.8',
        sam: `${SAMUEL} x=880 pose=kneelpray`,
        lamp: 'fire x=1300 y=700 w=26',
      },
      do: `
        fx rays .25 1 x=960 y=0 a=0.6
        sam glow .3 1 0.6
        sam pose .55 kneelup
        cam 0 1 1.25 920 600
      `,
    },
    {
      bg: 'temple', sky: 'morning',
      lines: [
        'Samuel grew up, and the Lord was with him.',
        'Everyone in Israel knew that Samuel was a true prophet of God.',
        'God speaks to children too! When we pray and read His word, we can say, "Speak, Lord, I\'m listening."',
      ],
      cast: {
        sam: 'man x=900 robe=cream sash=blue beard=hbrown',
        crowd: 'crowd x=960 y=820 n=18 w=1400',
      },
      do: `
        sam pose .2 bless
        sam glow .2 .5 0.5
        crowd set .5 .7 cheer 1
      `,
    },
  ],
};

export default story;
