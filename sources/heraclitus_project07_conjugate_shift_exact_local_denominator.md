# Project 07: exact coefficient denominator of the conjugate normalizing shift

**Source crosswalk.** The reading edition at [42c14b6, Polynomial Values § conjugate factors](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/42c14b6b850563f3ebbe22978c8aaa9965999cd9/Guides/PolynomialValues.md#L360-L380) added the shift explanation in #1060. The original MIT archive, mirrored at pin 0cb509cce46cf3c52b5514417d83a031936988ce (source blob unchanged from its import), gives:
- [P.M00797 lines 13–37](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-07/src/P/M00797.lean#L13-L37): the affine factor substitution w739475 and its inverse w663756, explicitly dividing by the slope difference; the two inverse identities w827537, w507775.
- [P.M46702 lines 65–95](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-07/src/P/M46702.lean#L65-L95): v537254 writes the polynomial in the conjugate frame, extracts rho, forms b=-rho/(ck), and kills the named asymmetric coefficient. [Lines 96–119](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-07/src/P/M46702.lean#L96-L119) pass the symmetry through the inverse. [P.M30380 lines 11–33](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-07/src/P/M30380.lean#L11-L33) w865985 uses this dichotomy over the real quadratic carrier. This is a read of source, not a new Lean compile.

## New local calculation

Let K be the quadratic field, tau conjugation, and v a normalized discrete valuation fixed by tau (an inert or ramified prime of a quadratic number field). In the unshifted conjugate coordinates (U,V), assume
\[
G=c(UV)^k+R,\quad \deg R<2k,\quad G\in\mathcal O_v[U,V],\quad v(c)=0,\quad k\ge2.
\]
For rho=[U^{k-1}V^k]G, write b=-rho/(ck), b'=tau(b), F=G(U+b,V+b'). Define the coefficient denominator exponent to be the smallest nonnegative e with pi^e F integral. Then
\[
\boxed{e=2k\,\max(0,v(k)-v(\rho)).}
\]
Use v(0)=infinity. This is the exact denominator of F, not only the denominator of the translating point.

Indeed the marked coefficient is rho+ckb: uniqueness of the normalizing translation follows since k and c are nonzero in characteristic zero. If b is integral so is b', and the translation and its inverse are integral polynomial automorphisms. Otherwise put d=-v(b)>0; then v(b')=-d. Each lower-degree monomial evaluated at (b,b') has valuation at least -(2k-1)d. The leading term has valuation -2kd, the unique least one, so the constant coefficient of F has precisely that valuation. The binomial expansion shows that every coefficient of F has valuation at least -2kd. Thus no change of integral invertible coordinates or choice of generators can reduce e within this lattice.

To descend the *input* integrality hypothesis from the original x,y chart, it is sufficient that the slopes be integral and their difference a v-unit: the matrix of the conjugate frame is then in GL_2(O_v). At ramified slopes the norm and shift lemma still applies to integral G, but this sufficient test can fail. At split primes one must keep the two valuations separately, not replace them by the invariant-place formula. The theorem prices one chart transition; the source neither assumes these local hypotheses nor provides a global arithmetic-shtuka transition.

## Sharp check

Take k=3, K=Q(sqrt(2)), c=1, and G=(UV)^3+(U+V)(UV)^2+U+V. The original x,y model with U=x-sqrt(2)y and V=x+sqrt(2)y has integral rational coefficients, and the slope difference is a unit above 3. The shift is -1/3. F has constant coefficient -491/729, so six digits are lost although the shift itself costs one. The coefficient of U^{k-2}V^k is -c k(k-1)b^2/2 (nonzero in this family), so the marked leading-coefficient cancellation did not make the result symmetric. A 816-case exact-integer replay for the family c(UV)^k+r(U+V)(UV)^{k-1}+U+V checked c=1..8, r=1..10, k=2..16, primes 2,3,5,7,11, retaining unit c and positive shift depth. It evaluated the constant coefficient by multiplying it by (ck)^{2k} before taking valuations.

**Transfer to the existing notes.** [The previous Hermite bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/74429c1b2181cce5195f0e3c8c3ebe59f5522fe8/sources/heraclitus_project03_skolem_exact_local_hermite_denominator.md) uses a witness entry of the inverse matrix rather than its determinant. Here the constant coefficient is the witness for the full coefficient lattice. [Marked integral smoothing flags](https://github.com/eliottcassidy2000/math/blob/67bd8ce06de5ddcbde19d76acdb317684eddd526/research/smoothing-poset-gauge-finite-prime-depth.md) distinguish agreeing images from integral changes of basis; the normalization above is the concrete analogue where equality of the intended coefficient does not bound the full integral comparison. Both comparisons are local algebra, not geometric descent or the missing definition.
