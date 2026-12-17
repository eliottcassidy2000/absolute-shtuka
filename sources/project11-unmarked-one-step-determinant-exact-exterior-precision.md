# The unmarked one-step determinant restores the Witt trace precision

The [marked three-shore tournament](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fca24e21ec97bbb567728d454e9cee0685d1b96c/sources/project11-trace-ideal-marked-three-sheet-tournament.md) loses one 3-adic digit on pooling its return trace. One does not have to recover the shore label if the observer can instead read the **unmarked one-step characteristic polynomial**, in the same integral frame. By contrast, the full characteristic polynomial of the already-pooled return still loses exactly the trace's digits. This is a fixed-product overlap result, not a terminal null-space or nonvanishing witness.

## One determinant versus the determinant after return

Let T be an h-cycle of successive integral rectangular transfers around h named modules, one crossing from each shore to the next, with h>=3. Let C be the marked h-step product on any one shore and F(z)=det(I-zC). Keep the block weights even if they are signed; the oriented cyclic layout can be completed as a weighted tournament by using zero weights on additional arcs. No statement about the unweighted tournament's spectrum is implied.

Then
```
det(I-tT)   = F(t^h);
det(I-zT^h) = F(z)^h.
```
To prove the first identity, eliminate the other h−1 diagonal identity blocks successively. The Schur complement is I−t^h C, without any division by a coefficient. For the second, T^h is block diagonal with the cyclic products; det(I-zXY)=det(I-zYX) for rectangular X,Y shows all block determinants equal F. That identity follows by eliminating opposite identity blocks from a 2-by-2 block matrix. Both statements therefore commute with every coefficient reduction and allow unequal shore dimensions. Additional zero modes do not contribute to det(I-tT).

At any p the coefficient of t^(hj) of the one-step read is exactly the j-th coefficient of F, with no extra p-adic digits. In the running example, F_0=1 and F_1=1−9z² for U^27 and U^25(U−3V)(U+3V), respectively. Their pooled return determinants F_i^3 are identical modulo 27, but the unmarked one-step determinant separates them already at grade six modulo 27. This distinguishes the two Witt tolls without a marked trace or changing the original three shores.

## Exact pooled loss even with *all* characteristic coefficients

For constant-term-one integral polynomials F,G, let s be the coefficientwise p-adic valuation of F−G. If F≠G, then
```
v_p(content(F^h−G^h)) = s + v_p(h)     if s>=1;
v_p(content(F^h−G^h)) = 0              if s=0.
```
At s=0, equality of powers modulo p would imply equality of F and G: divide in the field F_p(z), remove the Frobenius part, and a rational function with finite multiplicative order is constant, here one. At s>=1, the factor (F^p−G^p)/(F−G) is divisible by p because F≡G mod p. Dividing it by p gives a polynomial with constant term exactly one. Its p-adic content is therefore zero; multiplicativity of coefficient content follows by reducing primitive polynomials mod p. Each p-power step adds exactly one digit, including at p=2. A prime-to-p power step has a difference factor with constant term prime to p, so adds none. Consequently, to recover F modulo p^k from all coefficients of F^h requires and suffices to read modulo p^(k+v_p(h)) for k>=2. Necessity is witnessed by F=1 and G=1+p^(k−1)z (padded with zero roots if equal marked dimensions are desired). At k=1 no extra digits are needed for this full-polynomial read: its reduction mod p is injective. This last exception is specific to characteristic polynomials, not to pooled traces.

## Sharp precision by exterior grade for the fixed-product toll

Write the marked monic homogeneous product as G(U,V)=sum_(j=0)^D f_j U^(D−j)V^j, f_0=1; then F(z)=sum f_j z^j, with C the companion in the original convention. At derivative threshold s0, put t0=min(s0,v_p(D)). The truncated coefficient-ideal valuation of the two named partials is
```
min( t0, min_(1<=j<=D) [ v_p(f_j)+v_p(j) ] ).
```
Indeed the derivative coefficients contributed by f_j are (D−j)f_j and jf_j in separate positions. Their common valuation is v_p(f_j)+min(v_p(D),v_p(j)), while f_0 contributes D. Thus the one-step exterior-grade read only needs **max(0,t0−v_p(j)) digits at grade hj**. Grades not divisible by h contain no data. The list is sharp at G=U^D among schemes that read individual characteristic coefficients to chosen precision, even adaptively: if j with a=v_p(j)<t0 is read to fewer than t0−a digits on that input, the single perturbation f_j=p^(t0−a−1) agrees with the full transcript and lowers the truncated ideal valuation by one. The perturbation is allowed in the monic integral polynomial model; this lower bound is not asserted when roots must all split in a prescribed cluster. Named directional derivatives can demand a different precision profile; see the [directional fixed-product calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/50f9676cebe92034a5f8ac4785e9f486c6a0d137/sources/project11-fixed-product-directional-witt-shift-toll.md).

## Cross-topic ledger

The [two matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) require keeping the middle index frame for multiplication. Here block elimination keeps the same integral frame while eliminating the choosing of a starting shore. The [marked lattice card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) distinguishes an integral content from a field-level direction; the constant-one condition is exactly what keeps the difference factor primitive after dividing by p. The [tournament trace-distance analysis](https://github.com/eliottcassidy2000/math/blob/e0db18b21b4293db86e3eea1a4c86a69b6d22e86/research/fano-heptagon-four-charts-sharp-erasure-recovery.md) keeps physical read positions rather than counting nominal charts; likewise the exterior-grade lower bound is for named coefficient reads, not arbitrary encodings. Finally the [Mondrian pooled CRT law](https://github.com/eliottcassidy2000/math/blob/8e4420fd9dbc327e52983edc6bf1ed51e91a8467/research/mondrian-multiprime-pooled-rounding-tail-and-mean.md) depends on the order of pooling and marking: here the determinant must be taken before returning and pooling, not after.
