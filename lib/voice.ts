/**
 * Picks the voice that reads English prompts aloud: always an American
 * accent, as on the real OPIc. Only US English voices are considered, so a
 * "Natural" British or Australian voice never wins just because it sounds
 * better. Returns null when no US voice is installed (or the list has not
 * loaded yet); callers then set lang "en-US" and let the browser choose.
 */
export function pickAmericanVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const us = voices.filter((v) => /^en[-_]us$/i.test(v.lang) || /united states/i.test(v.name));
  // Most natural-sounding first: Edge/Windows neural voices, then Chrome's
  // and Apple's US voices, then any local US voice.
  return (
    us.find((v) => /(aria|jenny|ava|andrew|emma|brian|guy).*(natural|neural|online)/i.test(v.name)) ??
    us.find((v) => /natural|neural|online/i.test(v.name)) ??
    us.find((v) => /google us english/i.test(v.name)) ??
    us.find((v) => /samantha|ava|allison|susan|zoe|evan|nathan|tom/i.test(v.name)) ??
    us.find((v) => v.localService) ??
    us[0] ??
    null
  );
}
