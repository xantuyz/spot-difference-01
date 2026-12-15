// Hunt registry: three festival scenes, three difficulties per scene.
// Story hunts the seven fairest differences with no failing clock, Classic
// adds three subtler ones against four minutes, Expert hunts all twelve.

import { LANTERN_MARKET_DIFFERENCES, drawLanternMarketScene } from './scenes/lantern-market.js';
import { GREENHOUSE_DIFFERENCES, drawGreenhouseScene } from './scenes/greenhouse.js';
import { HARBOR_BAKERY_DIFFERENCES, drawHarborBakeryScene } from './scenes/harbor-bakery.js';

export const FESTIVAL_SCENES = [
  {
    id: 'lantern-market',
    name: 'Lantern River Market',
    drawScene: drawLanternMarketScene,
    differences: LANTERN_MARKET_DIFFERENCES,
  },
  {
    id: 'greenhouse',
    name: 'Clockwork Greenhouse',
    drawScene: drawGreenhouseScene,
    differences: GREENHOUSE_DIFFERENCES,
  },
  {
    id: 'harbor-bakery',
    name: 'Harbor Bakery',
    drawScene: drawHarborBakeryScene,
    differences: HARBOR_BAKERY_DIFFERENCES,
  },
];

export const DIFFICULTY_LEVELS = {
  story: {
    id: 'story',
    name: 'Story',
    tiers: ['story'],
    timeLimitSeconds: 0,
    blurb: 'Seven differences, no failing clock.',
  },
  classic: {
    id: 'classic',
    name: 'Classic',
    tiers: ['story', 'classic'],
    timeLimitSeconds: 240,
    blurb: 'Ten differences in four minutes.',
  },
  expert: {
    id: 'expert',
    name: 'Expert',
    tiers: ['story', 'classic', 'expert'],
    timeLimitSeconds: 180,
    blurb: 'All twelve differences in three minutes.',
  },
};

export function differencesForLevel(scene, levelId) {
  const level = DIFFICULTY_LEVELS[levelId];
  return scene.differences.filter((difference) => level.tiers.includes(difference.tier));
}

export function changedIdsForLevel(scene, levelId) {
  return new Set(differencesForLevel(scene, levelId).map((difference) => difference.id));
}
