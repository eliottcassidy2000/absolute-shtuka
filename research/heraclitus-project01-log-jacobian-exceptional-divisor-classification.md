# Project01 alternating-root fixture: log Jacobian, all exceptional divisors, and backward density

24 Dec 2026. Continues [the normalized alternating double cover](https://github.com/eliottcassidy2000/absolute-shtuka/commit/33076d7ded1a6effbda4d74004dd37b3e5e24439), [W-unit local factorial law](https://github.com/eliottcassidy2000/absolute-shtuka/commit/01e369bb7c7ed25f0b0016186c99ad83e0ab91fd), [all-center W=0 local law](https://github.com/eliottcassidy2000/absolute-shtuka/commit/b8254d22e3e4b0d7d24ef2c1fe341b7aad05ec5a). Original [M33801 L54–100](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M33801.lean#L54-L100) and named [PolarizedDynamicalSystemDefinitions L60–105](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/P/PolarizedDynamicalSystemDefinitions.lean#L60-L105) re-read side by side. In particular w767836=IsExceptional (finite set of backward prime-divisor ancestors), w103285=IsRamified2 (failure of Loc 1 D 1), and w641392=hasDenseBackwardOrbits. The following resolves these exact definitions in ONE model, not the global absolute shtuka and not a Lean proof build.

Use the same assumptions r>=3, d>=2, k algebraically closed char p>max(r!,2d^(r+1)), W,S_j=e_j(u)/W^(j−1), a=(r−1)(r−2)/2, H=V(u)/W^a, A=k[W,S_1,...,S_r], B=A[H]/(H²−δ) where δ=V²/W^(2a). The map F sends W,u_i to W^d,u_i^d, induces polynomial map on A and B, generically finite separable degree d^(r+1). Write G=H'/H in fraction fields; previous normalization proves G∈A.

## 1. Exact canonical and log differential

The normal hypersurface B is Gorenstein; on its smooth locus the residue construction gives a rational generator of its dualizing line
```
ω = dW∧dS_1∧...∧dS_r/(2H).
```
Equivalently this is the residue of the ambient top differential divided by H²−δ. It extends as a nowhere-zero dualizing section because B is a hypersurface in affine space (the apparent factor H=0 is only a particular coordinate expression). Directly on the dense ordered-root chart the Jacobian of the normalized elementary coordinates is ±V(u) W^(−r(r−1)/2), so
```
ω = ± [dW∧du_1∧...∧du_r] / (2 W^(r−1)).
```
The sign is a fixed ordering convention and cancels in pullback. Therefore
```
F*ω/ω = d^(r+1) (W S_r)^(d−1).
det J_A(F) = d^(r+1) (W S_r)^(d−1) G.
F*(ω/(W S_r)) = d^(r+1) ω/(W S_r).
```
The second identity follows from the first using H'=HG, or directly from the normalized symmetric Jacobian. The last uses S_r'=S_r^d (product of roots). This explains precisely why the base discriminant merger factor G is absent from the different of the alternating model. The identity is polynomial/rational equality, not numerical agreement at generic W.

W=0 and S_r=0 are distinct reduced prime divisors of B. At generic W=0, the square class of δ is the discriminant of a generic degree r−1 normalized small-root polynomial, multiplied by the square S_1^(2(r−1)); it is not square for r−1>=2 because a transposition negates its Vandermonde. At generic S_r=0, W is a unit and one root is zero, so δ has the square class of the generic remaining r−1 root discriminant, again not square. A monic quadratic defining either residue ring is consequently irreducible over its base fraction field; both quotient rings are domains. Their pullback multiplicity is one as divisors of the corresponding coordinate functions, since each principal coordinate ideal itself is prime.

In codimension one B is smooth (normal, perfect field), so the canonical ramification divisor is exactly
```
R_F = (d−1)([W=0]+[S_r=0]).
```
The ramification index at each generic boundary is exactly d, as both boundary coordinates are pulled back to their d-th powers. No other divisor ramifies. The same formula for the l-th iterate replaces d by N=d^l. The earlier near-fibre formulas also give Loc(l,D)=N on either generic boundary and 1 at every other prime divisor: generic pair collision or isolated nonzero power merger only involves a single transposition on the ordered roots, which is eliminated by the orientation coordinate. Thus this agrees precisely with the source's IsRamified2 set. It does not say the map is étale at every higher-codimension point.

## 2. The exceptional-divisor set is exactly the same two primes

Both boundary divisors are totally invariant (W'=W^d and S_r'=S_r^d), so their distinct backward prime-divisor ancestor set is finite, indeed of size one each.

Conversely consider U=Spec B[(WS_r)^(-1)]. It is the finite quotient of the ordered torus T=(G_m)^(r+1) by A_r acting on roots and fixing W, with powering [d] commuting with the quotient. Every divisor of B other than the two boundaries meets U in a divisor. Suppose it has finitely many distinct backward divisors. Pull all their intersections with U back to T and take the reduced union, a finite nonempty union of prime divisors, denoted Z. These are all backward ancestors of the pulled-back divisor; [d]^(-1) Z⊂Z. The finite surjective étale powering map on the torus has at least one irreducible inverse divisor over each component, and components over different divisors are distinct. Since Z has only finitely many components, inclusion must be equality. Each component is reduced under pullback by the étale map.

The Laurent polynomial ring of T is a UFD, so Z has reduced equation P, a nonunit Laurent polynomial. Equality of reduced divisors requires
```
P(W^d,u_1^d,...,u_r^d) = c·monomial·P(W,u_1,...,u_r).
```
Its Newton polytope would satisfy d Newt(P)=Newt(P)+translation. Any nonzero directional width contradicts d>=2. Hence Newt(P) is a point and P a unit, contradiction. This proves that every nonboundary prime has infinitely many distinct backward ancestors, not merely infinitely many preimage points at varying depth. By the original w767836 definition, IsExceptional={W=0,S_r=0} exactly.

## 3. Density and the quotient-stack observer

A point on either boundary has all backward branches on the same boundary (the two coordinate power equations), so its backward set cannot be Zariski dense.

A k-point z∈U has at least one ordered lift in T. At every l the N=d^l preimage choices for each of the r+1 ordered coordinates are independent, giving an N-by-...-by-N grid of distinct values. Any nonzero Laurent polynomial on T becomes a nonzero ordinary polynomial after multiplying by a monomial; take N larger than its degree separately in every variable. It cannot vanish on the entire grid, by the one-variable root bound and induction. For any nonzero regular function on B, pullback to T is nonzero because the finite quotient is dominant. Thus the image union of backward grids is Zariski dense in B. This is exactly the pointwise existential property w641392. So hasDenseBackwardOrbits holds precisely on U.

The quotient stack [T/A_r] has a representable finite étale degree-d^(r+1) powering map, since equivariance uses the identity map of the finite group and after atlas base change the map is the torus powering. The **coarse** U map need not be étale: at an ordered lift u and its power u^N, stabilizers H_src⊂H_tgt are groups of even permutations preserving equal-root blocks. The completed local charts are invariants under these stabilizers; the ordered powering itself is étale. Thus the coarse local map is étale iff the stabilizers are equal, and near-iterate cardinality is [H_tgt:H_src] (the prior nonzero W-unit, S_r-unit factorial law). If only one isolated pair merges and all roots were distinct, target stabilizer is still trivial; if a triple merges or two separate pairs merge, target stabilizer is nontrivial. Generically the first possible such non-étale blocks have codimension two. This is a stack-versus-coarse difference invisible to the canonical ramification divisor. For example r=3, three distinct nonzero roots with equal N-th powers (N>=3) map from trivial stabilizer to A_3 of order three. No assertion of purity on a singular target.

## Verification and prior structures

Computed independently mod 65537, r=3..6, d=2..4, 200 distinct-root/distinct-power generic samples per pair (2,400 total). Compute the normalized elementary-coordinate Jacobian matrix by the actual derivatives ∂S_j/∂u_i=e_(j−1)(u excluding i)/W^(j−1) and ∂S_j/∂W=−(j−1)e_j/W^j. Gaussian elimination gives the determinant before and after powering; the chain rule times H/H' matches d^(r+1)(WS_r)^(d−1) exactly in all samples. Generic identity and Newton-polytope argument are the proofs. The same finite control also tests all cross-power cases that are generic, not special target singularities.

Historical links: [THM-1650 Newton polygon support](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/01-canon/theorems/THM-1650-newton-polygon-of-the-effective-dvdk-bound.md) makes a geometric support-width obstruction exact; here the growth of Laurent support blocks finite backward divisors. [S20bc ternary completion gap](https://github.com/eliottcassidy2000/each-problem/commit/c5a3ffe151aa3e278e373c0ff8acd72ee7442e63) distinguishes a literal orientation refinement from the coarser observer. [Plasma quotient monomial-box growth](https://github.com/eliottcassidy2000/each-problem/commit/a7454d74e9a4b57dfd11ff7d302161eecaee2866) separates rank of an actual character lattice from number of displayed coordinates. The log differential and exact exception divisor support are local arithmetic geometry in one normalized fixture, not a comparison over Spec Z, a universal motivic cohomology, or the missing global absolute shtuka definition.
