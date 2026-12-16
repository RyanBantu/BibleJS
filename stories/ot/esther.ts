import type { Story } from '@/lib/engine/types';

const ESTHER = 'queen robe=#3f6e9a sash=gold';
const XERXES = 'king robe=purple sash=gold';
const MORD = 'elder robe=brown sash=tan head=cloth:cream';
const HAMAN = 'man robe=maroon sash=black head=cloth:dark beard=hblack';

const story: Story = {
  id: 'esther',
  title: 'Queen Esther',
  ref: 'Esther 1–10',
  testament: 'old',
  blurb: 'Brave Queen Esther risked her life to save her people.',
  cover: [5, 0.7],
  scenes: [
    {
      bg: 'palace', sky: 'day',
      lines: [
        'In the land of Persia lived a young Jewish girl named Esther. Her cousin Mordecai had raised her like his own daughter.',
        'King Xerxes was looking for a new queen. When he met Esther, he loved her more than anyone else.',
        'So Esther became queen! But she kept it secret that she was Jewish.',
      ],
      cast: {
        throne: 'throne x=1450 s=0.9',
        king: `${XERXES} x=1250 f=l`,
        esther: 'woman x=700 robe=#3f6e9a sash=gold head=veil:cream',
        esther2: `${ESTHER} x=950 o=0`,
        mord: `${MORD} x=300`,
      },
      do: `
        esther walk 0 .3 950
        king pose .4 bless
        esther out .55 .65
        esther2 in .55 .65
        fx sparkle .55 .9 x=950 y=520 r=160
        mord pose .6 cheer
      `,
    },
    {
      bg: 'city', sky: 'day',
      lines: [
        'The king had a proud and wicked officer named Haman. Everyone had to bow down when Haman walked by.',
        'But Mordecai would not bow down to Haman. He only bowed to God.',
        'Haman was furious!',
      ],
      cast: {
        haman: `${HAMAN} x=-100`,
        p1: 'man x=700 robe=tan',
        p2: 'woman x=900 robe=plum',
        mord: `${MORD} x=1250 f=l`,
      },
      do: `
        haman walk 0 .4 1000
        p1 pose .2 bow
        p2 pose .25 bow
        haman face .45 r
        haman pose .55 point
        haman shake .65 .85 5
      `,
    },
    {
      bg: 'palace', sky: 'dusk',
      lines: [
        'Haman found out that Mordecai was Jewish. So he made a terrible plan to get rid of all the Jewish people in the kingdom!',
        'He tricked the king into signing a law, and messengers carried it everywhere.',
      ],
      cast: {
        throne: 'throne x=1450 s=0.9',
        king: `${XERXES} x=1450 f=l pose=sit`,
        haman: `${HAMAN} x=900 item=scroll pose=hold`,
        rider: 'horse x=-200 s=0.8',
      },
      do: `
        haman walk .1 .35 1150
        king pose .45 hold
        haman face .55 l
        haman walk .55 .8 600
        rider walk .7 1 2200
      `,
    },
    {
      bg: 'room', sky: 'night',
      lines: [
        'Mordecai sent a message to Esther. "You must go to the king and beg him to save your people!"',
        'But Esther was afraid. Anyone who went to the king without being invited could be put to death!',
        'Mordecai said, "Who knows? Maybe you became queen for such a time as this."',
      ],
      cast: {
        esther: `${ESTHER} x=1100 f=l`,
        mord: `${MORD} x=700`,
      },
      do: `
        mord pose .1 point
        esther pose .35 cower
        mord pose .7 bless
        esther pose .85 stand
        cam 0 1 1.25 900 580
      `,
    },
    {
      bg: 'room', sky: 'night',
      lines: [
        'Esther said, "Tell all the Jewish people to pray and fast for me for three days. My maids and I will do the same.',
        'Then I will go to the king. And if I die, I die."',
      ],
      cast: {
        esther: `${ESTHER} x=900 pose=kneelpray`,
        m1: 'woman x=650 robe=cream pose=kneelpray',
        m2: 'woman x=1150 f=l robe=cream pose=kneelpray',
      },
      do: `
        fx glow 0 1 x=900 y=600 r=300
        esther pose .6 kneelup
      `,
    },
    {
      bg: 'palace', sky: 'day',
      lines: [
        'On the third day, Esther put on her royal robes and walked into the king\'s throne room.',
        'Everyone held their breath. Would the king be angry?',
        'But the king smiled and held out his golden sceptre. She was welcome! "What is it, Queen Esther?"',
      ],
      cast: {
        throne: 'throne x=1450 s=0.9',
        king: `${XERXES} x=1450 f=l pose=sit item=sceptre`,
        esther: `${ESTHER} x=-100`,
        g1: 'soldier x=1000 f=l',
      },
      do: `
        esther walk 0 .4 900
        esther pose .45 bow
        king pose .65 point
        king glow .65 .9 0.4
        esther pose .8 reach
      `,
    },
    {
      bg: 'palace', sky: 'golden',
      lines: [
        'Esther invited the king and Haman to a special feast. There she told the king the truth.',
        '"Someone wants to destroy me and all my people!" "Who would dare?" asked the king.',
        '"This wicked Haman!" The king was so angry that Haman was taken away, and his evil plan was stopped.',
      ],
      cast: {
        table: 'table x=960 w=500',
        king: `${XERXES} x=700`,
        esther: `${ESTHER} x=1200 f=l`,
        haman: `${HAMAN} x=1450 f=l`,
        g1: 'soldier x=1900 f=l',
      },
      do: `
        esther pose .3 point
        king pose .5 shrug
        esther pose .7 point
        haman pose .72 cower
        g1 walk .78 .88 1600
        haman walk .88 1 2200 back
        g1 walk .9 1 2300
      `,
    },
    {
      bg: 'city', sky: 'golden',
      lines: [
        'The king made a new law so that the Jewish people could protect themselves, and Mordecai was given Haman\'s job.',
        'God\'s people were saved! They had a great celebration, called Purim, which they still celebrate today.',
        'God used one brave girl to save a whole nation. He can use you too!',
      ],
      cast: {
        esther: `${ESTHER} x=860 pose=armsup`,
        mord: `${MORD} x=1060 robe=purple sash=gold pose=cheer`,
        crowd: 'crowd x=960 y=780 n=26 w=1600',
        w1: 'woman x=500 robe=rust item=tambourine pose=cheer',
      },
      do: `
        crowd set .1 .3 cheer 1
        w1 jump .2 .3 30
        w1 jump .5 .6 30
        fx hearts .2 1 x=960 y=500
        fx sparkle .4 1 x=960 y=500 r=500
      `,
    },
  ],
};

export default story;
