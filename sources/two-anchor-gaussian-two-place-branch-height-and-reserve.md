# One Gaussian frame on the 5/13 tower: two branch budgets and independent height fluctuations

This extends the [fixed 5-adic algebraic mark](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e6f1c589ac8b84677a5f1e3567479e5bf3b8cd2/sources/two-anchor-fixed-algebraic-mark-gaussian-height-vs-single-reserve.md) and the [one-place normalized height law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0a93dadfb92c2922d3e8e906e0d7333c81eeb985/sources/two-anchor-gaussian-normalized-height-distribution.md). Keep the rational anchors 0 and 5. At both 5 and 13 ask for a root of U²=−4, at precisions 5^m and 13^n. Keep the branch U≡1 mod 5 fixed; at 13 compare the two named branches U≡3 and −3 mod 13. The anchors are distinct at 13, so there is no requirement that the multiplier be 1 there. Write M=5^m13^n.

## One integral matrix across both marked places

Use the same numerator and denominator at both places. For the two respective branches put
\[
 \Delta_\pm=(2-i)^m(3\pm2i)^n.
\]
Multiply by a Gaussian unit so \(\Delta_\pm=A_\pm+iB_\pm\) with B even and positive. An exact height-minimizing primitive frame has
\[
 (a,d,c)=(A_\pm,B_\pm/2,(A_\pm-B_\pm/2)/5),\qquad
 H_\pm=\max(|A_\pm|,B_\pm/2).
\]
Indeed under the local embeddings i↦−U/2, the chosen Gaussian prime is zero in each marked residue field and its conjugate is nonzero. These are respectively 2−i at 5, and 3±2i at 13 since −3/2≡5 mod 13. The simultaneous congruences are equivalent to divisibility of a+2di by Δ. No rational prime divides both coordinates of Δ since it has only one branch at each split prime. In particular a,d are units at both marked primes: if one were zero the congruence would force the other to be zero. The Gaussian norm gives \(M/\!5 \le H_\pm^2<M\). A competitor with smaller height can have Gaussian cofactor only of norm 1, 2, or 4. Norm 2 gives odd imaginary coordinate; a norm-four cofactor is twice a unit and gives either a nonprimitive frame or height max(2B,|A|), not an improvement. This proves exact optimality as at one marked place.

For (m,n)=(1,1), the frames (a,d,c) are (−1,4,−1) and (7,2,1), of heights 4 and 7. For (m,n)=(2,2) their heights are 63 and 33. Thus the branch with smaller unrestricted height is not fixed along the tower.

## A fixed one-prime reserve distinguishes the branches absolutely

With reserve {2}, the 5-adic branch forces the multiplier into powers of −4. Modulo 13 this group has order three and contains 3 but not −3. So the minus branch already fails at depth (1,1), although either branch separately is reachable at 13 when the sign is free.

For the plus branch the local orders of −4 are 5^(m−1) and 3·13^(n−1) (the cube differs from 1 by −65). Both are odd, and at each place the exponent j is the inverse of 2 in the corresponding group. CRT yields inverse of 2 modulo L=3·5^(m−1)·13^(n−1). The least absolute j is (L−1)/2, so reserve height and determinant are exactly \(2^{L-1}\). At (2,2) this is \(2^{194}\), against unrestricted height 63, with the fixed target and anchors unchanged.

## The two angle reads are independent along any increasing linear rung sequence

Let \(\theta_5=\arg(i(2-i))\), \(\theta_{13}=\arg(3+2i)\). The parity adjustment is multiplication by i^m, since 3±2i≡1 mod 2. Up to sign the normalized heights are the continuous function \(F(\theta)=\max(|\cos\theta|,|\sin\theta|/2)\) of the angles \(m\theta_5\pm n\theta_{13}\). Along m=m₀+ak,n=n₀+bk with integers a,b>0, these paired angles are equidistributed on the two-torus. To see this, a rational dependence modulo 2π would make a product of integer powers of the two normalized Gaussian directions a root of unity. Squaring it replaces each normalized direction by its quotient with its conjugate. Valuations at the four named Gaussian primes then force both exponents to vanish. Since a,b are positive, the original pair of relation coefficients must be zero. The Weyl criterion gives the result. Thus the two normalized heights have independent copies of the one-place law, and each branch is shorter on a density-one-half set of rungs (ties have density zero).

These are exact results on a common rational chart, not a full absolute-shtuka height theorem.
