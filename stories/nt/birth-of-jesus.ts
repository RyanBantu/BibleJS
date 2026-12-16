import type { Story } from '@/lib/engine/types';

const MARY = 'woman robe=blue head=veil:sky';
const JOSEPH = 'man robe=brown sash=tan head=cloth:cream beard=hbrown';

const story: Story = {
  id: 'birth-of-jesus',
  title: 'The Birth of Jesus',
  ref: 'Luke 1–2',
  testament: 'new',
  blurb: 'God\'s own Son is born in a stable, and angels sing to the shepherds.',
  cover: [4, 0.6],
  scenes: [
    {
      bg: 'room', sky: 'day',
      lines: [
        'In the little town of Nazareth lived a young woman named Mary.',
        'One day, an angel named Gabriel appeared to her. "Don\'t be afraid, Mary. God is very pleased with you!',
        'You will have a baby boy, and you will name him Jesus. He will be the Son of God."',
        'Mary said, "I am the Lord\'s servant. Let it happen just as you said."',
      ],
      cast: {
        mary: `${MARY} x=760 y=760 f=r`,
        angel: 'angel x=1260 y=760 f=l o=0 wings=1',
      },
      do: `
        angel in .1 .2
        fx glow .1 1 x=1260 y=520 r=260
        mary pose .15 cower
        angel pose .3 bless
        mary pose .55 stand
        mary pose .8 kneelpray
        cam .4 1 1.2 1000 520
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'Mary was engaged to a kind man named Joseph.',
        'The emperor ordered everyone to go to their family\'s home town to be counted.',
        'So Joseph and Mary made the long journey to Bethlehem. Mary rode on a donkey, because her baby was almost born.',
      ],
      cast: {
        palm: 'palm x=1700 y=700 s=0.6',
        donkey: 'donkey x=200 saddle=1',
        mary: `${MARY} x=285 y=690 s=0.8 z=3 pose=sit`,
        joseph: `${JOSEPH} x=330 y=770 item=staff`,
      },
      do: `
        donkey walk 0 1 1300
        mary move 0 1 1385 690
        joseph walk 0 1 1430 770
        cam 0 1 1.1 960 560
      `,
    },
    {
      bg: 'city', sky: 'night',
      lines: [
        'When they reached Bethlehem, the town was crowded. Joseph knocked on door after door.',
        '"Sorry, no room here!" said the innkeeper. "But there is a stable round the back, where the animals sleep."',
      ],
      cast: {
        inn: 'inn x=1350 y=780 s=1.1',
        keeper: 'man x=1300 y=800 f=l o=0 robe=#6b4a2e sash=tan head=cloth:grey beard=hgrey item=lamp',
        joseph: `${JOSEPH} x=200 y=800 item=staff`,
        mary: `${MARY} x=80 y=800`,
      },
      do: `
        fx stars 0 1
        joseph walk 0 .3 1080
        mary walk 0 .32 940
        keeper in .35 .42
        keeper pose .45 shrug
        joseph pose .5 sad
        keeper pose .7 point
        keeper face .7 r
      `,
    },
    {
      bg: 'hills', sky: 'night',
      lines: [
        'So Mary and Joseph went to the stable. It was simple and plain, with an ox and a donkey inside.',
        'Above it, a bright new star shone in the sky.',
      ],
      cast: {
        stable: 'stable x=960 y=780 s=1.1',
        star: 'star x=960 y=150 s=1.2',
        ox: 'ox x=700 y=790 f=r s=0.9',
        donkey: 'donkey x=1230 y=790 f=l s=0.9',
        joseph: `${JOSEPH} x=200 y=800 item=staff`,
        mary: `${MARY} x=80 y=800`,
      },
      do: `
        fx stars 0 1
        star glow 0 1 1
        joseph walk 0 .6 860
        mary walk 0 .62 1050
        cam .5 1 1.15 960 500
      `,
    },
    {
      bg: 'stableint', sky: 'night',
      lines: [
        'That night, in the quiet stable, baby Jesus was born!',
        'Mary wrapped him in soft cloths and laid him gently in a manger, where the animals usually ate their hay.',
        'God\'s own Son had come into the world as a tiny baby.',
      ],
      cast: {
        manger: 'manger x=960 y=760 s=1.1',
        baby: 'baby x=960 y=715 s=1.1 z=3 o=0',
        mary: `${MARY} x=780 y=760 f=r pose=kneel`,
        joseph: `${JOSEPH} x=1160 y=760 f=l item=staff`,
        ox: 'ox x=1500 y=760 f=l s=0.8',
      },
      do: `
        baby in .2 .3
        fx glow .2 1 x=960 y=680 r=260
        mary pose .4 kneelpray
        joseph pose .6 bless
        cam .3 1 1.3 960 560
      `,
    },
    {
      bg: 'hills', sky: 'night',
      lines: [
        'Out in the fields nearby, shepherds were watching their sheep by night.',
        'Suddenly, an angel appeared, and the glory of the Lord shone all around them. They were terrified!',
        '"Don\'t be afraid! I bring you good news of great joy. Today a Saviour has been born in Bethlehem!',
        'You will find the baby wrapped in cloths and lying in a manger."',
      ],
      cast: {
        fire: 'campfire x=760 y=800',
        sh1: 'shepherd x=600 y=800 f=r item=staff',
        sh2: 'shepherd x=900 y=800 f=l robe=#8a6a40 head=cloth:cream beard=hgrey',
        sh3: 'boy x=1020 y=800 f=l robe=sand',
        s1: 'sheep x=300 y=820 s=0.8',
        s2: 'sheep x=1300 y=830 s=0.8 f=l',
        s3: 'sheep x=1500 y=810 s=0.7',
        angel: 'angel x=960 y=430 o=0 wings=1 bob=6',
      },
      do: `
        fx stars 0 1
        angel in .2 .28
        fx rays .2 1 x=960 y=300 a=0.7
        sh1 pose .24 cower
        sh2 pose .25 cower
        sh3 pose .26 cower
        angel pose .4 armsup
        sh1 pose .6 stand
        sh2 pose .62 stand
        sh3 pose .64 point
      `,
    },
    {
      bg: 'hills', sky: 'heaven',
      lines: [
        'Then the whole sky filled with angels, praising God and singing:',
        '"Glory to God in the highest, and peace on earth to everyone He loves!"',
      ],
      cast: {
        a1: 'angel x=960 y=430 wings=1 bob=6 pose=armsup',
        a2: 'angel x=620 y=360 s=0.8 o=0 wings=1 bob=6 pose=armsup',
        a3: 'angel x=1300 y=360 s=0.8 o=0 wings=1 bob=6 pose=armsup',
        a4: 'angel x=360 y=270 s=0.65 o=0 wings=1 bob=6 pose=pray',
        a5: 'angel x=1560 y=270 s=0.65 o=0 wings=1 bob=6 pose=pray',
        sh1: 'shepherd x=760 y=830 f=r item=staff pose=pointup',
        sh2: 'shepherd x=1160 y=830 f=l robe=#8a6a40 head=cloth:cream beard=hgrey pose=armsup',
      },
      do: `
        fx sparkle 0 1 x=960 y=330 r=700
        a2 in .1 .2
        a3 in .15 .25
        a4 in .25 .35
        a5 in .3 .4
      `,
    },
    {
      bg: 'stableint', sky: 'night',
      lines: [
        'The shepherds hurried to Bethlehem. "Let\'s go and see!"',
        'They found Mary and Joseph, and the baby lying in the manger, just as the angel said.',
        'They knelt down and worshipped him, then went out telling everyone the wonderful news.',
      ],
      cast: {
        manger: 'manger x=960 y=760 s=1.1',
        baby: 'baby x=960 y=715 s=1.1 z=3',
        mary: `${MARY} x=780 y=760 f=r pose=kneel`,
        joseph: `${JOSEPH} x=620 y=760 f=r item=staff`,
        sh1: 'shepherd x=2000 y=770 f=l item=staff',
        sh2: 'shepherd x=2150 y=770 f=l robe=#8a6a40 head=cloth:cream beard=hgrey',
        lamb: 'lamb x=2250 y=780 f=l',
      },
      do: `
        fx glow 0 1 x=960 y=680 r=240
        sh1 walk 0 .35 1170
        sh2 walk 0 .4 1340
        lamb walk 0 .42 1480 780
        sh1 pose .42 kneelpray
        sh2 pose .45 kneel
        sh2 pose .85 cheer
      `,
    },
    {
      bg: 'hills', sky: 'dawn',
      lines: [
        'But Mary kept all these things close and thought about them in her heart.',
        'God had kept His promise. The Saviour of the world had come, born for you and for me.',
      ],
      cast: {
        stable: 'stable x=960 y=780 s=1.1',
        star: 'star x=960 y=150 s=1.2',
        mary: `${MARY} x=760 y=800 f=r item=baby pose=hold`,
        joseph: `${JOSEPH} x=1160 y=800 f=l item=staff`,
      },
      do: `
        star glow 0 1 1
        fx hearts .5 1 x=960 y=500
        cam 0 1 1.3 960 560
      `,
    },
  ],
};

export default story;
