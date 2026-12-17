# Classical marked-join loss and transport entropy: exact price and cancellation gap

This is a classical integer-lattice test of the neighboring [three-chart gluing defect](https://github.com/eliottcassidy2000/abstract-structures/blob/77dbe58f2a2d729c81fd2f680ca03e0c001541d0/research/three-saturated-lattice-overlaps-hide-arbitrary-torsion.md), not an identification of the announced shtuka. The [Lean arithmetic model](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b6040c98eccabf26088d5d03974e504d9521325a/Edition/P/Auxiliary/G/GlobalArithmeticModelStructure.lean#L46-L53) bounds a prime-weighted sequence of marked join defects by a single transport. Its [transport entropy definition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b6040c98eccabf26088d5d03974e504d9521325a/Edition/P/Auxiliary/P/PartitionPathsAndAdmissibleFunctionals.lean) has a concrete square, independent-columns model. The result below is only about that model, not the real-valued dimension, density, Frobenius, or global axioms.

## One flag, two prices

Choose an invertible D×D integer matrix A with named ordered columns a_i. Put L_i=(span_Q(a_1,…,a_i))∩Z^D, so every L_i is saturated. Let c_i=[L_i:L_(i−1)+Za_i]. The exact local loss at prime p of the i-th join is v_p(c_i), and
```
Σ_p log(p) Σ_i v_p(c_i) = log|det A|.
```
Indeed L_i/L_(i−1) is primitive rank one and the image of a_i generates c_i times its generator. An integral basis adapted to the entire saturated flag gives an upper triangular column matrix with diagonal entries ±c_i. In this common frame there is only one support perfect matching and its transport entropy is *exact* at every prefix. This changes the ambient basis but does not mix, reorder, or replace any named columns.

In a **fixed** ambient basis, let W be a doubly stochastic matrix supported on the nonzero entries of A; in this square model these are exactly the transports once zero-demand identity columns are omitted. Put
```
E(W) = Σ_ij w_ij log |a_ij| − Σ_ij w_ij log w_ij,
```
with zero summands on unused entries. For each allowed perfect matching σ write b_σ=∏_i |a_(i,σ(i))|. Then:

1. At least one transport always has E(W)≥log|det A|. Give each matching probability b_σ/B, where B=Σ b_σ, and let W be its marginals. The excess is the sum of two independently nonnegative terms:
```
E(W)−log|det A|
 = log(B/|det A|) + Σ_i H(σ(i))−H(σ).
```
The first term is determinant cancellation; the second is the loss from remembering only marginals of a joint matching.
2. A transport with **exact** entropy log|det A| exists iff min b_σ≤|det A|. The supported doubly stochastic polytope has the matching matrices as its vertices: Birkhoff decomposition cannot put positive mass on a prohibited entry. A concave entropy achieves its minimum at a vertex, and there its value is log b_σ. The polytope is connected and entropy continuous; combine this minimum with item 1.

The gap can be arbitrarily large with the primitive columns and all intrinsic join losses unchanged. For A=[[1,K],[1,K+N]], take N≥1 and K>N. The two matching magnitudes are K and K+N, so **every** transport overprices the log N join loss, by at least log(K/N). The single adapted basis ((1,1),(0,1)) gives [[1,K],[0,N]], with the same marked columns and *exactly* log N. The two-matching entropy maximum in the original frame is 2 log(√K+√(K+N)), from the elementary binary entropy maximization. This is an overpricing of a supported transport, not a failure of the inequality.

The old [marked clock](https://github.com/eliottcassidy2000/abstract-structures/blob/7d42e07d84b9afa21e0462851de0ed603779e952/abstract-concepts/self-reference-versus-named-arithmetic-clock.md) distinction now separates three objects: the prime-local join indices, the fixed-basis transport bound, and the basis change that makes the latter exact. A hypergraph encoding can preserve the joint matching and its signs or discard them; the fixed-basis bound is not an invariant of the unmarked nerve.
