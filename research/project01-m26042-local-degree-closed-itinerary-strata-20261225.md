# Project01 M26042: primewise local degree filtration, specialization closedness and itinerary cocycle

25 Dec 2026. Actual original [M26042 L4201–4500](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L4201-L4500) read at pinned 0cb509c. Independent reading edition main still ebfb7833ed6b1d16a628033b1788a0b22f8dde2b. Source dependency verified [w724722 L3055–3066](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L3055-L3066), w623717 (L48), iterated comap (L735–743), w884967 norm factorization. No standalone Lean build, and no identification with a universal absolute shtuka.

## Source decoding

For S.R the polynomial ring and S.I the fixed prime, the source relation Loc(l,D,e) says that every admissible generic lift of the prime D has a strict valuation-close fibre of exactly e points over its l-th iterate. w724722 proves existence and uniqueness of e, with 1≤e≤d^(ln). Denote it e_l(D). The current passage contains:

* w735781: concatenation multiplies counts, including the named prime transport D→push^l D. Its proof partitions the full local fibre by the intermediate iterate, uses w808150 to lift each prescribed intermediate point close to the original lift, transports reduction by w079028, and compares strict balls by the ultrametric inequality.
* w315014/w073297/w544985: strict valuation comparison, residue-subring pullback, and the strict membership criterion in the composed valuation. These enable w028530: D⊆D′ implies e_l(D)≤e_l(D′).
* w342543: choose the largest local multiplicity in a finite inverse fibre; the sum of multiplicities from the specialized monic norm is d^(ln), so max multiplicity times the number of distinct preimages is at least that degree.
* w406097: for every D, a coefficient ρ outside D makes e_l constant at every prime D′ containing D with ρ outside D′. The key coefficient comes from evaluating the norm after translating by a separating linear coordinate at the marked branch. Factor out X^(e_l(D′)); if e_l(D′)>e_l(D), the selected coefficient is zero. At D, all other branches have nonzero coordinate differences, so the constant after removing the marked root multiplicity is nonzero. This is an actual algebraic marker, not mere upper bound.
* w162221 identifies the valuation subring with fractions whose denominator is outside D under its additional full-generation/normal-prime assumptions. w511043 and w827462 carry generation and the good-prime condition through maps.

## Independent consequence: algebraic threshold loci

On X=Spec(S.R/S.I), write F for the continuous map induced by the polynomial bind, so F(D)=push D. Continuity follows directly from the comap formula. The ring is Noetherian (finitely many variables over the source field). For every fixed l and integer m, the upper locus Z_(l,m)={D:e_l(D)≥m} is Zariski closed, not just pointwise specialization-closed.

Proof: on every irreducible closed V(D), w406097 supplies the nonempty relatively principal-open subset V(D)∩D(ρ) on which e_l equals its generic value. By Noetherian induction on the remaining proper closed subset, decomposing it into its finitely many irreducible components, the finite-valued function has a finite locally closed stratification. Hence every threshold locus is constructible. By w028530 it is stable under specialization. A constructible subset stable under specialization of a Noetherian spectrum is closed: in each irreducible component of its closure it contains a nonempty relatively open subset and therefore that component's generic point; specialization stability then includes the full component. Equivalently, the same conclusion can be proved by induction directly on the components.

This supplies a finite algebraic stratification by all local counts at any fixed finite horizon, despite the definition's quantification over every valuation subring and generic lift. The proof has no effective degree bound for the union of marker polynomials.

## The entire filtration is generated at time one

By uniqueness in w724722 and w735781,
    e_(l+l′)(D)=e_l(D)e_l′(F^lD),   e_0(D)=1.
Consequently e_l(D)=∏_(j=0)^(l−1)e_1(F^jD), and the raw integer multiplicative depth ledger is determined by the closed strata Z_(1,a), 1≤a≤B=d^n. More explicitly,
    Z_(l,m)= ⋃_(a_0,…,a_(l−1)∈[1,B], ∏a_i≥m) ⋂_i F^(−i) Z_(1,a_i).
Both inclusions follow by comparison with the actual e_1 values and, in the reverse direction, choosing those exact values. Thus all finite-horizon exceptional loci are finite pullback combinations of a single one-step bank. In particular with R=Z_(1,2),
    {e_l>1}= ⋃_(0≤i<l) F^(−i)R.
The zero-leg locus through a finite horizon is open; its infinite intersection need not be open. For any prime periodic under F of period p, the exact count over kp+r is e_p(D)^k e_r(D). For a general prime, log e_l is an additive cocycle and monotone under specialization; existence of an asymptotic growth limit on every nonperiodic itinerary is not established.

Concrete control for ordinary one-variable ramification, separate from the source's global construction: over characteristic zero f(x)=x²−1 has one-step local degree two at0 and one elsewhere. The critical orbit 0,−1 is period two. Its local multiplicities under iteration are exactly 2^ceil(l/2) at0 and 2^floor(l/2) at−1 by the usual local order of vanishing of a composite. This is a finite model of the exact cocycle, with a nonconstant alternating leg pattern. It does not assert that every such itinerary occurs in S or that this toy map satisfies all original axioms. The count-one open at depth l is the complement of the first l backward critical sets, which illustrate why infinite clearance does not follow from finite constructibility.

## Relation to the absolute-shtuka motivation

The source's local count is intrinsic to the prime and strict valuation, specialization-monotone, and composed multiplicatively under Frobenius-like finite-map iteration. The closed one-step strata give an explicit candidate *numerical leg-defect register* in this actual algebraic source. This is not an identification with the Ulam entropy/valuations axioms or Scholze's geometric test object. It also improves the interpretation of the preceding [uniform near-full fibre count](https://github.com/eliottcassidy2000/absolute-shtuka/commit/92890e12c0eb5f2d599cf348c47ebdef252293e9): finite principal opens can track exactly which local degree threshold is excluded, rather than just how many points remain.

Next original source L4501. Reading edition stayed unchanged in this pass.
