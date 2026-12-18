# Erasure verification on a common integral frame is polynomial at fixed redundancy

The [supplied-bank complexity split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/513cbd2ce449daa492c78d66d5878379fee7d87f/sources/heraclitus-witt-supplied-bank-robustness-complexity.md) gives polynomial verification at fixed rank and coNP-completeness with variable rank and fault budget. There is another tractable end: **fixed redundancy** (number of names minus full target rank). Here one integer kernel computation gives a factorization-free test of all losses, and retains the full failed target quotient, not just its first bad prime.

Assume the proposed common integer chart gives a supplied matrix A: Z^n → L, where L is free of rank r, and require all of L to remain spanned after deleting names, with coefficients allowed to be recomputed. An initial Smith test rejects if A is not onto. We are preserving its **full** target rank, not a smaller truncated rank. Put c=n−r, and let K be the n×c matrix of any integral basis for ker A. Its rows keep the original named coordinates.

## Exact quotient under erasures

For a set E of erased coordinates and its complement J, identify Z^J with its coordinate submodule of Z^n. Then there are natural isomorphisms

    L / A(Z^J) ≅ Z^n /(ker A + Z^J) ≅ Z^E / K_E Z^c,

where K_E is the matrix of the rows named in E. The first is induced by A using surjectivity; the second is induced by forgetting every unerased coordinate. It follows that:

- deletion of E is safe if and only if K_E is surjective over Z;
- the Smith factors of K_E give the full obstruction, including rank loss and every primary depth, at once;
- locally, a deletion is destructive at p exactly when the rows in E of K are dependent over F_p. In matroid language the destructive deletion contains a circuit in the **dual** matroid, and the first failure over all primes is the minimum size of such a circuit;
- the same quotient identity applies to reduction modulo p^k. There is no claim that a basis computed only in a modular Hom space lifts: take the integral kernel of the supplied coordinate matrix first.

## Fixed-redundancy algorithm

For r>0, deleting more than c names is automatically destructive. Enumerate row sets E of K of sizes at most c, and for each compute the gcd of its maximal row minors (zero for deficient rank), or its Smith form if the exact obstruction is needed. The first set with gcd different from 1 gives the first destructive deletion; if every such set succeeds, the first failure is c+1. For c=0 this means one deletion, as expected. The number of small minors tested is at most the sum of binom(n,e) binom(c,e) over e≤c, and all are polynomial when c is fixed. Computing the integral kernel and bit bounds use ordinary polynomial-time integer normal form. No prime factorization, prime-pattern stratification, or enumeration beyond c is needed. The fixed-rank algorithm from the supplied-bank result works at the opposite, low-rank end.

## Full redundancy tolerance has a binary obstruction

Suppose r≥2 and c≥2. It is **impossible** to tolerate every c-name loss, even just at 2. If every c×c row minor of K were odd, choose one c-row basis and send it to the coordinate basis over F₂. Each remaining row has all entries 1: replacing each basis row in turn must still give a nonsingular minor. There are at least two such remaining rows, so a c-subset using both is dependent. In contrast, for c=1 the entire redundancy is usable exactly when the primitive kernel vector has every coordinate ±1. For r=1 it is usable exactly when every original named scalar is ±1. Thus the open field-size requirement already fails integrally at the binary place, with no odd-prime computation.

For an explicit two-redundancy fixture, take

    A = [ -1 -1  1  0 ; -1 -3  0  1 ],
    K = [ 1 0 ; 0 1 ; 1 1 ; 1 3 ].

The final two columns make A onto and the first two kernel coordinates are free, so K is an integral kernel basis. Every single row is primitive, hence every single deletion is safe. Deleting names 3 and 4 leaves target quotient Z/2, detected by the complementary 2×2 determinant, not by a rational rank drop. Replacing entry 3 by 1+p^a produces exactly Z/p^a at this deletion (for prime p and a≥1) without changing single-deletion safety.

## Cross-topic checks

The [marked lattice card](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-integral-lattice) motivates preserving the actual integer module rather than its rational or mod-p shadow. Three older trails were compared: the [October Gale/run-observer decomposition](https://github.com/eliottcassidy2000/math/commit/e02f4f5b137eda4c1cd7b15d995d8fcbcf5a6965) suggested passing to a complementary representation but does not identify integer torsion; [unimodular Bézout owner transport](https://github.com/eliottcassidy2000/math/commit/c7e1a0ac113270987fc72e39b059869c722df906) motivates keeping original named columns under a basis change; the [affine last-two-direction Smith computation](https://github.com/eliottcassidy2000/math/blob/b0de9200124847fb7f627648ba12faf4b6d833fc/05-knowledge/results/hilbert12_affine_plane_last_two_smith_20261210.md) distinguishes an exact quotient from a capacity count. Also compare the [named-column Fano complements](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5201b21c4b576673f606f7adb2323447f56ec4ed/sources/riemann-witt-named-rank-three-deletions-fano-complements.md): this is an integral complementary-row test, not a line-cover optimum over one finite field.

The proof begins *after* an integral comparison frame, its target, and its named columns have been supplied. It neither extracts that frame from the original Lean declarations nor provides a Frobenius comparison or a frozen coefficient bank.
