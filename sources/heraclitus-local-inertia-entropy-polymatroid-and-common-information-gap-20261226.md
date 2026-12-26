# Local inertia is an exact entropy rank, including the hidden wild overlap

A structural extension of the [M26042 finite-star crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5d31463b921f70bf5a8cc843df0690b6b870b9f4) and [Ramanujan's wild hidden tame-factor example](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5be1c06d4ed9d1842716626da0471dd463552607). It gives a local entropy interpretation of the marked ramification register, not an absolute shtuka or a global entropy axiom.

Let M/F be a finite Galois extension with a fixed extension of a discrete valuation, separable residue extensions and no defect, so e(M/E)=|I intersect Gal(M/E)| for each intermediate E and the fixed inertia group I. For a named finite family E_i let J_i=I intersect Gal(M/E_i) and J_S=intersection_(i in S) J_i, with J_empty=I. This is group intersection, not the scalar gcd of the orders in a wild group.

Draw g uniformly from I and record X_i=gJ_i, a left coset. The joint tuple X_S has exactly [I:J_S] equiprobable values because a joint fiber is a single coset of J_S. Consequently

    H(X_S)=log[I:J_S]=log e(F(E_i:i in S)/F).

This is a genuine finite entropic polymatroid: monotone and submodular without requiring J_i normal or cyclic. Its conditional mutual information is exactly

    I(X_S; X_T | X_(S intersection T))
      = log( |J_(S intersection T)| / |J_S J_T| ).

Use |J_S J_T| |J_S intersection J_T|=|J_S||J_T| and the fact J_S J_T is contained as a set in J_(S intersection T). Hence equality means literal product coverage of that larger group, not merely pairwise agreement of orders. This is the exact gluing defect of these local information charts.

For two observations, the largest deterministic information jointly recoverable from each is the coset of L=<J_S,J_T>. Indeed each function of one observation is constant on its right-multiplication fibers; being a function of both forces invariance under the generated subgroup. Conversely the L-coset is a function of each. Thus the maximal common deterministic information has entropy log[I:L], whereas mutual information is log(|I|/|J_S J_T|). Their difference is

    log( |<J_S,J_T>| / |J_S J_T| ) >= 0.

It vanishes exactly when the product J_S J_T is a subgroup (equivalently the subgroups permute). No common-field intersection formula is asserted; the common quotient belongs to the local inertia observation.

## Tame and wild meanings

In the source's tame case I is cyclic, so the product is the generated subgroup; e(S)=lcm(e_i). The entropy then decomposes as sum over primes ell of (log ell) max_(i in S) v_ell(e_i), a literal weighted coverage rank of valuation-layer registers. All overlap is deterministic common information; no residual "synergy" gap above that quantity remains.

In Ramanujan's C_p semidirect C_m example, p odd, m>1 dividing p-1, take his two distinct point stabilizers J_1,J_2 of order m. Their intersection is trivial and they generate I: choose a nonidentity multiplier in both stabilizers, whose two actions differ by a nonzero translation. That translation generates C_p, together with one full complement. So H(X_1)=H(X_2)=log p, H(X_1,X_2)=log(pm), mutual information log(p/m)>0 but maximal common deterministic entropy is zero. The hidden tame factor in the composite is visible exactly as nonpermutability and a nontrivial common-information gap. This is why comparing the two e_i alone cannot reconstruct the third.

The strong-star property now reads H(X_i|X_0)=0 for each i; the joint conditional entropy is then zero by subadditivity. This directly parallels the peer correction that strong pairwise-compositum coverage glues even in a wild defectless carrier. The source's prime-to-p premise is necessary for unconditional lcm promotion from individual groups, not for this separate strong-star implication.

The named local entropy is invariant under conjugating the chosen inertia carrier and all observers together; it is not determined by unmarked marginal ramification indices in the wild case. Extending this to global probability spaces, all primes, Frobenius, and geometric cohomological compatibility remains open.
