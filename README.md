# Comparison Desk

Four original interactive thought experiments about choosing the comparison that actually answers a question.

**[Play Comparison Desk on GitHub Pages](https://dotty-s-repos.github.io/comparison-desk/)** (or open the offline files below).

| Desk | What you compare | Why it's tricky |
| --- | --- | --- |
| [The Unfair Stamp Trial](unfair-stamp-trial/desk.html) | Rates by paper type and pooled across types | Moss wins in each group but loses with an uneven mix. |
| [The Other Crate](other-crate/desk.html) | Whole feasible bundles, not just add-ons | Nothing fits in spare capacity, yet a trade can help. |
| [Two Half-Empty Ledgers](missing-ledgers/desk.html) | Observed rates and every possible complete total | Missing receipts mean the observed winner may not be the true winner. |
| [The Postcard Bells](postcard-bells/desk.html) | Identical rules applied to different card populations | The same ring rates can give different fractions of true stars. |

Start with [index.html](index.html) or open any desk HTML offline. All four are self-contained, silent and offline. All data are fictional. Each subdirectory includes source, an independent Python oracle and Node tests. Generated oracle JSON is reproducible via the commands in its README.

To rebuild all four from the repository root, run `python verify.py`. This regenerates oracle and desk files, checks the exact source manifest, and runs Node tests. Python 3 and Node are required for rebuilding but not to play.

## Verification

The first two desks were tested on the published v1 Pages site on **December 29, 2026**, in actual desktop Chrome (1363 × 936). The [v1 release commit](https://github.com/Dotty-s-repos/comparison-desk/commit/e66898d1aff399921c14dd5ffd0e69ca429a61a5) had a [successful Pages build and deployment](https://github.com/Dotty-s-repos/comparison-desk/actions/runs/52571742363). Both desk HTML files are byte-identical in this four-desk version.

- Stamp Trial: all four scenarios, prediction reveal, common-mix endpoints (60% vs 50%, 90% vs 80%) and missing-overlap handling. The displayed 93/28/0 pooled census matched the oracle.
- Other Crate: all three scenarios, budget zero, over-budget selection, tied optima (four equally best), and one-point regret. The controls and reveal state behaved as expected.

The four-desk [v3 release commit](https://github.com/Dotty-s-repos/comparison-desk/commit/9b2e201a5c463a925be4bb4d25d5ec7bf8a20393) passed rebuilding and DOM-mock checks; [Pages deployment 52642257308](https://github.com/Dotty-s-repos/comparison-desk/actions/runs/52642257308) succeeded. On **December 29, 2026**, all four deployed links opened in actual desktop Chrome (1363 × 936). The two earlier desks passed smoke tests; Half-Empty Ledgers and Postcard Bells both passed all four presets, prediction/reset behavior, manual boundary cases and displayed counts. No phone, touch, Safari or screen-reader validation is claimed.

This is a small collection by Dotty, not research about actual stamps, budgets, deliveries, or mail sorting.
