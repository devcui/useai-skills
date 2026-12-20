# jp-harmony-advanced Reference Tables
Complete lookup tables used together with GUIDE.md. Default Key=C (minor examples in C Minor).
## 1. Secondary Dominant Full Table
### Major (Key=C)
| Target chord (temporary T) | Degrees | Sec.D degrees | Key=C |
|---|---|---|---|
| Dm(7) | IIm | **VI7** | A7 |
| Em(7) | IIIm | **VII7** | B7 |
| F(△7) | IV | **I7** | C7 |
| G(7) | V | **II7** (double dominant) | D7 |
| Am(7) | VIm | **III7** | E7 |
| C | I | V7 (the ordinary primary dominant) | G7 |
| Bm7(♭5) | VIIm(♭5) | —— (a diminished chord can't be I, so no Sec.D) | —— |
### Minor (Key=C harmonic minor)
| Target chord | Degrees | Sec.D degrees | Key=Cm |
|---|---|---|---|
| Cm | Im | V7 (ordinary dominant 7th) | G7 |
| Fm | IVm | **I7** | C7 |
| G | V | **II7** | D7 |
| A♭ | ♭VI | **♭III7** | E♭7 |
| Dm(♭5)／Bm(♭5)／E♭aug | IIm(♭5)／VIIm(♭5)／♭IIIaug | —— (diminished/augmented chords can't be I) | —— |
## 2. Two-Five Chain Full Table (Key=C)
Prefix each link of the Sec.D chain with its corresponding IIm7 (minor-chord target → use m7(♭5)):
| Dominant 7th | Destination | Corresponding "two" | Two-five pair |
|---|---|---|---|
| E7 (III7) | Am (minor) | Bm7(♭5) | `Bm7(b5) → E7 → Am` |
| A7 (VI7) | Dm (minor) | Em7(♭5) | `Em7(b5) → A7 → Dm` |
| D7 (II7) | G (major) | Am7 | `Am7 → D7 → G` |
| G7 (V7) | C (major) | Dm7 | `Dm7 → G7 → C` |
| C7 (I7) | F (major) | Gm7 | `Gm7 → C7 → F` |
| B7 (VII7) | Em (minor) | F♯m7(♭5) | `F#m7(b5) → B7 → Em` |
Full chain example:
`C Bm7(b5) E7 Em7(b5) A7 Am7 D7 Dm7 G7 C`
＝`I VIIm7(b5) III7 IIIm7(b5) VI7 VIm7 II7 IIm7 V7 I`
Field rule: either m7 or m7(♭5) works for the II, and triads work too — distinguishing by the target's major/minor quality is the standard approach, but the ear comes first.
## 3. Ura-Code (Tritone Substitution) Correspondence Table (Twelve Dominant 7ths ⇄ Their Ura)
Chords directly opposite on the circle of fifths are each other's front (omote) and back (ura) — a mutual pairing, each being the other's ura:
| Omote | Ura | | Omote | Ura |
|---|---|---|---|---|
| G7 | D♭7 | | D7 | A♭7 |
| C7 | G♭7(F♯7) | | A7 | E♭7 |
| F7 | B7 | | E7 | B♭7 |
Two ways to remember: (1) a diminished 5th (= augmented 4th) above the original dominant's root; (2) the dominant 7th a **half step above** the root of the target T chord.
Principle: both share the same (tritone) (G7's B–F = D♭7's F–C♭, with the 3rd and 7th swapped).
Remedy: if the ura substitution doesn't quite fit → change it to a ♭5 chord (D♭7(♭5)).
## 4. Subdominant Minor (S.M) and Its Substitutes — Full Table (Key=C)
| Chord | Degrees | Notes |
|---|---|---|
| Fm / Fm7 / Fm6 | IVm(7/6) | S.M proper (frequently with added 6th) |
| Dm7(♭5) | IIm7(♭5) | S.M proper (minorized IIm; A♭ is its ♭5) |
| A♭△7 | ♭VI△7 | Substitute (A♭ as the root) |
| B♭7 | ♭VII7 | Substitute (A♭ as the 7th; the 7th is sometimes omitted) |
| D♭△7 | ♭II△7 | Substitute (A♭ as the 5th) |
Common trait: all contain the minor characteristic tone **A♭ (♭6̂)** and all share SD-family function.
Staple progressions: `F → Fm6 → C` (IV→IVm6→I); `F → A♭△7 → B♭ → C` (IV→♭VI△7→♭VII→I).
## 5. Representative Non-Diatonic Substitutes (Key=C)
| Function | Original chord | Substitute | Key=C |
|---|---|---|---|
| T | I | ♯IVm7(♭5) | F♯m7(♭5) |
| SD | IV | IV7 / VII7 / ♯IVm7(♭5) / ♭VII△7 | F7 / B7 / F♯m7(♭5) / B♭△7 |
| D | V7 | ♭II7 (= ura-code) | D♭7 |
## 6. Tension Note Full Table
### The 7 tension notes
| Family | Tension | Interval from the root |
|---|---|---|
| 9th | ♭9 / ♮9 / ♯9 | Octave + minor 2nd / major 2nd / augmented 2nd |
| 11th | ♮11 / ♯11 | Octave + perfect 4th / augmented 4th |
| 13th | ♭13 / ♮13 | Octave + minor 6th / major 6th |
### Available tensions by chord type
| Chord type | Common tensions | Notes |
|---|---|---|
| △7 | 9, ♯11, 13 | Use ♮9 for the 9 |
| m7 | 9, 11, 13 | Use ♮9 for the 9; the 9th on IIIm7 is usually avoided |
| m7(♭5) | 9, 11, ♭13 | The 9th is usually avoided |
| Dominant 7th | ♮9, ♭9, ♯9, ♯11, ♮13, ♭13 | The richest set; when the destination is a minor chord, ♮9 is almost never used |
### Per-progression voicing examples (model answers from the book's exercises)
| Original progression | With tensions added |
|---|---|
| Dm7 → G7 → C△7 | Dm7(9) → G7(13,♭9) → C△7(9) |
| C△7 → E7 → Am7 | C△7(9) → E7(♭13,♭9) → Am7(9) |
| Fm7 → G7 → Cm7 | Fm7(13,9) → G7(♭13,♭9) → Cm7(11,9) |
| Dm7(♭5) → G7 → Cm7 | Dm7(11,♭5) → G7(♭13,♯9) → Cm7(13,9) |
| G7 → C7 → F7 → B♭7 | G7(13,9) → C7(13) → F7(13,9) → B♭7(13) |
| Dm7 → G7 → Em7 → A7 | Dm7(9) → G7(♭9) → Em7 → A7(♭13) |
### 11th rules for the melody
| Chord type | Which 11 to use | Reason |
|---|---|---|
| Minor chords (m7 etc.) | ♮11 | m3 and 11 are a whole step apart — no clash |
| Major chords (△7 etc.) | ♯11 | ♮11 clashes by half step with the 3rd; ♯11 clashes by half step with the 5th → **the 5th is usually omitted** |
## 7. Passing Diminished Full Table (Key=C)
| Direction | dim7 degrees | Progression | Key=C |
|---|---|---|---|
| Ascending | ♯Idim7 | I → ♯Idim7 → IIm7 | C → C♯dim7 → Dm7 |
| Ascending | ♯IIdim7 | IIm7 → ♯IIdim7 → IIIm7 | Dm7 → D♯dim7 → Em7 |
| Ascending | ♯IVdim7 | IV△7 → ♯IVdim7 → V7 | F△7 → F♯dim7 → G7 |
| Ascending | ♯Vdim7 | V7 → ♯Vdim7 → VIm7 | G7 → G♯dim7 → Am7 |
| Descending | ♭IIIdim7 | IIIm7 → ♭IIIdim7 → IIm7 | Em7 → E♭dim7 → Dm7 |
| Descending | ♭VIdim7 | VIm7 → ♭VIdim7 → V7 | Am7 → A♭dim7 → G7 |
## 8. Blues Progressions
### Basic 12 bars (degrees / Key=C)
```
| I7 | I7 (or V7) | I7 | I7 | | C7 | C7(or G7) | C7 | C7 |
| IV7 | IV7 | I7 | I7 | ＝ | F7 | F7 | C7 | C7 |
| V7 | IV7 | I7 | I7 (or V7) | | G7 | F7 | C7 | C7(or G7) |
```
The final line's V7→IV7→I7 is the blues-specific cadence.
### Jazz Blues (subdivided version, Key=C)
```
| C7 (I7) | F7 (IV7) | C7 (I7) | Gm7 C7 (Vm7 I7) |
| F7 (IV7) | F♯dim (♯IVdim)| C7 (I7) | Em7 A7 (IIIm7 VI7) |
| Dm7 (IIm7)| G7 (V7) | C7 A7 (I7 VI7)| Dm7 G7 (IIm7 V7) |
```
Blue notes: ♭3, ♭5, ♭7 (in Key=C: E♭, G♭, B♭). Variants abound, but "one cycle = 12 bars" almost never changes.
## 9. Three Degree-Notation Systems for Inversions (Background for Slash Chords)
| Notation system | How C(onE) / C(onG) are written | Notes |
|---|---|---|
| Japanese (Geidai / arts-university style) | I¹, I² | The number = which inversion; used in Japanese pedagogy |
| European style | I6, I6/4 | Intervals between the bass and upper voices; the international standard |
| Jazz/popular style | I(onIII), I/V | Used in pop practice; inversions are generally not specially marked |
## 10. Cyclic / Reverse-Cyclic Progressions Across Keys (Practice Bed for Slash Chords and Substitutes)
|Key | (cyclic: I→VIm→IIm→V) | (reverse cyclic: IIm→V→I→VIm) |
|---|---|---|
| C Major | C→Am→Dm→G | Dm→G→C→Am |
| F Major | F→Dm→Gm→C | Gm→C→F→Dm |
| G Major | G→Em→Am→D | Am→D→G→Em |
| B♭ Major | B♭→Gm→Cm→F | Cm→F→B♭→Gm |
| D Major | D→Bm→Em→A | Em→A→D→Bm |
