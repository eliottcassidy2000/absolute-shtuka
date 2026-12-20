# An even seam blocks equivariant boundary conjugacy, even when ranks agree

The [complement-to-boundary theorem](https://github.com/eliottcassidy2000/math/blob/fa3eb33add616103d627fef9310989f9f06fffb9/research/project11-hyperbola-complement-filtered-simplicial-homology.md) averages a triangular conjugator over odd stabilizers. That oddness is essential for conjugacy **on the named chains**. Even a two-position seam gives an obstruction to every equivariant conjugator, not only the averaged triangular one. Nevertheless a filtered homology bound still applies to the invariant read ranks.

## The two-position obstruction

Use the full two-position downset with bases e=empty, a, b, c={a,b}, and let the involution swap a and b, fixing e and c. Set N=1+swap. Then im N is the binary line through p=a+b, and the invariant subspace is span(e,p,c). On it the augmented simplicial boundary kills e,p and takes c to p. The complement difference instead kills e,p and takes c to p+e. Hence their images **on invariant chains** are different lines. Any equivariant map preserves im N, so it cannot carry the first image line to the second. This rules out all equivariant isomorphisms intertwining the two differentials on the full named chains.

The small model is an allowed line-even downset inside a larger shared-bit block: in a four-position circle take just two opposite vertices and their edge, with the other positions available but not used. The mask is proper and the downset is stable under the half-turn. This is not a claim that a specific degree cutoff alone produces that downset.

On the invariant chains in this example both ranks are one. For the simplicial boundary the norm line is killed in homology; for the complement read it survives and agrees with the class of e. Thus the obstruction is the relation to the *named norm line*, not a different rank or homology dimension.

## A bound that survives every stabilizer

Keep any rotation-stable allowed-mask downset and its invariant face space. The complement difference D strictly lowers face size, and the part lowering by exactly one is the ordinary augmented boundary ∂. If n is the invariant chain dimension and β_inv is the homology dimension of ∂ **on invariant chains**, then

    rank D ≥ rank ∂,
    dim ker D ≤ (n+β_inv)/2.

For the first inequality, take a homogeneous preimage basis whose ∂-images are independent (choose separately at each face size). Their D-images have the same leading homogeneous pieces, so are independent by descending face size. The second follows from ∂²=0. Subtract one if removing the unmixed empty-face bit. Equivalently the filtered complex for D starts with the homology of ∂ on the invariant subspace and can only lose classes under higher drops. This argument uses no averaging. In even order, taking invariants of ordinary homology is not a substitute for taking homology of invariant chains.

The result explains a genuine distinction between forgetting the seam and lifting a read back to named chains. It does not assert that the bound is strict at a Witt degree cutoff or settle integral descent.
