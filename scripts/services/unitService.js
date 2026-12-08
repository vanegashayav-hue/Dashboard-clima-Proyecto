import { UNIT_KEY, DEFAULT_UNIT, UNITS } from '../config.js';
import { readJSON, writeJSON } from '../utils/storage.js';

export function getUnit() {
  const unit = readJSON(UNIT_KEY, DEFAULT_UNIT);
  // Si el valor guardado no es una unidad conocida, se usa la de por defecto
  return Object.hasOwn(UNITS, unit) ? unit : DEFAULT_UNIT;
}

export function setUnit(unit) {
  if (Object.hasOwn(UNITS, unit)) {
    writeJSON(UNIT_KEY, unit);
  }
}