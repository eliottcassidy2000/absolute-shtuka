# Switching exact Smith minima: one optimal lower-envelope polynomial per tube

Fix a finite bank of integral rational tubes, size j, and demanded exact rises h_i of its determinantal minimum. Measure every polynomial relative to the bank’s minimum generic Gauss value. A **contact polynomial for i** is a primitive polynomial p with a nonnegative offset c such that c+rise_i(p)=h_i and c+rise_ℓ(p)≥h_ℓ everywhere else. Let d_i be its least possible degree. An **anchor** is a primitive polynomial giving all the lower bounds h_ℓ, of least degree d₀.

Then any matrix of entry degree at most D that realizes the exact j-minor profile necessarily satisfies

    max(d₀,d₁,…,d_s) ≤ jD.

Conversely, this condition **exactly** characterizes possible profiles of the minimum of an unrestricted bank of scalar polynomials of degree ≤jD; one selected polynomial per tube plus one anchor is enough. For first minors (j=1), it is also sufficient for an actual full-rank r×r matrix whenever the needed contact-bank size is at most r²−r, or whenever at most r polynomials suffice and one uses a diagonal matrix. The higher minor profiles of that matrix are not prescribed. This is not a simultaneous characterization for all j.

## Necessity, including minors not minimizing at the generic point

The contact characterization for matrix profiles uses **scaled**, not necessarily primitive, contact polynomials. More precisely allow a nonnegative integer offset c and require a primitive p with

    c + rise_i(p) = h_i,    c + rise_ℓ(p) ≥ h_ℓ for every ℓ.

Also require at least one **anchor** primitive polynomial of degree ≤jD whose rises are at least h_ℓ for all ℓ. This anchor need not contact any tube. With these two provisions the characterization above is exact for scalar banks, and gives the valid necessary condition on actual j-minors, because a tube-minimizing minor can have positive generic offset. A generic minimizing minor provides the anchor. An exact bank is recovered by taking the anchor and one scaled contact polynomial (pi^c p) for each tube. Redundant selections can be deleted, so at most s+1 polynomials suffice for s tubes. Restricting to unscaled contact polynomials gives only a sufficient test.

## Full rank and first minors

If the bank uses b≤r polynomials, put them on the diagonal and repeat any one on the remaining diagonal slots. Then the minimum of entries is the intended envelope, and the determinant is nonzero. More generally if b≤r²−r, place them in distinct off-diagonal cells, put (pi^C) on every diagonal cell, and put zero elsewhere. Choose C larger than all target heights after normalizing the minimum generic value to zero. Over the fraction field of the polynomial ring the determinant, viewed as a polynomial in the common diagonal value z, is monic of degree r. At most r choices of z are forbidden. Choose a sufficiently high (pi^C) avoiding them. The diagonal fillers are invisible to the first-minor profile on all tubes; the resulting matrix is full rank.

## Each contact budget is finite and exact

For each candidate integer offset c=0,…,h_i, run the [exact scalar residue-trie integer program](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbd774261d2ea942db2f90d49175b090d5dbfffc/sources/project04-clustered-rational-tubes-exact-trie-integer-program.md), replacing its equalities by one equality at i and lower bounds elsewhere. The same necessity and independent stratum realizations prove the mixed version verbatim. Compute the anchor by [root rounding for lower bounds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fa12db62c02c6728aab05b36b8b4319fd2dee1b6/sources/project04-clustered-rational-smith-tubes-root-rounding.md). This retains both the cost of each exact contact and the independent floor needed at the generic point. It refines the [two-entry switching example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3cee640d2fcd145614d5e9e4758b5a28bd7b07f1/sources/project04-conductor-max-spanning-forest-and-switching-minor.md) without assuming a single minor stays minimal.
