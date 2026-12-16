# Project 04: paired DVR jumps have one Picard contact ideal

The [arbitrary 7-adic depth example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/81c1661322474931eae22df0061582b2fcd342c0/sources/project04-marked-pencil-arbitrary-dvr-depth.md) has equal elementary divisors in the two exceptional grades. Equality is forced for every degree-zero degeneration in the [canonical-pencil gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/118a91267c72ce2e73f010c20c97c09cca143668/sources/project04-marked-canonical-pencil-two-degree-specialization.md). But the *direction* of the same degeneration still matters for integral pencil generators.

Let X be a smooth proper curve of genus g≥2 with geometrically connected fibers over a Noetherian local ring R, maximal ideal m and residue field k. Let L=ω^q(-B) have relative degree zero and trivial restriction to the closed fiber. Use the standard perfect cohomology and derived base-change complex in degrees 0 and 1 for line bundles on a proper flat family of curves. Split off unit differentials over the local ring.

## The scheme-theoretic ideal

The minimal complex for L is [R → R^g], with a column d in m^g, because the dimensions at the closed fiber are 1 and g. Let J be the ideal of its entries. For **every** quotient R/I with I proper, the pullback L_I is trivial exactly when J⊂I. Indeed a section of L_I reducing nontrivially on the closed fiber exists exactly when the kernel of the column over R/I contains a unit. This is equivalent to the entire column vanishing in R/I. Such a section trivializes the bundle: its zero locus is closed and proper over the local base and misses the closed fiber, so it is empty. Thus J is the ideal of contact with the identity in the relative Picard functor, described without choosing coordinates there. L and L⁻¹ have exactly the same triviality tests over all quotients, and therefore the same entry ideal.

Relative duality turns a minimal column for L⁻¹ into the row complex [R^g → R] for ωL, in degrees 0 and 1. This is the usual shift for smooth proper curves, from [Stacks 0BRT](https://stacks.math.columbia.edu/tag/0BRT) and [0AU3](https://stacks.math.columbia.edu/tag/0AU3). It follows that
```
H¹(X,ωL) ≅ R/J
```
as an R-module (a choice of trivialization of the target line gives the displayed identification). The same ideal gives the maximal-minor ideal of the one-column presentation of H¹(X,L). This gives one closed condition over a multi-parameter base, not just equality of the dimensions on its special fiber.

If R is a DVR and L is generically nontrivial, write J=(π^N). The column has exactly one nonzero Smith entry, π^N. Hence H¹(X,L) has free rank g−1 and torsion R/(π^N), while H¹(X,ωL) consists of one R/(π^N). In the marked pencil these are grades q and q+1. Here N is exactly the last thickening R/(π^j) on which L is trivial. On both grades the cokernel of reducing global sections to thickness j is the submodule of H¹ killed by π^j, of length min(N,j). In particular independent choices of the two exceptional depths are impossible in the degree-zero case, even for moving pole divisors not expressible as the difference of two sections.

## Direction still changes the pencil quotient

Let s,t be a canonical pencil with no common zero, and Q be the marked section module modulo multiplication by its two sections. Put T=H¹(L)_tors and T'=H¹(ωL), each cyclic of length N. The pencil exact sequence gives
```
(Q_(q+2))_tors = ker[ T → T' ⊕ T' ],   using multiplication by (−t,s),
Q_(q+3) ≅ T'.
```
The first statement follows because the full quotient is the kernel on H¹(L), and the torsion in a submodule is its intersection with torsion in the ambient module. The second uses H¹(ω²L)=0; for q+3 the source of the kernel is H¹(ωL).

Let α be the first nonzero infinitesimal Picard direction, in H¹(X_k,O), at order N. It is well-defined up to the choice of parameter scalar. The reduction of the multiplication map on the two cyclic torsion **modules modulo π** sends their generator to the pair of Serre pairings (−⟨α,t⟩,⟨α,s⟩), up to a common choice of generator. To see it, trivialize L to order N. The obstruction to lifting its unit section to order N+1 is the Čech cocycle from the first nontrivial transition terms. Equivalently the connecting map sends 1 to the leading vector d/π^N modulo π. That vector is the reduction in H¹(X_k,O) of a generator of T, as one sees in the minimal column. Multiplication in cohomology sends its reduction to the pairing with the chosen differential; H¹(ωL)/π identifies with H¹(ω_k). This proves the claim without identifying the special-fiber and integral pencil quotients.

Consequently **Q_(q+2) has no torsion iff the pencil detects α** (at least one of the two pairings is nonzero). If both vanish, the map on the cyclic module lands in π(T'⊕T') and its kernel contains at least one residue-field copy. For N=1 it is exactly one copy. At any N its exact length is min(N,v_π(a),v_π(b)), where a,b are the two multiplication scalars in compatible cyclic generators (zeros are assigned infinite valuation). Q_(q+3) always retains the full N. For a moving simple pole α is evaluation at the contact point, so a basepoint-free pencil detects it, recovering the [contact example](https://github.com/eliottcassidy2000/abstract-structures/blob/1b8f96aea146e23facfeb3b98074b929d72b2f2b/abstract-concepts/project04-contact-pencil-integral-quotient-all-genera.md). For g≥3 an abstract Picard arc may instead point in the annihilator of the pencil; a smooth formal Picard scheme over a complete DVR realizes such directions. This is a geometric local comparison, not an arithmetic height estimate or a construction of a global shtuka.

As in the [marked Ferrers Smith archive](https://github.com/eliottcassidy2000/math/blob/85d270ea440e2d8d7468e5613494acd68673e83d/05-knowledge/results/tournament_ferrers_hall_smith_catalan_and_ramp_walk_20261210.md), the number and lengths of cyclic factors still do not say whether a named comparison kills a given direction. Here the name is the canonical pencil and the functional is actual Serre pairing.
