// ============================================================
//  HORDEBREAK — Background Music Config
// ============================================================
//  Drop your own audio files in a "music" folder next to
//  hordebreak.html, then point each line below at the file.
//  That's it — no other file needs to change.
//
//  IMPORTANT — use RELATIVE paths only, e.g. "music/menu-theme.mp3".
//  Do NOT start a path with "/" (like "/music/theme.mp3"). Absolute
//  paths break once the game is hosted on a platform like CrazyGames,
//  since the game doesn't live at the domain root there. A URL to an
//  externally-hosted file (https://...) also works.
//
//  Formats: mp3, ogg, wav, m4a — anything the browser can play.
//
//  Leave a value as "" (empty string) to skip it. The game will
//  automatically fall back to another track:
//    boss     -> falls back to "game"  if empty
//    gameOver -> falls back to "menu"  if empty
//    victory  -> falls back to "menu"  if empty
// ============================================================
window.MUSIC_CONFIG = {
  // Plays on the main menu / start screen / pause / hub / loadout etc.
  menu: "music/menu-theme.mp3",

  // Plays during normal gameplay.
  game: "music/game-theme.mp3",

  // Plays while a boss is alive on screen. Falls back to "game" if blank.
  boss: "music/boss-theme.mp3",

  // Plays on the GAME OVER / HULL BREACH screen. Falls back to "menu" if blank.
  gameOver: "music/gameover-theme.mp3",

  // Plays on the LEVEL COMPLETE screen. Falls back to "menu" if blank.
  victory: "music/victory-theme.mp3",
};
