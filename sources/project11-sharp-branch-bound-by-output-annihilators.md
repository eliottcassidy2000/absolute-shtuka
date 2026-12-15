# A sharp finite-precision branch bound for the fresh Witt output

This complements [the three-way mark in stage_member_lifts](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5655c40b6cf1ebaeb7110c69330531c04d4568d0) and [the actual scalar evaluation row](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d0fd49c44dcd94f97e6be22b0acee054622b0f54/sources/weil-project11-terminal-evaluation-dual-read.md). It applies after fixing a finite common output menu, not to an unbounded source menu for all primes.

## One prime

Let R=Z/p^H or a truncated unramified Witt DVR, and let V=R^d be the common output coefficient space after imposing the two upper caps, if a free basis for it is chosen (or work in the ambient d slots and treat the caps as fixed additional cuts). Each factor f uses its own witness slots. Let U_f⊂V be the output image of all tuples satisfying that factor's equations at the requested precision. A fixed ambient cut U_0 is allowed. The exact jointly feasible output space is
```
U_0 ∩ ⋂_f U_f.
```
This identity uses independence of the witness slots **conditional on the same high-precision output**, not merely equality after reducing outputs to a lower level.

There is a set of **at most d factor labels** giving exactly the same full intersection at height H, with U_0 retained. Consequently those same labels suffice for its image at every lower target depth and for every subsequent marked evaluation. Proof: use the perfect R-valued pairing on V and form S=U_0^⊥+Σ U_f^⊥. Double annihilator holds by Smith normal form over the chain ring; the full intersection is S^⊥. Every submodule of R^d needs at most d generators, again by Smith. Take a union of generating lists from the named U_f^⊥ and U_0^⊥. Choose vectors from the union whose images form a basis in S/pS, then use Nakayama. Their factor labels suffice. If the fixed U_0 already contributes dimension b in S/pS, only dim(S/pS)−b≤d−b factor labels are required. This shares labels across outputs; choosing one set per evaluated row can overcount.

**Sharpness.** Use d cuts x_i=0, all over the same R, and evaluate x_1+…+x_d. With every cut the observable is identically zero. Deleting any one leaves a unit output, even modulo p. Thus the bound applies to a single scalar observable and cannot in general be lowered just because the target is one-dimensional. At d=3 this is compatible with genuine three-way defects.

## Finite set of primes

Choose the preserving labels separately at each prime on its actual height-H presentation and take their union. This uses at most the sum of the local d−b bounds. This sum is worst-case sharp: give each prime disjoint labels whose cuts there are its d coordinate hyperplanes; at the other primes let those labels impose no constraint. These cuts can be encoded by one integer matrix per label using CRT (choose each required coefficient to be a unit at its own prime and zero to the required precision elsewhere). It does not produce source-controlled heights.

## How to use it

Eliminate each factor's separate witness block **at the checking precision** and form the annihilator rows on the actual common output space. Record both the resulting short list of factor labels and the selected annihilator vectors. Annihilators allow a minimal failing replacement test for a proposed common menu without requiring all witness residues to agree across primes. Do not replace the intersection of the high-precision images with the intersection of their individually reduced images: that is exactly the order-of-operations failure in the [three-way example](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5655c40b6cf1ebaeb7110c69330531c04d4568d0). The [normalized terminal evaluation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3e064a8e9853cf3de4500f87f14de40c099ea04a/sources/project11-normalized-output-evaluation-and-stage-weight-gluing.md) can then be applied to the resulting intersection. This is a local certificate within a given menu, not a bound on d in the actual first Witt cut, a shared integral lift height, or an absolute shtuka.
