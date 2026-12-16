# Exact minimum degree for two clustered rational tube values

The [root-rounding theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fa12db62c02c6728aab05b36b8b4319fd2dee1b6/sources/project04-clustered-rational-smith-tubes-root-rounding.md) computes lower demands in a rational cluster. With two marked rational centers it is also possible to compute **exact** demands, and the optimum records whether the split has an unused residue child.

Work over a complete DVR O with uniformizer π and finite residue field k of size q. Let a,b∈O be distinct, c=v(a−b)≥1, and depths t_a,t_b>c. For a primitive polynomial, compare its Gauss valuation zero with the two generic tube valuations on T=a+π^(t_a)X and T=b+π^(t_b)X. Given desired exact nonnegative integers H_a,H_b, the least degree is the minimum of
```
N = n_0+n_a+n_b
```
over nonnegative integers n_0,n_a,n_b,z,u_a,u_b satisfying:
```
H_a = c(n_a+n_b) + z + u_a
H_b = c(n_a+n_b) + z + u_b
0 ≤ z ≤ c n_0
if n_i=0 then u_i=0;
if n_i>0 then 1 ≤ u_i ≤ (t_i−c)n_i    (i=a,b).
```
When q=2 there is one additional exclusion: (n_0,z)=(1,c). If the feasible set is empty the target is not attainable. It is a finite scan whenever it is attainable: n_a+n_b ≤ min(H_a,H_b)/c, and for each z the minimal useful n_0 is ceil(z/c), increased to 2 for that one binary exception. When z=0 no common roots are needed.

**Necessity.** Over an algebraic closure, a root contributes the truncated distance to each center, after subtracting its contribution to the original Gauss value. Nonintegral roots contribute zero and are unnecessary. The ultrametric inequality partitions integral roots into those closer than distance c to exactly one center, and the rest, whose two distances are equal and at most c. Each class is Galois stable. Its monic factor belongs to O[T] (over a perfect fraction field this follows by descent; in inseparable characteristic the complete conjugacy orbits are taken with their algebraic multiplicities, equivalently group the irreducible factors). The valuation sums of these factors are integers, since they are Gauss valuations of polynomials over O on rational tubes. A strict-side root contributes c on the opposite side and an amount in (c,t_i] on its own side. A common root contributes at most c on both sides. This gives exactly the ranges displayed above. At q=2 a single common root with valuation c must be rational because its factor has degree one, but its normalized residue would have to avoid both named children. It cannot.

**Sufficiency with explicit factors.** For n_a>0 use (T−a)^(n_a)+π^(c n_a+u_a), and similarly for b. Its roots have v(α−a)=c+u_a/n_a, with multiplicities, so its two tube valuations are c n_a+u_a and c n_a. If n_0>0 and z<c n_0 use (T−a)^(n_0)+π^z; its roots are equally distant from both centers and give z on both. If z=c n_0 then choose a monic degree-n_0 polynomial G with residual polynomial vanishing at neither 0 nor the nonzero residue of (b−a)/π^c. The monic factor π^(c n_0)G((T−a)/π^c) works. For n_0≥2 choose any monic irreducible residual polynomial of that degree; for n_0=1 use a third residue, which exists exactly when q>2. Multiply the factors. These are primitive monic polynomials and every required loss is exact.

For c=2,t_a=t_b=3, the pair (7,5) needs degree three: the difference forces at least two a-side roots, and one common root supplies the remaining unit on both tubes. Over F₂ the exact pair (2,2) needs degree two, while the lower demand (at least 2, at least 2) uses one root and the ternary exact version also uses one. This is a two-tube polynomial theorem, not an arbitrary clustered Smith-minor realization with exact (rather than lower) losses.
