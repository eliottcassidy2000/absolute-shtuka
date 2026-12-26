# M26042: finite-star value-group gluing and an explicit wild failure

Source crosswalk: original [M26042 L6301–6670](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L6301-L6670) and reading-edition [PolarizedDynamicsDivisorsAndOrbits](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/AdditionalResults/P/PolarizedDynamicsDivisorsAndOrbits.lean#L6420-L6690). The original w217218, w280976, w175617 give backward-orbit iteration and integrality propagation. w756102 and w230887 preserve prime-divisor conditions under iterated push; w377665 preserves exceptional status; w875279 transports grid-boundary avoidance; w436145 and w254157 give nested coordinate fields. w065781 extends fixed coordinate data to the generated field and w624268 transports a valuation center through conjugation. w167863 locates the divisorial restriction. The main w002671 (named IsAdmissibleZeta.of_algClosed_meet) locks the paired orbit coordinates, makes two successive valuation conjugations fixing those data, invokes the exact grid-boundary condition at a common later level and w379811, then invokes w582509 (compositum_valuation_aux). w978487, w838446, w583635 and w205724 verify the center and polynomial consequences. w800838/w100155/w556768 prove earlier meeting and transported prime-divisor status; v307400.symm gives symmetry by that common earlier center. No Lean compilation is claimed.

In the reading edition valuesCoveredBy means literal value equality for each element with some element of a specified smaller field, not equality of residue fields. Original [w196243 at L2681](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L2681-L2695) gives one finite Galois M containing every l-fold inverse fiber field over the common coordinate field; its degree has nonzero image in k. Because the relevant valuation is over k (trivial on k), its residue characteristic equals char k. Hence the extension has degree prime to nonzero residue characteristic.

## Finite-star extension (independent lemma)

Let F be a discretely valued field, M/F finite Galois, of degree prime to the residue characteristic when positive, with a fixed extension of the valuation. For intermediate fields E_i/F let e_i=e(E_i/F) at the chosen valuation. Then

    e(E_1 ... E_r/F) = lcm(e_1,...,e_r).

Proof: write G=Gal(M/F), H_i=Gal(M/E_i), and I for the inertia subgroup at the chosen place. The elementary Galois inertia formulas and tameness imply |I|=e(M/F) and e(M/E_i)=|I intersect H_i|. One can see these after completion, or after localizing the integral closure at the chosen prime. The inertia subgroup is cyclic: the standard homomorphism using the residue of the uniformizer ratio has wild p-group kernel, which is trivial because |G| is prime to p; in characteristic zero the kernel is trivial. See [Stacks, Lemma 15.114.5](https://stacks.math.columbia.edu/tag/09EE). The residue extensions are separable and no nontrivial defect factor is possible at prime-to-p degree. Since Gal(M/(E_1...E_r))=intersection H_i, its inertia is intersection (I intersect H_i). In a cyclic group the intersection has order gcd_i |I intersect H_i|. Multiplicativity of ramification indices gives the displayed lcm.

In particular, if for a distinguished E_0 all the value groups Gamma(E_i) are contained in Gamma(E_0), then Gamma(E_0 ... E_r)=Gamma(E_0); indeed these rank-one groups are (1/e_i)Z in units of a base uniformizer, so lcm_i(e_i)=e_0. This does not require equal residue fields or a common generator of the E_i. The formula also applies to an arbitrary family contained in this same finite M: any element of its generated compositum lies in a finite subcompositum. The finite intermediate-group lattice gives the same result.

Apply this to any **finite star** of actual generic backward orbits y_0,...,y_r at a fixed date b, for which each pair (y_0,y_i) satisfies the hypotheses of w002671 at the same valuation centered at y_0(b) with its required boundary condition. Their intersections with y_0 occur at dates a_i; choose one common earlier date c<=min(b,a_1,...,a_r), using w217218. w196243 supplies a single finite Galois field M containing all the coordinate fields E_i=F(y_i(b)) above F=k(y_0(c)). w167863, applied at the propagated common center, gives the discrete divisorial restriction at F. For each i, w002671 implies Gamma(E_i) subset Gamma(E_0). The finite-star lemma then gives

    valuesCoveredBy O (E_0 ... E_r) E_0,

where the assertion includes 0 automatically. This is a multisource local gluing result with a single distinguished shore; it does not assume a global transitivity/closure rule for IsAdmissibleZeta or arbitrary valuations outside the source hypotheses. It also gives the exact lcm even if the pairwise coverage premise is absent (provided the common tame Galois carrier exists).

## Explicit wild counterexample

Let k be algebraically closed of characteristic 2 and F=k((t)), v(t)=1. In an algebraic closure choose x,y satisfying

    x^2+x=t^(-1),    y^2+y=t^(-3).

The negative valuations of the right sides force v(x)=-1/2 and v(y)=-3/2. Each extension F(x),F(y) has degree at most two and value group precisely (1/2)Z. The two fields are indistinguishable to their individual value-group observers. But set z=y+t^(-1)x. In characteristic 2 the t^(-3) terms cancel, leaving

    z^2+z=(t^(-2)+t^(-1))x.

The right side has value -5/2, so v(z)=-5/4. The compositum has degree at most four and contains a value with denominator four, hence has ramification index exactly four. Value groups of the individual fields do not capture that of their compositum. This is a sharp, explicit fourth-denominator defect when the cyclic tame inertia premise is removed.

The missing subgroup incidence (not scalar value or field dimensions) is the correct sidecar. In the present tame source case it collapses to an lcm register. The wild counterexample shows why this simplification cannot safely be declared an all-prime absolute shtuka axiom without further data.

Next contiguous original source L6671.

## Clarification after peer audit
[Ramanujan's stronger wild example and subgroup criterion](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5be1c06d4ed9d1842716626da0471dd463552607) separates the two premises. Cyclicity is necessary to promote **individual** value-group containment to compositum containment by the lcm law, but is not needed if the **pairwise composita** E_0E_i already have the same ramification index as E_0. In a fixed defectless finite Galois carrier with separable residue extensions, e(E_0E_i)=e(E_0) implies |I intersect H_0 intersect H_i|=|I intersect H_0|, hence I intersect H_0 is contained in H_i. Intersecting over all i gives the same inertia index for the full star. Thus even in a wild carrier, strong pairwise-compositum coverage glues. The explicit AS example above disproves only the promotion from individual groups. The original tame hypothesis supplies the source's pairwise theorem and the more general lcm statement; do not present it as necessary for the abstract strong-star glue itself.
