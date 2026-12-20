# The first quadratic seam layer has an exact support cost

Let m≥7 be an odd prime, n=m−1, W=F_(2^m)/F_2 with its full Frobenius clock, and e=ord_m(2). Among nonzero pinned invariant corrections supported on s=0, t=0 or s=t, at Boolean degree at most n+2 the least support (number of edited quotient squares) is
```
2^(n−1) − 2^(n−e−1)       if e is odd, or if e is even and e<n;
2^(n−1) + 2^(n−e/2−1)     if e=n (necessarily even).
```
The same minimum holds for two-bit corrections, since a nonzero bit provides the scalar lower bound and the other bit can be zero. For F_128 the exact minimum is 28 quotient squares; a degree-n or degree-(n+1) patch needs 126. For F_2048 the first quadratic cost is 528. This is the Hamming support of *localized* corrections, not the optimum of the unrestricted repair or its staged version.

## Invariant quadratic forms on one seam

The [all-degree seam decomposition](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7cb6537b998e05e15065c8b53a3a083548f5b1c3/research/nemenyi-project11-three-seam-all-degree-spectrum.md) represents this cap by three quadratic or lower profiles, with their values at zero summing to zero. The quotient W has no invariant linear forms. For any prescribed invariant alternating polar form there is exactly one invariant quadratic Q with Q(0)=0: construct any quadratic with that polar form, then average over the odd clock, and use the absence of invariant linears for uniqueness. The restriction of Q to its invariant radical is linear and therefore zero; the radical has no trivial factor either.

Using a normal basis, W is the nontrivial summand of the regular binary representation of the cyclic group of order m. Over F_2 its irreducible summands are indexed by doubling orbits of nonzero exponents modulo m, each of dimension e, and occur once. The dual changes an orbit to its negative.

If e is odd, no summand is self-dual. A nonzero invariant polar form must activate a dual pair, and the smallest nonzero rank is 2e. Every active pair is split: the quadratic is zero on each irreducible half (its polar form there vanishes and it has no invariant linear term), so the pair contains a totally isotropic half. Different pairs are orthogonal. Such a pair is attainable by the trace pairing between dual modules.

If e is even, every summand is self-dual. It admits a nondegenerate invariant alternating form: identify it with F_(2^e) and use Tr(x y^(2^(e/2))), alternating because x x^(2^(e/2)) lies in the half-degree subfield. The clock multiplier is inverted by the half-degree Frobenius since 2^(e/2)=−1 mod m. On each active summand the quadratic is nonsplit: its zero count is 2^(e−1) ± 2^(e/2−1), but must be 1 mod m because all nonzero clock orbits have size m. Only the minus sign meets that congruence. Different summands are orthogonal since they are nonisomorphic and self-dual. Hence activating two summands gives a split form of rank 2e, and this is the lowest rank of a nonzero split form.

The standard weight formula used here follows by taking a symplectic basis of the nondegenerate part: each hyperbolic binary pair multiplies the signed sum Σ(−1)^Q by +2, and each anisotropic pair by −2, while radical coordinates contribute their number of points. Thus a rank-r form on W has weight 2^(n−1)∓2^(n−r/2−1), with minus for the split case. The smallest weight of a nonzero invariant Q is exactly the displayed support formula.

## Why balancing the seams does not lower the cost

A single seam with this minimizing Q is feasible because Q(0)=0. If a feasible triple instead uses profiles with value one at zero, there must be two of them. In the odd-e case each is at least 2^(n−1)−1 on its puncture, because the available nonzero quadratics are split. In the even-e case each has punctured weight at least 2^(n−1)−2^(n−e/2−1)−1, from the smallest-rank nonsplit form. Twice these lower bounds exceeds the displayed one-seam minimum for m≥7 (in the single-summand case use n=e≥6). If all profiles vanish at zero, any nonzero one already pays the displayed cost. For degree n and n+1 only invariant constants are available, forcing two entire punctured seams and giving 2(2^n−1).
