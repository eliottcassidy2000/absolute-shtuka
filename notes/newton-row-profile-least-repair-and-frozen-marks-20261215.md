# Exact repair envelopes for a marked Newton row profile

The [prime-power gap theorem](https://github.com/eliottcassidy2000/math/blob/b9b3d8f63c6b44a928c909268097ea3d70ca57e0/research/absolute_shtuka_newton_row_ideal_prime_power_transport_exact_cut_20261215.md) characterizes when a proposed fixed-row Newton chart works. Here is an exact repair when it does not, including which named tests cannot move. The original [M78287:257–286](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M78287.lean#L257-L286) needs marked low coefficients to obtain its protected rows. Changing the row demands could invalidate that step, so the repair reports the minimum changes instead of assuming the proof can make them.

On a finite monomial lower set D and over a DVR, put C_(α,β)=∞ for incomparable or upward entries, and for α≤β let C be the valuation of the coefficient of y^α in (y−c)^β, coordinatewise. Set C_(α,α)=0. In mixed characteristic in one variable C_(i,j)=(j−i)w(c)+w(p)v_p(binomial(j,i)); a killed coefficient gets ∞. Let d_α≥0 be the named integral valuation demands. Simultaneous preservation under the shift and inverse is exactly d_α≤d_β+C_(α,β).

## Greatest weakening and least strengthening

The exact one-sided envelopes are

    d↓_α = min_β [d_β+C_(α,β)],
    d↑_β = max_α [d_α−C_(α,β)].

They are respectively the greatest admissible profile below d and the least above d. Each can be computed by a DAG pass using only the prime-power edges. A direct coefficient cost is no larger than any composed path cost: the product of binomial coefficients differs from the direct binomial by an integer multinomial coefficient. Conversely decompose each coordinate gap in base p and take pure prime-power steps with repetition given by its digits. The extra multinomial coefficient is a unit, so a direct cost is attained by that path. The intermediate nodes all stay in the lower set, and the argument also works when some direct binomials vanish. Thus shortest paths on the prime-power graph give exactly C. These distance costs satisfy C_(α,γ)≤C_(α,β)+C_(β,γ). Apply this in the two formulas to prove admissibility; every admissible profile below or above d has the corresponding componentwise bound directly from its inequalities. Both envelopes include the diagonal, so their entries stay nonnegative.

## Two-sided edits and frozen labels

For any coordinate intervals of allowed demands [l_i,h_i], a repair exists iff l_i≤h_j+C_(i,j) for all finite edges of the *distance* table, including diagonals. If feasible, applying the weakening envelope to h gives the largest repair. Equivalently the strengthening envelope of l gives the smallest repair. In particular the smallest integer r allowing every demand to change by at most r is

    ceil( max_(i,j) (d_i−d_j−C_(i,j)) / 2 ).

The maximum includes zero on the diagonal. For nonnegative demands taking l_i=max(0,d_i−r) does not change this formula because all costs and upper bounds are nonnegative. If a row is named and may not move, set its interval to a singleton instead. This tests the marked data rather than quietly changing what a row means. For example, for a unit shift on a two-row Newton box the demands (3,0) admit a mixed edit of size two, but a one-sided edit requires three. Freezing both labels makes the same repair impossible. Independent brute minimization checked the balanced formula in 16,875 four-row cases (p=2,3,5; w(p)=1,2,3; shift orders 0,1,2; initial demands up to four).

## Why this does not automatically preserve the source witness

The [marked Young-staircase translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/weighted-elimination-marked-staircase.md) supplies a monic degree certificate, not canonical coefficient division. The [two-row multiplier test](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/row-jet-cutoffs-recover-fittings-blind-colon.md) is an example where moving a protected row past a cutoff gives false membership. The [absolute-shtuka problem card](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/README.md) calls for testing the actual named section, not only rank. Thus the interval criterion is the right next test after the genuine box yields its mandatory protection and its affordable divisibilities. It is not evidence those inequalities are met. The [number-eight archive](https://github.com/eliottcassidy2000/numerology/blob/main/8/README.md) contains unrelated board sizes; the relevant 2-power lowering decomposition here is established by the unit-multinomial calculation, not a shared numeral.
