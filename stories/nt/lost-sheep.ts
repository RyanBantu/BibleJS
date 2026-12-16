import type { Story } from '@/lib/engine/types';

const SHEP = 'shepherd robe=#8a6a40 head=cloth:cream beard=hbrown item=staff';

const story: Story = {
  id: 'lost-sheep',
  title: 'The Lost Sheep',
  ref: 'Luke 15:1–7',
  testament: 'new',
  blurb: 'A shepherd leaves ninety-nine sheep to search for the one that is lost.',
  cover: [5, 0.5],
  scenes: [
    {
      bg: 'hills', sky: 'day',
      lines: [
        'Many people who had done wrong things came to listen to Jesus. Jesus welcomed them all.',
        'But some religious leaders grumbled. "Jesus makes friends with sinners and even eats with them!"',
        'So Jesus told them a story.',
      ],
      cast: {
        crowd: 'crowd x=1300 y=820 n=14 w=800 s=0.9',
        jesus: 'jesus x=700 y=800 f=r pose=bless',
        ph1: 'priest x=300 y=800 f=r robe=navy sash=gold',
        ph2: 'priest x=160 y=800 f=r robe=#5a4a6a sash=gold',
      },
      do: `
        ph1 pose .35 point
        ph2 pose .38 shrug
        jesus face .6 l
        jesus pose .7 bless
        cam .5 1 1.2 700 540
      `,
    },
    {
      bg: 'hills', sky: 'day',
      lines: [
        '"Once there was a shepherd who had one hundred sheep. He loved every single one of them.',
        'He knew each one by name. Every day, he led them to green grass and fresh, cool water.',
        'If one got hurt, he carried it. If one was frightened, he held it close.',
        'And every evening, he counted them, to make sure they were all safe."',
      ],
      cast: {
        shep: `${SHEP} x=400 y=800 f=r`,
        s1: 'sheep x=700 y=800 s=0.8', s2: 'sheep x=820 y=830 s=0.8 f=l', s3: 'sheep x=950 y=790 s=0.75',
        s4: 'sheep x=1080 y=840 s=0.8', s5: 'sheep x=1200 y=800 s=0.75 f=l', s6: 'sheep x=1330 y=830 s=0.8',
        s7: 'sheep x=1460 y=790 s=0.7', s8: 'sheep x=1580 y=840 s=0.8 f=l', s9: 'sheep x=1700 y=805 s=0.75',
        lamb: 'lamb x=1000 y=870 s=0.8',
      },
      do: `
        shep walk 0 .4 560
        s1 walk 0 .5 760 800
        s5 walk .2 .7 1150 800
        lamb jump .3 .4 20
        lamb jump .6 .7 20
        shep pose .7 bless
      `,
    },
    {
      bg: 'hills', sky: 'golden',
      lines: [
        '"One evening, as the sheep came home, the shepherd counted: ninety-seven, ninety-eight, ninety-nine...',
        'Ninety-nine! One was missing! A little lamb had wandered away and got lost."',
      ],
      cast: {
        shep: `${SHEP} x=300 y=800 f=r`,
        s1: 'sheep x=700 y=800 s=0.8', s2: 'sheep x=820 y=830 s=0.8', s3: 'sheep x=950 y=790 s=0.75',
        s4: 'sheep x=1080 y=840 s=0.8', s5: 'sheep x=1200 y=800 s=0.75', s6: 'sheep x=1330 y=830 s=0.8',
        s7: 'sheep x=1460 y=790 s=0.7', s8: 'sheep x=1580 y=840 s=0.8', s9: 'sheep x=1700 y=805 s=0.75',
      },
      do: `
        shep pose .05 point
        shep label .05 .2 97
        shep label .2 .35 98
        shep label .35 .55 99
        shep pose .6 cower
        shep shake .6 .7 4
        shep label .65 .95 One_is_missing!
      `,
    },
    {
      bg: 'hills', sky: 'golden',
      lines: [
        '"The shepherd made sure the ninety-nine were safe in the fold.',
        'Then he picked up his staff and went out to search for the one that was lost.',
        'It didn\'t matter how far he had to go. He would not give up until he found it."',
      ],
      cast: {
        wall: 'wall x=1300 y=760 w=600 s=0.5',
        s1: 'sheep x=1100 y=780 s=0.7', s2: 'sheep x=1250 y=790 s=0.7 f=l', s3: 'sheep x=1400 y=780 s=0.7',
        shep: `${SHEP} x=1000 y=830 f=l`,
      },
      do: `
        shep pose .2 bless
        shep face .4 l
        shep walk .45 1 -150 830
      `,
    },
    {
      bg: 'mountain', sky: 'dusk',
      lines: [
        '"He climbed up rocky hills and through thorny bushes. The sky grew darker and darker.',
        'His feet were sore and his robe was torn, but he kept on searching.',
        'He called out into the night. Where are you, little one?"',
      ],
      cast: {
        r1: 'rock x=500 y=800 s=1',
        b1: 'bush x=1300 y=800 s=1',
        r2: 'rock x=1600 y=810 s=0.8',
        shep: `${SHEP} x=-100 y=830 f=r`,
      },
      do: `
        shep walk 0 .5 900 830
        shep pose .55 wave
        shep label .6 .9 Where_are_you?
        sky .4 1 night
        fx stars .6 1
      `,
    },
    {
      bg: 'mountain', sky: 'night',
      lines: [
        '"Then he heard it: a tiny, frightened baa!',
        'There was the little lamb, caught in a thorn bush on the edge of a cliff.',
        'Gently, the shepherd untangled it and lifted it into his arms. It was safe at last!"',
      ],
      cast: {
        bush: 'bush x=1250 y=800 s=1.2',
        lamb: 'lamb x=1200 y=800 s=0.9 f=l z=3',
        shep: `${SHEP} x=700 y=830 f=r`,
      },
      do: `
        fx stars 0 1
        lamb label .05 .25 Baa!
        lamb shake .05 .3 3
        shep walk .25 .5 1060 820
        shep pose .55 reach
        lamb move .65 .75 1180 700
        lamb out .75 .78
        fx hearts .75 1 x=1150 y=550
      `,
    },
    {
      bg: 'hills', sky: 'night',
      lines: [
        '"He put the lamb on his shoulders and carried it all the way home, rejoicing."',
      ],
      cast: {
        shep: `${SHEP} x=-100 y=820 f=r pose=carry item=lamb`,
        moon: 'moon x=1500 y=200',
      },
      do: `
        fx stars 0 1
        shep walk 0 1 1900 820
      `,
    },
    {
      bg: 'hills', sky: 'morning',
      lines: [
        '"He called his friends and neighbours together. "Celebrate with me! I have found my lost sheep!"',
        'Everyone cheered and had a great party."',
      ],
      cast: {
        crowd: 'crowd x=1200 y=820 n=12 w=700 s=0.9 cheer=0.8',
        shep: `${SHEP} x=700 y=820 f=r pose=cheer`,
        lamb: 'lamb x=850 y=840 f=r',
      },
      do: `
        fx hearts 0 1 x=900 y=500
        lamb jump .2 .3 25
        lamb jump .5 .6 25
        shep jump .4 .5 20
      `,
    },
    {
      bg: 'hills', sky: 'golden',
      lines: [
        'Then Jesus said, "In the same way, there is great joy in heaven over one person who turns back to God."',
        'God loves every one of us. When we wander away, He comes looking for us, and He never gives up.',
      ],
      cast: {
        crowd: 'crowd x=1300 y=820 n=14 w=800 s=0.9',
        jesus: 'jesus x=700 y=800 f=r item=lamb pose=hold',
      },
      do: `
        jesus glow .2 1 0.5
        fx rays .3 1 x=700 y=200 a=0.4
        fx hearts .6 1 x=700 y=480
        cam 0 1 1.2 800 540
      `,
    },
  ],
};

export default story;
