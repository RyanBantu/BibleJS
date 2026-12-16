import type { Story } from '@/lib/engine/types';

const PETER = 'man robe=sky sash=tan head=band:navy beard=hgrey hair=hgrey';
const ANDREW = 'man robe=olive sash=tan beard=hbrown hair=hbrown';
const JAMES = 'man robe=rust sash=tan head=band:cream beard=hblack';
const JOHN = 'man robe=teal sash=tan hair=hblack beard=none';

const story: Story = {
  id: 'fishers-of-men',
  title: 'Jesus Calls the Fishermen',
  ref: 'Luke 5:1–11',
  testament: 'new',
  blurb: 'After a night of catching nothing, Peter lets down his nets one more time.',
  cover: [3, 0.6],
  scenes: [
    {
      bg: 'shore', sky: 'dawn',
      lines: [
        'By the Sea of Galilee lived some fishermen: Peter and his brother Andrew, and their friends James and John.',
        'They had been out on the lake all night long, throwing their nets again and again.',
        'But they had caught nothing. Not one single fish! Tired and sad, they washed their empty nets on the shore.',
      ],
      cast: {
        boat: 'boat x=1500 y=740 s=1',
        boat2: 'boat x=350 y=750 s=0.8',
        peter: `${PETER} x=900 y=880 item=net pose=sad`,
        andrew: `${ANDREW} x=1100 y=880 f=l item=net`,
        james: `${JAMES} x=620 y=880 f=r pose=sad`,
        john: `${JOHN} x=470 y=880 f=r`,
      },
      do: `
        peter shake .3 .4 3
        andrew pose .45 sad
        john pose .6 sad
        cam .3 1 1.15 800 600
      `,
    },
    {
      bg: 'shore', sky: 'morning',
      lines: [
        'That morning, a big crowd came to the shore to hear Jesus teach about God.',
        'They pushed and squeezed to get close, right down to the edge of the water.',
        'There were so many people! So Jesus stepped into Peter\'s boat and asked him to push out a little from the shore.',
        'Then Jesus sat down and taught the people from the boat.',
      ],
      cast: {
        boat: 'boat x=1450 y=740 s=1',
        crowd: 'crowd x=650 y=880 n=18 w=1100 s=1',
        jesus: 'jesus x=900 y=880 f=r',
        peter: `${PETER} x=1200 y=880 f=l`,
      },
      do: `
        jesus walk .1 .4 1430 690
        jesus scale .1 .4 0.75
        peter walk .15 .45 1560 690
        peter scale .15 .45 0.75
        boat by .5 .6 60 0
        jesus by .5 .6 60 0
        peter by .5 .6 60 0
        jesus pose .62 sit
        jesus face .62 l
        jesus pose .8 bless
      `,
    },
    {
      bg: 'sea', sky: 'morning',
      lines: [
        'When He finished, Jesus said to Peter, "Go out into deep water, and let down your nets for a catch."',
        '"Master," said Peter, "we worked hard all night and caught nothing!"',
        '"But because you say so, I will let down the nets."',
        'So they rowed out into the deep water and let the heavy nets slide over the side.',
      ],
      cast: {
        boat: 'boat x=960 y=750 s=1.1 bob=4',
        jesus: 'jesus x=850 y=690 s=0.7 f=r pose=point',
        peter: `${PETER} x=960 y=690 s=0.7 f=l`,
        andrew: `${ANDREW} x=1060 y=690 s=0.7 f=l item=net`,
      },
      do: `
        peter pose .3 shrug
        peter pose .6 bow
        andrew pose .75 throw
        fx bubbles .8 1 x=1250 y=820
      `,
    },
    {
      bg: 'sea', sky: 'morning',
      lines: [
        'Splash! Suddenly the nets were full of fish. Hundreds and hundreds of them!',
        'There were so many fish that the nets began to break. The boat sank low in the water!',
      ],
      cast: {
        boat: 'boat x=960 y=750 s=1.1 bob=6',
        peter: `${PETER} x=900 y=690 s=0.7 f=r pose=reach`,
        andrew: `${ANDREW} x=1030 y=690 s=0.7 f=r pose=reach`,
        f1: 'fish x=1250 y=800 s=0.8',
        f2: 'fish x=1330 y=830 s=0.7 f=l',
        f3: 'fish x=1200 y=850 s=0.8',
        f4: 'fish x=1400 y=790 s=0.6',
        f5: 'fish x=1300 y=870 s=0.9 f=l',
        f6: 'fish x=1150 y=820 s=0.7',
      },
      do: `
        f1 jump .1 .3 60
        f2 jump .15 .35 50
        f3 jump .2 .4 70
        f4 jump .3 .5 50
        f5 jump .35 .55 60
        f6 jump .45 .65 40
        fx sparkle .1 .5 x=1280 y=780 r=180
        boat by .5 .9 0 40
        peter by .5 .9 0 40
        andrew by .5 .9 0 40
        peter shake .6 .9 3
      `,
    },
    {
      bg: 'sea', sky: 'morning',
      lines: [
        'They waved to James and John in the other boat. "Come and help us!"',
        'They filled both boats with fish, so full that they began to sink!',
        'Peter and his friends pulled and heaved until their arms ached.',
        'The fishermen were amazed. They had never seen anything like it.',
      ],
      cast: {
        boat: 'boat x=650 y=780 s=1',
        boat2: 'boat x=2300 y=780 s=1 f=l',
        peter: `${PETER} x=600 y=725 s=0.65 f=r pose=wave`,
        james: `${JAMES} x=2250 y=725 s=0.65 f=l pose=row`,
        john: `${JOHN} x=2380 y=725 s=0.65 f=l pose=row`,
      },
      do: `
        boat2 move 0 .4 1350 780
        james move 0 .4 1300 725
        john move 0 .4 1430 725
        james pose .45 reach
        john pose .48 reach
        fx sparkle .5 .8 x=1000 y=740 r=500
        boat by .6 1 0 30
        boat2 by .6 1 0 30
        peter by .6 1 0 30
        james by .6 1 0 30
        john by .6 1 0 30
        peter pose .7 cheer
      `,
    },
    {
      bg: 'shore', sky: 'day',
      lines: [
        'When Peter saw this, he fell at Jesus\' knees. "Go away from me, Lord! I am not good enough to be near you."',
        'But Jesus said kindly, "Don\'t be afraid."',
      ],
      cast: {
        boat: 'boat x=1550 y=740 s=1',
        jesus: 'jesus x=860 y=880 f=r',
        peter: `${PETER} x=1300 y=880 f=l`,
      },
      do: `
        peter walk 0 .2 1020
        peter pose .22 kneelpray
        jesus pose .6 reach
        jesus pose .85 bless
        cam .2 1 1.3 940 620
      `,
    },
    {
      bg: 'shore', sky: 'golden',
      lines: [
        'Then Jesus said, "Follow me, and I will make you fishers of people!"',
        'He meant that they would help bring people to God, the way they once brought fish to shore.',
        'So they pulled their boats up on the beach, left everything behind, and followed Jesus.',
        'Jesus calls us to follow Him too, and He can use anyone to share His love.',
      ],
      cast: {
        boat: 'boat x=1600 y=760 s=0.9',
        jesus: 'jesus x=700 y=880 f=r pose=wave',
        peter: `${PETER} x=1000 y=880 f=l`,
        andrew: `${ANDREW} x=1150 y=880 f=l`,
        james: `${JAMES} x=1300 y=880 f=l`,
        john: `${JOHN} x=1450 y=880 f=l`,
      },
      do: `
        jesus label .05 .3 Follow_me
        peter pose .35 cheer
        jesus face .6 l
        jesus walk .62 1 -200 880
        peter walk .65 1 120 880
        andrew walk .67 1 300 880
        james walk .69 1 470 880
        john walk .71 1 640 880
      `,
    },
  ],
};

export default story;
