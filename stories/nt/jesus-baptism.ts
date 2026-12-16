import type { Story } from '@/lib/engine/types';

const JOHN = 'man robe=#7a5a36 sash=#4a3020 head=cloth:brown beard=hbrown hair=hbrown';

const story: Story = {
  id: 'jesus-baptism',
  title: 'Jesus Is Baptised',
  ref: 'Matthew 3',
  testament: 'new',
  blurb: 'John baptises Jesus in the river, and God says, "This is my Son, whom I love."',
  cover: [4, 0.6],
  scenes: [
    {
      bg: 'river', sky: 'day',
      lines: [
        'By the Jordan River lived a man named John. He wore clothes of rough camel hair and ate locusts and wild honey!',
        'Long ago, God had promised to send a messenger to prepare the way. John was that messenger.',
        'John was getting people ready for Jesus. He called out,',
        '"Turn away from your wrong ways, and turn back to God! Someone great is coming soon!"',
      ],
      cast: {
        reeds: 'reeds x=300 y=780 s=1',
        john: `${JOHN} x=900 y=850 f=r item=staff`,
        crowd: 'crowd x=1450 y=860 n=10 w=600 s=0.9',
      },
      do: `
        john pose .3 armsup
        john pose .55 point
        john face .7 l
        john pose .8 pointup
        cam .5 1 1.15 1100 560
      `,
    },
    {
      bg: 'river', sky: 'day',
      lines: [
        'People came from all around to listen. They said sorry to God for the wrong things they had done.',
        'Farmers, fishermen, soldiers and tax collectors all came. John told them, "Share with the poor, be fair, and be kind."',
        'Then John baptised them in the river, dipping them under the water as a sign of a fresh, clean start.',
      ],
      cast: {
        john: `${JOHN} x=900 y=820 f=r`,
        p1: 'man x=1060 y=820 f=l robe=sky sash=tan head=cloth:cream beard=hblack pose=pray',
        p2: 'woman x=1500 y=850 f=l robe=rose head=veil:cream',
        p3: 'man x=1650 y=850 f=l robe=olive sash=tan beard=hgrey',
      },
      do: `
        john pose .1 reach
        p1 pose .3 kneel
        p1 pose .5 stand
        p1 pose .6 cheer
        p1 walk .65 1 1900 850
        p2 walk .6 1 1200 830
        fx sparkle .55 .7 x=1060 y=700 r=80
      `,
    },
    {
      bg: 'river', sky: 'day',
      lines: [
        'One day, Jesus came to the river and asked John to baptise Him too.',
        'John was amazed. "I should be baptised by you! Why are you coming to me?"',
        'John knew that Jesus had never done anything wrong. Jesus did not need to say sorry for anything.',
        'Jesus said, "Let it be done now. This is what God wants."',
      ],
      cast: {
        john: `${JOHN} x=860 y=790 f=r`,
        jesus: 'jesus x=1800 y=850 f=l',
      },
      do: `
        jesus walk 0 .3 1120 790
        john pose .35 shrug
        john pose .5 bow
        jesus pose .7 bless
        cam .3 1 1.25 990 520
      `,
    },
    {
      bg: 'river', sky: 'day',
      lines: [
        'So John baptised Jesus in the Jordan River.',
        'Jesus went down under the water, and then came up out of it.',
        'He did it to show that He was one with the people He came to save.',
      ],
      cast: {
        john: `${JOHN} x=860 y=790 f=r pose=reach`,
        jesus: 'jesus x=1020 y=790 f=l pose=pray',
      },
      do: `
        jesus pose .25 kneel
        jesus pose .6 stand
        fx sparkle .55 .8 x=1020 y=680 r=100
        cam 0 1 1.3 940 540
      `,
    },
    {
      bg: 'river', sky: 'golden',
      lines: [
        'At that moment, heaven opened!',
        'The Spirit of God came down like a dove, and rested gently on Jesus.',
        'Jesus\' face shone with heavenly light, and John watched in wonder.',
      ],
      cast: {
        john: `${JOHN} x=760 y=790 f=r`,
        jesus: 'jesus x=1020 y=790 f=l pose=armsup',
        dove: 'dove x=1020 y=-50 s=1.2',
      },
      do: `
        fx rays 0 1 x=1020 y=0 a=0.7
        dove move .1 .7 1020 520
        dove glow .1 1 1
        jesus glow .6 1 0.8
        john pose .4 cower
        john pose .75 kneel
      `,
    },
    {
      bg: 'river', sky: 'golden',
      lines: [
        'Then a voice spoke from heaven:',
        '"This is my Son, whom I love. I am very pleased with Him."',
        'It was God the Father, speaking about Jesus, His dear Son.',
        'John said to the people, "Look! This is the Lamb of God, who takes away the sin of the world!"',
      ],
      cast: {
        john: `${JOHN} x=760 y=790 f=r pose=kneelpray`,
        jesus: 'jesus x=1020 y=790 f=l pose=pray',
        crowd: 'crowd x=1550 y=860 n=8 w=500 s=0.9',
      },
      do: `
        fx rays 0 1 x=1020 y=0 a=0.5
        jesus glow 0 1 0.8
        jesus label .15 .45 This_is_my_Son
        cam 0 1 1.2 1100 500
      `,
    },
    {
      bg: 'river', sky: 'golden',
      lines: [
        'From that day, Jesus began His great work.',
        'He travelled from town to town, teaching people about God\'s love,',
        'healing the sick, and showing everyone the way back to God.',
        'And He still calls each of us today to follow Him and be part of God\'s family.',
      ],
      cast: {
        jesus: 'jesus x=700 y=850 f=r',
        crowd: 'crowd x=1400 y=860 n=14 w=800 s=0.9',
      },
      do: `
        jesus walk 0 .4 1000 850
        jesus pose .45 bless
        jesus pose .75 armsup
        fx hearts .6 1 x=1200 y=500
      `,
    },
  ],
};

export default story;
