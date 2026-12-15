# A rational marked pole budget is eventually affine-periodic

The [reduced-denominator slope theorem](./hardy_rational_box_inverse_pole_slope_and_bounded_gaps_20261215.md) gives E_N=λN+O(1) and witnesses in bounded gaps. Over a complete DVR with **finite residue field**, the bounded remainder is in fact eventually periodic. This is a refinement for a rational marked lane, not a statement that the published Lean choice has been put in that form. Its [original shaped ideal](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M79590.lean#L378-L397) and the [higher T-jet calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a7ef065b9a8aeba9e8236139bb8f165c4f14a340/sources/fermat-project11-higher-t-jets-and-maximum-pole-test.md) are upstream of this additional rationality assumption.

Let f(T) be a finite marked vector of rational series regular at 0 over a complete DVR fraction field. Use the reduced common denominator Q(0)=1 and define λ as in the slope theorem. Let E_N be the least nonnegative valuation of a scalar making the coefficients of f through T^(N−1) integral. Then there are effective integers N_0,P>0 such that

    E_(N+P) = E_N + λP,     N≥N_0.

In particular λP is integral and the bounded deficit E_N−λN has an exact repeating schedule. For λ=0 the budget is eventually constant (it is a bounded nondecreasing sequence of integers). The slope formula by itself does not recover the period.

## Proof for λ>0

Work in a finite ramified extension, rescaling its valuation to an integer w. Write a=w(z)>0 for a scalar z of original fractional valuation λ. The polynomial Q(zT) is integral with constant term 1. Multiply f(zT) by π^c, where π is the extended uniformizer and c is an integer large enough that the coefficients b_j of this vector are integral. Set t_j=min_i w(b_(i,j)), including ∞ for a zero vector. The extended pole budget is the maximum of 0 and a j+c−t_j for j<N.

The reduced-denominator bounded-gap proof supplies effective W≥1 and J≥0 such that, eventually, each W consecutive indices contains a t_j≤J (after the fixed integral rescaling used here). Choose K=W+ceil(J/a). For all sufficiently large N there is an index N−W≤j<N giving pole at least a(N−W)+c−J. Any j<N−K has pole strictly below that bound, by t_j≥0. So only the last K indices matter. Within that window, any t_j≥H:=J+a(W−1)+1 falls strictly below the same bound. Consequently the entire maximization is determined by t_j clipped at H.

After the numerator ends, the vector b_j satisfies the fixed recurrence from Q(zT), with integral coefficients. Its last d=deg(Q) vector entries modulo π^H form a finite state, so this recurrence is eventually periodic. There are at most q^(r d H) states if q is the extended residue-field size and r counts vector lanes. This gives a finite upper bound on both waiting time and period after the numerator. A period of the clipped t_j therefore shifts the late window maxima by aP in the extended valuation. Divide by the ramification index to obtain the statement over the original ring. All constants are effective using the reduced polynomial Bézout witness, and one can find the eventual cycle by replay rather than using the loose state count.

## The schedule sees more than the slope

For f(T)=(1−T/p)^(-2) over Q_p, the j-th coefficient is (j+1)/p^j. For N≥2,

    E_N = N−1 − 1_(p divides N).

If p does not divide N the last coefficient gives N−1. If p divides N, the last loses at least one and its predecessor is a unit after rescaling, giving N−2. Thus the optimal period of the remainder is p although the slope is 1, the same as a simple pole with constant remainder. Replayed 4,990 depths across p=2,3,5,7,11.

The [boxed-jet maximum-pole card](https://github.com/eliottcassidy2000/abstract-structures/blob/05c4eaf786f533209025b972690283f7449e86a9/abstract-concepts/boxed-jet-krylov-maximum-pole.md) observes a named Krylov lane. The [finite clock translation](https://github.com/eliottcassidy2000/translations/blob/main/gilbreath/frobenius-clock-binomial-to-integer-matrix-height.md) motivates using the state at a *fixed* precision only after a genuine rescaling. The [absolute-shtuka problem card](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/README.md) keeps marked transport separate from height; this theorem concerns the one marked height budget. The [number-three entry](https://github.com/eliottcassidy2000/numerology/blob/main/3/README.md) does not identify a special arithmetic prime in the source. The next source test remains to find the reduced denominator of a named boxed lane, then compare its exact finite-state phase to any cheaper pointwise grid read.
