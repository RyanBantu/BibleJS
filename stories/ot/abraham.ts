import type { Story } from '@/lib/engine/types';

const ABRAM = 'man robe=brown sash=tan head=cloth:cream beard=hgrey hair=hgrey';
const SARAI = 'woman robe=blue sash=gold head=veil:cream';
const OLD_A = 'elder robe=brown sash=tan head=cloth:cream';
const OLD_S = 'woman robe=blue sash=gold head=veil:cream hair=hwhite';

const story: Story = {
  id: 'abraham',
  title: "God's Promise to Abraham",
  ref: 'Genesis 12, 15, 18, 21',
  testament: 'old',
  blurb: 'God promised Abraham a family as many as the stars — and kept His word.',
  cover: [3, 0.6],
  scenes: [
    {
      bg: 'city', sky: 'day',
      lines: [
        'Long ago, a man named Abram lived in a city called Haran.',
        'One day God spoke to him. "Leave your home and go to a land I will show you.',
        'I will bless you, and through your family I will bless the whole world."',
      ],
      cast: {
        house: 'house x=500 s=0.8',
        abram: `${ABRAM} x=900`,
        sarai: `${SARAI} x=760`,
      },
      do: `
        fx rays .2 1 x=1400 y=40 a=0.5
        abram face .2 r
        abram pose .3 pray
        sarai pose .4 pray
        cam .2 1 1.2 900 560
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'Abram didn\'t know where he was going, but he trusted God.',
        'He packed up his tents, his sheep and his camels, and set off with his wife Sarai.',
        'They walked for many days across the hot, dry land.',
        'At night they camped under the open sky, and in the morning they walked on.',
      ],
      cast: {
        abram: `${ABRAM} x=300 item=staff`,
        sarai: `${SARAI} x=120`,
        camel: 'camel x=-140 s=1 saddle=1',
        s1: 'sheep x=-320',
        s2: 'sheep x=-420',
        s3: 'lamb x=-500',
      },
      do: `
        abram walk 0 1 1500
        sarai walk 0 1 1340
        camel walk 0 1 1080
        s1 walk 0 1 850
        s2 walk 0 1 750
        s3 walk 0 1 660
      `,
    },
    {
      bg: 'desert', sky: 'golden',
      lines: [
        'At last they came to the land of Canaan.',
        'God said, "I will give this land to your children."',
        'Abram set up his tent and built an altar to thank God.',
        'He worshipped the Lord, who had led them all that long way.',
      ],
      cast: {
        tent: 'tent x=1450 s=1.3',
        palm: 'palm x=1750 s=0.6',
        altar: 'altar x=800 s=0.8',
        abram: `${ABRAM} x=560`,
        camel: 'camel x=1150 f=l s=1 saddle=1',
      },
      do: `
        abram walk 0 .3 640
        abram pose .35 kneelpray
        fx rays .5 1 x=800 y=40 a=0.5
      `,
    },
    {
      bg: 'desert', sky: 'night',
      lines: [
        'But years went by, and Abram and Sarai still had no children.',
        'One night God took Abram outside. "Look up at the sky and count the stars, if you can.',
        'That is how many children your family will have!"',
      ],
      cast: {
        tent: 'tent x=1500 s=1.3',
        abram: `${ABRAM} x=760 pose=pointup`,
      },
      do: `
        fx stars 0 1 n=420
        fx sparkle .5 1 x=960 y=250 r=500
        cam 0 1 0.95 960 480
      `,
    },
    {
      bg: 'desert', sky: 'night',
      lines: [
        'Abram believed God, even though it seemed impossible.',
        'And God was pleased with Abram\'s faith. He gave him a new name: Abraham, father of many.',
      ],
      cast: {
        tent: 'tent x=1500 s=1.3',
        abram: `${ABRAM} x=860 pose=kneelup`,
      },
      do: `
        fx stars 0 1 n=420
        abram glow .2 .6 0.8
        abram label .6 .95 Abraham
        cam 0 1 1.25 880 560
      `,
    },
    {
      bg: 'desert', sky: 'day',
      lines: [
        'Many more years passed. Abraham and Sarah were very old now.',
        'One hot day, three visitors came. They said, "By this time next year, Sarah will have a son!"',
        'Sarah was listening inside the tent, and she laughed. "Me? At my age?"',
        'The visitor said, "Is anything too hard for the Lord?"',
      ],
      cast: {
        tent: 'tent x=1500 s=1.3',
        tree: 'tree x=300 type=olive s=0.8',
        abraham: `${OLD_A} x=1100 f=l pose=bow`,
        v1: 'man x=420 robe=white sash=gold',
        v2: 'man x=560 robe=white sash=gold',
        v3: 'man x=700 robe=white sash=gold',
        sarah: `${OLD_S} x=1620 f=l`,
      },
      do: `
        v3 pose .3 point
        sarah label .7 .95 Ha_ha!
        sarah shake .7 .9 3
      `,
    },
    {
      bg: 'desert', sky: 'morning',
      lines: [
        'But nothing is too hard for God.',
        'Just as He promised, Sarah had a baby boy! They named him Isaac, which means "laughter."',
        'Now Sarah laughed for joy.',
      ],
      cast: {
        tent: 'tent x=1500 s=1.3',
        sarah: `${OLD_S} x=880 item=baby pose=hold`,
        abraham: `${OLD_A} x=1080 f=l pose=cheer`,
      },
      do: `
        fx hearts .2 1 x=970 y=520
        fx sparkle .4 1 x=960 y=560 r=160
        cam 0 1 1.25 980 580
      `,
    },
    {
      bg: 'desert', sky: 'golden',
      lines: [
        'Isaac grew up, and one day he had children too, and they had children of their own.',
        'Abraham\'s family grew to be as many as the stars, just as God had said.',
        'God always keeps His promises, even when we have to wait.',
      ],
      cast: {
        tent: 'tent x=1550 s=1.3',
        abraham: `${OLD_A} x=700`,
        isaac: 'boy x=860 robe=green',
        sarah: `${OLD_S} x=1000 f=l`,
      },
      do: `
        sky .3 .7 night
        fx stars .5 1 n=420
        abraham pose .6 pointup
        isaac pose .65 pointup
      `,
    },
  ],
};

export default story;
