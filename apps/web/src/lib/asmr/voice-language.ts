/** Infer spoken language from the complete script, never from the reference voice. */
export type VoiceTextLanguage = "zh" | "ja";
export type VoiceTextLanguageOption = "auto" | VoiceTextLanguage;

export function inferVoiceTextLanguage(...texts: string[]): VoiceTextLanguage {
  return /[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(texts.join("").normalize("NFKC")) ? "ja" : "zh";
}

export function resolveVoiceTextLanguage(option: VoiceTextLanguageOption | undefined, ...texts: string[]): VoiceTextLanguage {
  return option && option !== "auto" ? option : inferVoiceTextLanguage(...texts);
}
