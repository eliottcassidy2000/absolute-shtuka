# The split Witt Euler product detects escape in rational projective moduli

For the normalized residual Euler product R of an ordered split bank of g=3d/2>=6 distinct rational points (notation of the [graphic forest estimate](https://github.com/eliottcassidy2000/math/blob/83e8d0d23d3a3e9aeafce7fd9994f8dafe110a14/research/frobenius-witt-graphic-forest-factor-uniform-euler-upper.md)), its uniform upper bound has a stronger consequence: for every delta>0, only finitely many ordered banks up to PGL_2(Q) have R>=delta. The proof gives both a projectively invariant decay rate and a quantitative count. This is for the normalized split invariant, not an arithmetic gluing theorem.

## The finite-place rate, including the cumulative error

In a local integral affine chart, an edge of depth l for a clade of h leaves has charge
`gamma(h) = (h(g-h)/(g-1) - 1_(3 does not divide h))/3`.
The zero-charge edges have h=1,g-1,g. Suppress those; merge any edges representing the same unoriented split by adding lengths. Since 3|g, gamma(h)=gamma(g-h), so this is exactly the charged length on the unrooted marked reduction tree. Equivalently, the positive internal edge lengths are intrinsic: the valuations of the three determinant pairings on each quartet give its induced split and length, which recover the internal tree. This is the familiar genus-zero reduction-tree interpretation of the [moduli skeleton](https://arxiv.org/abs/1212.0373). Write L_p for the sum of internal lengths and D for the sum of gamma(h) l log p over all finite places and internal edges.

The graphic estimate gives log U_p = -D_p + log P_p + O_g(1), with constants uniform in p and configurations. The polynomial satisfies 1 <= P_p <= (1+L_p)^(2g), because only positively charged edges enter the forest count, and the laminar bank has at most 2g nodes. For L_p=0 we have U_p=1 for p>=g by residue separation in another projective chart; the finitely many smaller primes cost O_g(1) in total. For L_p>0 the absolute error is O_g(log(1+L_p)). Since sum L_p log p <= D/min(gamma), the primes p<=sqrt(D) contribute O_g(sqrt(D) log D) using only the trivial count of integers; larger primes contribute O_g(D/log D) using log(1+L_p)<=L_p. Therefore
```
log R = -D + O_g(1 + D/log(2+D)).
```
This error estimate does not assume that the bad places stay fixed.

## Three anchors suffice to control all rational coordinates

Send any three named marks to 0,1,infinity. Write each remaining coordinate z_i=a_i/b_i in lowest terms, b_i>0. Define B=prod_i |a_i b_i(a_i-b_i)|. On its anchored quartet the internal length at p is v_p(a_i b_i(a_i-b_i)): the three determinant pairings are, up to sign, a_i,b_i,a_i-b_i, of which at most one has positive valuation. More generally the induced length is the sum of the internal lengths of the full tree separating the quartet 2+2. Indeed an edge with 3+1 or 4+0 contributes equally to all three pairings, while a 2+2 edge contributes to just one; compatible tree edges cannot support conflicting 2+2 splits on a quartet.

An edge counted by the anchored quartets must split the anchors 2+1; if the singleton anchor lies on the side of size s, it contributes exactly s-1 times, once for each non-anchor on that side. Put t=min(s,g-s). The count is at most g-t-1. For 2<=t<=g/2,
```
3(g-1) gamma(t) >= t(g-t)-(g-1) >= g-t-1,
```
since (t-1)(g-t)-(g-2)=(t-2)(g-t-1)>=0. Summing yields the exact inequality D >= log B/[3(g-1)]. The coefficient is sharp for the local inequality: a 2|(g-2) edge with two anchors on the 2 side gives equality. This does not assert a sharp global counting exponent.

If H_i=max(|a_i|,|b_i|,|a_i-b_i|), the second largest of the three magnitudes is at least H_i/2 and the smallest is at least 1. Thus B >= 2^(-(g-3)) (prod_i H_i)^2. For each fixed eta>0 the decay formula implies
```
# {ordered banks / PGL_2(Q) : R >= delta}
  = O_(g,eta)(delta^(-3(g-1)-eta)),     0<delta<=1.
```
Indeed absorb the error into any small fraction of D plus a constant. Bound the product of the H_i using the preceding inequalities; a dyadic decomposition counts O_g(X^2 (1+log X)^(g-4)) tuples with product <=X, since each rational coordinate has O(H^2) possibilities of height <=H. The three fixed named anchors give unique representatives. Thus even though some local clade depths vanish from the charge, no infinite rational family can keep R bounded away from zero by moving the degeneration between primes.

The three-anchor bank need not recover the whole reduction tree: a clade avoiding the anchors contributes zero to it, while its positive internal charge still appears in D. This distinction is why the anchored estimate is one-sided, rather than an equality of moduli heights.
