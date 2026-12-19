# One transform gives the random-frame plus lift law, including the first correction

December 19, 2026. The [mixed frame-and-lift corank exponent](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5bba0d2b793490f3b98ad840840a7653715dcdcc/research/gauss-random-frame-and-lift-corank-codimension.md) can be made exact without mixing over every intermediate frame rank. This also calculates the first correction, complementing [Euler's history calculation for fixed frames](https://github.com/eliottcassidy2000/absolute-shtuka/blob/233c7f22fa08318a0bc1ec04ba03069e41ae3f84/research/euler-fixed-frame-forced-corank-price-count.md).

Keep r current rows, L earlier target rows, and D usable older directions after conditioning on the actual earlier row span. Let d_h,m_h be each block’s older/same-level column counts and A=Σ m_h. For 0≤j≤r define
```
G(j)=q^[−D(r−j)] Π_h [L+j−d_h,m_h]_q / [L+r−d_h,m_h]_q.
```
Then the layer contributes exactly e new ranks with probability
```
[r,e]_q Σ_(j=0)^e [e,j]_q (−1)^(e−j) q^binom(e−j,2) G(j).
```

Indeed the new row matrix, after quotienting by the earlier rows, comprises the prescribed same-level block E and a uniform independent r×D matrix U. To see independence, condition on all relevant residue frames and earlier lifts, then take the uniform older-column row coordinates modulo the earlier span. Their law depends only on D, so averaging over the residue frames preserves that independent uniform law. The rank of [U E] is its column span dimension. For a fixed j-plane, requiring U to land in that plane contributes q^[−D(r−j)]; the E containment probability is the Gaussian-binomial product. Inversion on the subspace lattice proves the formula.

## The first correction is a signed count of tight blocks

For a feasible rank e<r, put
```
B(e) = #(h: m_h>0 and d_h+m_h=L+e),
I(e) = 1 if e=A+D, e>0 and G(e−1)>0, and 0 otherwise.
```
Then the exact rank probability is
```
q^[−(A+D−e)(r−e)] ·
(1 + ( 1_(e>0) − B(e) − I(e) )/q + O(q^−2)).
```
For e=r the coefficient of q^−1 is simply −I(r), provided full rank is feasible. Dimensions are fixed. In particular, when several exponents agree, it is the marked block tightness, not just the summed input widths, that can distinguish their first finite-field corrections.

For the proof, the j=e term contains the factor [r,e]_q, contributing +1/q only when 0<e<r. For e<r a ratio of the two Gaussian binomials contributes −1/q precisely when the numerator is tight with m_h>0; a denominator cannot then be tight. At e=r the ratios all equal one. Inside the inversion sum the next term, j=e−1, is smaller than the j=e term by order q^[−(A+D−e+1)] if present, with negative sign and coefficient one. This is a first-order correction iff e=A+D. For k=e−j≥2 the relative exponent is k(A+D−e)+k(k+1)/2≥3, so no other term contributes at this order.

With two (0,2) blocks targeting (0,0), the failed rank e=1 has two tight blocks and no inversion correction, so the failure is q^−1(1−q^−1+O(q^−2)), agreeing with 1/(q+1). For target (0,1), the nontrivial layer has e=0, no tight blocks and no correction, agreeing with exactly 1/q. Neither count concerns Frobenius gluing.
