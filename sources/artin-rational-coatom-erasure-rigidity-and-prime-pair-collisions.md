# Rational Artin coatom erasures: the first collision is unique

Let the order of a rational cyclic factor divide m. Retain rank and all divisor traces except a nonempty set of coatoms m/p, for distinct primes p in S. Put p₀=min S. The first ambiguous rank is **m(1−1/p₀)**, and at that rank there is **exactly one ambiguous pair**, even if many coatoms are erased. Compare the [permutation theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b50657ae2398579a3b23f9808ebb565d83bd423b/sources/ramanujan_artin_rectangular_and_coatom_trace_erasures.md), where the same erasure has first rank m and one collision of size |S|+1. This is a local statement about rational cyclic factors, not general Artin holomorphy.

## Proof

Let P_d be a d-cycle permutation character and V_d the rational cyclotomic character of dimension φ(d). Write any difference of competing characters as
```
Δ = Σ_(p in S) h_p (p P_(m/p) − P_m).
```
Indeed the summand has trace m at its own coatom and zero at every other divisor, including m; the permutation basis P_d is triangular on divisor traces and spans the rational characters. At V_m the cyclotomic coefficient of Δ is −Σh_p. At V_(m/p) it is p h_p−Σh_p. Both are integers, so p h_p is integral; also Σh_p is integral. Distinct prime denominators force every h_p to be integral, by multiplying through by their product and reducing modulo each p in turn.

Select d|m with probability φ(d)/m. Let B_p indicate d|m/p. These are independent Bernoulli variables of means 1/p by product factorization of φ. The first rank supporting a given nonzero difference equals the dimension of its positive part, or
```
(m/2) E |Σ h_p (pB_p−1)|.
```
Conditioning on B_p and averaging over all other terms gives the sharp lower bound m |h_p|(1−1/p) for each p. The unit vector h_(p₀)=1 attains the stated rank. Any other nonzero coordinate has strictly higher lower bound, and a larger h_(p₀) does too. At the first rank there can be no common summand; the positive and negative parts of this single difference give exactly one unordered pair. Adding common trivial summands gives ambiguity at every larger rank.

At m=6 erasing both coatoms, the rational rank-three pair is V₁+V₃ versus V₂+V₆. The rank-six permutation triple is thus not the first collision in the rational model.

## A different low-rank shape: pair sums inside one divisibility class

Suppose m is squarefree with every prime divisor in [a,2a), a the least. At ranks R less than both 3(a−1) and the smallest composite cyclotomic dimension, each factor has at most two nontrivial prime blocks. For a list L of those blocks, trace at d is R−Σ_(p in L,p∤d)p. If the trace at 1 is retained, two distinct lists have equal prime sums. Any low-rank collision must be two distinct unordered pairs (repetition allowed) with equal sum s, since one prime cannot equal two primes in this interval. The pairs cannot share a prime. Any retained divisor d must either contain all their primes, or none: a proper nonempty common subsum would equate two distinct singleton primes. Conversely these conditions suffice, with first rank s−2 for that pair of lists.

Equivalently classify prime divisors by their divisibility bit vectors on the retained d. Within this rank range, the first collision comes from the least repeated two-prime sum inside *one* class. If a pair collision uses k distinct primes and every divisor can be read, its difference occupies exactly (2^k−2)2^(ω(m)−k) slots. At m=17·23·29 the two early lists (17,29), (23,23) have rank 44 and differ at all six nontrivial proper divisor reads, while agreeing at 1 and at m. At ranks through 47 this is the unique competing pair up to common trivial padding, so 2e+u≥6 is the necessary and sufficient budget for adversarially placed e wrong reads and u erasures in that range (only ranks 44–47 admit any collision). This uses the same placement criterion as the [prime-chain error/erasure problem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/989f2e53d03365ead5cfacfcf07dc07fea6d766a/sources/artin-rational-prime-chain-error-erasure-threshold.md) but a different support shape.

## Complex version: the largest erased prime wins

Here an erased coatom means the entire Galois orbit of that power trace; retaining any member forces equality on the orbit for integer multiplicities. Put P=max S. The first complex rank is **m/P**, and there is one **P-way collision** there. Its factors have eigenvalue-index multisets given by the P residue classes modulo P (each eigenvalue in the class occurs once).

To prove it, let z(j) be the signed integer difference of multiplicities of ζ_m^j. Its discrete Fourier transform is zero except at frequencies k with gcd(k,m)=m/p for p in S. Fourier inversion decomposes it as Σ f_p(j mod p), each summand of mean zero. Comparing tuples differing only at p shows every difference f_p(u)−f_p(v) is integral; mean zero implies f_p(u) in (1/p)ℤ. Since the sum is integral on every tuple, multiplying by the distinct prime denominators and reducing modulo p shows every f_p(u) is itself integral. CRT makes the residues independent. Condition on one residue and use convexity of absolute value: the positive-part rank is at least (m/2) E|f_p| ≥ m/p for each nonzero summand. Thus at rank m/P only the P leg can occur, where its entries must be one +1, one −1, and otherwise zero. The two factors cannot have any common summand at this rank. This classifies every ambiguous pair and gives the single P-way class.

For m=6 with both coatoms erased, the first collision is now rank two, with index sets {0,3}, {1,4}, {2,5}. The comparisons are therefore: permutation rank six, three-way; rational rank three, two-way; complex rank two, three-way. The underlying Fourier character argument uses only the local cyclic observation model.
