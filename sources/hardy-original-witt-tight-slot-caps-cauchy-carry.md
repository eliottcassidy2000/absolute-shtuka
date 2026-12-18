# Tight slot caps turn the original Witt carry into a Cauchy matrix

The [global low-order straightening](https://github.com/eliottcassidy2000/math/blob/07800501275df3ed32fdff6c67d5ba05122c71b3/research/witt-three-sector-global-shear-straightening-low-orders.md) preserves total weight but not the two separate slot ceilings. Here those ceilings change the answer. In the original [three-sector matrices](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L14-L37), use depth two, odd p, 2≤e<p, and raw vanishing cutoff p, the source cutoff g=1. Restrict to polynomials with at most one first-tail factor in total. **We do not impose a weight below 2p**; the selected single-tail slice makes sense at larger weights.

Let the X/Y slot weights be capped at A,B and set the total weight to A+B−l, with l≥0 and A,B≥p+l. Put m=l+1 and r=ceil(p/e). The exact dimension of the three-sector intersection *in the selected slice* is
```
3m−2r                  if m≥r,
max(0,2m−r)            if m<r.
```
For a linearized shear it is instead m when m<r. Thus in this tight range the true carry removes exactly min(m,r−m) dimensions. The same calculation applies inside the depth-three source for e=2, raw cutoff p, with both second-tail variables omitted and the same single-tail slice.

## Proof with the original slot caps

Write the head variables as x,y and tails as x1,y1. The cuts in the first two charts are (x^r,x1) and (y^r,y1), since a first-tail factor earns raw order (e−1)p≥p and a head factor earns e. In our degree and cap regime every allowed head monomial individually meets both tests. In a term with x1 the unmarked head on the opposite shore has exponent at least B−l≥p; the analogous bound A−l≥p treats y1. More explicitly, if n=A+B−l and a=x/y, the head, x1, and y1 coefficient spaces, after taking out total powers of y, are respectively
```
a^(A−l) H(a+1),
a^(A−l−p) F(a+1),
a^(A−l) G(a+1),
```
with deg H,F,G≤l. The two tail coefficients have degree n−p before dehomogenizing; one recovers the lost degree by using normalized tails x1/y^p and y1/y^p. The assumptions on A,B ensure no truncated ends of these intervals.

For the shear let z=a+1. The head congruence is modulo z^r and the normalized x1 is −y1−C(z) after removing the collapsing tail. In these coordinates the original carry polynomial is, modulo p,
```
C(z) = ((z−1)^p+1−z^p)/p = Σ_(1≤j<p) z^j/j.
```
The quotient notation on the left is taken over the integers before reduction. Reversing the convention of the carry just changes an irrelevant sign. Because r<p, in the truncated ring (z−1)^p=−1. After factoring out the common unit (z−1)^(A−l), the shear equations are therefore G+F=0 and H+C F=0 modulo z^r, with the chosen sign convention.

When m≥r, F is arbitrary and each of the last two equations has m−r further free choices. When m<r, G=−F as a polynomial, and H is determined if it exists. Existence means the coefficients of CF at indices k=m,…,r−1 vanish. The coefficient multiplying the jth coefficient of F in row k is 1/(k−j), with j=0,…,m−1. This is a rectangular Cauchy matrix of rank min(m,r−m): any maximal square minor has nonzero numerator differences and nonzero denominators, because all indices lie in an interval shorter than p. With C set artificially to zero the same F is entirely free. This proves the gap under the original two caps.

For p=5,e=2, caps (6,6), weight 11, we get l=1,r=3. The linearized two-dimensional single-tail space becomes **one** dimension under the true Witt carry; its normalized tail can be taken as F=1+2z, which makes [z²]CF=0 mod 5. For p=7,e=2, caps (8,8), weight 15, the two-dimensional linearized slice is killed outright. These are not claims about the additional two-tail components at the same weights. The rank was independently checked by modular elimination for all e,l in the tight range over the ten odd primes through 31 (333 matrices).

The [separately capped first-positive cut](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b08b426678d39107ab5db8aa029d169dd1f4216/sources/hardy-witt-three-sector-small-positive-cut-with-slot-bounds.md) is a plain monomial reachability problem. Here a higher raw cut retains a genuine arithmetic matrix. The nearest analogue in the [original marked uniformity audit](https://github.com/eliottcassidy2000/math/blob/a0900af022a0e5a72d614bd00931b350a83dd541/research/weil-witt-three-sector-first-weight-and-slot-cap.md) is the warning that identical dimensions at one parameter need not mean identical surviving polynomials. The complete depth-three and terminal intersections remain open.
