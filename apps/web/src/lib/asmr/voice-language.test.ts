import { describe, expect, it } from "vitest";
import { inferVoiceTextLanguage, resolveVoiceTextLanguage } from "./voice-language";

describe("spoken script language", () => {
  it("uses kana from the entire script and handles half-width katakana", () => {
    expect(inferVoiceTextLanguage("大丈夫。", "ゆっくり休んでください。")).toBe("ja");
    expect(inferVoiceTextLanguage("ﾃｨｰを飲みます。")).toBe("ja");
    expect(inferVoiceTextLanguage("慢慢放鬆，休息一下。")).toBe("zh");
  });
  it("lets the user resolve kanji-only Japanese without using reference voice metadata", () => {
    expect(resolveVoiceTextLanguage("ja", "大丈夫。")).toBe("ja");
    expect(resolveVoiceTextLanguage("zh", "商品叫カメラ。")).toBe("zh");
    expect(resolveVoiceTextLanguage("auto", "大丈夫。", "休みましょう。")).toBe("ja");
  });
});
