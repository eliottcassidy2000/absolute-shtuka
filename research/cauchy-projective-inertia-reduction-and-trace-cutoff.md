# One residue test for tame projective descent, and the wild trace cutoff

This complements [Weil's coprime marked orbit test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e707081d0a7b5c63252d34937abaf0a15900ff61/research/weil-projective-permutation-odd-orbit-scalar-obstruction.md), which removes a generic scalar obstruction, and [Hadamard's ramified trace hull](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b3788cc1a1de79cafb3981667a49608cdc043fe7/research/hadamard-ramified-orbit-sum-trace-hull.md), which distinguishes orbit stability from integral descent. Here the input is one coherent, already integral projective cocycle. Marked lines may have prescribed permutations, but no line orbit or generic scalar condition is required in addition to the test below.

Let L/F be a finite Galois extension of nonarchimedean local fields with finite residue fields. Write I for inertia, E=L^I, e=[L:E], δ for the different exponent of L/E, and π for a uniformizer of L. Suppose a specified cocycle g_σ lies in PGL_r(O_L). A trivialization means an integral projective change of coordinates B with B^(-1)g_σ σ(B)=1 for every σ; it makes the required label permutation act by the ordinary Galois action on the changed coordinates.

**Tame criterion:** if L/F is tame, such a B exists exactly when every inertia matrix is scalar modulo π. In particular this one residue test removes *both* the scalar and the integral obstruction. No nontrivial unramified test remains after coherence and integrality. It suffices to check an inertia generator in the tame case.

**Wild sufficient cutoff:** in any ramification, it suffices that all inertia matrices are scalar modulo π^(δ−e+2). This exponent is one in the tame case and is sharp for at least some wild extensions.

## Proof: conjugate matrices rather than choosing scalar lifts

On M=Mat_r(O_L), use the genuine semilinear action X↦A_σ σ(X) A_σ^(-1) for any invertible integral lift A_σ of g_σ. Scalar discrepancies cancel. Suppose each inertia lift is scalar mod π^s, so each matrix unit E_ij is carried to itself modulo π^s. This statement does not say that inertia fixes all coefficient jets to that depth.

There exists α∈π^(−(δ−e+1)) O_L with Tr_(L/E)(α)=1. In fact for any fractional ideal J, Tr(J)⊂π_E^a O_E iff J⊂π_E^a Diff^(-1), since J is closed under multiplication by O_L. Consequently Tr(π^(−b) O_L)=π_E^floor((δ−b)/e) O_E, and b=δ−e+1 gives trace ideal O_E. The cutoff s≥b+1 is precisely what makes
```
Y_ij = Σ_(τ∈I) τ(α) · (τ acting on E_ij)
```
integral, inertia-fixed, and congruent to E_ij modulo π. Each error term has valuation at least s−b>0, and the main terms sum to E_ij. The Y_ij form an O_L-basis of M by Nakayama. Uniqueness of coordinates then implies their invariant coefficients are exactly O_E, so M^I is an O_E-algebra freely spanning M after base change.

The residual group Gal(E/F) acts semilinearly on M^I, compatibly with products. Unramified descent is effective by [faithfully flat descent for modules](https://stacks.math.columbia.edu/tag/03O6); it gives an O_F-algebra D whose scalar extension to O_L is M. Its reduction is central simple since it becomes a matrix algebra after residue-field extension. Over the finite base residue field that algebra is split, by the [central division algebra description of Brauer classes](https://stacks.math.columbia.edu/tag/074J) and Wedderburn's finite division-ring theorem. Lift a rank-one matrix idempotent to e_0∈D (D is complete; iterating the idempotent equation in the commutative subalgebra of the chosen lift suffices). The left ideal D e_0 is free of rank r over the base. Left multiplication identifies D with End_(O_F)(D e_0) because it is an isomorphism mod the maximal ideal between free modules of rank r². Thus D is split over O_F.

The resulting two integral copies of the matrix algebra are conjugate by an integral invertible change of basis: their diagonal matrix units decompose O_L^r into r free lines, and the off-diagonal units give compatible generators. In these coordinates the Galois action fixes every matrix unit, so its projective matrices are trivial. This proves sufficiency. Conversely an integral trivialization always makes inertia lifts scalar modulo π in the original coordinates too, since inertia acts trivially on the residue field and scalar reductions are invariant under conjugation. For tame L/E the different exponent is e−1, giving the equivalence.

## Wild sharpness without a scalar obstruction

Take L=Q₂(√2), σ(√2)=−√2, and g_σ=diag(1,−1). This is even a genuine unit-valued linear cocycle. It is projectively trivial modulo π², and δ=3,e=2, so it lies one short of the sufficient threshold. A putative B∈GL₂(O_L) would satisfy diag(1,−1)σ(B)=u B with u a scalar unit. Choose one unit entry from each row of B. Their ratio must be anti-invariant, but every nonzero anti-invariant lies in √2·Q₂ and has odd extension valuation, hence is not a unit. Contradiction. Thus eliminating the generic scalar cocycle and checking trivial inertia on the residue field do not suffice in the wild case. This is a local criterion and does not glue unrelated local actions.
