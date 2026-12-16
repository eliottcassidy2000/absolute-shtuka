# Project 07: ramified rounding in the rational coefficient lattice

The [fixed-place denominator calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa6907a765b71b28af19b8fa6dbdbb1a228fb1ae/sources/heraclitus_project07_conjugate_shift_exact_local_denominator.md) measures the chosen polynomial in conjugate coordinates. The [full translation Smith spectrum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e92cedf4fa37b71321894c4214ca68a0cbc3c4f5/sources/project07-translation-full-smith-spectrum.md) measures an entire degree lattice. At an odd ramified prime these calculations differ by an exact rounding cost when the entire lattice is expressed in the original rational coordinates.

Let R be an odd-residue-characteristic DVR of characteristic zero, with uniformizer π and fraction field K. Take the ramified quadratic field E=K(r), r²=uπ with u a unit. Use v_E(r)=1 and v_E(π)=2. In Project 07 coordinates U=X+rY and V=X−rY, write the conjugate shifts as b=s+rt and b'=s−rt (s,t in K). Assume d=−v_E(b)>0. (The original normalizing shift is b=−rho/(kc), as in the pinned source crosswalk.)

The Smith spectrum on the rational total-degree ≤h coefficient lattice is
```
D(k−i),  i+j+k=h,   D=ceil(d/2).
```
Indeed the rational chart experiences translation by (s,t). The valuations of s and rt in E have opposite parity, so they cannot cancel: d comes either from an even pole 2(−v_K(s)) or an odd pole 2(−v_K(t))−1, with the other pole strictly smaller. Consequently max(0,−v_K(s),−v_K(t))=ceil(d/2). Integral changes in X,Y reduce the translation vector to a single coordinate at that depth; homogenize with one variable and use the elementary 3-by-3 Smith exponents −D,0,D, as in the linked operator proof. The worst denominator depth in base units is hD.

## The marked polynomial does not spend the rounding tax

Suppose G(U,V)=c(UV)^m+R_0 has unit c, all lower total-degree coefficients integral in E, and the conjugation-swap symmetry that makes its X,Y polynomial rational. Both translating coordinates have E-depth d. The shifted constant has depth 2md in E: the leading product gives that depth uniquely, because every lower-total-degree monomial costs at most (2m−1)d. No other shifted coefficient can have a bigger denominator. Substituting U=X+rY,V=X−rY into the shifted polynomial is integral over E and leaves that constant unchanged. The result has rational coefficients, so its exact denominator depth in base units is **md**.

At total degree h=2m the full rational-lattice worst cost is 2m ceil(d/2). The marked comparison reaches it for even d but falls short by exactly m for odd d. This is not random cancellation of a weighted jet: the anisotropic top term (X²−uπY²)^m already avoids the extra cost. A basis that diagonalizes the whole operator is not a basis that preserves this marked top term.

The odd case occurs with an actual normalizing shift. For example at an odd rational prime p use E=Q_p(√p), m=p, c=1 and rho=√p. The symmetric polynomial
```
(UV)^p + rho U^(p−1)V^p + conjugate(rho) U^p V^(p−1)
```
has integral conjugate-coordinate coefficients. Its shift has E-depth one; the marked cost is p in base units while the total-degree 2p translation operator has worst cost 2p. This lemma concerns the stated integral-chart hypothesis, not all rational integral input polynomials: the inverse change from X,Y to U,V is not integral at the ramified place. Nor does it identify the relevant lattice globally.
