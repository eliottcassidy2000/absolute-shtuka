# M26042: the earlier split-polynomial identity closes the local reduction surjectivity step

26 Dec 2026. Follow-up to [exact local reduction divisibility](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e2c76ae291db3f251445ae6f843717f902f46a95). The previous note deliberately left surjectivity open on the basis of the L5481–5740 passage alone. The actual earlier source has enough stronger structure: the characteristic-polynomial identity w884967. This note supplies an independent proof of the surjectivity and a weighted equality with the exact reduced fiber; not a new compiled Lean declaration or global shtuka construction.

## Reading-edition crosswalk

Checked current public reading edition main [ebfb7833ed6b1d16a628033b1788a0b22f8dde2b](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b), whose head commit is CI-only. Actual named source [LocalMultiplicitiesAndBackwardOrbits.lean L17–47](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/AdditionalResults/L/LocalMultiplicitiesAndBackwardOrbits.lean#L17-L47) invokes exists_unique_bounded_local_degree (original M26042 w724722), minLocalExponent and loc_mono (original w735781, product law), and center_iterate_push (original iterated center transport w093089). It also explicitly uses is_integrally_closed_of_generic in the later valuation comparison. These are verified type/role correspondences; naming alone is not proof verification.

Pinned original [M26042 L155–230](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L155-L230) proves integral coordinates over the image coordinate algebra in w757424 and algebraic dimension invariance. [L3128–3136](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L3128-L3136) states w884967: for l,θ, one monic χ over S.R of degree d^(ln) factors at **every** point z on the variety as the product of (X−θ(y')) with the local multiplicities Loc(l,ker eval(y'),e(y')) of literal preimages. This is stronger than mere finiteness of fibers. Source w724722 gives existence, positivity and uniqueness of e. The present derivation uses these earlier original declarations rather than assuming the reading edition compiled independently.

## Exact specialization theorem

Let Ω be algebraically closed, O a valuation ring over k, y a generic point of the source variety with all coordinates integral, and z its reduction. Set F=v987712. For any l and any residue point w on the variety satisfying F^l(w)=z, the reduction map from actual Ω-points over y is surjective onto w. Furthermore,
    #{y' : F^l(y')=y, red(y')=w} = e_l(ker eval(w)),
where e_l(D) is the uniquely specified local degree.

Proof:

1. Every generic preimage y' is generic by w906702 iterated; every coordinate is integral over the image coordinates by w757424 iterated and so belongs to O (use integral closedness of a valuation ring). Hence its reduction is an actual residue preimage. The residue field of an algebraically closed valued field is algebraically closed: lift a monic polynomial to O, factor in Ω, and its roots are integral over O, so they belong to O and can be reduced.
2. For the generic prime I, the local degree e_l(I)=1: take the trivial valuation on Ω, which centers a generic y' exactly at I, and whose condition of strictly-small coordinate difference means equality. Uniqueness of local multiplicity makes this independent of valuation choice.
3. Both finite preimage sets exist by w467770. Choose θ a linear combination of the coordinates with coefficients in k separating every distinct residue preimage of z. This is possible because k is algebraically closed (hence infinite), embeds in the residue field, and there are only finitely many nonzero pairwise differences. The bad coefficient choices form a finite union of proper k-linear subspaces.
4. Evaluate the monic polynomial χ of w884967 at y. All coefficients and roots belong to O, and its factorization is exactly the product of (X−θ(y')) over the generic preimages with exponent one. Reduce coefficients and roots. Evaluating χ at z is exactly that reduced polynomial; w884967, this time at z over the residue field, factors it as the product over residue preimages w of (X−θ(w))^(e_l(ker eval(w))). Because θ separates those points, equality of the two factorizations equates each root multiplicity with the number of actual lifts reducing to w. Each local exponent is positive by w724722; surjectivity follows.

This proof shows why a finite-map-only nodal normalization countermodel from our previous note does not refute the original system: it does not come with a normal target and the uniform split-polynomial identity at all fibers.

## Consequence for the exact codimension-one center

Suppose D is a prime over I and its l-fold pushed ideal is the center E=ker eval(z) of y's reduction. The morphism is integral on coordinate rings by w757424 applied to a generic coordinate tuple (hence finite since finitely generated). For a reduced point w, push^l(ker eval(w))=E by the evaluation-comap identity w623717. If D⊆ker eval(w), both primes have the same contraction, so incomparability for integral extensions forces equality (localize at the contracted prime and pass to the quotient, which is integral over a field and therefore a field). Thus for the W in w940016, the containment of D is equivalent to exact center D under this compatibility.

By the specialization theorem every w in W lifts, and exactly e_l(D) actual points lift it. Therefore the source's previous inequality can be strengthened before applying its degree bound to
    |T| = e_l(D) |W|.
If D is not compatible with E, T is empty by the original center transport; the source theorem does not need the equality there. If T is nonempty, the compatibility is automatic.

This gives an exact local multiplicity transfer across a valuation reduction, through the characteristic-polynomial sidecar and a finite separating linear read, rather than relying on a general unjustified surjectivity principle. The remaining geometric-global problem is to build the compatible collections of valuations, filtrations, and height control needed for absolute shtuka. No unrestricted arithmetic conjecture claim and no Lean compilation asserted.
