# Editing h Frobenius-stable directions changes the horizon by at most h

The [orbit-growth profile theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8a15de17301ed76772d884362aaa6fe0173d7c14/research/riemann-frobenius-orbit-window-sharp-profile-classification.md) says the final Smith vector does not determine the stopping time. The [single-coordinate fixture](https://github.com/eliottcassidy2000/math/blob/3049eb986ffdf9d64301fec42cc40a364b3276e3/research/frobenius-all-increment-profiles-hidden-smith-depth-assignment.md) shows an edit can change that time. Here is the sharp bound on how far it can move.

Let the ambient K-space carry a finite semilinear Frobenius action over an unramified extension. Compare two full-rank input lattices L and L' with identical projections to V/E, for a Frobenius-stable K-subspace E of dimension h. For instance, the generator matrices can differ only in h Frobenius-fixed coordinate rows. Let k and k' be the numbers of consecutive conjugates, including the original lattice, needed to reach their respective final sums. Then

    |k-k'| ≤ h.

The actual final hulls need not agree. Under coordinatewise Frobenius a single physical-cell edit changes the stopping time by **at most one**, even if the two final hulls differ. This need not hold for a coordinate direction whose line is not Frobenius-stable; use the span of its Frobenius orbit instead.

## Proof

Write H for the full orbit sum of L, W_j for the image of the j-step sum in H/πH, and projection q:V→V/E. The projected input and its full projected hull q(H) agree for both boards. Let t be the common projected stopping time (take t=0 if the quotient is zero). Neither full board can finish before the quotient finishes. Reduction from H/πH to q(H)/πq(H) is surjective with a kernel of dimension h: the quotient lattice is free of rank r−h. At step t, W_t therefore has dimension at least r−h. A nonfinal W_j must grow on the next step, because W_(j+1)=W_1+σ(W_j) and any stall is already Frobenius-stable. Hence both full horizons lie in [t,t+h]. Nakayama identifies spanning the final residue space with reaching the entire lattice sum.

## Sharpness with the same final hull and same Smith vector

For every h≥1 use a degree f≥h+2 unramified extension and r=2h+2 coordinate directions, with E the first h. Let α have residue degree f. Work first with residue vectors, and lift all generators while adjoining π times the ambient integer lattice. In the old board take one column u with entries

    (α², α³, ..., α^(h+1), 1, α, 0, ..., 0),

and take the final h coordinate vectors as the other columns. The old horizon is h+2: u's conjugates span one new direction at each step in its first h+2 coordinates by the Moore determinant, since the listed coefficients are base-field linearly independent. The remaining h coordinates are already present.

In the new board add αe_i to the i-th of those final h columns. Each such edit changes just one matrix cell. Since α^q≠α, subtracting that column from its first conjugate exposes e_i. Thus after two steps all directions in E are available, and u and its conjugate span both projected directions in its own block. The new horizon is two. Both full hulls are the ambient integer lattice, and both input relative Smith lists have h+1 zero entries and h+1 entries equal to one. The difference h attains the bound. A finite check over F_32 gave successive ranks 2,3,4 versus 2,4 at h=1; 3,4,5,6 versus 3,6 at h=2; and 4,5,6,7,8 versus 4,8 at h=3.

This is a local horizon-sensitivity result for a given Frobenius action. It neither compares arbitrary non-stable coordinate marks nor supplies cross-prime gluing.
