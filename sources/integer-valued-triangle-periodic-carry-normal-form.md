# The carry is the exact descent obstruction for any integer-valued phase

The [integral power phase](integral-power-triangle-prime-depth-and-carry-class.md) exhibits a descended triangle with nonzero winding. A general elementary normal form explains precisely which correction repairs it and when one correction works globally.

Let h:Z→Z be any function with h(0)=0, and set δh(x,y)=h(x)+h(y)−h(x+y). Fix input period M and output modulus m. Then δh descends to (Z/M)² modulo m **iff** h(n+M)−h(n) is constant modulo m, necessarily w=h(M) modulo m. In that case, on canonical residues a,b in [0,M−1],
```
δh(a,b) = f(a)+f(b)−f((a+b) mod M) − w floor((a+b)/M)  mod m,
```
where f is h restricted to that finite chart. The triangle is a coboundary on the chart iff w is in M(Z/m). Its winding on (a,1), summed over the whole cycle, is −w modulo m.

The first criterion follows by translating x by M in δh: the discrepancy is Δ_M h(x)−Δ_M h(x+y), vanishing for every x,y exactly when the increment is constant. The normal form follows by deciding whether a+b crosses M. Necessity of the coboundary criterion is the winding computation: for any periodic phase F the winding is M F(1), not necessarily zero when M and m are different. Sufficiency: if Mℓ=w mod m, replace the infinite phase h(n) by h(n)−ℓ n modulo m. Its increment is now zero, and the linear correction changes none of its triangles. This gives all such global linear corrections modulo m. In the original equal-period case M=m the only possible repair is w=0, agreeing with the fixed power example.

## An exact digit budget for polynomial phases

If h is integer-valued polynomial of degree d, write h(n)=Σ_(j=0)^d a_j binom(n,j) with integer a_j. For each positive M write
```
b_i(M)=Σ_(j>i) a_j binom(M,j−i),   0<=i<d.
```
By the binomial addition identity, Δ_M h=Σ_i b_i(M) binom(n,i). A polynomial in this basis vanishes at every integer modulo m iff every coefficient vanishes modulo m: recover coefficients by successive finite differences at zero. Hence:
* phase period M requires b_i(M)=0 mod m for every i;
* triangle period M requires the same exactly for i>=1;
* once the triangle descends, its remaining obstruction is the single class b_0(M) modulo M(Z/m).

This gives a finite exact test for every prime and depth without recomputing all pair residues. The same integer coefficient list works at every prime; for any fixed M,m the CRT combines the local linear corrections iff the corresponding winding class vanishes at each prime power dividing m. The comparison involves the actual carry across the named seam, not just rank or local periodicity. It is a cyclic arithmetic model, not a construction of an absolute shtuka.
