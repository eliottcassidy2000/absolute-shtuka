# Prescribing the bad primes of a fixed rank-one Smith bank

Let A be a finite set of positive integers and use the forward columns e₁,e₂,(1,d) for d in A. A rank-one idempotent is required to retain the Smith factor of each column. Put S(A) equal to its set of locally impossible primes.

**Classification.** A prime p belongs to S(A) iff the residues of A contain every nonzero element of F_p. Thus only primes p≤|A|+1 can be bad. Every nonempty finite prime set S occurs as the *exact* bad set in this family, and the minimum number of added columns is max(S)−1.

**Height.** If S(A) is empty, the same fixed bank has one integral projection of entrywise height at most (1/2+o(1))B² preserving all Smith factors at every prime up to B. It has one all-place integral projection iff A is contained in {2}; in that case height one works. For every other locally feasible A the least height exceeds B for all sufficiently large B.

## Local law and sharp realization

A rank-one idempotent v(a,b) over F_p exists with this row precisely when (a,b)≠0 (choose v dual to the row). Keeping the two axis columns requires a,b≠0. Set t=−a/b; the other tests require t to lie outside the residues of A. So the bad set is exactly the asserted set of full nonzero covers. A successful row at p lifts to all p-adic precisions, for example normalize a=1 and choose v=e₁ with a suitable lift of b. This compares the actual columns, not their unmarked isomorphism type.

For a nonempty target S, put P=max(S) and make P−1 columns. For p∈S prescribe the i-th d modulo p as 1+((i−1) mod (p−1)) for 1≤i≤P−1. For every other prime p≤P prescribe d≡0. Chinese remaindering gives positive d's, distinct already modulo P. All primes above P escape by the counting bound. Conversely an obstruction at P requires at least P−1 added columns. For example A={6,12,18,24} has exactly the bad prime 5. The set S can contain 2; its sole nonzero residue is then explicitly hit.

This is the one-dimensional projective pencil: the two axis columns remove two covector points, and each additional column removes exactly one. Filling all remaining points at a chosen prime is a literal cover, not an asymptotic rank heuristic.

## Quantitative all-prime finite gluing

Suppose S(A) is empty. The forms (a,b,(a+db)_(d∈A)) have pairwise nonproportional linear parts, are locally admissible by the same calculation, and are positive on the box B<a,b<(1+ε)B. The finite-complexity [linear-forms theorem](https://annals.math.princeton.edu/2010/171-3/p08), made unconditional in all complexities by [Green–Tao–Ziegler](https://annals.math.princeton.edu/2012/176-2/p11), therefore gives simultaneous primes in that box with a≠b for all sufficiently large B. In particular the row is primitive. Repeating the [three-mark Bézout normalization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d8c86a06c5a94816d1a38fcb86779f88c3431c03/research/weil-three-mark-projection-height-prime-constellations.md) gives v=(u,w) with |u|≤b/2 and |w|≤a/2+1/b. Let ε decrease to zero after taking the upper limit.

An all-place row has |a|=|b|=1. The only positive slope d for which |a+db|=1 is d=2, requiring opposite signs. Thus if any d differs from 2, at large B at least one of a,b has magnitude >B for every successful row, and so does the full idempotent height. If a bad prime exists, no integral projection can pass any cutoff containing it, independently of height.

## Connections and limits

The [paired projection spread atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/493fc9c8e1ccd431125261b7dacc4839f689abcd/concepts/marked-integral-lattice/paired-projection-spreads-and-smith-gluing.md) supplies the marked covector carrier. The [frieze unit-seam capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md) is the complementary projective-line mechanism: here one must avoid the full pencil, not pack pairwise distinct reductions into it. And the [squarefree CRT bit atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42-structural-cross-index.md) has the same separation of prescribed prime coordinates, but the bound on the number of blocked places here comes from projective incidence. This does not claim that finite local success constructs an arithmetic base or a Frobenius modification.
