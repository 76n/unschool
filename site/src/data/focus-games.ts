import type { UiKey } from '~/i18n/ui';

/** Free focus-timer games, served as standalone pages from public/games/{game}/. */
export const FOCUS_GAMES = ['puzzle', 'garden', 'claw'] as const;
export type FocusGame = (typeof FOCUS_GAMES)[number];

/** Each round of focus earns one reward; the length is fixed inside the game. */
export const FOCUS_ROUND_MINUTES: Record<FocusGame, number> = {
  puzzle: 20,
  garden: 15,
  claw: 25,
};

/** The game's own accent, so a card matches what opens inside it. */
export const FOCUS_ACCENT: Record<FocusGame, string> = {
  puzzle: '#ffb48a',
  garden: '#8fd17a',
  claw: '#ff7aa2',
};

/**
 * Tall enough for the game on a phone before it reports its real height, so the
 * frame rarely has to grow and nothing below it jumps.
 */
export const FOCUS_START_HEIGHT: Record<FocusGame, number> = {
  puzzle: 900,
  garden: 900,
  claw: 1800,
};

export function focusNameKey(game: FocusGame): UiKey {
  return `focus.${game}.name` as UiKey;
}

export function focusSummaryKey(game: FocusGame): UiKey {
  return `focus.${game}.summary` as UiKey;
}

export function focusSeoTitleKey(game: FocusGame): UiKey {
  return `focus.${game}.seoTitle` as UiKey;
}

export function focusSeoDescriptionKey(game: FocusGame): UiKey {
  return `focus.${game}.seoDescription` as UiKey;
}

export function focusGameSrc(game: FocusGame, lang: string): string {
  return `/games/${game}/?lang=${lang}&embed=1`;
}
