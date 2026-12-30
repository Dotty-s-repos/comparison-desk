# Two Half-Empty Ledgers

A third offline Comparison Desk experiment: two imaginary postcard teams made exactly twelve attempted deliveries each. Known deliveries and failures are recorded, but missing receipts may be either. Compare the observed-only percentages with the sharp bounds on total deliveries. The default Moss advantage (7/8 vs 8/10) does not establish who actually delivered more. Moss could have 7–11 total, Clay 8–10. There is no probabilistic missingness assumption, and cells represent distinct possible total pairs, not equally likely outcomes.

The controls constrain known successes and known failures to at most twelve. Predict certainty (Moss, Clay, always a tie, or depends), then reveal the range, exact count of distinguishable total pairs and one witness for each possible ordering. A no-records preset explicitly shows an undefined observed-only rate rather than 0%. An always-tie outcome requires the two fully known counts to match.

Build and test with Python 3 and Node:
```
python oracle.py
python build.py
node test.js
```
The independent Python oracle creates every missing binary receipt pattern for each group, deduplicates possible totals, and compares all 91 × 91 observed ledger states. JavaScript uses interval bounds and integer total-pair enumeration. The tests exercise every state and prediction in the actual bundled HTML via a minimal DOM mock with range clamping. Desktop Chrome, mobile and screen-reader verification are pending. Original fictional data; no external assets or audio.
