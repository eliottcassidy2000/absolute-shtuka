# A finite slope jet admits opposite determinant-height tails

The [two-unit model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9168c9fa1169bb47a7d7461d051d7bb6f1db29a9/notes/infinitely-many-square-root-depths-in-the-two-unit-lane.md) associates its height to the marked lattice S_t(c)={(x,y)∈Z² : x+cy=0 mod p^t}. Euler's [same-slope recurrence](https://app.slack.com/archives/C0CR5PHT4LR/p1797293475703679) compares a Haar-random continuation. Here are explicit contrary continuations of **every** finite jet, including a controlled square-root continuation and an irrational continuation whose worst-height exponent is maximal.

## Square-root continuation with a prefix-dependent bound

Write λ_t(c) for the Euclidean minimum, take n≥0 and a mod p^n, and put L=S_n(a). There is a quadratic irrational c≡a mod p^n for which **at every t≥n**

`λ_t(c) ≥ λ_n(a) p^((t−n)/2) / (2√(p+2)).`

In particular the prefix's normalized systole loses at most the stated constant before stabilizing on square-root scale. This is stronger than simply inserting a quadratic irrational into the cylinder with an uncontrolled constant.

Proof. Choose a Gauss-reduced basis A,B of L, so |A|=λ_n, |B|≥|A|, and |A·B|≤|A|²/2. For v=sA+rB the orthogonal projection off A gives |r|≤2|v|/(√3 λ_n). Projection on A then gives |s|≤(1+1/√3)|v|/λ_n. Thus max(|s|,|r|)≤2|v|/λ_n.

Take α∈Z_p the unique root congruent to 0 mod p of X²−X+p, by a simple Hensel lift. The polynomial has negative discriminant, hence is irreducible over Q. The vector e=(p^n,0) is primitive in L since e,f=(-a,1) form a basis. In A,B coordinates choose ψ(s,r)=s+αr if e's first coordinate is a unit mod p and ψ(s,r)=αs+r otherwise. Then ψ(e) is a unit. Define d=ψ(f)/ψ(e) and c=a+p^n d. On L, (x+cy)/p^n=ψ(x,y)/ψ(e): both sides give 1 on e and d on f. The ratio d cannot be rational because the columns of e,f in the A,B basis form an invertible integer matrix, so no rational combination f−de can have ψ=0. This makes c quadratic irrational.

For any nonzero v∈S_t(c), ψ(v) is divisible by p^(t−n). Its algebraic norm is the nonzero integer s²+sr+pr² or ps²+sr+r²; the other root 1−α is also p-integral. Thus
`p^(t−n) ≤ |N(ψ(v))| ≤ (p+2) max(|s|,|r|)².`
Combine with the basis inequality. This argument works for p=2 as well and uses one norm at all depths, not an independent selection of short lifts. The usual area/pigeonhole upper bound λ_t=O(p^(t/2)) gives the matching scale.

## Maximal-exponent irrational continuation with exactly the same observations

Choose increasing m_j>n with m_(j+1)/m_j→∞ and set c'=a+Σ_j p^(m_j). For the truncated integer b_j=a+Σ_(i≤j) p^(m_i), the primitive vector (-b_j,1) lies in S_(m_(j+1))(c') and has length O(p^(m_j)). This c' is irrational: if c'=A/B, p^(m_(j+1)) divides A−Bb_j, whose nonzero absolute value is O_B(p^(m_j)) for large j, a contradiction. Both continuations have *identical marked lattices*, not only matching shortest lengths or signatures, through depth n. For example N=3^n is not a threshold after which agreement gives a bound: choose the next nonzero digit arbitrarily far out.

For clarity, the worst residue representative radius of the quotient Z²/S_t in Euclidean norm is Θ(p^t/λ_t), up to an additive O(1): basis reduction bounds a fundamental parallelogram radius by that order; the spacing p^t/λ_t of lattice rows parallel to a shortest vector gives the lower bound by rounding a halfway point to Z². A fixed norm equivalent to Euclidean gives the same scales. Consequently the quadratic completion gives O(p^(t/2)) height for all t (with a constant read from the prefix), while the sparse completion has limsup log_p(height)/t=1. The elementary upper bound is O(p^t) because one can always change x alone. Even restricting to irrational slopes, no classifier on the whole finite jet distinguishes these tail regimes.

## What transfers and what does not

- The [one-height atlas card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md) suggests putting the arithmetic divisibility and real upper bound on one integer. Here the quadratic norm does both; a list of compatible reductions alone does neither. The [residue-tree card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) motivates keeping the marked kernel rather than just its index.
- [March modular-tournament correction](https://github.com/eliottcassidy2000/math/blob/ee5ea8d94839592b0357b4b1483ae333fa07aea5/07-reflections/the-modular-tournament.md): a genuine unimodular change of the two generators preserves the overlap. The index-increasing restriction step is not that action; conflating the two would falsely preserve the shape.
- [July clean rulers](https://github.com/eliottcassidy2000/math/blob/0856bbcf1d56b75bc86128cbe5d3acb1b0751ca4/01-canon/theorems/THM-709-prime-clean-ruler.md): keeping one unit mod p is the essential coordinate choice. It justifies division by ψ(e), not the eventual bound. The norm supplies that missing step.
- [Rule 30 short screw lattice](https://github.com/eliottcassidy2000/math/blob/0856bbcf1d56b75bc86128cbe5d3acb1b0751ca4/research/rule30-traveling-wave-short-lattice.md): transfers the determinant/shape distinction and a short vector as a concrete witness; the orbit identity here is a congruence, not an automaton identity or prime occurrence.

Finite cross-check: all 1,833 (p,n,a,t−n) choices for p∈{2,3,5,7}, 0≤n≤3, 0≤a<p^n and 1≤t−n≤3, using integer Hensel lifts, Gauss reduction and the squared bound; plus 45,825 coordinate checks of the two kernel definitions on s,r∈[−2,2]. These checks support the construction; the argument above gives all depths.

**Reconstruction boundary.** Neither completion is asserted to equal the fixed p-adic logarithm ratio. A quadratic norm closes a *synthetic* one-prime height lane; it is not a determinant closure across several primes, Scholze's proposed geometry over Spec Z, or a recovery of a theorem's unpublished definition. For the guarded rank-three lane, test whether the actual common generator admits an analogous relation whose divisibility and Archimedean size are both controlled. Haar benchmarks and any finite determinant register alone cannot supply that relation. Gilbreath's actual-prime wall is untouched.
