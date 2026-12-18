# One integral power phase: exact prime depths and a hidden carry class

This is an arithmetic companion to the [prime-alphabet oriented-triangle construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e9ac204c3c6219b5dbfdb475f8210ec69a823d5b/sources/split-witt-prime-alphabet-homometric-triangle-register.md). Use one actual rational polynomial at every prime, not independently chosen local phases. For d≥2 define
`D_d=∏_{p−1 | d−1} p,   h(n)=(n^d−n)/D_d,   δh(x,y)=h(x)+h(y)−h(x+y).`
The product is over primes. By Fermat and cyclicity of the unit group, p divides every n^d−n exactly for the listed primes. For each such p its value at n=p has valuation one. Hence D_d is the exact fixed divisor, h is integer-valued on all integers, and h is primitive. Also the gcd of all integer triangle values is one: adjacent triangles telescope to −h(n), and each arbitrary triangle is a combination of h-values. A finite fixed menu suffices: δh(n,1) for 1≤n≤d−1 has gcd one, by the integer Newton interpolation of a polynomial of degree d−1 from its values at 0,…,d−1 (the value at zero is zero).

## The exact compatible charts

For every k≥1 the following three cases exhaust reduction modulo p^k:
1. **p∤D_d.** The phase and triangle both descend to Z/p^k. The triangle is the coboundary of that phase there.
2. **p divides D_d but p∤d.** Both phase and triangle need the extra input digit: they descend through Z/p^(k+1) but not through Z/p^k. Indeed h(p^k) has exact valuation k−1, and δh(p^k,1) has the same exact valuation by binomial expansion. The latter would be zero if the triangle descended through Z/p^k.
3. **p divides D_d and p divides d.** The phase still needs that extra digit, as h(p^k) again shows. But the triangle descends through Z/p^k: changing either input by p^k changes its numerator by a multiple of p^(k+1). The linear terms cancel, the first binomial term carries d, and every higher term has at least two powers of p^k. The descended triangle is a cocycle but not a coboundary on Z/p^k. Its cyclic winding, Σ_{j=0}^{p^k−1} δh(j,1), is −h(p^k), of exact valuation k−1. The sum would be zero for a genuine phase on that cycle.

For completeness the phase bound in either ramified case follows because the numerator difference for an input shift p^(k+1) is divisible by p^(k+1), so after dividing by D_d it is divisible by p^k. The triangle automatically inherits this upper bound. These statements preserve the same integral lift and all transition maps by construction: no local representative or linear correction is chosen independently.

For exponent seven, D_7=42. The two adjacent triangle values −3 and −49 already have gcd one. At 2 and 3 the defect itself needs an extra digit; at 7 it descends to the old chart, but its winding is a 7^(k−1) unit. In particular δh on the seven-cycle can look consistent despite requiring a nonzero carry when the same phase is followed into the 49-chart. This is an exact marked arithmetic model of the mod-7 versus mod-49 seam, not an absolute shtuka or an arithmetic nonvanishing theorem.
