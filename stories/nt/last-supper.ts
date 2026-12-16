import type { Story } from '@/lib/engine/types';

const PETER = 'man robe=sky sash=tan head=band:navy beard=hgrey hair=hgrey';
const JOHN = 'man robe=teal sash=tan hair=hblack beard=none';
const D3 = 'man robe=olive sash=tan beard=hbrown hair=hbrown';
const D4 = 'man robe=rust sash=tan head=band:cream beard=hblack';

const story: Story = {
  id: 'last-supper',
  title: 'Palm Sunday and the Last Supper',
  ref: 'Matthew 21, 26; John 13',
  testament: 'new',
  blurb: 'The crowds shout "Hosanna!", and Jesus shares one last meal with His friends.',
  cover: [1, 0.5],
  scenes: [
    {
      bg: 'city', sky: 'day',
      lines: [
        'It was almost time for the great Passover feast, and Jesus was going to Jerusalem.',
        'He rode into the city on a young donkey, just as the prophets had said long ago.',
        'The crowds spread their cloaks on the road, and waved palm branches to welcome Him like a king.',
      ],
      cast: {
        cl1: 'cloak x=700 y=830 w=70',
        cl2: 'cloak x=1000 y=840 w=70 color=#3f6e9a',
        cl3: 'cloak x=1300 y=830 w=70 color=#5f7f3e',
        br: 'branches x=1500 y=840',
        donkey: 'donkey x=-100',
        jesus: 'jesus x=-15 y=690 s=0.8 z=3 pose=sit',
        c1: 'man x=500 y=760 f=r robe=olive sash=tan beard=hbrown item=palm pose=wave',
        c2: 'woman x=900 y=760 f=l robe=rose head=veil:cream item=palm pose=wave',
        c3: 'boy x=1200 y=760 f=l robe=sand item=palm pose=wave',
        c4: 'man x=1600 y=760 f=l robe=navy sash=tan head=cloth:cream beard=hgrey item=palm pose=wave',
      },
      do: `
        donkey walk 0 1 1300
        jesus move 0 1 1385 690
        jesus pose .5 bless
        c3 jump .3 .4 20
        c3 jump .6 .7 20
      `,
    },
    {
      bg: 'city', sky: 'day',
      lines: [
        'Everyone shouted, "Hosanna! Blessed is He who comes in the name of the Lord! Hosanna in the highest!"',
        'The whole city was stirred. "Who is this?" people asked.',
        '"This is Jesus, the prophet from Nazareth!"',
      ],
      cast: {
        crowd: 'crowd x=960 y=760 n=24 w=1600 s=0.9 cheer=0.6',
        donkey: 'donkey x=900',
        jesus: 'jesus x=985 y=690 s=0.8 z=3 pose=bless',
        boy: 'boy x=1150 y=830 f=l robe=sand item=palm pose=wave',
      },
      do: `
        boy label .05 .4 Hosanna!
        boy jump .1 .2 25
        boy jump .4 .5 25
        cam 0 1 1.2 960 540
      `,
    },
    {
      bg: 'room', sky: 'dusk',
      lines: [
        'A few days later, Jesus ate the Passover meal with His twelve disciples in an upstairs room.',
        'Before the meal, Jesus took a towel and a bowl of water, knelt down, and began to wash His disciples\' feet.',
        'Peter said, "Lord, you shouldn\'t wash my feet!" But Jesus said, "I have given you an example. Serve one another."',
      ],
      cast: {
        pot: 'jar x=900 y=760 s=0.8',
        jesus: 'jesus x=820 y=760 f=r pose=kneel',
        peter: `${PETER} x=1060 y=760 f=l pose=sit`,
        john: `${JOHN} x=1250 y=760 f=l`,
        d3: `${D3} x=1400 y=760 f=l`,
      },
      do: `
        jesus pose .1 kneel
        peter pose .55 shrug
        jesus pose .75 bless
        cam .3 1 1.3 960 540
      `,
    },
    {
      bg: 'room', sky: 'night',
      lines: [
        'At the table, Jesus took bread, thanked God, and broke it. "This is my body, given for you."',
        'Then He took the cup. "This is my blood of the new promise, poured out to forgive sins.',
        'Do this to remember me."',
        'The disciples didn\'t fully understand yet. But they would soon.',
      ],
      cast: {
        table: 'table x=960 y=760 w=1000',
        bread: 'bread x=800 y=705',
        cup: 'cup x=1100 y=700',
        jesus: 'jesus x=960 y=760 f=r item=bread pose=hold',
        jesus2: 'jesus x=960 y=760 f=r item=cup pose=hold o=0',
        peter: `${PETER} x=760 y=760 f=r`,
        john: `${JOHN} x=1140 y=760 f=l`,
        d3: `${D3} x=600 y=760 f=r`,
        d4: `${D4} x=1300 y=760 f=l`,
      },
      do: `
        fx glow 0 1 x=960 y=560 r=300
        jesus pose .1 pointup
        jesus pose .25 hold
        jesus out .5 .52
        jesus2 in .5 .52
        jesus2 pose .8 bless
      `,
    },
    {
      bg: 'room', sky: 'night',
      lines: [
        'Then Jesus said sadly, "One of you is going to betray me."',
        'The disciples were upset. They looked at each other. "Surely not me, Lord?"',
        'Judas, the one who would betray Him, slipped out into the night.',
        'Jesus knew everything that was going to happen, but He still loved His friends to the very end.',
      ],
      cast: {
        table: 'table x=960 y=760 w=1000',
        jesus: 'jesus x=960 y=760 f=r pose=sad',
        peter: `${PETER} x=760 y=760 f=r`,
        john: `${JOHN} x=1140 y=760 f=l`,
        d3: `${D3} x=600 y=760 f=r`,
        judas: 'man x=1320 y=760 f=l robe=#4a4038 sash=black head=cloth:dark beard=hblack',
      },
      do: `
        fx glow 0 1 x=960 y=560 r=300
        peter pose .3 shrug
        john pose .33 sad
        d3 pose .36 cower
        judas face .6 r
        judas walk .62 .9 2000
      `,
    },
    {
      bg: 'garden', sky: 'night',
      lines: [
        'After supper, they went to a garden called Gethsemane. Jesus went a little way off to pray.',
        'He was very sad and troubled. "Father, if it is possible, take this cup of suffering away from me.',
        'Yet not my will, but yours be done."',
        'An angel came to give Him strength. But the disciples fell asleep.',
      ],
      cast: {
        olive: 'tree type=olive x=600 y=800 s=1.1',
        rock: 'rock x=1260 y=810 s=0.6',
        jesus: 'jesus x=1100 y=800 f=l pose=kneelpray',
        peter: `${PETER} x=760 y=830 pose=sleep z=3`,
        john: `${JOHN} x=520 y=850 pose=sleep z=3`,
        angel: 'angel x=1350 y=500 s=0.8 f=l wings=1 bob=6 o=0',
      },
      do: `
        fx stars 0 1
        fx glow .5 1 x=1100 y=650 r=200
        angel in .7 .8
        angel pose .8 bless
        cam 0 .6 1.15 960 560
      `,
    },
    {
      bg: 'garden', sky: 'night',
      lines: [
        'Suddenly, torches flickered between the trees. Soldiers were coming, led by Judas.',
        'Peter wanted to fight, but Jesus said, "Put away your sword."',
        'Jesus was not afraid. He knew this was God\'s plan to save the world. Calmly, He went with them.',
      ],
      cast: {
        olive: 'tree type=olive x=600 y=800 s=1.1',
        jesus: 'jesus x=900 y=800 f=r',
        peter: `${PETER} x=720 y=810 f=r`,
        s1: 'soldier x=2000 y=800 f=l item=torch',
        s2: 'soldier x=2150 y=810 f=l item=torch',
        judas: 'man x=1900 y=800 f=l robe=#4a4038 sash=black head=cloth:dark beard=hblack',
      },
      do: `
        fx stars 0 1
        judas walk 0 .3 1200
        s1 walk 0 .32 1350
        s2 walk 0 .34 1500
        peter pose .4 reach
        jesus pose .5 bless
        peter pose .7 sad
        jesus walk .8 1 1100
      `,
    },
  ],
};

export default story;
