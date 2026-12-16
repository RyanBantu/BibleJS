import type { Story } from '@/lib/engine/types';

/**
 * REFERENCE STORY — every other story follows this exact pattern.
 * Remakes the original "Good Samaritan" video, extended to ~2.5–3 minutes with narration.
 */
const story: Story = {
  id: 'good-samaritan',
  title: 'The Good Samaritan',
  ref: 'Luke 10:25–37',
  testament: 'new',
  blurb: 'Who is my neighbour? Jesus tells a story about a stranger who stopped to help.',
  cover: [6, 0.5],
  scenes: [
    {
      bg: 'hills', sky: 'morning',
      lines: [
        'One day, a teacher of the law came to Jesus with a question.',
        '"Teacher, what must I do to have eternal life?"',
        'Jesus said, "Love God with all your heart, and love your neighbour as yourself."',
        '"But who is my neighbour?" the man asked. So Jesus told him a story.',
      ],
      cast: {
        crowd: 'crowd x=960 y=700 n=18 w=1500 s=0.9',
        jesus: 'jesus x=760 f=r pose=bless',
        teacher: 'priest x=1180 f=l robe=navy sash=gold',
      },
      do: `
        teacher walk 0 .2 1120 back
        teacher pose .22 point
        jesus pose .45 bless
        teacher pose .7 shrug
        cam .5 1 1.25 960 560
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'A man was travelling on the long, lonely road from Jerusalem down to Jericho.',
        'The road wound through rocky hills, far from any town.',
        'It was a dangerous road, and he was travelling all alone.',
      ],
      cast: {
        jer: 'city x=140 y=700 s=0.35',
        sign: 'sign x=1780 text=Jericho s=0.8',
        palm: 'palm x=1860 y=700 s=0.4',
        rocks: 'rock x=1000 y=700 s=0.45',
        man: 'man x=160 y=720 s=0.4 robe=blue sash=gold hair=hblack beard=hblack',
      },
      do: `
        man walk 0 1 1650 720
        man label .02 .3 Jerusalem
        sign label .6 .98 Jericho
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'Suddenly, robbers jumped out from behind the rocks!',
        'They took his money and his coat, beat him, and left him lying by the road, badly hurt.',
      ],
      cast: {
        rocks: 'rock x=1240 s=1.1',
        man: 'man x=300 robe=blue sash=gold hair=hblack beard=hblack',
        r1: 'man x=1300 o=0 robe=dark sash=black head=cloth:grey beard=hblack',
        r2: 'man x=1380 o=0 robe=#5a4a3a sash=black head=cloth:dark beard=hblack',
      },
      do: `
        man walk 0 .3 820
        r1 in .25 .3
        r2 in .27 .32
        r1 walk .28 .4 930
        r2 walk .3 .42 1000
        man pose .38 cower
        man shake .4 .55
        r1 pose .42 reach
        r2 pose .44 reach
        man pose .58 lie
        r1 walk .65 .9 1800
        r2 walk .68 .92 1900
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'After a while, a priest came walking down the same road.',
        'He saw the hurt man… but he crossed to the other side, and kept on walking.',
        'Maybe he was too busy. Maybe he was afraid. But he did not stop.',
      ],
      cast: {
        rocks: 'rock x=1480 s=1.1',
        man: 'man x=980 robe=blue sash=gold hair=hblack beard=hblack pose=lie',
        priest: 'priest x=-120',
      },
      do: `
        priest walk 0 .4 640
        priest pose .42 stand
        priest face .45 r
        priest walk .55 1 2100 700
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'Then a Levite, a helper at the temple, came along.',
        'He looked at the man too… and he also hurried past on the other side.',
      ],
      cast: {
        rocks: 'rock x=1480 s=1.1',
        man: 'man x=980 robe=blue sash=gold hair=hblack beard=hblack pose=lie',
        levite: 'man x=-120 robe=blue sash=gold head=cloth:cream beard=hgrey',
      },
      do: `
        levite walk 0 .4 600
        levite pose .42 sad
        levite walk .55 1 2100 700
      `,
    },
    {
      bg: 'desert', sky: 'golden',
      lines: [
        'Next came a Samaritan, riding on his donkey.',
        'Now, Jews and Samaritans did not get along. They usually would not even speak to each other.',
      ],
      cast: {
        rocks: 'rock x=1480 s=1.1',
        man: 'man x=1020 robe=blue sash=gold hair=hblack beard=hblack pose=lie',
        donkey: 'donkey x=-300 saddle=1',
        sam: 'man x=-140 robe=rust sash=dark head=cloth:brown beard=hbrown',
      },
      do: `
        donkey walk 0 .4 440
        sam walk 0 .4 600
        sam label .55 .95 Samaritan
        man label .6 .95 Jew
        cam .5 .95 1.15 900 560
      `,
    },
    {
      bg: 'desert', sky: 'golden',
      lines: [
        'But when the Samaritan saw the hurt man, his heart was filled with kindness.',
        'He knelt beside him, poured oil and wine on his wounds, and gently bandaged them.',
        '"Don\'t be afraid," he said softly. "I will help you."',
      ],
      cast: {
        rocks: 'rock x=1550 s=1.1',
        donkey: 'donkey x=360 saddle=1',
        man: 'man x=1080 robe=blue sash=gold hair=hblack beard=hblack pose=lie',
        sam: 'man x=640 robe=rust sash=dark head=cloth:brown beard=hbrown',
      },
      do: `
        sam walk 0 .2 820
        sam pose .22 kneel
        sam pose .4 reach
        fx sparkle .5 .9 x=1000 y=730 r=90
        cam 0 .5 1.35 900 620
      `,
    },
    {
      bg: 'desert', sky: 'dusk',
      lines: [
        'Then he lifted the man onto his own donkey, and walked beside him all the way to an inn.',
      ],
      cast: {
        donkey: 'donkey x=200 saddle=1',
        man: 'man x=230 y=690 s=0.8 pose=sit robe=blue sash=gold hair=hblack beard=hblack',
        sam: 'man x=380 robe=rust sash=dark head=cloth:brown beard=hbrown',
      },
      do: `
        donkey walk 0 1 1500
        man move 0 1 1530 690
        sam walk 0 1 1680
      `,
    },
    {
      bg: 'desert', sky: 'dusk',
      lines: [
        'All night long, he took care of him.',
        'The next morning, he gave the innkeeper two silver coins and said,',
        '"Look after him. If it costs more, I will pay you when I come back."',
      ],
      cast: {
        inn: 'inn x=1350 w=300 h=200 lit=1',
        donkey: 'donkey x=480 saddle=1',
        man: 'man x=510 y=690 s=0.8 pose=sit robe=blue sash=gold hair=hblack beard=hblack',
        sam: 'man x=760 robe=rust sash=dark head=cloth:brown beard=hbrown item=coins',
        keeper: 'man x=1080 f=l robe=green sash=tan head=cloth:cream beard=hgrey',
      },
      do: `
        sky .2 .5 dawn
        sam walk .3 .45 900
        sam pose .48 hold
        keeper pose .55 hold
        keeper pose .8 bow
      `,
    },
    {
      bg: 'hills', sky: 'golden',
      lines: [
        'Jesus asked, "Which of these three was a neighbour to the man who was hurt?"',
        'The teacher answered, "The one who showed him mercy."',
        'And Jesus said, "Go, and do the same."',
      ],
      cast: {
        jesus: 'jesus x=760 pose=bless',
        teacher: 'priest x=1160 f=l robe=navy sash=gold',
      },
      do: `
        teacher pose .35 sad
        jesus pose .7 point
        jesus glow .7 1 0.6
        fx rays .72 1 x=960 y=200 a=0.5
        cam .6 1 1.2 960 560
      `,
    },
  ],
};

export default story;
