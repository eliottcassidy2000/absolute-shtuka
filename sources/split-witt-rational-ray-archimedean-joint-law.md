# Exact cutoff asymptotic with one rational mark moving

The [rational adelic correction law](split-witt-rational-ray-adelic-correction-law.md) yields a sharp count, not just a lower exponent. Fix g−1 rational anchors (with three labels fixing the projective frame), put M=g−1, let δ=(g−3)/(3(g−1)), and write B(x,y)=prod_i |x b_i−y a_i| in their fixed primitive pairs. With U the split residual product, let W_* be the limiting correction from that law. Then, as T tends to zero, the number of rational moving marks with U>=T is asymptotic to
```
[T^(-2/(M δ))/zeta(2)] · area{(x,y): y>0, B(x,y)<=1}
                         · E W_*^(2/(M δ)).
```
The area is finite: on a fixed annulus there are M distinct zero directions and at most one bracket can be small relative to the radius. Equivalently in polar coordinates the angular singularity is of order |angle−angle_i|^(-2/M), which is integrable.

## Compact limits

Set H=T^(-1/(Mδ)). For any fixed real box in the upper half-plane, primitive pairs scaled by H have limiting intensity 1/zeta(2), and the correction has an independent limit W_*. Indeed for any fixed prime bank and any fixed scaled rectangle, Möbius inversion and residue-cell counts give the product of the real area and the projective local probability. The growing-prime divisor-tail bound on the enclosing height box is unchanged and permits removing the prime cutoff. Approximating by rectangles proves the joint limit on compact sets. The inequality U>=T becomes B(a/H,b/H)<=W(a,b)^(1/δ). Its boundary has zero limiting mass by homogeneity (even if the law of W_* has atoms). For each value of W_* the area of the admissible region scales exactly as W_*^(2/(Mδ)).

## No mass escapes along the anchor lines

In an annulus of integer radius R>=H, write s=R/H. Choose any small η>0 with M−η/δ>2. The correction law bounds every fixed positive moment uniformly on boxes, hence the number of pairs with W>s^η is O_k(R² s^(-kη)); choose kη>2. For the remaining pairs with U>=T, the smallest bracket is O(R s^(-M+η/δ)), because the other M−1 brackets have size bounded below by a fixed multiple of R. Counting along a fixed rational line by its primitive bracket, there are O(R² s^(-M+η/δ)+R) such pairs, summed over all named anchors. The power terms have vanishing normalized tails when summed over dyadic s above a growing fixed cutoff.

To control the rounding remainder O(R), the [pointwise correction bound](https://github.com/eliottcassidy2000/math/blob/9e123e705a03aadeff5b9c7c351bf21ec5681bb2/research/frobenius-witt-moving-point-sharp-adelic-ray.md) gives W=O_ε(R^ε) for every ε>0. Off the exact anchor lines, the smallest bracket has integer magnitude at least one, so B(a,b) is bounded below by a fixed multiple of R^(M−1). The cutoff then forces R=O(H^u) for some u<2, by choosing ε small since M>=5. Thus the total dyadic rounding remainder is o(H²). Removing the real-space cutoff now gives the stated asymptotic with all constants finite and positive.

This sharpened count is for a one-moving-mark family only; it does not determine the count when all marks move or imply an absolute-shtuka height inequality.
