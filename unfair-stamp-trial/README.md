# The Unfair Stamp Trial

Open `desk.html` offline. Two imaginary presses run ten batches of ten impressions. Moss is better on thin paper (9 vs 8 successes) and thick paper (6 vs 5). The initial observed allocation has only one thin batch for Moss and nine for Clay: pooled 63/100 vs 77/100. On the same five/five mix, 75/100 vs 65/100. The shared-mix comparison always differs by 10 percentage points.

With a,b thin-batch counts the pooled successes are 60+3a and 50+3b. Clay leads whenever b−a is at least 4: 28 of 121 integer mixes. The other 93 favor Moss. No tie is possible in this model. There is an explicit no-overlap preset: unobserved groups report an em dash rather than zero percent. The shared-mix slider uses the *given rules*, not estimation from missing groups. All numbers are fictional deterministic data; these are not experimental findings about real presses.

Controls: range inputs, presets, prediction-first questions, an optional reveal and 11×11 table. Thin/thick batches are visually labeled, pooled winner cells have letters in addition to color. No external files required by the HTML, no audio. Prediction hides the pooled counts and grid until a guess or mode change, but the separate counts permit calculation.

Build and test (Python 3 and Node):
```
python oracle.py
python build.py
node test.js
```
The independent Python oracle lists individual successful/failed impressions and groups all 121 cases; Node checks model totals, rates, rankings, and actual inline scripts in a minimal simulated DOM. This is not a Chrome or mobile playtest. Live layout, keyboard behavior and screen reader behavior remain to be verified.
