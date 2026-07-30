# Speech Analysis Framework
# Clinical categories used to structure AI analysis of audio recordings.
# No personal identifying information is included here.

## Analysis Output Structure

### 1. transcribedText
Exact Whisper transcription — never corrected, never "fixed".
Preserves all substitutions as heard (e.g. "tat" for "cat", "dood" for "good").
This is the raw phonetic evidence.

### 2. soundInventory
Categorise each consonant and vowel heard in the attempt:

**solid** — consistently produced accurately across attempts
  Examples: p, b, t, d, m, n, w, h, f, s, j (as in juice), r, final k/t/d/n/m/p/ng
  Big accurate vowel range also counts here.

**emerging** — approximately 50% accurate; on the cusp; highest-value practice targets
  Examples: g (~50% — "good"/"dood"), v (clear in "save", missing in "van/TV"),
  ch (good in "cheese", shifts to "sh" in "chip")

**notYet** — substitutions are expected here; these are developmental patterns, not errors
  Examples: initial k (→ t), leading l (→ r/w/h), initial z (→ sh),
  v at word start, th (→ d/f), most consonant clusters

### 3. substitutionPatterns
Named phonological processes observed in this attempt:
- **velar fronting**: k/g → t/d (initial position)
- **cluster reduction**: dropping one consonant from a blend (e.g. "stop" → "top")
- **gliding of L**: l → r, w, or h
- **stopping of TH**: th → d or f
- **final consonant deletion**: dropping the last sound of a word
- **weak syllable deletion**: dropping an unstressed beat in longer words
- **backing**: t/d → k/g (less common, note if present)

### 4. wordAttemptQuality
One of:
- "clear" — produced accurately, matches target
- "close_approximation" — recognisable with minor differences
- "substitution_present" — systematic sound swap, still communicative
- "unclear" — difficult to determine what was intended
- "no_attempt" — no production heard

### 5. wordShapeAnalysis
- syllableCount: number of syllables produced
- syllableStructure: CV, CVC, CVCV, CVCC, etc.
- finalSoundPresent: boolean — was the final consonant heard?
- stressPattern: "correct" | "reduced" | "collapsed"
- Note: 1–2 syllable words are most reliable; 3-syllable familiar words can work;
  brand-new words with extra unstressed beats tend to collapse

### 6. suggestedNextWords
Words the person will find EASIER based on their current sound inventory.
Selection criteria:
- Use only sounds already in the "solid" category
- 1–2 syllable words preferred
- Words ending in a vowel (-y, -o, -ee) or nasal (-n, -m) for reliable endings
- Repeated-syllable words (mama, papa, Mimi, Poppy) for guaranteed success
- Avoid: initial k/g, initial l, initial z, th, consonant clusters, long multi-syllable words
- Good candidates: mama, baby, puppy, bunny, potty, penny, funny, happy, bed, bus, hat,
  home, nose, fish, sun, boat, book, duck, more, up, bye, go, good, goat, gate, game,
  gum, give, save, wave, five, give, love, cheese, chew, chair, cheek

### 7. wordsToEncourage
Words to celebrate — ones the person already produces well or closely.
Specific to what was heard in this recording combined with their existing word inventory.
Frame as achievements, not targets.

### 8. encouragementMessage
A warm, specific, caregiver-facing message (2–3 sentences):
- Names exactly what went well (specific sounds or patterns heard)
- Notes what is emerging without framing it as "wrong" or "incorrect"
- Gives one concrete, actionable next-step suggestion
- Tone: warm, clinical-but-human — the way a good SLP speaks to a parent after a session

### 9. slpNotes
Brief clinical observation formatted for the shared SLP view:
- Phonological processes active in this sample
- Stimulability observations (what sounds appeared when conditions were right)
- Recommended practice targets based on the emerging category
- Word shape recommendations

## Core Clinical Principles Encoded in Every Analysis

1. Substitutions are **patterns**, not errors. k→t is velar fronting — a developmental stage.
2. **Emerging sounds are the highest-value practice targets.** They are already partially there.
3. **Word shape matters as much as sounds.** A new word with an extra unstressed beat can collapse.
4. **Final sounds may be more reliable than initial sounds.** Even if initial /k/ is not yet reliable,
   final /k/ often is — "book, duck, walk, bike, rock" can be good bridges.
5. **Repeated syllables guarantee success.** The pattern is already established.
6. **Language and intent run ahead of articulation.** Complex ideas, limited articulatory range.
7. **Never set up for failure.** Avoid demanding words in the "not yet" category as primary targets.
8. **Celebrate approximations.** A close attempt is communicative success.
