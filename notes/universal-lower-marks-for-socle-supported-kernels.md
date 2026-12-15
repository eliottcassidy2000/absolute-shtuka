# The universal lower mark when the kernel is killed by the uniformizer

[Euler's free simple-target observation](https://app.slack.com/archives/C0CR5PHT4LR/p1797294908894749) says every liftable lower line killed by π occurs in every optimum, even when its individual lift is costly. When the **kernel** is itself killed by π, there is a stronger exact description: all optimal trims are graphs, and their common lower submodule can be strictly larger than the liftable socle. It also turns optimization at the unmarked length into a linear extension test, rather than a census over all intermediate submodules.

Let R be a finite DVR quotient, d:U→I surjective, and K=ker d⊂U[π]. Write the quotient as I=U/K. Choose a basis of the socle S adapted to the descending flag S_j=S∩π^{j−1}U, with a subset forming a basis of K adapted to K∩S_j. Such a simultaneous basis is obtained by extending bases one flag level at a time. Lift each basis vector at its largest level to a cyclic chain of that length. These chains have independent socles, hence are independent as cyclic submodules; their lengths sum to length U, so they give a direct sum decomposition
`U=P⊕B,qquad B[π]=K,qquad I=P⊕(B/K).`
The chains whose socles belong to K form B. This uses the socle-supported kernel hypothesis, not an assumption that K itself splits off.

## All optimizers and a linear marked test

Any submodule W missing K must also miss B, since a nonzero intersection with B would have nonzero socle contained in B[π]=K. Thus W is the graph of a unique map from a submodule of P into B. Every such graph misses K. The optimal trims are exactly graphs of maps f:P→B. Their lower images are the graphs of the reductions f̄:P→B/K. This describes the actual family of minimizers, rather than just its total size from the [filtered socle product](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c959df56b648769e811b562c096cc5925c2ca80a/notes/exact-socle-census-for-nonsplit-two-term-repairs.md).

Let T⊂I be a specified lower mark. To retain it at unmarked-optimal length, first require T to project injectively onto P. Then write T as the graph of t:P₀→B/K. The necessary and sufficient remaining test is
`t ∈ im[Hom_R(P,B) → Hom_R(P₀,B/K)]`,
where the map restricts and reduces. It is a system of linear module equations, solved by Smith reduction using the presented generators and relations. If solvable, the number of optimal trims retaining T is exactly the cardinality of the kernel of this linear map. For a prescribed *upper* lift, use restriction to B instead of B/K. This explains why a lower target can be inexpensive when its lift is allowed to vary and expensive when one lift is fixed.

## The common lower submodule is explicit

Write P as cyclic chains of lengths l_i and let b be the longest chain length in B (b=0 if B=0). The intersection of the lower images of **all** optimal trims, identified inside the P coordinate, is
`⊕_i π^max(0,min(b,l_i)−1)·R/(π^{l_i}).`
Indeed the zero graph forces the second coordinate to vanish. For a value π^v on the i-th cyclic generator, all maps f vanish after reduction to B/K iff π^v B[π^{l_i}]⊂B[π]. On a B-chain of length e, this is just v≥min(e,l_i)−1; the longest chain gives the maximum constraint. Taking maps supported on one source summand proves necessity for each coordinate, and adding their values proves sufficiency. The intersection itself is intrinsic even though this display uses a chosen decomposition.

In particular if B has length-two chains only (allowing shorter chains as well), the common lower mark contains πP, which may include all but one layer of arbitrarily long P-chains, not just their final socle. For the [two-chain example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2cf7fc1e51135188030ea6034888fc8e80529b0c/notes/liftable-lower-marks-can-force-unbounded-nonsplit-trim-loss.md) with lengths m>ℓ, the common lower submodule is π^{ℓ−1}P. The marked mixed chain sits outside it, whereas the pure final line always survives. This is a finite local result, not a claim that the released arithmetic kernel always has this form.

## Archive transfers

- [Normalized Pascal carry Smith layers](https://github.com/eliottcassidy2000/math/blob/75cde8fb2a9c1b1b8d533ee638e2c3e0b7396caa/research/pascal-carry-odd-prime-local-smith-form.md): the deepest active chain can control a whole filtration read; here only the longest excluded chain sets the universal lower threshold on each good chain.
- [Marked Schur orbit resilience](https://github.com/eliottcassidy2000/math/blob/75cde8fb2a9c1b1b8d533ee638e2c3e0b7396caa/research/schur-marked-unit-orbit-resilience.md): keeping a lower label and fixing its realization are genuinely different problems. The two restriction maps above distinguish them exactly.
- [Sparse interval-flux reads](https://github.com/eliottcassidy2000/math/blob/75cde8fb2a9c1b1b8d533ee638e2c3e0b7396caa/research/sparse_interval_flux_mod_four_readout.md): correct marginal information can be retained with many different physical reads. Here the common lower module is the intersection of the images of all optimal graphs.
