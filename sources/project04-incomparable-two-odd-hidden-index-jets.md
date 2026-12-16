# Exact mixed-jet budget for reduced degrees 2 and odd n

This solves one infinite family of **incomparable** index pairs left by the [z-derivative and nested-pair note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/edb566658da129b6e4b898b19b309a9fcbf3e2a5/sources/project04-nested-hidden-index-jets-and-z-derivative.md). Let n=2r+1≥3, and take moving degree d divisible by 2n. The two possible indices are d/2 and d/n, with irreducible reduced polynomials of total degrees at most 2 and n. Work over algebraically closed constants of characteristic zero and with scalar characteristic data only.

**Exact agreement classification.** Two such candidates can agree on a given positive-thickness jet schedule iff:
1. at most two finite base points are used;
2. every thickness is at most r+1;
3. total thickness is at most n=2r+1.

## Necessity

The equality of the characteristic powers is equivalent to P^n≡Q² modulo the whole jet polynomial Δ, by injectivity of a fixed power on monic polynomials in the formal expansion at z-infinity. For total thickness at least two the centroids of P and Q agree globally: the relevant characteristic coefficient difference has t-degree at most one. Shift z by that common affine centroid. The quadratic becomes z²+A(t), with deg A≤2; irreducibility says that A is not a square up to a constant, so it has at most two roots and each is simple.

The *unique* monic square-root series of (z²+A)^n has polynomial part
```
T(z,t)=Σ_(j=0)^r binom(n/2,j) A(t)^j z^(n−2j).
```
The first omitted coefficient, at z^(-1), is a nonzero rational constant times A^(r+1). For the root to agree with the polynomial Q modulo Δ, that coefficient must vanish modulo Δ. Each jet point is therefore a root of A and has thickness at most r+1. If total thickness equals n+1, then Q≡T modulo Δ and all coefficients have t-degree at most n, forcing Q=T identically. But T is odd in z and has the factor z, contradicting irreducibility. The total-thickness-one case already satisfies the displayed necessary conditions.

## Sufficiency, with a single Newton slope

Choose two distinct points a,b containing the prescribed support; add a fresh point if needed. Assign the multiplicities r and r+1 to them so as to dominate the given schedule. This is possible exactly under the three conditions. Put
```
A=(t−a)(t−b),    D=(t−a)^r (t−b)^(r+1),
P=z²+A,          Q=T+D.
```
P is irreducible by a simple root of A. Every negative-power coefficient of the formal square root above is a constant times A^j, j≥r+1, so Q≡sqrt(P^n) modulo D and the jets agree. To prove Q irreducible, use the valuation at a. Its constant term has order r. The coefficient at z^(n−2j), j>0, has order j, strictly above the line of slope −r/n from (0,r) to (n,0), since 2r<n. This single Newton slope has denominator n because gcd(r,2r+1)=1. Thus any nonzero factor over the local field has degree divisible by n, and Q is irreducible over k(t). The total degree bounds are respected. Normalize the plane images and take covers of the prescribed indices to realize the corresponding scalar characteristic polynomials as in the earlier geometric construction.

## Exact whole-report fault budget

Let f=e+2t be the labeled erasure/substitution cost, N the number of probes and k=N−f>0. Use the two-candidate criterion on every surviving k-subset.
- k≥3: all length-one probes suffice, optimal cost N.
- k=1: every thickness must be at least r+2, optimal cost N(r+2).
- k=2: for the smallest two thicknesses, either the larger is at least r+2, or both are at least r+1. The exact optimum is min(1+(N−1)(r+2), N(r+1)).

In particular at moving degree 6 with the promise of indices 2 or 3, and one wrong whole report, the exact total-thickness optima for 3,4,5 probes are **9,8,5**. A schedule (2,1) is ambiguous; (3) and (1,1,1) are not. This is a fixed geometric scalar-read theorem; it gives no arithmetic height estimate or global comparison.
