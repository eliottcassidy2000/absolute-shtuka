# The first correction to the moving-mark Witt lower tail

The [leading two-tail law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/77766f32c5302f38231f7ee32e90238006184dc7/sources/split-witt-moving-correction-two-tail-laws.md) gives the probability of an unusually small good-prime log correction S. The exact probability of a silent initial prime window is already an approximation to relative order two. The defect at that order is universal: it comes from exactly two post-window jumps.

Let y=1/ε, L=log y, and let W(y)=∏_(good p≤y)(1−r_p), where r_p is the collision probability. Assume independent nonnegative X_p, with r_p=m/p+O(p^-2) and X_p=1/p+O(p^-2) uniformly on a collision for sufficiently large p. At each of the finitely many earlier retained primes require a positive lower bound on nonzero X_p; the moving-mark law has this property after discarding its initial bank. Then
```
Pr(S≤1/y) / W(y) = 1 − m² ζ(2)/(2 L²) + o(L^-2).
```
Here m=g−2 on the integer ray and m=g−1 for rational height boxes. There is no relative 1/L term. The result concerns the limiting independent measure, not a uniform finite-height count.

## Proof

1. **Localize the silent cutoff.** The O(p^-2) jump error means that a jump at any p<y−C, for a fixed sufficiently large C, exceeds 1/y; any jump at p>y+C is at most 1/y. The finite early primes obey the same exclusion for large y by their positive lower bounds. Omitting or imposing silence in the constant-width boundary window changes the ratio to W(y) by O(1/y), by independence. Thus the defect in the displayed ratio is Pr(Z>1)+O(1/y), where Z=Σ_(p>y+C) yX_p.

2. **Separate jumps at δ.** Fix 0<δ<1/16. Call collisions with y+C<p≤y/δ large; the rest form the small sum T. The large-event mean is O_δ(1/L); the chance of at least three is O_δ(L^-3), by the third factorial moment. The mean of T is O(δ/L), uniformly in small fixed δ, by the prime counting upper bound and dyadic summation. Each summand of T is at most 2δ. For θ=(log L)/(4δ), independence and e^(θx)−1≤θx e^(2δθ) give log E e^(θT)=O(log L/√L). In particular Pr(T>1/2)=o(L^-2) for this fixed δ. This handles zero large jumps and the large-T part of the one-jump case.

3. **One large jump contributes only O(δ/L²).** For a fixed T=t≤1/2, an overflow aided by exactly one large jump requires its normalized value to belong to (1−t,1]. Such primes have p/y in an interval of length O(t+1/y) within a fixed compact interval near 1, by the uniform O(p^-2) jump error. The classical prime number theorem with power-log error of arbitrary order (see [DLMF §27.12](https://dlmf.nist.gov/27.12)) bounds the sum of their collision probabilities by O(t/L)+o(L^-2), uniformly in t. Average against T, independent of the large jumps, to get O(δ/L²)+o(L^-2).

4. **Two large jumps give the coefficient.** By the prime number theorem and partial summation, the finite measures L·Σ_(y+C<p≤y/δ) r_p δ_(y/p) converge weakly on [δ,1] to m·du/u. The diagonal terms in the product-measure sum vanish after scaling, since max r_p=O(1/y). The O(1/y) sizes of normalized jump errors are uniform there. For any fixed η>0, T>η costs o(1) conditional on the large jumps, and thus contributes o(L^-2) in the two-jump case. Squeeze the two-jump threshold between u+v>1 and u+v>1−η, then send η to zero (the boundary has measure zero). Requiring no other large jump changes the probability by O_δ(L^-3). The contribution at scale L^-2 is therefore
```
(m²/2) ∫_[δ,1]² 1_(u+v>1) du dv/(uv).
```
Let δ tend to zero after y tends to infinity to remove the O(δ) one-jump error. The integral increases to ∫₀¹ −log(1−u) du/u = Σ_(j≥1) j^-2 = ζ(2), proving the formula.

The same proof gives a conditional description of the defect: after a silent window, on the rare overflow event, the two largest normalized jumps (randomly ordered) converge to the probability law of density 1/(ζ(2)uv) on 0<u,v<1, u+v>1. The rest of the normalized sum tends to zero under that conditioning. To see this, first use the fixed-δ two-jump calculation with any bounded continuous test function and T→0 in probability independent of those jumps, then send δ to zero; the same O(δ) bound controls the exceptional one-jump mass.

## Archive lenses

- [March tournament H variance audit](https://github.com/eliottcassidy2000/math/commit/a667680ea7a5c2bb949d96dd67de75d79ea17458): a first moment is not enough when the next observable is controlled by paired excursions.
- [August simplex moment formulation of FC(n)](https://github.com/eliottcassidy2000/math/commit/535ebebe8fd784c66784ed6693da948815f7ed19): the cutoff selects a region of a two-coordinate measure; retain that region before integrating.
- [November positive Collatz cutoff series](https://github.com/eliottcassidy2000/math/commit/3163172f1e846a2ea0f413dcfcbdb9d883061931): separate an exact discrete cutoff from the residual contribution above it. This transfer does not claim a Collatz or Gilbreath implication.
