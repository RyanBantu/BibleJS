import type { Story } from '@/lib/engine/types';

const story: Story = {
  id: 'tower-of-babel',
  title: 'The Tower of Babel',
  ref: 'Genesis 11:1–9',
  testament: 'old',
  blurb: 'Proud people tried to build a tower to the sky — and God mixed up their words.',
  cover: [2, 0.7],
  scenes: [
    {
      bg: 'desert', sky: 'day',
      lines: [
        'After the flood, Noah\'s family grew and grew, until there were many, many people.',
        'Everyone in the whole world spoke the same language.',
        'They travelled east and settled on a wide, flat plain.',
        'There was plenty of room, and the land was good for building.',
      ],
      cast: {
        crowd: 'crowd x=960 y=780 n=26 w=1300',
        m1: 'man x=700 robe=blue',
        m2: 'man x=1200 f=l robe=green sash=tan',
      },
      do: `
        m1 pose .3 wave
        m2 pose .4 wave
        cam .4 1 1.1 960 560
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'The people said, "Come, let\'s make bricks and bake them hard."',
        '"Let\'s build a great city, with a tower that reaches up to the sky!"',
        '"Then everyone will know how great we are."',
        'Day after day, they mixed the mud and stacked the bricks with sticky tar.',
      ],
      cast: {
        tower: 'tower x=1100 s=1.1 h=0',
        w1: 'man x=500 robe=rust pose=dig',
        w2: 'man x=700 robe=blue pose=carry item=stone',
        w3: 'man x=1500 f=l robe=olive pose=point',
      },
      do: `
        tower set 0 1 h 0.3
        w1 shake 0 1 3
        w2 walk .1 .5 900
        w2 walk .55 .95 650 back
        w3 pose .6 cheer
      `,
    },
    {
      bg: 'desert', sky: 'golden',
      lines: [
        'Higher and higher the tower grew.',
        'Workers carried bricks up long ramps that wound round and round the tower.',
        'It rose above the houses, above the palm trees, almost up to the clouds.',
        'The people cheered. "We will reach the heavens! We don\'t need anybody!"',
      ],
      cast: {
        tower: 'tower x=960 s=1.1 h=0.3',
        crowd: 'crowd x=960 y=800 n=20 w=1500',
      },
      do: `
        tower set 0 .8 h 1
        crowd set .5 .7 cheer 1
      `,
    },
    {
      bg: 'desert', sky: 'golden',
      lines: [
        'But their hearts were full of pride.',
        'They weren\'t building to honour God. They wanted to be great themselves.',
        'They had forgotten that every good thing they had came from Him.',
      ],
      cast: {
        tower: 'tower x=960 s=1.1 h=1',
        king: 'king x=700 pose=pointup',
      },
      do: `
        cam 0 1 1.4 960 380
      `,
    },
    {
      bg: 'desert', sky: 'dusk',
      lines: [
        'God came down to see the city and the tower.',
        'Of course, the tower was tiny to God. He made the whole sky!',
        'He knew their pride would only lead to more trouble.',
        'God had told them to spread out and fill the earth, but they wanted to stay in one place.',
        'So God decided to mix up their language.',
      ],
      cast: {
        tower: 'tower x=960 s=1.1 h=1',
      },
      do: `
        fx rays 0 1 x=960 y=0 a=0.55
        fx wind .5 1
      `,
    },
    {
      bg: 'desert', sky: 'dusk',
      lines: [
        'Suddenly, nobody could understand each other!',
        'One said "Hola!" Another said "Shalom!" Another said "Jambo!"',
        'They pointed and shrugged and scratched their heads. Nobody knew what anyone meant.',
        'The builders dropped their bricks. "What are you saying?" "I don\'t understand!"',
      ],
      cast: {
        tower: 'tower x=1400 s=0.9 h=1',
        a: 'man x=500 robe=blue',
        b: 'man x=760 f=l robe=green sash=tan',
        c: 'woman x=1000 f=l robe=rust',
        d: 'man x=260 robe=olive',
      },
      do: `
        a label .2 .5 Hola!
        b label .3 .6 Shalom!
        c label .4 .7 Jambo!
        d label .5 .8 Bonjour!
        a pose .45 point
        b pose .55 shrug
        c pose .6 shrug
        d pose .7 shrug
        a pose .8 shrug
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'They stopped building the tower.',
        'People who could understand each other gathered into groups,',
        'and the groups spread out across the whole earth.',
        'That is how so many different languages and peoples began.',
      ],
      cast: {
        tower: 'tower x=960 s=0.9 h=1',
        g1: 'man x=820 robe=blue',
        g2: 'woman x=880 robe=rust',
        g3: 'man x=1100 f=l robe=green',
        g4: 'woman x=1040 f=l robe=plum',
        cam1: 'camel x=700 s=0.6 saddle=1',
      },
      do: `
        g1 walk .1 1 -150
        g2 walk .12 1 -60
        cam1 walk .1 1 -350
        g3 walk .15 1 2100
        g4 walk .17 1 2000
      `,
    },
    {
      bg: 'desert', sky: 'golden',
      lines: [
        'The unfinished tower stood alone. The city was called Babel, which means "mixed up."',
        'People are clever, but God is far greater.',
        'Instead of trying to be great, we can be humble and give Him the glory.',
      ],
      cast: {
        tower: 'tower x=960 s=1 h=0.75',
        palm: 'palm x=1700 s=0.5',
      },
      do: `
        fx dust 0 .6 x=960 y=780 w=700
        cam 0 1 1.15 960 520
      `,
    },
  ],
};

export default story;
