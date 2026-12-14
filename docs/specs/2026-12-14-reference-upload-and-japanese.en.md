# Reference uploads and Chinese/Japanese segmentation

This change belongs to Audio Quality V1. Users can upload Chinese or Japanese voice references and use Japanese recognition to segment generated speech.

The reference toolbar exposes an Add action. Users can preview an MP3/WAV, select 1–30 seconds, choose its language, enter or transcribe the matching text, and save it as the selected reference. The reference catalog and provenance persist the language. Japanese reference text retains its original characters and punctuation. References saved without a language remain compatible.

More generation settings offers Text language: Auto, Chinese, or Japanese. Reference language does not determine the language of the spoken script. Auto considers the target and following text and selects Japanese when kana occur. Users can explicitly select Japanese for an all-kanji script. The setting persists with voice preferences; candidates retain the resolved language for reanalysis and regeneration.

Japanese segmentation uses the existing multilingual Whisper model in Japanese mode, word timestamps, and acoustic boundary checks. It does not apply Chinese character simplification or pinyin matching. The short-speech window still skips silent segments to read following speech and adds continuation clauses in the selected language when needed. Chinese continuation behavior is unchanged; old candidates reproduce their original padding when reanalyzed.

Normal and forced segmentation are separate paths. Chinese retains the existing CTC alignment model. When Japanese has no safe quiet cut, forced segmentation transcribes the complete original again and locates a whole-word boundary from matching text on both sides and their timestamps. Within that gap it finds a low-energy window and nearby zero crossing; adjacent words use their shared join. This avoids blindly taking a midpoint that can precede the actual word tail. Source PCM is unchanged and the server independently recomputes the selection and energy. The result records the distinct `asr_word_forced` method, without claiming CTC alignment or content approval. If no reliable whole-word join exists, the original remains available; the system does not invent an intra-word cut. Results enter the existing automatic force-split flow as new candidates for users to audition and adopt. Originals are preserved and adoption is never automatic.

See the [development record](../records/2026-12-14-reference-upload-and-japanese.md) for verification and deployment status.
