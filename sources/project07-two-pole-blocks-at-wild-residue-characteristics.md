# Project 07: extra denominator savings when the block size is divisible by the residue characteristic

The [power-to-linear block construction](https://github.com/eliottcassidy2000/absolute-shtuka/commit/8af663ddfd941fe5e5e8810128e6c324c2f35426) treated odd p with p∤s. Its same marked polynomial gives an exact stronger formula at *every* p, including p=2. This continues the [original normalizing shift crosswalk](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-07/src/P/M46702.lean#L65-L95); the fixed marks, not the [full affine Smith operator](https://github.com/eliottcassidy2000/absolute-shtuka/commit/853c1dcf9b28b3c981b5ca40fe0fbb454aceb344), are the determining data.

Work over Q_p with its standard valuation. Let s≥2, e≥1, k=sm, v_p(k)≥se, and v_p(b)=−se, v_p(b′)=−e. Set γ=b′^s/b (a unit), ρ=−kb, ρ′=−kb′, and Q=V^s−γU. Take the same integral polynomial
```
G = U^k Q^m + ρ U^(k−1) Q^m + ρ′ U^k V^(s−1) Q^(m−1).
```
It has sole degree-2k term (UV)^k and prescribed marks ρ,ρ′ at U^(k−1)V^k and U^kV^(k−1). Every use of −γU instead of V^s lowers total degree by s−1; for s=2 the possible degree-2k−1 term from the first summand instead has exponent pair (k+1,k−2).

**Exact denominator cost after shift (U,V)↦(U+b,V+b′):**
```
kd + m[(s−1)e − v_p(s)]
= k(se+e) − ke/s − (k/s)v_p(s),      d=se.
```
This is a realized cost with both normalizing marks fixed, not a universal minimum over other allowed choices of coefficients.

## Proof

Shifted Q equals (V+b′)^s−b′^s−γU. Put q=(s−1)e−v_p(s)≥0. For j≥1,
```
v_p(binomial(s,j)) ≥ v_p(s)−v_p(j)
```
by j·binomial(s,j)=s·binomial(s−1,j−1). Therefore every V^j coefficient loses at most (s−j)e−v_p(s)+v_p(j)≤q, since v_p(j)≤j−1. The V coefficient attains q exactly; the U coefficient is a unit. The only possible tie for j>1 is p=2,e=1,j=2. This need not be excluded in the upper bound.

The first term of shifted G loses at most kd+mq, the second at most (k−1)d+mq, and the third at most kd+(s−1)e+(m−1)q−v_p(ρ′). The last expression is ≤kd+mq because v_p(ρ′)≥(s−1)e≥v_p(s).

Set U=0 after the shift and take the V^m coefficient. Relative to b^k(s b′^(s−1))^m it is
```
1−k−m(s−1)(m+1)/2.
```
The first two terms give 1−k. In the third, only the linear and quadratic Q terms can contribute after choosing m−1 factors, together with the constant and linear terms of (V+b′)^(s−1). Their ratio q₂/q₁=(s−1)/(2b′) gives the displayed expression even when the two coefficients have the same pole depth. For p odd the expression is a unit because v_p(m)≥se−v_p(s)>0. For p=2 it is a unit whenever v₂(m)≥2, hence always except possibly s=2,e=1. If s=2,e=1, then q=0: restrict U=0 and use the coefficient of V^(2m) instead. Only the first two summands can contribute to it, with exact coefficient b^k(1−k). Its cost is kd, as required. For example at p=2,k=4,b=1/4,b′=1/2, the V⁴ coefficient is −3/256: exactly eight digits, even though the V² receipt is not a unit after normalization.

At odd p dividing s the extra saving relative to the coprime formula is exactly m·v_p(s). One example is p=s=7,e=1,k=7^7, so the improvement is 7^6 digits. The [two-face CRT transfer](https://github.com/eliottcassidy2000/absolute-shtuka/commit/8af663ddfd941fe5e5e8810128e6c324c2f35426) is unchanged: at a split prime, choose an integral ρ with valuation 0 at one face and (s−1)e at the conjugate face, preserve both marks and the unique top term exactly, and approximate the remaining coefficients with conjugation-swap symmetry beyond 2kd digits. For instance 2 splits in Q(√17), and the conjugate slopes (1±√17)/2 differ by a 2-unit. This is still a local marked denominator construction, not an absolute-shtuka existence or descent statement.
