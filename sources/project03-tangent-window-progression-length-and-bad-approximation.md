# Project 03: the tangent boundary has a different arithmetic-progression law

The [exact order-six tangent-window crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d37315e98e9afe3a2efd2661c13d96ca81e94c4a/sources/heraclitus-project03-order-six-exact-tangent-window.md) gives arbitrarily long negative arithmetic progressions when the correction at the leading minimum is strictly negative. The same conclusion does **not** follow at zero correction. At that boundary there is an exact homogeneous criterion if both orientations are available, and a one-directional obstruction for every offset.

## Quantitative obstruction, including a translated minimum

Fix irrational alpha and any beta, and use the principal signed representative of n alpha − beta modulo one. For n sufficiently large, accept either the positive or the negative side, fixed once and for all, within distance h(n) of zero, where n h(n) tends to tau>0. The application is h(n)=arctan(|C|/(A n+B))/pi for A>0 and C≠0. Take any K>tau and discard a finite prefix so that h(n)<K/n<1/4.

If a progression n+j d, 0≤j<L, d≥1, is accepted in this tail and L≥3, then
```
d ||d alpha|| < K / floor((L−1)^2/4).
```
Indeed, reflect the negative side if necessary. The accepted signed representatives lie in (0,1/4). Every consecutive difference is congruent to the same signed step and lies in (−1/4,1/4), hence is the same real number of absolute value ||d alpha||. At j=i=floor((L−1)/2) and j=L−1 both representatives are in (0,K/(n+i d)); their difference has magnitude (L−1−i)||d alpha||. Multiply the bound by d and use n+i d≥i d. This retains the orientation before comparing the two positions; applying the same argument to unsigned distances would not give a common increment across both signs.

In particular, if c=inf_{d≥1} d||d alpha||>0, then the length of any accepted tail progression obeys floor((L−1)^2/4)<K/c. Arbitrarily long progressions therefore imply that alpha is not badly approximable, even for a translated minimum. A finite excluded prefix does not affect the existence of unbounded lengths.

## A matching square-root construction at the homogeneous minimum

For beta=0 take any 0<k<tau and work far enough out that n h(n)>k. Let d be a large index with signed error epsilon=d alpha−nearest_integer(d alpha)≠0. Choose the corresponding favorable side. If L² d|epsilon|≤k and L|epsilon|<1/4, then d,2d,…,Ld are all accepted. Their signed errors are j epsilon with no wrap, and their time times distance is j² d|epsilon|. The second condition is automatic for sufficiently large d under the first, since L|epsilon|≤k/(Ld).

Consequently, at the homogeneous minimum, *at least one of the two orientation-specific negative sets* has arbitrarily long progressions arbitrarily far out **if and only if** inf_{d≥1} d||d alpha||=0. For sufficiency take d→∞ with d||d alpha||→0, pass to a fixed sign, and let L grow at the square-root scale. The necessity above works for each orientation. This does not assert the forward implication for a prescribed sign without a signed hypothesis, and does not assert sufficiency for a general translate.

## What this changes in the deobfuscation

A scalar density or isolated negative witness cannot supply the long-progression conclusion at the tangent boundary. The new obstruction is quantitative, independent of beta, and has a matching exponent in the homogeneous two-orientation test. It does not determine bad approximability for any particular algebraic unit-circle root's argument. It also does not decide eventual positivity, prove the limiting equality case, or supply a global shtuka comparison. For the original order-six Diophantine-approximation obstruction see [Ouaknine–Worrell](https://arxiv.org/abs/1307.2779).
