# Escaping worst primes for balanced coalitions, including the critical depth

This extends [the isolated-slot midpoint calculation](./effective-ridout-near-midpoint-worst-prime-all-depths.md) to two equally sized coalitions and makes the error small enough to cover depth three without a separate quartic. Each coalition has a slots, each slot having weights 1,p,…,p^r, r≥2. Fix j≥1, set e=2ν+j, and impose the strict cutoff νp^r on the total of one coalition. Let Fν(p)=A_p/R_p and Fν(∞) its prime-infinity limit.

Put d=a(r+1)−1, I_d=∫₀¹[s(1−s)]^d ds, and K_d=1/(4^d I_d). For every minimizing prime,
```
pν / ν^(1/(r−1)) → (2r/(a j))^(1/(r−1)).
ν^(2+1/(r−1)) [Fν(pν)−Fν(∞)]
 → −K_d · [a j(r−1)/(2r)] · (a j/(2r))^(1/(r−1)).
```
For instance, at depth three each side consisting of two slots moves the worst-prime center from 4ν/j to 2ν/j to first order. The total number of Witt weights and the ramification depth play different roles: d sets the normalization K_d, whereas r sets the exponent of the moving prime.

## Uniform comparison to infinity

Write P=p^r, S=Σ p^i, b=1/p. After normalization by a constant, one coalition's count is
```
W(t) = (t/P)^d + B(t mod P)(t/P)^(d−1) + O((1+t/P)^(d−2)),
mean B = d a S/(2P).
```
As usual, strip the period P from every geometric series. Then for t=qP+l the exact W is the expectation of a binomial polynomial in q, times the same normalization. In the expectation, one weight-one remainder is solved from the condition that the total remainder is l mod P. Every other remainder is independent and uniform at its own mesh. All nonconstant meshes are at most b; weight-P remainders are identically zero. A change of the required weight-one remainder at the wrap boundary only changes the height of the carry, not the count of tuples.

Here is the useful stronger error estimate. **For fixed r,a,j, all normalized coefficients of the full and narrow-band sums, as polynomials in ν, converge to their p-infinity coefficients with error O(b).** For each fixed remainder class the binomial coefficients of q are bounded functions of the integer carry. For the product of two coalition counts take independent remainder vectors with the two required residues l and −l. When l>0 the two quotients are q and e−q−1, and for l=0 they are q and e−q. As functions of the remaining scaled coordinates and l/P, the carry coefficients are constant between finitely many affine hyperplanes. Replacing the remainder mesh by continuous boxes changes their averages by O(b): only boxes meeting those hyperplanes can contribute error, and they lie in a strip of width O(b). The same argument at fixed l=0 covers the endpoint coefficients. Summing the q-polynomials (over all q, or the fixed j consecutive middle blocks) gives the stated convergence after dividing by P. This is a coefficient estimate, not just convergence of the leading volume.

Now reflection gives M=A−2R as the middle band including both endpoints. With the common count normalization and division of the sums by P,
```
M/P = (j+1/P) ν^(2d)(1+d j/ν) + j d a(S/P) ν^(2d−1)
      + E_p ν^(2d−1)/P + O(ν^(2d−2)),
A/P = (2ν+j)^(2d+1) I_d [1+(2d+1)a(S/P)/(2ν+j)+O(ν^(−2))].
```
Here E_p is bounded; the residual coefficient polynomials differ from their limits by O(b) by the preceding mesh argument. Dividing the series and using Fν=2/(1−M/A) therefore gives
```
Fν(p)−Fν(∞)
 = K_d [ b^r/ν − a j(b+…+b^r)/(2ν²) ]
   + O_(a,j,r)(b/ν³ + b^r/ν²).
```
The improved error comes from subtracting the p-infinity **coefficients** before bounding the rest. The term b/ν³ instead of 1/ν³ is what makes the argument work at r=2.

To finish, put z=b ν^(1/(r−1)). After multiplication by ν^(2+1/(r−1)), the leading expression on compact positive z intervals is K_d(z^r−a j z/2), with vanishing uniform error. For z→0 the scaled expression tends to zero; for z→∞ the positive z^r term dominates the O(z) opposition and the relative O(1/ν) error on z^r. Primes have relative gaps tending to zero by the prime number theorem, so primes approach the continuous minimum. A negative deficit confines the optimizing primes to a compact positive z interval, and strict convexity determines the limit. All of this concerns the finite local dimension count, not the arithmetic-geometric comparison.
