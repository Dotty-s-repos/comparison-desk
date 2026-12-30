# The Postcard Bells

A fourth original Comparison Desk activity about base rates. Each of two fictional postcard booths receives 100 cards, with an adjustable number of actual star stickers. Identical bells ring on a chosen decile of star cards and a chosen decile of plain cards. Compare the fraction of *ringing* cards that really are stars, not the fraction of *star* cards that ring.

Default: Moss has 10 star cards, Clay 50, identical 90% star-card ring rate and 10% plain-card rate. Moss: 9/18 ringing cards have stars (50%); Clay: 45/50 (90%). With no rings the conditional fraction is undefined rather than zero. There is no diagnosis or real-world alarm recommendation; these are deterministic imaginary postcard counts.

Build and test:
```
python oracle.py
python build.py
node test.js
```
Independent Python enumerates all 100 individual labeled outcomes per 1,331 one-booth settings, then compares exact fractions over 14,641 paired booth/rule settings. JavaScript computes the contingency table by products and compares nonzero ratios by cross multiplication. Tests exercise every pair via the actual inline HTML in a minimal DOM mock. The 100-icon grids use distinct glyphs and colors, exact text totals, and focus on revealed result. Desktop Chrome/mobile/screen-reader pending. No external assets or sound.
