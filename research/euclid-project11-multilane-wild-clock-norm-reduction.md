# Exact tame reduction for weighted depth-one point retractions

This generalizes the [one-lane cutoff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cd28efb2dd0c073dd4b8498b76c622d945b53b58/research/hadamard-project11-wild-frobenius-nonlinear-binary-point-retraction.md) and the [pure wild multilane case](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f04a49b2a808bc7c2ae62b9f722ff8a6b5652e01/research/gauss-project11-witt-wild-intermediate-norm-packing.md). On F_(p^g)^m give the depth-one lanes arbitrary positive weights. Require a retraction invariant under the diagonal Frobenius clock σ onto F_(p^f)^m, which is fixed pointwise. Write s for the p-part of the order of σ, r=g/s, K₀=F_(p^r) and B=(p^g−1)/(p^r−1). The minimum maximal weighted reduced degree of the whole fiber-indicator register satisfies
```
D(g,σ)=B D(r,σ|K₀).
```
The tame optimization on the right is over nonlinear retractions as well, with unchanged weights. This is a reduction, not a formula for the remaining arbitrary tame clock.

For the lower bound expand each full fiber indicator in reduced multivariate monomials. Invariance permutes exponent tuples by the same Frobenius multiplier in all coordinates. Delete all terms in orbits of p-divisible length. They vanish upon restriction to K₀^m: evaluation there has a prime-to-p period dividing the tame order, so each distinct term repeats with multiplicity divisible by p. All surviving exponent tuples are fixed by the tame-order power of σ; therefore every positive exponent is a multiple of B. Each deleted indicator is D_a(X_1^B,…,X_m^B), with its weighted degree equal to B times that of D_a. On K₀ the norm X^B acts as X^s, a bijection. After this common change of variables and the inverse relabeling on the target, the D_a give the entire fiber register of an invariant retraction on K₀^m. Their degrees prove the lower bound.

Conversely apply coordinatewise norms, then an optimal tame retraction, and undo the target Frobenius X↦X^s. This gives an invariant retraction of the larger field. Reduced exponents 0,…,p^r−1 go to distinct allowed exponents under multiplication by B. The weighted degree therefore scales exactly, proving the upper bound.

In F₁₆→F₂ with squared Frobenius and two unit lanes, r=2 and B=5, and packing over F₄ gives degree 3, hence strict cutoff 16. Coordinatewise one-lane maps give cutoff 21 instead. This is finite nonlinear point transport at depth one, not an additive Witt map or integral descent.
