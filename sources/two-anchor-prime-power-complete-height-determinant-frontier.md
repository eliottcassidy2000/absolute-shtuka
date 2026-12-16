# The complete two-anchor height–determinant frontier on a prime-power rung

Continue the [fixed two-anchor gluing criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85dcdd5878734433c314d49f401aeee5ff5e470c/sources/two-anchor-integral-gluing-allowed-bad-primes.md). Fix an odd prime p, anchors 0 and D=p^k, extra precision N=p^e with 1≤e≤k, and the target multiplier 1+D mod DN. Allow any bad prime other than p. Then the entire Pareto frontier for primitive max-entry height H and determinant magnitude I is
```
(H,I) = (max(d,D−d), d(D−d)),   d=mN−1,  1≤m≤D/N.
```
There are exactly D/N points. For the original D=25, N=5 example the frontier in increasing height order is **(14,154), (16,144), (19,114), (21,84), (24,24)**. An intermediate height buys a determinant strictly between the extremizers; the two optima are not an isolated numerical accident.

## Proof

Normalize the stabilizer as in the linked criterion: d>0, a=d+Dc, gcd(c,d)=1, p∤ad, H=max(|a|,d) and I=|a|d. The target gives c≡d mod N, hence c≠0. Thus |a|+d≥|c|D≥D, and because both magnitudes are positive integers, I≥|a|+d−1≥D−1. The frame with a=−1, c=−1, d=D−1 satisfies the congruence (N divides D), has I=D−1 and H=D−1. Everything at H≥D is therefore dominated.

For H<D the inequality |a−d|≤2H<2D forces |c|=1. Then c=+1 would give a>D, so c=−1 and 1≤d<D, a=d−D. The target is exactly d≡−1 mod N, automatically good at p and primitive. For each such frame, I=H(D−H), strictly decreasing as H grows from D/2 to D−1. No two give the same H: the only collision would pair d and D−d, both −1 mod N, impossible as odd N≥3 would then divide 2. This proves that all displayed pairs are undominated and that there are no others.

The height minimum is (D+N)/2−1: the nearest d to D/2 in the given progression lies (N−2)/2 above it. Its determinant is (D²−(N−2)²)/4. For fixed extra precision N and increasing k, the least-height determinant is thus quadratic in D, whereas the least possible determinant is D−1. Even with *unrestricted* choice of allowed bad primes, the two costs cannot in general be minimized together.

**Finite check.** Directly enumerated all c=±1 and 1≤d<D for p∈{3,5,7,11,13,17,19}, p^k≤700 and 1≤e≤k (43 pairs of moduli); all frontiers matched the formula.

**Scope.** This is an exact tradeoff for the fixed two anchors and one prescribed principal-unit mark. It does not establish bounded height for general local data or solve the unrestricted gluing problem.
