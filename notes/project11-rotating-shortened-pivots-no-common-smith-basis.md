# The fixed-slope frontier without a common Smith basis

The [split-slot frontier](https://github.com/eliottcassidy2000/absolute-shtuka/commit/2be15493e45615e61cae92aefa559ebb7f16d65d) leaves a precise question: can all truncated shortened kernels use one basis? Not in general. A rank-two return domain can visit every direction of its residue projective line, with a different uniquely optimal residue direction at each of those precisions.

## The uniform choice is a quotient, not a basis

Use the same shortened two-cycle with one primitive rank-\(r\) edge and a return \(B_n:R_n^d\to U_n\) into a possibly nonfree target. No simultaneous diagonalization is assumed. Every integral repair is dominated at every \(n\) by one split quotient \(F_0:R^d\twoheadrightarrow R^r\), with cost after shortening
\[
 nr+\operatorname{len}(\operatorname{im} B_n)
       -\operatorname{len}\bigl(R_n^r/F_0(\ker B_n)\bigr).
\]
In fact after projecting to the primitive identity image and deleting unused domain columns the cost is \(nr+\operatorname{len}\operatorname{im}(B_n-WF)\), as in the split-slot proof. Saturate the kernel of \(F\), obtain a split quotient of rank at most \(r\), and if needed extend its read to rank \(r\). The remaining image contains \(B_n(\ker F_0)\). Conversely take an integral right inverse \(L\) of \(F_0\) and use \(W=BL\). The image of \(B_n-WF_0\) is then exactly \(B_n(\ker F_0)\) at every precision. Thus a Grassmannian of integral quotient maps is the right fixed object; choosing coordinate slots was a consequence of the common-basis hypothesis.

## A projective clock of uniquely optimal pivots

Let the residue field be finite of size \(q\), and choose \(s\le q+1\) distinct nonzero projective forms \(\phi_i\) on \(R^2\), numbered \(1,\dots,s\), distinct after reduction. Use a target with \(s\) independent coordinates. In coordinate \(i\), the return edge is \(\pi^{i-1}\phi_i\) and the tree kills \(\pi^{2i-1}R\). This tree is just one incoming leaf with diagonal edge image onto those ideals. Take the other cycle edge primitive of rank one. The kernel condition at precision \(n\), imposed by coordinate \(i\), is
\[
   \phi_i(x)\equiv0 \pmod{\pi^{(\min(n,\,2i-1)-(i-1))_+}} .
\]
At precision \(2i-1\) the \(i\)-th condition has exponent \(i\); all others have at most \(i-1\). For \(i>1\), the previous form is independent modulo \(\pi\) and has exponent \(i-1\), so together the two force \(x\in\pi^{i-1}R^2\). For \(i=1\) this containment is automatic. Therefore the kernel, viewed as an integral lattice, is exactly
\[
 K_{2i-1}=\pi^{i-1}\{x:\phi_i(x)\equiv0\bmod\pi\}.
\]
At the intervening even precision \(2i\) the two consecutive independent forms both have exponent \(i\), giving \(K_{2i}=\pi^iR^2\).

For a primitive \(F_0=f\) of rank one, the saving is the valuation of the ideal \(f(K_n)\). It is \(i\) at the odd precision \(2i-1\) **iff** \(f\bmod\pi\) is the named direction \([\phi_i]\), and \(i-1\) otherwise. At precision \(2i\) it is \(i\) for every \(f\). The unknown higher digits of that direction never alter these answers. Taking \(s=q+1\) makes every residue projective direction uniquely win once; any one fixed integral repair can be optimal at most once among these marked odd precisions. A bank needs at least \(q+1\) repairs to attain all those optima, and one primitive lift of each direction suffices. No common Smith basis exists for \(s\ge3\), since a fixed rank-two basis could name at most two different index-one line conditions after rescaling.

Already over \(\mathbf F_2\), the winning reductions at precisions \(1,3,5\) are \(x,y,x+y\). These are three actual competing directions on a two-coordinate return, not three names for the same subspace. The [finite replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/929a92c1400ba7993e51545023aa39377cde0ac0/replay/project11-rotating-shortened-pivots.cjs) checks the kernels and every primitive quotient in the binary and ternary three-form examples. Compare the [nested named-link frontier](https://github.com/eliottcassidy2000/math/commit/6edbffe4c8f3d7c86913003530133918333c0935), which retains one set of physical links as the budget changes; this fixture instead certifies when no single direction can be retained. It remains a local module calculation, not the released source's marked global comparison.
