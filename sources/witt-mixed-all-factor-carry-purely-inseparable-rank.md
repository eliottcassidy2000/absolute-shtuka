# The last multifactor Witt carry detects the full mth-power field

Combine the [mixed-direction two-factor result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a2254866ebdd92d505cf3968cf2bb2fbd1b241e/sources/hardy-witt-mixed-direction-carry-perfect-imperfect-ranks.md) with the [exact single-direction multifactor rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e79d6dab7050a5def62f973075de3328adb15d14/sources/witt-higher-precision-multifactor-carry-exact-tensor-rank.md). Let m=p^r and use a mixed new coefficient
```
f = sum_i c_i D_(m e_i) + g,
```
with g supported in the old exponent box. On each of t≥2 legs keep only positive ordinary-degree coefficient reads. Minimize the tensor rank over g, keeping the coefficients c_i fixed and not all zero.

**Over an infinite perfect field** the exact minimum for every t≤m is (t−1)(m−t)+1. More generally this holds when all c_i are proportional to mth powers in the ground field and the interpolation uses sufficiently many points. For the lower bound project all legs onto the same one coordinate with c_i≠0, and use the single-direction formula. For the upper bound, take one line pullback y_i=λ_i z with c_i=c_*λ_i^m; its allowed correction is homogeneous of degree m and pulled back from that one-variable carry. Pullback cannot increase rank.

**At t=m, over any field of characteristic p,** the exact minimum is instead
```
dim_(K^m) span_(K^m){c_i}.
```
This is the exact answer even at deep digits on imperfect fields. In particular, passing from K to an extension containing pth roots may not suffice to collapse the carry at level r: it needs the mth roots of the coefficient ratios.

## Proof at t=m

For the lower bound restrict all factors to degree one. The resulting m-linear form T is symmetric because it comes from multiplication of the probes. On the repeated vector v it evaluates to
```
T(v,…,v)=f((sum_i v_i y_i)^m)=sum_i c_i v_i^m
```
by Frobenius; the old correction cannot contribute to these pure new powers. Quotient the input space by the radical in the first slot. By symmetry the form descends in every slot, so the dimension h of the quotient is the first flattening rank. In a basis on that quotient the displayed diagonal form takes values in the K^m-span of just the h basis values. Since the original basis values are exactly the c_i, h is at least the stated dimension. This proves the tensor-rank bound without restricting to symmetric rank decompositions.

Conversely, write c_i=sum_j b_j λ_(j,i)^m using a basis b_j of their K^m-span. For each j pull back the one-variable probe through the line with coefficients λ_(j,i), multiplying the probe by b_j. Their sum is an allowable corrected lift: every other monomial of degree m belongs to the old box. In the all-positive m-leg component of each line probe all degrees are exactly one. It is a single rank-one term, giving the upper bound.

The same diagonal argument gives a lower bound for intermediate power-of-p arities t=p^s dividing m: restrict every leg to pure-coordinate degrees m/t and use t-th powering there. Thus the minimum in that projected piece is at least dim_(K^t) span{c_i}, independently of the ordinary single-direction lower bound for the whole positive-leg component. No general intermediate imperfect-field equality is asserted.

## Exact field extension needed for a one-term last carry

Choose c_0≠0. Over a field extension E the last carry can have rank one iff each c_i/c_0 is an mth power in E. In an algebraic closure the mth roots are unique; hence the smallest such algebraic extension is obtained by adjoining exactly those roots. For example with K=F_p(T_1,…,T_s), c=(1,T_1,…,T_s), the last carry has rank s+1 and its smallest rank-one extension has degree m^s. Indeed the distinct monomials with exponents between 0 and m−1 give a basis of K over K^m, and adjoining all the indicated roots reverses that purely inseparable extension. At r=2, the intermediate extension adjoining only the pth roots does not make the original transcendental ratios p²th powers.

This is a field-of-definition obstruction for a single corrected probe, not a simultaneous coalgebra section or a claim about the actual Lean coefficient field. The [pinned Frobenius-shift declarations](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L94-L108) concern composition. The proof here concerns the independent product coproduct.
