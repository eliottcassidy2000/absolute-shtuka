# Project 04: sharp shared-trace height in codimension one

Let d ≥ 2 and prescribe s nonzero polar vectors in residue extensions of Q, in a fixed coefficient frame of dimension d. Choose d−1 independent primitive integral trace weights so that every polar vector survives at least one weight. The least worst-case maximum coordinate height is **Θ_d(s^(1/(d(d−1))))**.

In particular, three weights in degree four have exponent 1/12; four in degree five have exponent 1/20. This extends the [shared-pole height result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f6a4fe7d29f73aec785ed4a3d8718697317aab1b/sources/project04-joint-trace-height-sharp-fixed-polar-marks.md), whose packing argument treats the cubic case. It is a sharp exponent for the fixed coefficient frame, not a height bound on that frame.

## Count row spans, not ordered rows

The number of rational hyperplanes that admit d−1 independent integral rows in the height-H cube is **Θ_d(H^(d(d−1)))**. The upper bound follows because the primitive normal is derived by taking the (d−1)-minors of the row matrix; its height is at most (d−1)! H^(d−1).

For the lower bound assume d≥3. When d=2, every primitive normal of height at most H gives a perpendicular row of height at most H. For a small constant c>0, take R=floor(cH^(d−1)) and δ=c^α, where 1/(d−1)<α<1/(d−2). There are ≫_d R^d primitive positive vectors a in [1,R]^d: count vectors divisible by each integer m≥2, and use Σ_{m≥2} m^(−d)<1.

Discard normals a perpendicular to any nonzero primitive vector u of height at most δH. If u has height m, its perpendicular contains O_d(R^(d−1)/m+R^(d−2)) grid points. To see this, eliminate a coordinate with coefficient of magnitude m. The others must solve a congruence modulo m. Choose them in reverse order: allowable values at each stage form a single residue class modulo the quotient of successive prefix gcds of the coefficients (or there are none). Those moduli multiply to m because u is primitive. The product of the d−1 bounds 1+R/modulus gives the estimate, and the eliminated coordinate has at most one value. Summing over the O_d(m^(d−1)) vectors in each shell, the discarded count is
```
O_d((δH)^(d−1) R^(d−1) + (δH)^d R^(d−2)).
```
Dividing by R^d gives O_d(δ^(d−1)/c)+o_H(1). With c sufficiently small, a positive fraction of the primitive normals remains.

For each surviving normal, the dot map x→a·x on {0,…,H}^d has at most dRH+1 fibers, so some fiber contains ≫_d 1/c points. Any two points in it are separated by more than δH in Euclidean distance: otherwise their integral difference would give a short primitive perpendicular. If the fiber's affine span had dimension j≤d−2, packing in that span would bound its cardinality by (1+2√d/δ)^j. Indeed, the disjoint balls of radius δH/2 in the span fit inside a ball of radius √d H+δH/2. This upper bound is o_d(1/c) as c tends to zero, because α(d−2)<1. The differences therefore span a^⊥. Choose d−1 independent differences: they have coordinate height at most H, and stripping their gcds preserves the span. Distinct positive primitive normals give distinct hyperplanes.

## Translate the count into a sharp denominator budget

A marked residue-extension vector kills at most one rational hyperplane of dimension d−1: its rational kernel is proper, and if it contains a hyperplane it equals it. Thus s marks cannot block all the row spans once their count exceeds s.

Conversely, prescribe every primitive normal line of height at most (d−1)! H^(d−1). These O_d(H^(d(d−1))) marks kill every permissible bank of height H by the cofactor calculation. They are realized as actual leading polar vectors at distinct rational simple poles: use the coefficient vector function Σ_a a/(T−t_a). Extra distinct poles can pad the cardinality to s. This proves both bounds. In fact, the minimum number of prescribed marks needed to block every bank of height H **equals** the number of hyperplane spans at that height: each possible span has its own rational polar direction and no mark blocks two spans.

As a small check, enumerating primitive box rows up to sign and canonicalizing the nonzero cofactor vectors gives 25, 349 and 3,217 spans in degree three at heights 1, 2 and 3, and 680 spans in degree four at height 1.

The denominator is recovered by the lcm of the reduced traces because each maximal polar vector survives somewhere. This does not recover spurious factors in a numerator gcd, give the remaining intermediate-rank height laws, or identify a global descent object.

## Projectively marked local frames: the same sharp exponent

Fix a modulus M≥2 and an ordered (d−1)-row frame A modulo M that has rank d−1 over F_p at every prime dividing M. Then requiring the primitive trace rows to reduce to the respective **projective** row marks of A modulo each prime power of M leaves the sharp exponent unchanged: the worst-case height is Θ_(d,M)(s^(1/(d(d−1)))). The assertion concerns fixed M; it does not optimize the constants in M. Without primitivity, the lifts in the proof preserve even the exact row representatives.

Choose a primitive modular normal a₀ by taking the signed maximal minors of A. Full rank at each prime means that at least one minor is a unit in each local factor. In each factor, row elimination now shows that A spans the kernel of a₀ and that a₀ generates its annihilator. The integer normal family may be restricted to the congruence class a≡a₀ mod M. For fixed M that class contains ≫_(d,M) R^d primitive positive normals in [1,R]^d. Here is an elementary density justification: for every finite set of primes not dividing M, avoid common divisibility by each of them via CRT, obtaining density M^(−d)∏(1−p^(−d)). At primes dividing M, common divisibility is already impossible. For the remaining primes larger than a cutoff B, the count in the entire box, even without the congruence condition, is at most R^d Σ_{m>B}m^(−d). The infinite product is positive, so choosing B sufficiently large for fixed M proves the claimed lower bound. For d=2, rotating each primitive normal gives the short perpendicular directly with R=H. For d≥3, the previous short-perpendicular discard can be made smaller than this lower bound by choosing c smaller depending on M. The same fiber packing then produces ≫_(d,M) H^(d(d−1)) distinct congruence-class normals with independent perpendicular rows of height H.

For every such primitive integer normal a, there is an integer vector v with a·v=1. Given an integer representative b of a row of A, a·b is a multiple of M, and b−(a·b)v is an exact lift in a^⊥. Express that lift in the real basis of short independent perpendicular rows. Subtract integer multiples of M times those rows until every basis coefficient has absolute value at most M/2. This preserves the exact residue of the lift and leaves height at most (d−1)MH/2. The d−1 lifts remain rationally independent because one full-rank reduction suffices. Dividing each by its own gcd does not affect the row span, and each gcd is coprime to M because the corresponding marked row is nonzero at every p dividing M. The primitive lifts therefore retain the ordered projective marks. Each polar vector still blocks at most one of the candidate spans, giving the upper bound after rescaling H by a fixed multiple of M. The unmarked cofactor obstruction is already a lower bound in the marked problem.

This separates existence of each row individually from the full local frame rank needed to recover a common hyperplane. It does not glue the arithmetic comparison objects across places.
