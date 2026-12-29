# The Other Crate

Open desk.html offline. This fictional pond theater has six props with integer token costs and additive "stage points". Select a subset, set the budget, and predict before revealing the best distinct feasible alternative(s). The best alternative is a whole feasible bundle other than your current selection, not merely the highest-scoring unchosen item. The independent “best extra single prop” column only considers additions compatible with remaining budget. A tied alternative has no gap to the optimum. Over-budget selections do not have a meaningful regret value, and at capacity zero the empty selection has no distinct alternative.

At 10 tokens, four 15-point crates tie (two six-token star props × two four-token prop sets). Moon lantern + wind ribbon costs nine and scores 14; no additional prop fits, yet swapping to a best crate gains one point. At cap zero an empty crate is the sole feasible plan. Values are imaginary and additive; this is not a recommendation for real budgeting. The small model compares every possible bundle, with exact independent Python combinations for every cap 0–25 and 64 selections.

Build/test: `python oracle.py && python build.py && node test.js`. Test suite compares 1,664 cases and exercises the actual bundled inline scripts in a minimal simulated DOM. No external assets or audio; desktop Chrome/mobile/screen reader not verified.
