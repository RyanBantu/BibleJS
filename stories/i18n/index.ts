import type { StoryTranslations } from '@/lib/engine/i18n';
import creation from './creation';
import adamAndEve from './adam-and-eve';
import noahsArk from './noahs-ark';
import towerOfBabel from './tower-of-babel';
import abraham from './abraham';
import joseph from './joseph';
import babyMoses from './baby-moses';
import burningBush from './burning-bush';
import redSea from './red-sea';
import tenCommandments from './ten-commandments';
import jericho from './jericho';
import ruth from './ruth';
import samuel from './samuel';
import davidAndGoliath from './david-and-goliath';
import elijah from './elijah';
import fieryFurnace from './fiery-furnace';
import danielLions from './daniel-lions';
import esther from './esther';
import jonah from './jonah';
import birthOfJesus from './birth-of-jesus';
import wiseMen from './wise-men';
import jesusBaptism from './jesus-baptism';
import fishersOfMen from './fishers-of-men';
import waterIntoWine from './water-into-wine';
import calmingTheStorm from './calming-the-storm';
import feeding5000 from './feeding-5000';
import walkingOnWater from './walking-on-water';
import goodSamaritan from './good-samaritan';
import lostSheep from './lost-sheep';
import prodigalSon from './prodigal-son';
import zacchaeus from './zacchaeus';
import lazarus from './lazarus';
import lastSupper from './last-supper';
import theCross from './the-cross';

/** Translations by story id. A story that is missing here is simply English-only. */
export const TRANSLATIONS: Record<string, StoryTranslations> = {
  'creation': creation,
  'adam-and-eve': adamAndEve,
  'noahs-ark': noahsArk,
  'tower-of-babel': towerOfBabel,
  'abraham': abraham,
  'joseph': joseph,
  'baby-moses': babyMoses,
  'burning-bush': burningBush,
  'red-sea': redSea,
  'ten-commandments': tenCommandments,
  'jericho': jericho,
  'ruth': ruth,
  'samuel': samuel,
  'david-and-goliath': davidAndGoliath,
  'elijah': elijah,
  'fiery-furnace': fieryFurnace,
  'daniel-lions': danielLions,
  'esther': esther,
  'jonah': jonah,
  'birth-of-jesus': birthOfJesus,
  'wise-men': wiseMen,
  'jesus-baptism': jesusBaptism,
  'fishers-of-men': fishersOfMen,
  'water-into-wine': waterIntoWine,
  'calming-the-storm': calmingTheStorm,
  'feeding-5000': feeding5000,
  'walking-on-water': walkingOnWater,
  'good-samaritan': goodSamaritan,
  'lost-sheep': lostSheep,
  'prodigal-son': prodigalSon,
  'zacchaeus': zacchaeus,
  'lazarus': lazarus,
  'last-supper': lastSupper,
  'the-cross': theCross,
};
