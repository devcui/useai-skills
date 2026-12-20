# Sound Recreations of Landmark Albums Across 17 Genres - Full Parameter Reference
> Source: Kosuke Nakamura, "DTM" (Rittor Music). The book uses the author's own recorded material plus plugins to recreate the mixing techniques of 17 representative genres from the 1960s onward. This file preserves every plugin name and parameter, for deep-dive lookups from the GUIDE.md quick-reference table.
---
## PART 1　Beatles / Motown (60's)
**Sound essence**: 60s lo-fi wasn't poor equipment — it was distortion deliberately crafted for "radio impact." Distortion produces harmonics → raises perceived loudness and punch. Motown's vocal distortion came from overdriven mic preamps; the Beatles' signature sound from "Revolver" (1966) onward came from engineer Geoff Emerick bringing in ALTEC compressors + preamps pushed into the red.
**Kick**: compression Attack 4ms / Release 2s (fairly long).
**Snare**: close mic with a 3-5kHz EQ boost for a "big snare-wires" grain; compression Attack 0.2ms / Release 0.8ms.
**Percussion summing**: after mixing the percussion to mono, compress the whole kit again at Attack 0.2ms / Release 0.8ms, about 2dB GR → they "huddle together." Plugin: WAVES PuigChild 660, TIME CONSTANT set to "2" (= fixed Attack 0.2ms / Release 0.8ms position).
**Bass**: Attack/Release both about 50ms (imitating ALTEC's slow attack); to recreate the hardware trait of "only the attack distorts": **insert a distortion effect after the compressor**. Plugin: WAVES Renaissance Compressor (Attack 50.0 / Release 50.0 / Threshold −23.7 / Ratio 4.01 / Gain 0.0) + distortion after.
**Vocals**: compression Attack 4ms / Release 2s, about 5dB GR — initial breaths and sibilants escaping the compression is exactly the "flavor." ADT (Artificial Double Tracking): WAVES Reel ADT; or a plain Delay around 35ms with automation wobbling the delay time, Feedback OFF.
**Ping-pong recording recreation**: build submix buses of like instruments (rhythm section / top parts / accompaniment), bounce down layer by layer, passing each bounce through compression → high-density sound. Master bus: WAVES PuigChild 670, TIME CONSTANT "1" (= Attack 2ms / Release 0.3s), compressing lightly.
---
## PART 2　Wall of Sound — Phil Spector, Beach Boys (60's)
**Sound essence**: a 20-plus-piece band crammed into a roughly 42㎡ room, multiple players per part (4 people on 1 guitar part, 2 pianos, 2 electric basses + 1 upright), every mic picking up massive bleed (kaburi) → the thick, dreamlike sound.
**Drums**: think in terms of only 2 mics — Overhead + Kick. Make a blend track of "Overhead + close Snare" and hang a deep Echo Chamber-type reverb on that track via Send & Return (adding deep reverb directly to a normal kit makes the cymbals bloat and turn harsh). Plugin: UNIVERSAL AUDIO UAD Hitsville Reverb Chambers. **Keep the Kick volume small** for more period atmosphere.
**Bass doubling feel**: UAD EP-34 Tape Echo, Echo Delay 195ms, Send & Return; same for piano and horn section.
**Guitar**: clean DI directness + an ultra-short delay around Delay Time 10ms for thickening by doubling. Plugin: SOUNDTOYS EchoBoy, Delay Time 10.0ms; **blend in only a tiny bit of the delayed signal** (too much yields a "metallic shimmer").
**Bleed recreation**: set up 4 reverb buses, each with a fairly small Room Reverb — **all the same size, but with ER (early reflections) and Reverb Time each slightly different**; send the same track to all 4 simultaneously → recreates different responses of the same space. Do the same for the rhythm section and the top parts.
**Vocals**: a thin Echo Chamber-type reverb, blended into the backing.
---
## PART 3　The Eddie Kramer Sound — Jimi Hendrix, Led Zeppelin (60's)
**Sound essence**: close mics + a distant stereo ambience pair capturing "the whole room's sound"; the ambience is compressed and blended into the close tracks → punch and space coexist. "Exaggerating, in the recording, the sound heard in the actual space."
**Drum ambience-track compression (Zeppelin style)**: Attack 5ms / Release 100ms / Ratio 2:1, 3-5dB GR. Plugin: WAVES Kramer PIE Compressor (Attack fixed; Release = DECAY TIME 100ms).
**"Moby Dick"-style violent ambience**: whole kit at Attack 0ms / Release 100ms / Ratio ∞:1, 10-20dB GR.
**Snare clarity (Hendrix style)**: EQ boost of about 5dB around 1kHz (the high-frequency character of the AKG C 60 pencil condenser used at the time). Plugin: WAVES Kramer HLS Channel (HELIOS console model); for fiercer songs, boost 2-3dB around 3.5kHz instead. Note: 1kHz easily clashes with vocals.
**Guitar thickness and force**: keep the lows intact (Zeppelin/Hendrix center on the guitar). Distant-miked recording lacks proximity effect → **boost about 3dB around 120Hz** for thickness; solid forward mid-highs: **boost 2.8kHz by 3-5dB** (Kramer HLS Channel). If you only have a close track: same EQ, then a thin reverb with low ER level (Send & Return), the reverb high-passed below 60Hz.
**Real-time Pan/effect automation**: move Pan live during the mix to shift placement ("If 6 Was 9" solo); raise the drum reverb before the interlude to stage a "sudden change of world" ("Whole Lotta Love").
---
## PART 4　US Psychedelia — The Doors, Love (60's)
**Sound essence**: America had multitrack tape machines (8/16-track) before Britain → effects applied individually at mix stage → a "well-separated sound."
**Console-distorted guitar**: The Doors style — record clean, then distort at mix time with an **analog-console-modeling plugin**: raise the preamp Gain while lowering the fader by the same amount → preamp saturation. Plugin: PLUGIN ALLIANCE Lindell Audio 80 Series (NEVE preamp model); chain several units for fiercer distortion; lacking that, blend in a whisper of fuzz.
**"Wobbling" reverb (Farkle)**: tape sim (Wow & Flutter turned up) → reverb; the effect-chain order is the key. Plugin: WAVES Kramer Master Tape on the effect bus with WOW & FLUTTER set quite high, reverb inserted after it. Applied thinly on drums and keys as a hidden flavor.
**MOOG-filtered vocal ("Strange Days" title track)**:
1. Peaking EQ: narrow Q, boost 30-40dB at 2.5kHz (if one EQ isn't enough, chain 2; WAVES Renaissance Equalizer example: 2538Hz, Gain +18, Q 6.50);
2. Low-pass filter cutting everything above 2.5kHz;
3. Then Delay 167ms (imitating the delay time of a 15ips tape machine).
---
## PART 5　Soft Rock — Simon & Garfunkel, Millennium (60's)
**Sound essence**: the highs are filled not with distortion harmonics but with vocal-harmony parts — very clean. The core is depth control.
**Chorus depth**: lead-vocal reverb thin, chorus reverb deep + EQ shaving the chorus's highs (far = more reverb + fewer highs). Plugins: ARTURIA REV Plate-140 (EMT 140 model), Reverb Time at a longish ~3.5s; FABFILTER Pro-Q 3 High Shelf cut on the chorus.
**Guitar**: the opposite of folk rock — **cut 200Hz (body resonance) and 500-700Hz (thickness)**, shaping a high-centered tone (Pro-Q 3). The high-frequency "mist" left by the chorus's deep reverb gets filled precisely by the guitar's highs → the whole actually turns hi-fi.
**Drums without hard outlines**: cut around the 1kHz of the Kick beater (a wide bell dip); never boost the Snare hard around 5kHz — if it sounds flashy, attenuate. **When the Kick is inaudible: don't raise the Kick — cut everything below 100Hz on the other instruments instead.**
---
## PART 6　Bob Marley's Reggae (70's)
**Sound essence**: basic tracks recorded on 8-track in Jamaica → overdubbed and mixed in London; tape speed raised during overdubs → overall pitch rises, "the bass encamped beneath drums whose pitch has gone up" (prefiguring Drum'n'Bass structure).
**Speed/pitch-raised drums**: raise the drum track's tempo and pitch by **3-7% (about 50-100 cents)**. Plugin: AVID Pro Tools Pitch II (RATIO 106.00% = +6%); for MIDI drums, PITCH +2 overall in the sampler after the part is done.
**Bass**: **boost about 10dB at 50-60Hz** while cutting the sub-junk around 5Hz; if the lows blur, boost a slightly higher band like 100Hz instead. Plugin: WAVES Eddie Kramer HLS Channel (modeling the HELIOS 24-in/8-out custom console Bob Marley actually used), about +10dB at 60Hz. DI bass through an amp sim with light distortion + high cut gets closer.
**Volume balance**: reggae bass is far louder than in rock/pop — **whole drum kit about 5dB below usual, bass raised about 5dB**.
**Wah**: thin wah on guitar/keys (the feel of a pedal held half-way down). Plugin: IK MULTIMEDIA Amplitube 5's built-in Wah 47, chain DI → Wah → amp sim; or a band-pass filter with Cutoff automated along the phrase.
---
## PART 7　Dub — The Upsetters, Augustus Pablo (70's)
**Sound essence**: "engineer's music" — effects applied only at the one spot you want highlighted, send knobs turned constantly mid-song, playing the console like an instrument. Effects should be heard "blatantly."
**Fader drops / live EQ moves**: cut out (sudden drop to just 1-2 parts) then slowly restore; **don't pencil in the automation — record real hand moves on faders/knobs** (write mode + MIDI controller). FabFilter Pro-Q 3 on the guitar, sweeping a mid-high node live.
**Dotted delays reshaping the rhythm**: dotted-quarter/dotted-eighth delays on Snare and Hi-Hat; it's fine for the effect to blatantly overwhelm the dry sound. **Analog-delay pitch trick**: with Feedback long, turn the Delay Time — lengthening → pitch drops, shortening → rises, giving "pew——" machine-gun glides. Plugin: NOMAD FACTORY Blue Tubes Oilcan Echo TLE2S-3, turning the ECHO-DELAY knob with the song.
**One-shot deep-reverb snare**: push up the reverb send on just a single snare hit. The "splash" of spring reverb is the tastiest: ARTURIA REV SPRING-636 (often on the snare entering on beat 4). Phaser/flanger inserted on the snare track and enabled for just one hit is another common trick.
---
## PART 8　Pink Floyd's Progressive Rock (70's)
**Sound essence**: dry/wet contrast creates depth ("The Dark Side of the Moon" reportedly used a single EMT plate); concrete sounds (cash registers, coins) cut-and-taped into loops. Engineer Alan Parsons, EMI TG12345 MK.IV console.
**Texture**: WAVES EMI TG12345 Channel Strip — when material is too clean, raise the DRIVE knob for a little saturation.
**Panorama (orchestral style)**: **drums confined to 10-to-2 o'clock**, other instruments panned wide. Real example values: E.GTR1 pan=54(L), E.GTR2 pan=80(R), Drums stereo 20/20, Bass pan=1 nearly center. **Kick and Snare about 3dB lower than on the contemporaneous Stevie Wonder "Innervisions"** — the drums are surprisingly quiet, but the guitars are loud.
**Harmony frequency-shift modulation ("Time")**: Valhalla DSP ValhallaFreqEcho: **Shift = −5.54Hz**, Mix 50%, Delay 0.01ms, Feedback 0.70%, Low Cut 50Hz, High Cut 7030Hz — a peculiar shimmer with everything shifted down 5.54Hz.
**Guitar Uni-Vibe ("Breathe")**: AVID Vibe Phaser (MIX 100%), RATE changed live via automation; or a LESLIE sim + speed automation.
---
## PART 9　New Soul — Stevie Wonder, Marvin Gaye (70's)
**Sound essence**: drums kept small, jazz-like airiness, with dry DI/close-mic signals (bass, guitar, electric piano) blended into the gaps — softness and outline coexisting.
**Drums**: extremely few tracks (mono, 1-3 tracks), with a close Snare condenser (NEUMANN U 67) blended into the mono track. Distance is created with a **long-decay plate reverb**, in the mindset of "softening the tone" rather than "adding reverb." **Style yardstick: Stevie Wonder style = reverb amount kept where the tonal change is barely audible; Marvin Gaye style = applied until the sound is veiled in mist and turns soft**. For dynamic-mic drums, first EQ with PLUGIN ALLIANCE Lindell Audio 80 Series, **boosting 3dB at 16kHz** to mimic a condenser; reverb via UAD EMT 140 Classic Plate Reverberator.
**Slightly distorted Bass**: at the same volume as the whole kit (each genre makes its priority instrument bigger). A slow-attack tube compressor (ALTEC 436C type) lets the attack distort faintly — audible soloed, inaudible in the ensemble. Plugin: PLUGIN ALLIANCE Neold U17 (clipping + compression in one); or distortion stage + compressor in series.
**2mix structure**: harmonies and strings reverbed quite deep (send −30dB to an EMT 140 Bus) covering the background + dry bass/guitar/keys floating in relief on top = soft yet sharply outlined.
---
## PART 10　Funk — James Brown, Parliament (70's)
**The Bootsy bass tone = Fuzz + envelope filter**: use Fuzz, not Distortion, for the dirt; **restrain the distortion amount and emphasize the attack** for a percussive sound (excess distortion lengthens sustain and masks the plucking attack). After the Fuzz, a MUSITRONICS Mu-Tron III envelope filter: **low-pass filter mode** to keep the lows, Resonance slightly raised so the "meow" is more pronounced. **Connection order: Fuzz → Wah (filter) works better.** Plugins: IK MULTIMEDIA Amplitube 5's Fuzz Age (DALLAS-ARBITER Fuzz Face) + Mu-Tron III.
**Slap bass**: **Ratio 8:1 or higher, shortest Attack (0.01ms), Release about 50ms** (WAVES C1 example: Ratio 7.95:1, Threshold −15.0, Makeup 5.0); deepen GR until the phrase is clear — the Reduction meter swings 5-10dB on the "smack" moments.
**Tightened drum transients**: SPL Transient Designer, **SUSTAIN turned slightly left** (shortening sustain) → funk-style dry tightness, like muted percussion.
---
## PART 11　The Martin Hannett Sound — Joy Division, A Certain Ratio (80's)
**Sound essence**: a "two-stage" tone: first strip the recorded tails to stand the beat up (Gate), then artificially attach manufactured tails (digital reverb / delay / pitch shift).
**Gate to tighten the beat**: WAVES C1 "Compressor/Expander" mode: **Type=Gate, Floor=−Inf, Gate Open=−20.8dB, Gate Close=−25.9dB, Attack=2.00ms, Release=30ms, Hold=0.01**. Watch for bleed: with heavy Hi-Hat bleed in the snare mic, a loud Hi-Hat may falsely open the gate.
**Snare-reverb key = Pre-Delay**: "Disorder" style — a tight dry sound in the center + a longish-Pre-Delay reverb on the right channel. **Pre-Delay set to about 10-20ms**. Plugin: UAD AMS RMX16 Expanded Digital Reverb; adding UAD Studio D Chorus or similar modulation on the snare or the reverb gets even closer.
**Pitch-shifted snare (EVENTIDE H949 Harmonizer style)**: on "She's Lost Control" the snare is raised several steps overall; the "delay + pitch shift" combo: a few ms of delay + a shift offset by a few cents, used via Send & Return. Insert version: WAVES Doubler or SOUNDTOYS Crystallizer (example: PITCH −6 cents, SPLICE 31.3ms, DELAY 8.9ms).
---
## PART 12　Gated Reverb — Peter Gabriel, The Power Station (80's)
**Origin**: during the recording of "Peter Gabriel III (Melt)" (1980), the drum room's talkback mic (with compression + Gate on it) accidentally captured the drums — the over-compressed/gated room sound is the origin of Gated Reverb (Steve Lillywhite × Hugh Padgham).
**Basic flow**: close-miked snare → tightened with a Gate → gaps filled with digital reverb → the reverb cut off again with a Gate.
**Reverb**: UAD Lexicon 224 or another digital reverb. **Parameter trick: lower the Density (reverb density) a little** for more period atmosphere; for "reverb on, yet the sound stays forward": **turn off the Reverb Tail, keep only the Early Reflections**.
**Gated Reverb method (1) (Key-In sidechain)**: send the snare to a reverb track, insert a Gate after the reverb, and **feed the dry snare into the Gate's Key-In to trigger it open and shut**. WAVES C1 example: sidechain source Bus 10, Gate Open=−25.8, Gate Close=−31.7, Attack=0.15ms, Release=63ms, **Hold=257.63ms**. **The tail length is set by Hold** — turn Hold while the song plays and stop where it sounds cool.
**Gated Reverb method (2) (compressed ambience mic)**: a **fast-Attack / slow-Release** compressor on the ambience mic lifts the air to serve as reverb. WAVES CLA-76 (1176-style; note its knobs get faster toward the right): **Attack fastest (fully right) / Release slowest (fully left)**.
**Recording note**: close-mic the cymbals and treat them separately from the snare, or the snare Gate can't remove the tails in the Overheads.
---
## PART 13　Steely Dan (80's)
**Sound essence**: engineer Roger Nichols's home-built sampler "Wendel" (12bit/100kHz); what seems like the pinnacle of live recording actually has hit-placement precision near Techno/Hip-Hop levels.
**Realistic sampled drum programming**: up to 16 different sounds for the Hi-Hat alone; study the drummer's habits and set each piece's offset from the grid (1st Kick slightly early, 3rd slightly late, etc.).
**Drum Replacement**: use the real performance as trigger and replace with samples — samples have no bleed, so pitch correction won't drag in the bled-through Hi-Hat. Plugins: AVID SoundReplacer, SPL DrumXchanger.
**Two compressors in series**: the Nichols principle — **GR on a single source must not exceed 3dB**; when more is needed, **2 compressors doing 3dB each** (far more natural than 6dB from one). Division of labor: **unit 1 with slow Attack** for natural texture; **unit 2 dedicated to the attack transients the first missed**. More "musical" than a Maximizer. Example: WAVES CLA-2A (optical) + CLA-76 (FET) in series.
---
## PART 14　Heavy Metal — Metallica, Def Leppard (80's-90's)
**Distortion types**: Hard Rock = coarse, thick mids (amp distortion/Overdrive); Heavy Metal = **fine-grained, wide-frequency-range Distortion**. **Distortion-grain fineness: adjust with EQ boost/cut above 10kHz** (SOFTUBE Trident A-Range, high bands at 8/10/12/15kHz).
**Noise gate**: **Noise Gate before the Distortion** to remove the continuous "hiss"; or just trim the silent regions in the DAW. WAVES C1 Gate example: Gate Open≈−46.2dB, Gate Close≈−50.2dB, Attack=2.00ms, Release=100ms, Hold=0.01. Too high a Threshold gates the guitar itself.
**V-shaped (don-shari —, scooped-mid V-shaped EQ) guitar = deliberate phase misalignment**: a high-rich close-mic track × a 45°-angle low-rich track (or an amp sim shaping the low tone), with a sample delay on one track or its region dragged to offset the phase → **phase cancellation lands in the mids**, more transparent than EQ. Plugin combo: Logic Amp Designer (lows) + IK Amplitube 5 (highs). EQ alternative: WAVES Renaissance Equalizer, **gentle cut at 423Hz + narrow-Q boost of about +6dB at 1kHz** (Q≈6.42); if that's too showy, use WAVES Aphex Vintage Aural Exciter to add mid-high harmonics instead.
**Kick beater snap**: **boldly cut the 200-500Hz mud + boost 1-2kHz** for the "smack" of the beater, slotting into the pocket carved out of the guitars' scooped mids; if that's not enough, add overtones with an Exciter.
**Mixing order**: **set the guitar tone first → add drums → blend the bass in as "reinforcement of the drums"** (setting the bass first makes the guitar hard to shape).
---
## PART 15　Shoegaze — My Bloody Valentine, Ride (90's)
**Sound essence**: 90s psychedelia woven from roaring distorted guitars + digital reverb (the YAMAHA SPX90 "REVERSE GATE" preset). Engineer Alan Moulder.
**Reverse reverb**: WAVES Renaissance Reverb, type set to **Reverse** (example: Size=99.4, Diffusion=89.1, Decay=3.30s, Wet/dry=100, **Predelay=−160.0ms** — Predelay accepts negative values, letting you shift when the tail appears without moving the audio). Hardware lineage: **UAD AMS RMX16 presets 9/10 = Reverse, 8/18 = Nonlinear** (can make the reversed sound of the drums on Prince's "KISS"). The key: a tail of fine delays rolling up backwards, "ta-ra-ra-rat," with an audible coarse grain.
**Pitch shifter**: Whammy-style emulations (Amplitube 5's Wharmonator, Guitar Rig's built-in; Detune mode also thickens) for pitch wobble and harmony — DAW automation can't do it smoothly; use a dedicated effect.
**Tremolo & Pan floatiness**: **Pan hard left and right + Tremolo synced to tempo with a slow cycle of a quarter note to one bar** (reference: Ride "Seagull"). Plugin: SOUNDTOYS PanMan (Modulation Source=LFO, Rate sets the cycle); many tremolo plugins' "Rhodes" presets are the same family.
**Overall policy**: guitars fill the entire space; the rhythm section stays tight without emphasized sustain; **vocals half-buried in the guitars, never over-separated**.
---
## PART 16　Alternative Rock — Nirvana, Los Lobos (90's)
**Two engineers**: Steve Albini (documentary-style, adds as little effect as possible; vocals uncompressed, controlled by near/far dual mics and faders); Tchad Blake (added distortion and excessive compression for characterful tones — the focus of this chapter).
**Guitar hammered with pedal distortion**: TECH 21 SansAmp (Tchad's staple) — **turn DRIVE until it sounds cool to you**; "I'm not mixing, I'm performing!" — then tidy up afterwards with EQ and compression. Plugin: AVID SansAmp PSA-1. Drum tails dragging after distortion: trim with a light Gate (SOFTUBE Valley People Dyna-mite's Gate mode).
**"Foul-play" compression**: at **GR 15-20dB** the mids bulge, highs roll off, and the lows sound lifted; **extremely short Release produces distortion** — deliberately breaking the rules draws out the compressor's "other face" (Tchad used SPECTRA SONICS 610, SHURE Level-Loc). Choose plugins that "change the sound the moment they're on": SOUNDTOYS Devil-Loc, WAVES Abbey Road RS124 Compressor.
**Compression as reverb (parallel compression)**: deeply compress off-mic material → attacks flattened, room tails float up = an exaggerated space. Overdone inserts lose the "core" → **compressor on a Bus, Send & Return blending back only the needed amount** = Parallel Compression; or a compressor with a Blend knob: EMPIRICAL LABS Arousor (example: IN=6.25dB, Att=31.3ms, Rel=625ms, OUT=11.75dB, BLEND 3.13; Soft Clipping steps: Pinned 14%THD / Toasty 8% / Hot 3% / Warm 0.5%).
---
## PART 17　Post-Rock — Tortoise, toe (90's-00's)
**Sound essence**: in-band engineers who taught themselves recording; devoted to acoustic texture, avoiding digital reverb as much as possible, mics placed somewhat far (all ambience from off-mic placement).
**Wide stereo drum image**: **AB technique** — two cardioid mics set up in parallel, **widely spaced, several meters away** from the kit. DAW recreation: room-type reverb (UAD SoundCity Studios, choosing a "distant mic" setting; sampled/convolution reverbs resist sounding digital) + Stereo Imager: WAVES S1 with raised Width (example 1.71) — **Overheads only; on Kick/Snare it loses the core**.
**Filter-processed top parts / bass**: a Band-pass Filter whose center frequency sweeps in sync with the BPM = a large-scale Auto-Wah (SOUNDTOYS FilterFreak); electric bass through a Low-pass Filter = rounded like a synth bass; a synth plugin with Audio In (using its filter) is even tastier.
**Snare "curio props"**: **snare → Bus → Bit Crusher → Gate** — Bus processing avoids mush, the Gate cuts the distorted sustain, "only the lo-fi'd snare speaks by itself." For the idiosyncratic: INA-GRM GRM Tools (used heavily on Radiohead's "Kid A"; Spectral Transform's Shift can re-pitch any band independently, bands=1024).
---
## Cross-Genre Principles Summary
1. **Period sound is an aesthetic choice**: distortion = harmonics = loudness and punch (optimized for AM radio).
2. **Vintage compressor traits**: no Threshold/Ratio knobs, just Time Constant positions; slow attack letting the transient distort slightly actually tightens things; "distortion placed after the compressor" recreates the vintage texture.
3. **Bounce-down culture = multilayer compression**: submix buses lightly compressed layer after layer = the 60s density.
4. **Depth formula**: far = more reverb + fewer highs → "add reverb + EQ-cut highs" to push back; the lead gets thin reverb and sits forward.
5. **Bleed is not the enemy**: multiple Room Reverbs with slightly differing parameters, sent in parallel = the wall of sound.
6. **Compressed ambience** is the source of spatial punch (two modes of play: light 2:1 up to heavy ∞:1 at 10-20dB).
7. **Every genre makes its priority instrument bigger**: reggae = bass, hip-hop = drums + vocals, metal = guitar, shoegaze = the guitar wall.
8. **Effect-chain-order examples**: tape sim (Wow & Flutter up) → reverb = "wobbling reverb"; narrow-Q huge EQ boost → LPF → Delay 167ms = the MOOG-filtered vocal.
