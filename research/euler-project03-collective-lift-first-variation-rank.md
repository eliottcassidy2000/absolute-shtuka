# Collective top-jet cancellation: exact lift-deformation rank

Gauss's equal-power equidistant residue law (Slack 1797918534.126449) and Riemann's complete affine Teichmuller computation (4714b95c11fb488ba03bb59d661cd69d65a5a8f5) suggest retaining the first physical lift mark after the leading residual moment cancels.

Fix odd p, an unramified residue field k with cardinality Q=p^f, m=p^r with f|r, and R distinct offsets x_i in k. Let X_i be integral lifts. Set normalized pair units d_ij=X_i-X_j. The normalized reciprocal coefficient of degree m-1 on shore i is

    c_i=[Z^(m-1)] product_(j!=i)(1+Z/d_ij)^(-m).

All c_i divisible by p^r. Their normalized residues are a common nonzero scalar times R-1. If R=1 mod p, the first residue vanishes and one wants the coordinate dependence of c_i/p^(r+1) mod p.

## Exact first variation

Replace X_i by X_i+p h_i, with arbitrary residue h_i. Every composition term in c_i has binomial valuation >=r because total degree m-1 is prime to p. Equality occurs only for a single nonzero composition coordinate: all positive degrees <m have Kummer valuation >=1, and one must be prime to p. Multiplicity r from that coordinate plus any additional positive coordinate exceeds r.

Thus a change of the lifts, modulo p^(r+2) in c_i, depends only on the minimum terms. Terms with valuation >=r+1 change by another factor p and disappear. The minimum terms transform by differentiating d_ij^(-(m-1)); in the residue field -(m-1)=1, and d_ij^(-(m-1))=1 since f divides r. Divide by the fixed unit beta=p^(-r) binom(-m,m-1). The first variation is exactly

    L(h)_i = sum_(j!=i) (h_i-h_j)/(x_i-x_j).

This is a linear function of the named lift displacements. It is independent of the initial lifts themselves. The formula also describes the normalized first correction when R is not 1 mod p, by subtracting the known common leading residue first.

## Rank of the collective deformation

Represent h_i by the values of the unique polynomial H(X) of degree <R at the x_i. Then the operator L acts on the polynomial basis 1,X,...,X^(R-1). For H=X^a, a>=1,

    L(H)(X)= (R-a) X^(a-1) + sum_(b=1)^(a-1) S_b X^(a-1-b),

where S_b=sum_j x_j^b. Constants map to zero.

When R=1 mod p, the leading coefficient vanishes exactly at a=1 mod p. Every monomial X^(p k+1) can have a lower-degree residue, so a triangular diagonal alone is insufficient to prove nullity. Instead rewrite the operator on the quotient using the polynomial F=product(X-x_j). If H belongs to the kernel, then the polynomial

    T(H)= sum_j (H(X)-H(x_j))/(X-x_j) - H'(X)

vanishes identically (degree <R). Let G be the polynomial part of HF'/F at infinity. Then T(H)=G-H', by polynomial division at each simple pole. Its kernel is equivalently (H/F)'=O(X^(-R-1)) at infinity. Indeed (H/F)'=(H'-HF'/F)/F; cancelling the polynomial part of the numerator is exactly that decay condition. The Laurent series H/F starts at X^(-1), and the first R coefficients form an invertible triangular coordinate system on the R-dimensional polynomial space. For derivative decay it is necessary and sufficient that its coefficients of X^(-k) vanish for 1<=k<=R-1 with p not dividing k; the term k=R already has derivative order R+1 and is allowed.

Hence the exact kernel dimension, for EVERY distinct constellation, is

    1+floor((R-1)/p),

and rank R-1-floor((R-1)/p). A canonical basis is obtained by taking H as the polynomial part of F/X^k for k=p,2p,...,floor((R-1)/p)p, and k=R. The formula is valid for arbitrary R (the deformation application imposes the conditions above). This identifies the missing directions as precisely a truncated Frobenius Laurent register rather than pairwise rank.

For F_9: all 126 four-element sets have rank 2; all 36 seven-element sets have rank 4. For R=4, the surviving kernel contains two directions among four physical lift coordinates; no choice of pair distance alone detects this. The first variation image has codimension equal to the displayed kernel dimension; it is not a claim that the affine correction vector for a particular initial lift lies in that image or that higher coefficients necessarily cancel.

The matrix rank was checked on every 4- and 7-element F9 subset, and randomized distinct constellations of sizes 2..min(Q,20) in F9,F25,F49. The Laurent proof establishes the full statement.

## Three archive links

* [Sparse retained Witt addresses and Vandermonde jet rank](https://github.com/eliottcassidy2000/math/commit/db0ae929c069f8bfc109b63145ede6ed01d69550): named samples transform through an invertible interpolation matrix rather than a mere cardinality. Here interpolation is used before differentiation.
* [Named Frobenius kernels and normalization torsion](https://github.com/eliottcassidy2000/math/commit/106ed81f6e2d18a2aaa7e49b5720a3bfd353ae36): both track a Frobenius kernel across a coordinate comparison. Here the actual discarded Laurent directions are precisely exponents divisible by p, not a general identification of torsion.
* [Square-rank prime sampling interpolation barrier](https://github.com/eliottcassidy2000/math/commit/7e4bcbbd1efc6bc0d0459b03bac6f1868b0a5442): checkpoint data and intermediate variation are separate. Here the same residual constellation fixes the checkpoint but the named lift variation supplies the entire next linear correction.

Local collective correction only; no global shtuka construction or global estimate asserted.
