# A simultaneous three-sector calculation below the second first-tail weight

This uses the pinned [valuation crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/044fe39d1814ea6151dd117dcacbbbd2d04f08cb/sources/heraclitus-original-witt-local-jet-valuation-and-first-cancellation.md) and the new [one-sector normal form](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md). This is an exact **intersection** of actual w530030 conditions in a small weight window, not the general w516496 dimension. The [source sector matrices](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L14-L37) give adapted first slots X, Y and X+_W Y.

Let p be odd, m>=1, and scale source degrees by p^m, so head variables X,Y have degree 1 and first-tail variables X1,Y1 have degree p. Take identical thresholds g_e across the three sectors as in the source intersection, 1<=e<=r<p. Write G_e=p^m g_e for their raw orders. Slot cutoffs are assumed nonbinding in the degrees under discussion. The following conditions isolate the first nontrivial vanishing regime:

* G_1<=0;
* every positive G_e satisfies 0<G_e<=e;
* at least one G_e is positive.

All other G_e impose no local restrictions.

## Exact first-tail result

In homogeneous total degree n<2p, every source polynomial is H(X,Y)+X1 A(X,Y)+Y1 B(X,Y), with A,B homogeneous of degree D=n-p (understood zero if D<0). The simultaneous sector intersection is exactly

    XY(X+Y) divides H;
    Y divides A, X divides B, and X+Y divides B-A.

Thus the dimension is

    max(0,n-2) + max(0,2(n-p)-1).

In particular degree p gives only the head sector, and at p+1 the first new simultaneous direction is X Y1 - Y X1, in addition to the head forms.

For proof, in one adapted sector (U,V) the value on the four first coordinates is monomial, with raw weights e,0,(e-1)p,0 for U,V,U1,V1 respectively. The normalized residues of those four initial forms are algebraically independent, as in the pinned valuation computation. The imposed positive raw threshold is at most e and e>=2; hence requiring it is equivalent to each head-only coefficient and coefficient of V1 being divisible by U, with no restriction on the coefficient of U1. This remains exact for all the specified e at once.

The first two sectors give the X and Y divisibilities of H and the respective restrictions on B,A. In sector 2 the heads are U=X+Y,V=Y. The inverse Witt change has first-tail relation X1=U1−V1+C(U,V), where C is the homogeneous first addition carry. At U=0 the inverse is Witt negation on V, and over odd p this is coordinatewise ordinary negation; thus C is divisible by U. Substituting gives coefficient B−A for V1, and the correction C A in the head part does not affect head divisibility by U. This is exactly the third sector test.

For D>=1 put A=Y a, B=X b. Divisibility by X+Y then gives b=−a+(X+Y)d, where a and d have degrees D−1 and D−2. This makes the first-tail contribution D+max(0,D−1)=2D−1. The head contribution is the dimension of the multiples of XY(X+Y) at degree n. No normal-form assumption beyond the checked first-tail valuation is needed.

## Arbitrary thresholds on the head-only subspace

At any homogeneous head degree n, define A0=max(0,max_e ceil(G_e/e)). The simultaneous local-vanishing space of head forms is precisely the multiples of (XY(X+Y))^A0, of dimension max(0,n−3A0+1). This is the whole ambient homogeneous component when n<p. At larger degrees it is only the head-only part. Outside the specified first-tail threshold regime, the carry C A can impose genuinely joint constraints, and the general simultaneous certificate dimension is left open.

No original Lean file was edited or built.
