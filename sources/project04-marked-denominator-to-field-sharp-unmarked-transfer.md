# Project 04: the unmarked field level is the sharp worst-case marked lag

Work in the [geometric section model for Project 04](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4699fa2d2e60db2248b17452243694008639f610/sources/project04-pluricanonical-pole-divisor-exact-model.md). For a fixed effective pole divisor B, write V_m(B)=H⁰(X,mK−B), and R_m(B) for its section ratio field when V_m(B) is nonzero. This does not require B to be invariant under a covering group.

## The transport identity at the level of fields

If both section spaces are nonzero, then
```
R_m(B) · R_r(C) ⊆ R_(m+r)(B+C),
```
where the dot denotes the compositum inside k(X). To retain the first field, multiply its numerators and denominators by a fixed nonzero section in V_r(C). To retain the second, use a nonzero section in V_m(B). Mixed equal-degree product ratios can make the resulting field larger, as in [the product-bank computation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c5a69b08ae50a64495a0a34185a2f514c3e20457/sources/project04-product-bank-equal-degree-cycle-ratios.md), but they cannot make it smaller.

In particular if a common denominator exists in degree m, then at degree m+r the marked ratio field contains the entire **unmarked** ratio field in degree r. If the first unmarked field-generating degree is u, the lag from first nonzero denominator to first full marked field is at most u.

## Sharp on every curve of genus at least two

In the characteristic-zero curve model, the upper bound u is attained by a physical, nonconstant pole mark. Choose an integer M large enough that MK is very ample, and choose a nonzero reduced effective divisor B in |MK|, the common pole divisor of a single function. Such a function exists: O(B) is globally generated, and over the infinite base field one can avoid the finitely many proper linear subspaces H⁰(O(B−Q)) at the support points Q. The chosen section then has every required pole. Reducedness is not needed for the argument.

For this mark, the spaces V_m(B) are a shift of the unmarked section spaces by M. Negative powers of K have negative degree, and at m=M the space has dimension one. Thus a denominator first appears at M and the full field first appears at M+u. The time lag is exactly u. Multiplying or dividing by the chosen isomorphism frame does not change projective ratios.

The unmarked first full degree is 1 on a nonhyperelliptic curve, 2 on a hyperelliptic curve of genus at least three, and 3 in genus two. The first case uses the canonical embedding. In the second, degree one still factors through the hyperelliptic map and 2K has degree at least 2g+1, hence is very ample. For genus two, K and 2K factor through the double cover and 3K is very ample; see the pinned crosswalk and the [splitting computation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a270580ae5dcf9bce2ec5a02fe1d833668d64f53/sources/project04-hyperelliptic-marked-level-exact-two-step-lag.md). So the sharp worst-case denominator-to-full lags are 1, 2, 3 in these three cases. This is a different quantity from the algebraic-to-full lag.

## Application: remove invariance from the cyclic one-step result

For the [cyclic family](https://github.com/eliottcassidy2000/absolute-shtuka/blob/612409d8ad998c816536db562619a95ed3e2eca3/sources/project04-marked-cyclic-covers-any-character-mask-one-step-lag.md) y^d=f(x) with d≥3, deg f=dt and h=(d−1)t−2>0, the given differential frame identifies the canonical divisor with h times the infinity fiber. Since h≥t≥1, the rational functions 1,x,y represent unmarked degree-one sections. Consequently for **every** effective B, invariant or not, and any nonzero s in V_m(B), those three sections multiplied by s give ratios x and y in V_(m+1)(B). This starts from a single marked denominator, not from algebraicity. It needs neither an active character decomposition of B nor a statement that the coordinate field was already visible at m. The bound is sharp for physical marks by the preceding shift construction.

This is a source-compatible geometric bound. It does not require or claim a Lean rebuild, a cross-characteristic assembly, or a result on arithmetic heights.
