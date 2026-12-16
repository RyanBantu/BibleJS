import type { Story } from '@/lib/engine/types';

const DANIEL = 'elder robe=blue sash=gold head=cloth:cream';
const DARIUS = 'king robe=purple sash=gold';
const OFF = (x: number, c: string, f = '') => `man x=${x} robe=${c} sash=black head=band:gold ${f}`;

const story: Story = {
  id: 'daniel-lions',
  title: "Daniel in the Lions' Den",
  ref: 'Daniel 6',
  testament: 'old',
  blurb: 'Daniel kept praying to God — even when it meant facing hungry lions.',
  cover: [5, 0.6],
  scenes: [
    {
      bg: 'palace', sky: 'day',
      lines: [
        'Daniel was an old man who loved God. He served King Darius in the land of Persia.',
        'Daniel was honest and wise and worked very hard.',
        'The king liked him so much that he planned to put Daniel in charge of the whole kingdom.',
      ],
      cast: {
        throne: 'throne x=1400 s=0.9',
        king: `${DARIUS} x=1400 f=l pose=sit`,
        daniel: `${DANIEL} x=850 item=scroll pose=hold`,
      },
      do: `
        daniel walk 0 .3 1000
        king pose .5 bless
        daniel pose .7 bow
      `,
    },
    {
      bg: 'palace', sky: 'day',
      lines: [
        'But some of the other leaders were jealous. They tried to find something wrong with Daniel, but they couldn\'t.',
        'So they made a sneaky plan. "O king, make a law that for thirty days, people may only pray to you!',
        'Anyone who prays to another god will be thrown into the lions\' den." The king signed the law.',
      ],
      cast: {
        throne: 'throne x=1400 s=0.9',
        king: `${DARIUS} x=1400 f=l pose=sit`,
        o1: OFF(700, 'maroon'),
        o2: OFF(850, 'dark'),
        o3: OFF(560, 'red'),
      },
      do: `
        o1 pose .05 point
        o2 face .1 l
        o2 face .25 r
        o1 walk .4 .55 1050
        o1 pose .6 bow
        o2 pose .62 bow
        king pose .8 hold
      `,
    },
    {
      bg: 'room', sky: 'day',
      lines: [
        'Daniel heard about the new law. But he went home, opened his window toward Jerusalem,',
        'and knelt down to pray to God, three times a day, just like he always did.',
        'He wasn\'t going to stop talking to God, no matter what.',
      ],
      cast: {
        daniel: `${DANIEL} x=1100 pose=kneelpray`,
        o1: OFF(300, 'maroon', 'o=0'),
        o2: OFF(160, 'dark', 'o=0'),
      },
      do: `
        daniel pose .4 kneelup
        daniel pose .7 kneelpray
        o1 in .6 .7
        o2 in .62 .72
        o1 pose .75 point
      `,
    },
    {
      bg: 'palace', sky: 'dusk',
      lines: [
        'The jealous leaders ran to the king. "Daniel is still praying to his God!"',
        'King Darius was very upset. He tried all day to find a way to save Daniel.',
        'But the law could not be changed. Sadly, the king gave the order.',
      ],
      cast: {
        throne: 'throne x=1400 s=0.9',
        king: `${DARIUS} x=1250 f=l`,
        o1: OFF(700, 'maroon', 'pose=point'),
        o2: OFF(850, 'dark', 'pose=point'),
      },
      do: `
        king pose .3 sad
        king walk .4 .55 1450
        king walk .6 .75 1250 back
        king pose .85 sad
      `,
    },
    {
      bg: 'den', sky: 'night',
      lines: [
        'Daniel was put into a deep pit full of hungry lions. A big stone was rolled over the top.',
        'The king said, "May your God, whom you serve so faithfully, rescue you!"',
        'The lions growled and paced around Daniel.',
      ],
      cast: {
        daniel: `${DANIEL} x=960`,
        l1: 'lion x=500 open=1',
        l2: 'lion x=1450 f=l open=1',
        l3: 'lion x=1700 f=l s=0.8',
      },
      do: `
        l1 walk 0 .5 650
        l2 walk 0 .5 1300
        l3 walk .2 .8 1550
        daniel pose .6 kneelpray
      `,
    },
    {
      bg: 'den', sky: 'night',
      lines: [
        'Then a bright light filled the den. God sent His angel!',
        'The angel shut the lions\' mouths. They yawned, lay down and curled up like big sleepy cats.',
        'Daniel was safe all night long.',
      ],
      cast: {
        daniel: `${DANIEL} x=900 pose=kneelpray`,
        angel: 'angel x=1150 f=l o=0',
        l1: 'lion x=600 open=1',
        l2: 'lion x=1450 f=l open=1',
      },
      do: `
        angel in .05 .2
        angel glow .05 .3 1
        fx glow .05 1 x=1100 y=560 r=500
        l1 set .35 .5 open 0
        l2 set .37 .52 open 0
        l1 rot .5 .65 -3
        l2 rot .52 .67 3
        daniel pose .7 kneelup
      `,
    },
    {
      bg: 'den', sky: 'dawn',
      lines: [
        'At the first light of dawn, the king ran to the den. He hadn\'t slept all night.',
        '"Daniel! Servant of the living God! Has your God saved you?"',
        'Daniel called back, "My God sent His angel and shut the lions\' mouths! I am not hurt!"',
      ],
      cast: {
        daniel: `${DANIEL} x=960 pose=armsup`,
        l1: 'lion x=600',
        l2: 'lion x=1400 f=l',
      },
      do: `
        daniel label .1 .4 Daniel!
        daniel pose .55 cheer
        daniel glow .5 1 0.5
      `,
    },
    {
      bg: 'palace', sky: 'morning',
      lines: [
        'The king was overjoyed! He had Daniel lifted out of the den. There wasn\'t a scratch on him.',
        'King Darius wrote to everyone: "Respect the God of Daniel! He is the living God, and He rescues and saves!"',
        'Daniel trusted God, and God took care of him.',
      ],
      cast: {
        king: `${DARIUS} x=1100 f=l pose=armsup`,
        daniel: `${DANIEL} x=850`,
      },
      do: `
        king pose .2 hug
        daniel pose .2 hug
        fx hearts .25 .6 x=970 y=520
        king pose .5 pointup
        fx rays .5 1 x=960 y=60 a=0.5
      `,
    },
  ],
};

export default story;
