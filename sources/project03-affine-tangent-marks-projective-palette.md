# Affine tangent marks give a projective palette

This continues the rational-shift [denominator gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89e7033278cf3740c598e4d13868b11621c1f9cb/sources/project03-rational-tangent-progression-denominator-gate.md) and the independent [rational-mark rigidity result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5b800bb22bb9f88aa9b22c0197d2cf59680b284/sources/project03-tangent-rational-mark-rigidity-and-sharp-run-constant.md). A shift may itself depend on the rotation: β=rα+s, r,s rational.

**Theorem.** Use the same one-sided shrinking window with n h(n)→τ>0 and fix a sign. Arbitrarily long progressions occur arbitrarily far out iff there are reduced approximants P/Q of that sign, with Q²|α−P/Q|→0, satisfying rP+sQ∈Z.

With the notation of the denominator gate, the constant read now is
```
D=d x_j−(n+jd−r)ε=(n−r)p−d(k+s).
```
It lies in (1/B)Z for B a common denominator of r and s. The bound is K/i+(1+|r|/(n+id))K/(L−1−i), by the same two late same-side reads. Once this is less than 1/B, D=0; then (n−r)P/Q−s∈Z, equivalently nP≡rP+sQ mod Q. The last time gives Q²|α−P/Q|→0 with length, since d≥Q and n+jd−r≥jd for n>r.

Conversely the congruence has one solution class mod Q because gcd(P,Q)=1. Choose n in that class with Q≤n<2Q, and use step Q. At these times x_j=(n+jQ−r)(α−P/Q), by the congruence and the small error. For any k<τ one can take L with (L+2)²Q²|α−P/Q|≤k, all Q large enough; the O(1) shift in length does not change the leading constant √τ.

**Projective palette.** For prime ℓ take β=(uα+v)/ℓ over all nonzero (u,v) mod ℓ up to nonzero scalar. Each of the ℓ+1 marks picks one primitive projective class [P:Q] in P¹(F_ℓ), via uP+vQ=0. Multiplying the mark by a nonzero scalar does not change the existence of long runs, though it changes the legal starting class. For any fixed sign, homogeneous unboundedness is exactly the union of these ℓ+1 tests. At ℓ=2, the marks α/2, 1/2, (α+1)/2 separate the even-numerator, even-denominator and both-odd classes, respectively. For a finite collection of primes, one can select one mark per prime that works on a common sequence of reduced approximants by pigeonhole on the product of these palettes. This is not a statement about simultaneous runs at the same starting time: the individual residues of n can differ.

A rational mark tests only the denominator and can overlook the whole projective split. A general unrelated irrational mark still lacks the discrete determinant gap.
