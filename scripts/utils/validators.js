import { MIN_SEARCH_LENGTH } from '../config.js';

export function isValidSearch(text) {
  return text.trim().length >= MIN_SEARCH_LENGTH;
}