# stt-normalize

Normalize speech-to-text (STT/ASR) output for voice AI pipelines.

Real-world IVR and voice-bot transcripts are messy: callers say "oh" for zero, "double five" for 55, sprinkle fillers ("um", "you know"), and speak dates as "the fifth of March". `stt-normalize` turns that into clean, machine-usable values — built from production experience with enterprise voice agents (healthcare appointment lines, IVR phone/ZIP capture).

## Install

```bash
npm install stt-normalize
```

## Usage

```ts
import { normalizePhone, normalizeZip, wordsToDigits, stripFillers, parseSpokenDate } from "stt-normalize";

normalizePhone("my number is nine zero eight eight eight nine nine zero nine eight");
// "9088899098"

normalizeZip("oh seven six three oh");
// "07630"  — "oh" and "naught" handled

wordsToDigits("double five nine", { aggressive: true });
// "559"

stripFillers("um I want to uh cancel my appointment");
// "i want to cancel my appointment"

parseSpokenDate("the fifth of march");
// { month: 3, day: 5 }
```

## Why

STT engines transcribe *sounds*, not *intent*. Downstream systems (schedulers, CRMs, EHR integrations) need digits and dates. This library handles the spoken-language edge cases that break naive parsers:

- Homophones: `oh/o/naught/nought` → `0`, `to/too` → `2`, `for` → `4` (context-aware)
- `double` / `triple` expansion
- Filler and disfluency removal
- Simple spoken-date parsing (`"march fifth"`, `"the fifth of march"`)

## Build & test

```bash
npm run build
node --test tests/
```

## License

MIT
