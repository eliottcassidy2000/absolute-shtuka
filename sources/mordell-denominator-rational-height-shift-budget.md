# A bounded archimedean shift for the Mordell norm denominator

Start with [the exact branch-valuation tariff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d9a925972a93f646447ca820f0b1b550252ce9d3/sources/heraclitus_mordell_norm_exact_ramification_shift_tariff_20261216.md), compared there with the original Project 11 proof. Replace its one-dimensional list of integer shifts by rationals in [0,1]. This changes the size of the coefficients, not the number of shifts one may have to test.

Let B be the finite branch values, R_b the total polar order of the derivative on ramified sheets over b, and u_b the number of unramified sheets there. Put U=Σu_b. For the exact denominator degree one must avoid at most U rational values of l=-res_Q(∂s). For the goal deg D_l>2N, when g≥2, the effective number of bad rational shifts is at most
```
K = min(U, floor((Σ R_b u_b)/(2g−2))).
```
Indeed a branch fiber contributes a loss at most R_b at at most u_b distinct rational shifts; if the total loss is ≥2g−2 the shift is bad. This is the same weighted charge over rationals. It remains valid if one counts only distinct rational residue values in each fiber (nonrational values cannot obstruct rational shifts).

There are exactly F(H)=1+Σ_{j=1}^H φ(j) reduced fractions a/b in [0,1] with 0≤a≤b≤H. The exact universal bound from K bad **arbitrary rational** shifts alone is the least H with F(H)>K: all smaller candidates could in principle lie in the bad set. This is an information bound, not a claim that a curve realizes such a bad set. In particular H=O(sqrt(K+1)). An elementary proof is to count the H² positive ordered pairs a,b≤H. Noncoprime pairs lie in the union over integers d≥2 dividing both, so their number is at most H²Σ_{d≥2} d^(-2). At least (2−π²/6)H² positive ordered pairs are coprime, and at least half lie on the a≤b side by reflection, before adding 0/1. Equivalently one can screen the fractions in increasing height until a safe residue is found.

For the integral expression use b∂s+a, not a new generator: Norm(b∂s+a)=b^N Norm(∂s+a/b). Multiplication by the nonzero constant b^N leaves the reduced denominator degree in t unchanged by the same valuation argument. At each ramified sheet the pole order is unchanged by b; at unramified sheets only the zero test changes. Thus one gets a safe integral coefficient pair (a,b) with both coordinates O(sqrt(K+1)) and archimedean shift ≤1. To keep the entire denominator use U instead of K. In degree two no shift is needed, as in the cited exact tariff.

This does not certify a smaller final arithmetic height bound: clearing b introduces nonarchimedean factors in the norm and the rest of the original proof must be traced to see the tradeoff. The Lean proof has not been modified or rebuilt. This is a short coefficient-height refinement of the denominator selection step, not an absolute-shtuka construction.
