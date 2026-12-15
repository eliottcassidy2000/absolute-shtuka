# Several intermediate norms impose divisor-indexed digit conditions

Extend the [unequal power and norm budgets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b9b72a90d76a1109a298483cb53b89b1aa5aaa75/sources/witt-scalar-return-unequal-power-and-norm-budgets.md) from a single norm to a named family of intermediate-field norms. The [nested clock atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/c458db82cfc60d4a514c4ad8e28ffd297d89430f/abstract-concepts/nested-clock-precision-longest-path.md) is the structural input: prime-power prefixes split, while incomparable full divisors share some lower coordinates.

Let L/F be unramified cyclic of degree h over a complete mixed-characteristic local field, with uniformizer pi, base residue size q, and J=floor(v_pi(p)/(p−1))+1. For d|h let F_d be the degree-d intermediate field. Suppose the power test has left one ball u_0 U_r(L), with r>=J (for the usual nth power at precision k, r=max(J,k−v_pi(n))). Impose an arbitrary target lambda_i in the units of F_(d_i) for N_(L/F_(d_i))(u), modulo pi^ell_i. Fix M>=r and M>=all ell_i.

**Exact compatibility.** The targets must match the corresponding N(u_0) modulo pi^min(r,ell_i). In addition for every pair i,j, letting g=gcd(d_i,d_j), require
```
N_(F_(d_i)/F_g)(lambda_i) = N_(F_(d_j)/F_g)(lambda_j) mod pi^min(ell_i,ell_j).
```
These conditions are sufficient. For each divisor c|h set
```
L_c=max({r} union {ell_i : c divides d_i}).
```
If the checks pass, exactly
```
q^( sum_(c|h) phi(c) * (M - L_c) )
```
corrections modulo pi^M lie in the ball.

**Proof.** After dividing by u_0, the deep power ball becomes pi^r O_L under the p-adic log. Norms there become traces; for ell_i<=r there is no remaining constraint. Choose a lift of a normal residue element to get an integral normal basis indexed by Z/h. Its trace to F_d has conjugates given by disjoint sums of basis elements, one per class modulo d; these are again a normal basis, since their residues are linearly independent over the base. Thus each norm's logarithmic equation is the coordinate pushforward [j mod h] -> [j mod d]. Transitivity gives the same bases and formula for traces between intermediate fields.

For each prime power l^a exactly dividing h, split the reduction maps of free R-modules on Z/l^b, 0<=b<=a, by their basis sections choosing the lower representative. Each new kernel has rank l^b-l^(b−1). These splittings give a nested direct sum in which projection to level b forgets precisely the higher pieces. Tensor the splittings for the separate primes via CRT. The joint pieces are indexed by c|h and have rank phi(c); a trace to F_d remembers exactly the pieces indexed by c|d. Therefore two target logs agree on their shared pieces iff their projections to F_g agree. Different budgets require agreement only through their minimum precision. One deepest target then fixes each shared piece through L_c, leaving M-L_c independent digits on each of its phi(c) coordinates. This proves the formula without dividing by h or any intermediate degree.

Example: h=30 and norm degrees 6,10,15 with one common extra digit over r. Their traces remove 6+10+15−2−3−5+1=22 dimensions, leaving q^8 choices of the 30 input residue coordinates. The overlap tests are at fields of degrees 2,3,5, not just the base. A local XOR row-rank replay agrees with the divisor count on 500 random degree-support choices with h<=90; the integral argument works in every residue characteristic.

**Power-return seeds.** If the targets are n-th roots of unity and agree with the original seed norm through J, their pairwise lower norms already agree exactly: their quotient is torsion inside the torsion-free U_J. When r>J the surviving seed contains an actual n-th root u_0 by the seed theorem; its norms already equal all such targets, by the same torsion-free test. Thus asking deeper simultaneous norms does not kill a power seed that passed their shallow tests; it fixes the displayed additional coordinates in that seed. For a single norm d=1 this recovers the existing unequal-budget formula. This counts local scalar corrections only, not arbitrary independent Frobenius frames or an absolute shtuka.
