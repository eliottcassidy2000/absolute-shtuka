# Whole-symbol carry tests over W_n: the residue-rank condition and a first-digit counterexample

The [characteristic-two field theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d7a123a1c9301f74c4550c1a9406520ec6fc280/notes/binary-carry-hamming-optimality-exact-characteristic-boundary-20261215.md) says the named-pivot bound holds for binary inputs even when the pool lives over an extension of F₂. Positive-depth Witt rings are **not** characteristic two; the right sufficient test for whole-symbol noise there is a rank test on the residual rows that still have a visible digit.

## Residual-rank criterion, with a different depth per row

Let the input bits have a decreasing point-mass law on their Boolean cube. A pooled row is a linear form over a DVR with characteristic-two residue field, observed modulo π^n_i (the depth may vary per row). Write a_i for the minimum valuation of its coefficients. Discard rows with a_i≥n_i; divide each other row by its own π^a_i and record its normalized leading row modulo π. A nonzero residue value for that row certifies a nonzero reported whole symbol. If these normalized leading rows have rank s over the residue field, then a bank of s actual named input bits has at least as much mass within any Hamming radius f of zero as the whole pool, simultaneously for every f.

Indeed select s rows with an invertible minor over the residue field. Expand each selected row into binary components in a common F₂-basis (only a finite-dimensional span of coefficients is needed), choosing one component per row. Multilinearity of the minor gives at least one choice with a nonzero binary minor. Each nonzero selected binary output certifies a nonzero original symbol in the corresponding row. Apply the [binary all-radius pivot matching](https://github.com/eliottcassidy2000/math/blob/85bd3b1721d6ad8c53e4b9c140f24ac4e0a8592f/research/witt_carry_antitone_all_fault_thresholds_20261215.md) to that one fixed component matrix. This is a deterministic comparison of noiseless report weights and acceptance radii. It does not say those component calculations preserve the model for already noisy original reads.

In particular an r-row bank with a unit r-minor after removing individual row contents admits the original r-named comparison at every depth. A nonunit Smith factor caused only by a common power within one row need not hurt this argument. A nonunit invariant factor caused by relations *between* primitive rows can hurt it.

## One hidden Witt digit suffices for failure despite exact noiseless recovery

Over Z/2^n with n≥2 take the same three primitive forms as in the [odd-field binary-input test](https://github.com/eliottcassidy2000/math/blob/77967afd37b3a13a9ab811cdaccf1e46e51b40d2/research/witt_carry_odd_pool_binary_input_hamming_threshold_counterexample.md):
```
(y−z, x−y−z, x).
```
Every binary input still has a zero whole-symbol output: either x=0, or y=z, or x=1 and y+z=1. On the uniform cube the radius-two event is therefore certain, versus 7/8 for three named bits. Yet the pooled report is **injective** on the cube. Read x from slot three and y−z from slot one; if y=z then the middle slot distinguishes their sum 0 or 2 exactly when n≥2. All three rows are primitive, but the determinant is 2 up to sign. Its residual rank is two, so the residual theorem did not promise a three-name bound. At depth one the map no longer distinguishes y=z=0 from y=z=1. Adding independent single-coordinate rows gives the same failure at radius r−1 in every larger rank.

Thus “all binary inputs are distinguishable at the displayed Witt depth” cannot replace the specified rank certificate, even for primitive rows and independent fair carries. The row-wise distinction is the same sort of retained-digit issue as the [moving Newton test](https://github.com/eliottcassidy2000/math/blob/bffa35cedf6642089dc587391198da4392948a47/research/witt_fiber_affine_returns_exact_mixed_newton_code_criterion_20261215.md), but the question here is full-symbol failure detection rather than evaluation-code invariance. It does not assert that the released comparison actually offers these pools.
