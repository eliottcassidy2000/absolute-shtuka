# Exact separate Witt clocks can pass any finite common-frame test

The [pinned Witt completion and overlap test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/06e6ea0ce2b6e4e569b9029e5fe0baa0845c88aa/sources/heraclitus-witt-frame-marked-frobenius-overlap-digit-gate-20261215.md) establishes a shallow digit gate when the exact clocks commute. Merely giving each clock its exact order is not a substitute for that hypothesis. The following counterexample has trivial pairwise overlap and its individual actions are exact integrally, not just on truncated rings.

## Rank-two holdout at every precision

Fix p and k≥1. Let R=W(F_(p^6)) with Witt Frobenius σ, and write U(x)=I+xE_12. Choose a∈R with
    (1−σ³)(1−σ²)a nonzero mod p.
Such a residue exists for every p: the corresponding linearized polynomial is X−X^(p²)−X^(p³)+X^(p⁵), nonzero of degree p⁵ below p⁶ even in characteristics 2 and 3. Put B=U(p^k a) and define
    T₁=σ³,     T₂=B σ² B^−1=U(p^k(a−σ²a)) σ².
The first clock has exact order 2, the second exact order 3 by conjugation. Both named coefficient matrices have determinant one. The coefficient subgroups intersect only in the identity, so every overlap relation holds exactly. Modulo p^k the standard frame works for both. But their commutator is
    [T₁,T₂]=U(p^k(σ³−1)(1−σ²)a).
It is not the identity modulo p^(k+1), and over R it has infinite order since U(x)^n=U(nx). Consequently no common frame exists even modulo that next digit: a common frame would represent the clocks as commuting powers of σ. This exhibits the holdout at the precise next digit while keeping the original two orders and determinants intact.

## What can replace exact commutation

It is sufficient to know that the joint generated semilinear group G is finite. Let H be its cyclic coefficient image. Pick a word W in the marked clocks projecting to a generator τ of H, let h=|H|, and let a_i satisfy that T_i projects to τ^(a_i). Test
    W^h ≡ I,     T_i W^(−a_i) ≡ I
modulo p for odd p or modulo 4 at p=2. Each tested word is linear and torsion under the joint finiteness assumption. The congruence subgroup is torsion-free at the stated depth (as in the linked overlap test), so these are exact equalities. They exhibit G=⟨W⟩ mapping isomorphically to H. Conversely a genuine common frame gives all these relations. Finite Galois descent for modules then gives the actual invariant frame; see [Stacks, Galois descent](https://stacks.math.columbia.edu/tag/0CDQ). In fact it suffices to certify torsion for the individual tested discrepancy words, not for all of G. The test uses at most one word per clock plus the generator order relation.

This distinguishes three data levels: individual finite orders, exact joint finite relations, and a common invariant frame. The counterexample does not concern the correctness of the Lean completion: the cited source establishes completion of given rows, not compatibility of these imposed clocks.
