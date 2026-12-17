# A sharp finite cumulant budget for sparse Artin wall limits

The [symmetrized wall-limit inverse theorem](https://github.com/eliottcassidy2000/math/blob/2031fbd9415d6da595c5c336097b4246a933f0fc/research/artin-wall-limit-law-identifies-short-strip-weights.md) reads infinitely many even cumulants to recover a possibly infinite short-strip profile. With a known upper bound K on the number of positive limiting weights, **any K distinct usable even cumulants of order ≥4 suffice**, together with variance for the Gaussian part. Fewer than K such cumulants and variance do not suffice in general. This is a finite set of exact population reads, not a finite-sample guarantee.

Use the source's model Y=σG+ΣaᵢXᵢ with variance normalized to one. In Y−Y′ divide each chosen cumulant by 2κ_q(X) to get p_q=Σaᵢ^q; “usable” means κ_q(X)≠0. The source proves there are unboundedly many usable orders. Allow zero weights to pad to K.

## Injectivity with K reads, even when orders have holes

Suppose a and b are two nonnegative lists of length K. Set
```
D(t) = #{i:aᵢ>t} − #{i:bᵢ>t},   t>0.
```
Then p_q(a)−p_q(b)=q∫₀^∞ t^(q−1) D(t)dt. If the multisets differ, D is nonzero on an open subinterval. Its nonzero signs switch at most K−1 times. To see this, expand simultaneous jumps into unit jumps and include the padded zero weights at the origin. The associated integer walk starts and ends at zero and uses K steps of each sign. Each excursion away from zero consumes at least one step of each sign, so there are at most K excursions. The sign sequence on open intervals is a subsequence of the walk's nonzero signs.

If there are s sign changes, choose one point at each sign change, in the separating zero interval if it exists. Use the first s+1 monomials t^(q_j−1) to make a nonzero linear combination vanishing at these s points. Such a linear combination has at most s positive zeros counted with multiplicity: divide by its lowest monomial, differentiate, and iterate Rolle's theorem. Thus all prescribed zeros are simple, no other positive zeros occur, and an overall sign makes the combination agree with D wherever D is nonzero. Its integral against D is strictly positive, contradicting the chosen moment equalities. This proves equality of multisets. Subtract Σaᵢ² from the variance of Y to get σ².

## Sharpness and local conditioning

Take strictly positive distinct weights with Σaᵢ²<1. For r<K usable orders the Jacobian of the r reads has rank r: any r distinct weight columns give the generalized Vandermonde matrix (q_j a_i^(q_j−1)), invertible by the same positive-zero bound. The implicit function theorem gives a nontrivial local level manifold preserving every read, and σ can absorb the changing Σaᵢ² while keeping total variance fixed. Even within the ordered chamber, these are distinct profiles. For K reads the square Jacobian is invertible on that chamber, so the inverse is locally smooth for distinct positive weights. Uniform conditioning is not claimed near mergers or vanishing weights.

Archive contrasts: [the parallel-divider Möbius contrasts](https://github.com/eliottcassidy2000/abstract-structures/blob/21f58263583ec3d68338f37b62516b2e3a6dbc29/research/mondrian-parallel-divider-gcd-covariance.md) diagonalize named covariance data rather than recovering unlabelled weights; [Pascal collar support](https://github.com/eliottcassidy2000/abstract-structures/blob/c835ab1ac8abe2f881c4b5184b80e55b0303e023/research/gilbreath-truncated-pascal-all-width-exact-deficit.md) shows why a support bound matters more than ambient dimension; [Artin two-grid calibration](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1cf41da57d1e1df0d5c387324991cbaf2fcfc5ad/research/artin-two-grid-calibration-stability.md) recovers a different missing scalar from marked endpoint grids, not cumulants. This result neither restores strip labels nor alters the arithmetic grid.
