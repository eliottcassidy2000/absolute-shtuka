# Optimal padding for simultaneous commuting projectors

The [single-projector CRT lift](https://github.com/eliottcassidy2000/math/blob/0f866171f9d180a11e0902bbdcbdbbe41d5f2898/research/project11-complementary-idempotent-crt-lift.md) pays the range of local ranks. For a family of commuting cuts the right invariant is a joint pattern, not the list of individual ranks. Even agreement on *every proper subfamily* can miss the maximum obstruction at two primes.

## Exact formula

Let R_p=Z/p^{a_p} for finitely many p. At each R_p, let E_{p,1},…,E_{p,k} be commuting idempotents on the same n named slots. For a binary word s of length k set
```
F_{p,s}=product_{i:s_i=1} E_{p,i} · product_{i:s_i=0} (1−E_{p,i}).
r_{p,s}=rank F_{p,s}.
```
The F's are orthogonal idempotents that sum to the identity. Each image is free over the local ring. Require exactly commuting integer idempotents on n+d slots whose reductions are block diagonal between named and extra slots, and give the specified restrictions on the named slots. The minimum is
```
d = sum_s max_p r_{p,s} − n.
```
This preserves the operators, not just their ranks.

For necessity, over Z every corresponding joint cell is a direct summand and has one rank R_s across all base changes. Thus R_s≥max_p r_{p,s}. For sufficiency, set R_s equal to that maximum and fill the extra slots at p with signature s repeated R_s−r_{p,s} times. All extended local decompositions now have the same ordered cell ranks. An adapting basis for each decomposition can be made determinant one by scaling one basis vector without changing its cell. Combine the bases over the finite product, then lift the determinant-one basis by elementary matrices. Indeed each local determinant-one basis is a product of elementary matrices by unit pivot elimination (diagonal determinant-one rescalings are elementary products); put each local elementary coefficient equal to zero in the other factors and choose an integer lift. Conjugating the standard joint-cell projections by this one integer basis gives the required family; the ambient dimension-one case is immediate. The integer lift has no coefficient-height guarantee. The one-cut formula is recovered by taking the two signatures 0 and 1.

If one integral evaluation kernel K is marked and is a saturated direct summand preserved by every local operator, and the extra coordinates must lie inside K, a sharper form separates the inside and the quotient. **The quotient signature ranks must be constant across p; if they are, optimal padding is the same formula applied to the ranks on K.** For the proof choose an integral decomposition into K and a free complement. In each joint cell choose a basis of its intersection with K and then lift a basis of its quotient; this works since joint projectors split both K and the quotient and the latter is free locally. These bases form an adapting block upper triangular matrix in the fixed splitting. Normalize the determinants of its two diagonal blocks independently by scaling suitable columns inside their cells. Its block diagonal special-linear part lifts as above, and its unipotent off-diagonal block lifts entrywise by CRT. Conjugate a split standard family preserving K. Necessity follows by applying global constant rank on K and on the quotient separately. When every image lies inside K the quotient family is all zero and this condition is automatic.

## All proper tests can miss the full cost

For two primes, let n=2^{k−1}. On the n coordinates at the first prime enumerate the binary words of even parity. At the other prime enumerate the odd words. The kth cut, like the others, reads its own named bit by a diagonal 0–1 operator. Restrict to any j<k cuts: every j-bit signature appears 2^{k−j−1} times on each side. Thus every proper subfamily lifts with no padding by the theorem. For the full family the joint supports are disjoint; the exact extra dimension is n, the largest possible for two primes. For k=3 the proper tests are all one- and two-cut tests and four additional slots are still mandatory.

More generally take distinct cosets of a binary linear code C of dual distance greater than t, one coset per prime, with |C| named slots. Every projection to at most t coordinates is surjective with constant fiber size independent of the coset: a nonsurjective projection would have a nonzero annihilator of support at most t in the dual. The restricted projector families need zero padding, but the full supports are disjoint so m selected cosets require (m−1)|C| additional slots. This is the extremal possible padding for m local decompositions of that size. The elementary parity example uses only the single parity-check code and is independent of any Witt assumptions.

## Translation boundary

This is the all-intersections version of the [coherence versus cost](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/coherence-vs-cost) register. Pairwise ranks can look coherent yet fail to carry the necessary joint allocation. It is also an exact finite comparison to the missing higher intersections in the [Gaussian allocation versus flag inverse](https://github.com/eliottcassidy2000/absolute-shtuka/commit/2ae7a2acca148b45ced243a30f0f3bdcc3868510), not an identification of Gaussian cuts with these idempotents. For Project 11 it applies only if a family of compatible split local projections is actually supplied. Three factor-membership cuts on the same marked polynomial do not automatically provide commuting projectors, and the construction neither supplies source-controlled coefficient heights nor identifies a common comparison at all Witt depths.
