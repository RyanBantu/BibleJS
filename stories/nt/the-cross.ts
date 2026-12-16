import type { Story } from '@/lib/engine/types';

const MARY = 'woman robe=blue head=veil:sky';
const MM = 'woman robe=rose head=veil:cream';
const JOHN = 'man robe=teal sash=tan hair=hblack beard=none';

const story: Story = {
  id: 'the-cross',
  title: 'The Cross and the Empty Tomb',
  ref: 'Matthew 27–28; Luke 23–24',
  testament: 'new',
  blurb: 'Jesus gives His life because He loves us, and on the third day He rises again.',
  cover: [7, 0.5],
  scenes: [
    {
      bg: 'palace', sky: 'day',
      lines: [
        'Jesus was taken to Pilate, the Roman governor. Pilate questioned Him for a long time.',
        '"I find nothing wrong with this man," Pilate said.',
        'But the crowd shouted louder and louder. Pilate was afraid of them, so he gave in.',
      ],
      cast: {
        throne: 'throne x=1400 y=700',
        pilate: 'king x=1400 y=700 f=l pose=sit robe=snow sash=rust head=crown beard=none',
        jesus: 'jesus x=900 y=720 f=r',
        s1: 'soldier x=700 y=720 f=r spear=1',
        crowd: 'crowd x=400 y=760 n=10 w=600 s=0.9 cheer=0.6',
      },
      do: `
        pilate pose .3 shrug
        pilate pose .5 point
        crowd shake .6 .9 3
        pilate pose .85 sad
      `,
    },
    {
      bg: 'city', sky: 'day',
      lines: [
        'The soldiers led Jesus away. He carried His heavy wooden cross through the streets of Jerusalem.',
        'Many people followed, and some of the women were crying for Him.',
      ],
      cast: {
        cross: 'cross x=180 y=730 s=0.35',
        jesus: 'jesus x=200 y=760 s=0.45 f=r pose=carry',
        s1: 'soldier x=80 y=760 s=0.45 f=r spear=1',
        w1: `${MARY} x=-60 y=770 s=0.45`,
        w2: `${MM} x=-140 y=770 s=0.45`,
      },
      do: `
        cross rot 0 0 -25
        cross move 0 1 1380 730
        jesus walk 0 1 1400 760
        s1 walk 0 1 1280 760
        w1 walk 0 1 1140 770
        w2 walk 0 1 1060 770
      `,
    },
    {
      bg: 'hill', sky: 'storm',
      lines: [
        'They came to a hill outside the city, and there they crucified Jesus, between two criminals.',
        'At midday, the whole land turned dark, for three long hours.',
      ],
      cast: {
        c1: 'cross x=820 y=520 s=0.32',
        c2: 'cross x=960 y=500 s=0.4',
        c3: 'cross x=1100 y=520 s=0.32',
      },
      do: `
        sky .3 1 dark
        fx dark .3 1
        cam 0 1 1.1 960 500
      `,
    },
    {
      bg: 'hill', sky: 'dark',
      lines: [
        'Even on the cross, Jesus prayed for the people who hurt Him: "Father, forgive them, for they do not know what they are doing."',
        'His mother Mary stood near, with His friend John. Jesus said, "John, take care of my mother."',
      ],
      cast: {
        c2: 'cross x=960 y=500 s=0.4',
        mary: `${MARY} x=760 y=860 f=r pose=sad`,
        john: `${JOHN} x=620 y=860 f=r pose=sad`,
      },
      do: `
        c2 glow .1 .5 0.4
        john pose .6 hug
        mary pose .62 hug
      `,
    },
    {
      bg: 'hill', sky: 'dark',
      lines: [
        'Then Jesus cried out, "It is finished!" And He gave up His life.',
        'The earth shook, and rocks split apart.',
        'A Roman soldier who saw it all said, "Surely this man was the Son of God!"',
      ],
      cast: {
        c2: 'cross x=960 y=500 s=0.4',
        soldier: 'soldier x=1250 y=860 f=l spear=1',
      },
      do: `
        fx quake .25 .5
        soldier pose .55 kneel
        soldier pose .75 pointup
      `,
    },
    {
      bg: 'garden', sky: 'dusk',
      lines: [
        'That evening, Jesus\' friends gently laid His body in a new tomb cut into the rock.',
        'A huge stone was rolled across the door. Soldiers guarded it. His friends went home, very, very sad.',
      ],
      cast: {
        tomb: 'tomb x=1100 y=800 s=0.9',
        stone: 'stone x=1320 y=805 r=90 z=2',
        mary: `${MARY} x=500 y=820 f=r pose=sad`,
        john: `${JOHN} x=360 y=820 f=r pose=sad`,
        s1: 'soldier x=1500 y=820 f=l spear=1',
      },
      do: `
        stone move .2 .4 1100 805
        stone rot .2 .4 -120
        mary face .7 l
        john face .7 l
        mary walk .72 1 -100
        john walk .72 1 -250
      `,
    },
    {
      bg: 'garden', sky: 'dawn',
      lines: [
        'Early on Sunday morning, Mary Magdalene and some other women came to the tomb, carrying sweet spices.',
        'Suddenly, the ground shook! An angel came down from heaven, shining like lightning, and rolled the stone away.',
        'The guards were so frightened, they fell down like dead men.',
      ],
      cast: {
        tomb: 'tomb x=1100 y=800 s=0.9',
        stone: 'stone x=1100 y=805 r=90 z=2',
        angel: 'angel x=1520 y=-200 wings=1 o=0',
        mm: `${MM} x=-100 y=820 f=r item=jar`,
        w2: 'woman x=-250 y=820 f=r robe=olive head=veil:tan item=oil',
        s1: 'soldier x=1760 y=820 f=l spear=1',
      },
      do: `
        mm walk 0 .3 500
        w2 walk 0 .3 360
        fx quake .3 .45
        angel in .32 .4
        angel move .32 .5 1520 800
        angel glow .4 1 1
        stone move .5 .65 1330 805
        stone rot .5 .65 120
        mm pose .55 cower
        w2 pose .56 cower
        s1 pose .55 fall
      `,
    },
    {
      bg: 'garden', sky: 'morning',
      lines: [
        'The angel said, "Don\'t be afraid! I know you are looking for Jesus.',
        'He is not here. He is risen, just as He said! Come and see the place where He lay."',
        'The tomb was empty! The women ran with joy to tell the disciples.',
      ],
      cast: {
        tomb: 'tomb x=1100 y=800 s=0.9 light=1',
        stone: 'stone x=1330 y=805 r=90 z=2',
        angel: 'angel x=1520 y=800 f=l wings=1 pose=armsup',
        mm: `${MM} x=700 y=820 f=r`,
        w2: 'woman x=560 y=820 f=r robe=olive head=veil:tan',
      },
      do: `
        fx rays 0 1 x=1100 y=650 a=0.6
        angel glow 0 1 1
        angel pose .3 point
        mm pose .5 cheer
        w2 pose .52 armsup
        fx sparkle .5 1 x=1000 y=600 r=400
        mm face .75 l
        w2 face .75 l
        mm walk .78 1 -100
        w2 walk .78 1 -250
      `,
    },
    {
      bg: 'garden', sky: 'golden',
      lines: [
        'Jesus is alive! Later, He appeared to Mary Magdalene, and to His disciples, and to hundreds of people.',
        'Jesus gave His life on the cross because He loves us, so that we can be forgiven.',
        'And He rose again, so that everyone who trusts in Him can live with God forever. Jesus is alive!',
      ],
      cast: {
        tree: 'tree type=olive x=400 y=800 s=1',
        jesus: 'jesus x=960 y=800 f=l',
        mm: `${MM} x=700 y=820 f=r pose=kneelpray`,
        peter: 'man x=1200 y=820 f=l robe=sky sash=tan head=band:navy beard=hgrey hair=hgrey',
        john: `${JOHN} x=1350 y=820 f=l`,
      },
      do: `
        jesus glow 0 1 1
        fx rays 0 1 x=960 y=450 a=0.5
        jesus pose .2 bless
        peter pose .4 cheer
        john pose .45 armsup
        jesus pose .65 armsup
        fx hearts .5 1 x=960 y=450
        fx sparkle .6 1 x=960 y=500 r=500
      `,
    },
  ],
};

export default story;
