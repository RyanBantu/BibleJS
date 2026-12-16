import type { Story } from '@/lib/engine/types';

const ADAM = 'man robe=tan sash=brown hair=hbrown beard=hbrown';
const EVE = 'woman robe=cream sash=tan head=none hair=hbrown';

const story: Story = {
  id: 'adam-and-eve',
  title: 'The Garden of Eden',
  ref: 'Genesis 2–3',
  testament: 'old',
  blurb: 'Adam and Eve lived in a beautiful garden — until they chose not to listen to God.',
  cover: [1, 0.5],
  scenes: [
    {
      bg: 'garden', sky: 'day',
      lines: [
        'God planted a beautiful garden called Eden, full of trees and flowers and rivers.',
        'He put Adam there to look after it.',
        'God brought all the animals to Adam, and Adam gave each one a name.',
        'There were roaring lions, tall giraffes and fluffy rabbits. What fun it was to name them all!',
      ],
      cast: {
        tree: 'tree x=1750 s=0.8 fruit=red',
        adam: `${ADAM} x=420`,
        lion: 'lion x=2100 f=l s=0.7',
        gir: 'giraffe x=2300 f=l s=0.6',
        rab: 'rabbit x=2200 f=l',
      },
      do: `
        lion walk .1 .45 1050
        lion label .3 .5 Lion
        adam pose .3 point
        gir walk .3 .7 1300
        gir label .55 .75 Giraffe
        rab walk .5 .85 800
        rab label .75 .98 Rabbit
        adam pose .9 cheer
      `,
    },
    {
      bg: 'garden', sky: 'day',
      lines: [
        'But Adam had no one like him. So God made Eve, and they were very happy together.',
        'They talked with God, and God loved them very much.',
        'Everything was peaceful. There was no sadness, no fighting and no fear.',
      ],
      cast: {
        tree: 'tree x=250 s=0.8',
        tree2: 'tree x=1700 s=0.75 fruit=red',
        adam: `${ADAM} x=-120`,
        eve: `${EVE} x=-260`,
      },
      do: `
        adam walk 0 .55 900
        eve walk 0 .55 760
        eve face .6 r
        adam face .6 l
        adam pose .65 wave
        fx rays .55 1 x=1500 y=60 a=0.45
        fx hearts .7 1 x=830 y=520
      `,
    },
    {
      bg: 'garden', sky: 'day',
      lines: [
        'In the middle of the garden stood a special tree.',
        'God said, "You may eat from any tree in the garden, except this one.',
        'If you eat from it, you will surely die."',
        'It was a simple rule, given by a loving Father who wanted to keep them safe.',
      ],
      cast: {
        tree: 'tree x=960 s=1.1 fruit=gold glow=0.5',
        adam: `${ADAM} x=560`,
        eve: `${EVE} x=420`,
      },
      do: `
        fx rays 0 1 x=960 y=40 a=0.4
        adam pose .25 point
        eve pose .5 pray
        cam .2 1 1.2 900 560
      `,
    },
    {
      bg: 'garden', sky: 'day',
      lines: [
        'One day, a sneaky snake spoke to Eve.',
        '"Did God really say you can\'t eat from that tree? You won\'t die. You will be like God!"',
        'The snake was lying. He wanted Eve to stop trusting God.',
      ],
      cast: {
        tree: 'tree x=1060 s=1.1 fruit=gold',
        snake: 'snake x=1180 y=560 s=0.8 f=l bob=8',
        eve: `${EVE} x=700`,
      },
      do: `
        eve walk 0 .2 860
        snake label .15 .5 Hiss...
        eve pose .5 shrug
        cam 0 1 1.3 980 560
      `,
    },
    {
      bg: 'garden', sky: 'golden',
      lines: [
        'Eve looked at the fruit. It looked so good.',
        'She took some and ate it, and she gave some to Adam, and he ate it too.',
        'For a moment the fruit tasted sweet. But something terrible had happened.',
      ],
      cast: {
        tree: 'tree x=1060 s=1.1 fruit=gold',
        eve: `${EVE} x=860 item=fruit pose=reach`,
        adam: `${ADAM} x=380`,
      },
      do: `
        eve pose .3 hold
        adam walk .35 .6 650
        eve face .6 l
        eve pose .65 reach
        adam pose .75 hold
      `,
    },
    {
      bg: 'garden', sky: 'dusk',
      lines: [
        'Right away, they felt ashamed and afraid.',
        'Their friendship with God was broken, and they didn\'t want Him to see them.',
        'When they heard God walking in the garden, they hid behind the bushes.',
      ],
      cast: {
        bush: 'bush x=1130 s=1.7 z=2',
        tree: 'tree x=400 s=0.8',
        adam: `${ADAM} x=1080 pose=cower`,
        eve: `${EVE} x=1180 pose=cower`,
      },
      do: `
        adam shake .4 .6 3
        eve shake .4 .6 3
        cam 0 1 1.15 1000 560
      `,
    },
    {
      bg: 'garden', sky: 'dusk',
      lines: [
        'God called, "Where are you?"',
        'Adam and Eve came out, sad and sorry. Adam blamed Eve, and Eve blamed the snake.',
        'Because they disobeyed, sin and sadness came into God\'s good world.',
      ],
      cast: {
        bush: 'bush x=1300 s=1.3',
        adam: `${ADAM} x=1250 pose=cower`,
        eve: `${EVE} x=1380 pose=cower`,
      },
      do: `
        fx rays 0 1 x=500 y=0 a=0.5
        adam walk .15 .35 900
        eve walk .17 .37 1050
        adam pose .38 sad
        eve pose .4 sad
        adam pose .5 point
        eve pose .6 sad
      `,
    },
    {
      bg: 'desert', sky: 'dusk',
      lines: [
        'Adam and Eve had to leave the beautiful garden.',
        'God placed an angel at the gate, so they could not go back.',
      ],
      cast: {
        gate: 'gate x=1500 s=0.8',
        angel: 'angel x=1500 y=810 f=l',
        adam: `${ADAM} x=1300`,
        eve: `${EVE} x=1200`,
      },
      do: `
        adam walk 0 .9 400
        eve walk 0 .9 280
        adam pose .9 sad
        eve pose .9 sad
        angel glow 0 .5 1
      `,
    },
    {
      bg: 'desert', sky: 'dawn',
      lines: [
        'But even then, God did not stop loving them.',
        'He made clothes for them, and He made a promise.',
        'One day, someone would come who would crush the snake and make everything right again.',
        'That someone would be Jesus!',
      ],
      cast: {
        adam: `${ADAM} x=820`,
        eve: `${EVE} x=980 f=l`,
      },
      do: `
        adam pose .2 pray
        eve pose .25 pray
        sky .3 .7 morning
        fx rays .6 1 x=960 y=200 a=0.5
        fx sparkle .7 1 x=900 y=520 r=180
        cam .5 1 1.2 900 560
      `,
    },
  ],
};

export default story;
