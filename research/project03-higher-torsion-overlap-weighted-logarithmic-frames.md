# Exact overlap at every multiplicative torsion layer

The [first torsion-layer overlap](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0c206bd4085f35b2103aed04429c3541b3c19707/research/gauss-project03-infinite-local-logarithmic-overlap-frobenius.md) and the [inverse-coordinate cutoff](https://github.com/eliottcassidy2000/math/blob/a6ee0a8e614282354836060a576e65c2900873e7/research/project03-leading-mark-stabilization-inverse-torsion-radius.md) extend together to all finite levels of the same formal group.

For any prime p and r≥1, set V=p^(r−1)log(1+T) and S_r=(1+T)^(p^r)−1. Then
```
Z_p[[T]] ∩ Z_p[[V]] = Z_p[[S_r]].
```
In particular the leading coefficient in grade j, when named in V, is forced into p^j Z_p and this ideal is attained. In the original log coordinate the same leading coefficient lies in p^(rj) Z_p. This is a statement about two literal charts, not cross-prime descent.

## Exact overlap

Use the closed T disk of additive radius c=1/(p^(r−1)(p−1)). It contains μ_(p^r)−1: a primitive p^r root is at valuation c by the cyclotomic Eisenstein polynomial. The coefficients of V times T^n on the disk have valuations at least
```
r−1−v_p(n)+n c ≥ 1/(p−1).
```
Indeed for f=v_p(n), write a=f−(r−1) and use n≥p^f. The integer function −a+p^a/(p−1) has consecutive difference p^a−1, so attains its minimum at a=0,1. The log converges there and its scaled norm is strictly below one; hence any integral series in V converges on that disk. It is invariant under the torsion translations.

The integral T ring is free over Z_p[[S_r]] on (1+T)^i, 0≤i<p^r, by reduction modulo p followed by digitwise lift and uniqueness. The torsion character matrix forces all components except i=0 to vanish. Conversely S_r=exp(pV)−1 is integral in V by the factorial valuation bound. This proves equality and the leading ideals. In particular adding one integral scaling p to the logarithmic basis adds exactly one higher torsion layer in the invariant formal chart.

## An effective finite staircase at each fixed layer

For a common integral depth-N jet whose first nonconstant grade in V is j, use the termwise valuation r−1−v_p(n)+nc≥ n/(p^r(p−1)). This time the preceding minimum argument applies to the bound −a+p^a/p≥0, with consecutive difference p^a(p−1)/p−1 and minimum at a=1 (also at a=2 for p=2). Thus the difference of the integral T representative and composed V representative, after cancellation through degree N, has Gauss valuation at least (N+1)/(p^r(p−1)). Averaging over all p^r torsion roots loses at most r digits and keeps only powers of (1+T) with exponents divisible by p^r, so yields an integral G(S_r).

Pull back by T=(1+S_r)^(1/p^r)−1. Its n-th coefficient has valuation −rn−v_p(n!), so on S_r disks of additive radius strictly greater than r+1/(p−1) it maps inside the T disk used above. Let that radius decrease to its boundary to bound the coefficient:
```
v_p([S_r^j]G−a_j/p^j) ≥ (N+1)/(p^r(p−1))−r−j(r+1/(p−1)).
```
This direct inverse estimate gives the sufficient formula **N ≥ p^r ((r(p−1)+1−(p−1))j +(p−1)(k+r−1))** for p^k divisibility, by comparing valuations if v_p(a_j)<j. The r=1 instance is exactly the earlier staircase. This bound is sufficient, not claimed sharp.
