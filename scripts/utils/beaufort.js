import { BEAUFORT_SCALE } from '../config.js';

export function getBeaufort(speedKmh) {
  if (!Number.isFinite(speedKmh) || speedKmh < 0) {
    return null;
  }

  // La escala trabaja con enteros: se redondea antes de buscar el rango
  const rounded = Math.round(speedKmh);
  const level = BEAUFORT_SCALE.findIndex((item) => rounded <= item.max);

  return { level, description: BEAUFORT_SCALE[level].description };
}