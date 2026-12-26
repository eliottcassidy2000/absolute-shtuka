# M82773 w748488 and w820517: unit predicates already determine the valuation ring and the normalization

Pinned original [M82773 L1098–1175](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M82773.lean#L1098-L1175), parallel [edition L1105–1182](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/AdditionalResults/P/PlacesValuationsAndZeroDensity.lean#L1105-L1182).

w748488 / valuations_eq_of_surjective_equiv: two surjective valuations into the multiplicative ordered integer group with zero, with the same valuation subring, agree. Actual argument: equivalence of order comparisons from equal subrings, choose π1 and π2 taking exp(1), show v2(π1)=exp(1) by comparing the least element >1 in each image, then multiply arbitrary x≠0 by π1^(-log v1(x)) to make a unit. w820517 / isUnit_iff_val_eq_one2: an element of the place ring is a unit iff its value is 1; both x and x⁻¹ belong to the subring exactly in this case. Next begins w261507 / placeRing_isDVR, not credited as full proof here.

## Stronger exact observation theorem

For any valuation ring O in a field F (no discreteness, rank-one or finite residue assumption), let U=O^×, viewed as subset of F. Then
**O = U ∪ (U−1)**.
Proof in additive valuation convention ν(0)=∞: if ν(x)=0 it is a unit; if ν(x)>0 then ν(x+1)=0, including x=0. If ν(x)<0 then ν(x+1)=ν(x)<0, so neither is a unit. The nonarchimedean equality for unequal values follows from the valuation axiom. This identity holds even for the trivial valuation. In particular equality of ambient unit predicates alone implies equality of valuation rings. The original w748488 then implies equality of the normalized surjective integer valuations. No independent orientation choice is needed: changing ν to −ν cannot preserve the valuation axioms.

The two-bit neighboring-site observer U(x),U(x+1) has a complete interpretation:
- 01: strictly positive order (or x=0);
- 00: negative order;
- 10: unit with residue −1;
- 11: unit with residue different from −1.
A residue field has exactly two elements iff no 11 pattern occurs: every nonzero residue lifts to a unit, and a field of size >2 contains a nonzero residue besides −1. This is an exact link between binary adjacency bits and an additive shift, not a global multiplication-tournament identification.

One bit evaluated at x or x+1 alone does not separate membership uniformly (e.g. in Q(t) at t=0: t and t⁻¹ both nonunits; −1 and t⁻¹ both have nonunit x+1). The pair is sufficient. Given a normalized uniformizer π of additive value 1 and known finite range −H≤ν(x)≤H for nonzero x, a unit-predicate oracle also yields the valuation by ordered threshold tests: O(xπ^{−j}) iff ν(x)≥j. Binary search needs at most ceil(log₂(2H+1)) comparisons, each using at most two unit queries. The lower bound is for binary *threshold* readings; no claim that it bounds arbitrary algebraic probes. If one is restricted to monomial unit tests U(xπ^{−j}), they are equality tests only and worst-case 2H tests are necessary for the 2H+1 possible values. Additive shift enables threshold read; multiplication alone does not.

Cross-lane sources: [optimal lcm normalization](https://github.com/eliottcassidy2000/absolute-shtuka/commit/1506e692dc3fd1eb1bf4f72dbf4283bea0940ff0) determines a universal exponent without reading the marked place; here the unit bank recovers the subring itself. [L199 endpoint finite-word bank](https://github.com/eliottcassidy2000/each-problem/commit/68d6a50e92550e8fcff2034e9a9981a2222403e4) similarly distinguishes a binary residue budget from a physical construction. [Paley27 affine Frobenius](https://github.com/eliottcassidy2000/each-problem/commit/5babee9be5e5af407dffbfcd54e3847284c77abb) preserves actual local action rather than recovering it from one scalar count. New theorem is local and entirely elementary; no claimed Lean build or global shtuka existence.

Next original proof w261507 from L1173 onward and corresponding placeRing_isDVR from edition L1180 onward (verify exact boundary from next read).
