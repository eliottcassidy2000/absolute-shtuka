# Contact substitution works at every block width, with an exact ordering rule

The [contact substitution product](fermat-split-witt-contact-substitution-product-and-fixed-projection-envelope.md) uses power-of-two blocks to build perfect parity templates. The substitution and the **exact fixed-projection support function** work without the power-of-two restriction. The replacement for a perfect template is simply a largest one-shore code in the chosen width. This also gives an exact rule for ordering unequal widths in a substitution ladder.

Let a base packing in Q_n have m isolated vertices and c contact edges. For any block width t≥2 put `R=2^((n−1)(t−1))`. Let `P_t` be the maximum size of a distance-four code on one parity shore of Q_t, and let `h_t(λ)` be the maximum of N'+λm' for mixed packings in Q_t. Then for λ≥0 the exact maximum over all packings whose block-parity projections lie in the base is
```
R [m P_t(1+λ) + c h_t(λ)].
```
More explicitly, any inner template (N',m') gives the original product `R(mP_t+cN'), R(mP_t+cm')`, whether or not a perfect code exists.

The slicing upper bound is unchanged: for each base contact, each fixed outside key is a mixed t-cube, and for an isolated base point it is one parity shore. There are R keys in each case. For equality, shift the same optimizing template in the active block by the **coordinatewise XOR of all outside blocks**. Add one fixed correction to make that translation even (the outside parity vector is fixed within this base component). Two different outside keys have even nonzero Hamming distance. At distance exactly two they differ in two positions of the same outside block, so their XOR shifts differ by a weight-two word. Their inserted templates cannot share an inside word, since the template itself has no distance-two pair. Larger outside distances cannot create a conflict, and distinct base components lie at distance at least three. This replaces the dyadic syndrome by a literal coordinate vector, with no need for two-power labels. One can also use unequal physical block widths when every active contact block is a largest block, injecting each shorter outside block's coordinate positions into its active coordinates.

## Ordering distinct substitution steps

Normalize by U_d=2^d/d. For an inner width t write `q_t=2P_t/U_t`, and let y_t,z_t be the inner isolated and contact-endpoint fractions. The new recurrence is
```
y_new = q_t y + z y_t,      z_new = z z_t.
```
The factor q_t is the price paid by already-isolated families at a nonperfect width. For any fixed list of inner steps, the final z is independent of order. The order maximizing final y (hence also y+z/2 after deleting remaining partners) is **nonincreasing y_t/(q_t−z_t)**. An adjacent exchange of A,B changes the final isolated total by a nonnegative common multiple of
```
(q_B−z_B)y_A − (q_A−z_A)y_B .
```
This follows by expanding the two steps; all later linear isolated coefficients preserve its sign. The denominators are nonnegative because each parity shore holds at most P_t. If q_t=z_t then y_t=0 and that step commutes with everything.

For the [ten-cube 80-center, 64-mark template](https://github.com/eliottcassidy2000/math/blob/654bd8507f205a930ec3ec32ac93cf9a40c80cfb/research/weil-split-witt-ten-cube-complete-mixed-frontier.md), q=25/32, y=5/8, z=5/32, so the ordering index is 1. The eight-cube 21/19 template has index 19/30. From a saturated base with y=0,z=1, doing 10 then 8 gives isolated fraction 735/1024; doing 8 then 10 gives 515/1024, with the same contact fraction 5/512. The difference is not an artifact of the normalization: the final dimensions coincide. These are exact constructions and fixed-projection bounds, not unrestricted code optima or arithmetic gluing.
