# Exact discovery counts change the seen masses but leave the unread parameter fixed

In the [physical-depth marked PD(0,2) model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a9a70962f1e30d9d64d5fb121c7048a336b26682/sources/project03-marked-pd-exact-physical-depth-count-ewens-clock.md), let K(u) be the number of seen pieces, R(u) the unread mass, and Y=uR(u). Condition on the exact event K(u)=k with k/log u→θ∈(0,∞). Three objects converge jointly and independently:
* the seen masses divided by their own total, to PD(0,θ);
* the unread masses divided by their own total, to PD(0,2), in fact this marginal law and its independence are exact at every positive count;
* Y, to Gamma(2,1).

Even for an atypical count, the unread mass only changes at the next order. With g(y)=y exp(−y), its conditional density has the following expansion in L¹(dy):
```
f_(Y|k)(y) = g(y) [1+(θ−1)(2−y)/u] + o_L¹(1/u).
```
Equivalently the total variation error is 4e^(−2)|θ−1|/u+o(1/u). When θ=1 the first-order bias cancels; below θ=1 it changes sign. The ordinary positive bias (θ=2) reproduces the leading term of the unconditional exact residual law. The parameter θ may equally be replaced by k/log u in the expansion.

## The exact count weight for a fixed unread total

Use the [finite-radius gamma-cloud split](https://github.com/eliottcassidy2000/math/blob/ed61814400d9009bc887a07ecc94aaabbf73e3a7/research/project03-marked-pd-exact-finite-radius-residual.md). For 0<y<u and c=u−y, the seen normalized masses have the shallow crossover Q_c. Let Z_(c,k)(1) be its unnormalized simplex density for k pieces and B_k(c)=Z_(c,k)(1)/c. The joint density of y and count k>0 is g(y) B_k(u−y)/u: multiply the unread density by the shallow count probability Z_(c,k)(1)/(c(c+2)). The only atom in the unconditioned unread mass corresponds to zero discoveries and disappears here. Consequently, if
```
b_u(y) = 1_(0<y<u) B_k(u−y)/B_k(u),
f_(Y|k)(y) = g(y) b_u(y) / ∫ g(v)b_u(v) dv.
```

## Differentiate a positive Poisson expectation, not a rare-event error term

Write f_m(k) for the Ewens(2) k-cycle probability on m labels, and M_c for Poisson(c). The [Poissonized sampler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e96bcb264632d930b9a2be352549b99730831719/sources/project03-shallow-spine-poissonized-ewens-and-quantitative-pd.md) gives the exact expressions
```
B_k(c)  = E[(M_c+2) f_(M_c+1)(k)],
B_k'(c) = E[2 f_(M_c+1)(k−1) − f_(M_c+1)(k)].
```
To get the derivative, take the first forward difference of the integrand in M_c. The insertion probability for a new cycle from m+1 to m+2 labels is 2/(m+3), so the factor m+3 cancels and gives the second identity. This keeps the count fixed while changing the radius.

Uniformly for c between u/2 and u, the [local count estimate and Ewens tilt](https://github.com/eliottcassidy2000/absolute-shtuka/blob/75d07e5160499325b4fc4e725db62f6f7f7079d1/sources/project03-shallow-spine-exact-count-conditional-pd-and-first-arrival.md) imply, for m+1 in the Poisson typical range, that f_(m+1)(k−1)/f_(m+1)(k) = k/(2 log c)+o(1). This ratio also follows directly by using the same Ewens tilt k/log c for the two adjacent lattice events at their common central scale. Atypical Poisson tails are exponentially small relative to the probabilities c^(−O(1)) in question. The factor M_c+2 equals c(1+o(1)) on the typical range. Thus uniformly
```
c B_k'(c)/B_k(c) = θ−1+o(1).
```
For fixed y this integrates to u[b_u(y)−1]→−(θ−1)y. For 0≤y≤u/2 the same uniform bound on the logarithmic derivative bounds the absolute scaled difference by C y. For y>u/2, B_k(c)≤c+2, whereas B_k(u) has a polynomial lower bound; the exponential tail of g beats their ratio. Therefore the expansion holds in L¹ before normalization, and normalization centers y by its Gamma mean 2. Since ∫|2−y|g(y)dy=8e^(−2), the total variation constant follows.

## The two partitions and the first late arrival

At fixed y and k the seen law is Q_(u−y) conditioned on exactly k pieces. The [atypical-count result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/75d07e5160499325b4fc4e725db62f6f7f7079d1/sources/project03-shallow-spine-exact-count-conditional-pd-and-first-arrival.md) yields PD(0,θ), uniformly on bounded y by its compact-parameter estimates (or by the sequential criterion for uniformity). Together with tightness of Y this gives the asymptotic joint product. The exact split leaves the normalized unread partition PD(0,2) independent of everything used in the conditioning. The full unmarked partition also converges to PD(0,θ), since deleting the unread mass and renormalizing the rest costs at most 2R(u) in ranked ℓ¹. A vanishing amount of mass can therefore still carry its original parameter.

As a physical check, the first new arrival after u, divided by u, has a limit with survival (1+t)^(−2). Indeed the unread marks are exponential by memorylessness, with total rate R(u), and mixing exp(−tY) against Gamma(2,1) gives the survival. Its winning fraction of the unread pool is Beta(1,2) and is independent of that waiting time and the limiting seen partition.

Three archive routes: [March tournament characteristic polynomials](https://github.com/eliottcassidy2000/math/blob/0df280b4bd4cfbb872615838317642f220b2144b/04-computation/char_poly_M_analysis.py) distinguish a compressed invariant from finer correlations; [March tower crossings](https://github.com/eliottcassidy2000/math/blob/3ac069aa23c52352bcbe4b2ad13c943da312cd6f/07-reflections/tower-crossings-synthesis.md) prompted keeping the Poisson and factorial scales separate rather than identifying equal symbols; [November one-apex Fourier protocol](https://github.com/eliottcassidy2000/math/blob/185c2b3efad4eb664a3ae418993393a6366cd18a/05-knowledge/hypotheses/HYP-9479-one-apex-fourier-square-root-energy-diagonal-dominance.md) illustrates why a local comparison needs a marked scale and a uniform error range, not just evidence at representative points. The marked-path atlas likewise motivated carrying seen and unseen masses separately. The proof is within the already formed random spine. It uses no statements about a finite Lean sampling bank or the actual-prime Gilbreath wall.
