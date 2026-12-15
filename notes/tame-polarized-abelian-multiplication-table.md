# Exact tame polarization test for an abelian multiplication table

Work in the [totally ramified tame cyclic Kummer chart](tame-polarized-ramification-sharp-rank-and-smith-cost.md): ramification index e, coefficient action θ, and a primitive e-th root of unity in K. Fix a finite abelian group H of order prime to the residue characteristic, and a marked character χ:H→μ_e of image order m. Write g=e/m. Seek a cyclic semilinear arm F with F^e=I and an integral representation ρ of H, with both determinant marks equal to one and the scalar comparisons Fρ(a)F⁻¹=χ(a)ρ(a) exact. Faithfulness of ρ is not required.

**At rank r=mh,** if m is odd or h even, the table is always possible and attains the ordinary Smith floor. If m is even and h odd, the table is possible **exactly** when g is even and every element of H killed by m maps to an even phase. When it is possible in that case, the sharp Smith length is the ordinary floor plus e/2. The second condition can detect a relation among several arms, even if an originally specified generator has a longer order and can carry its own wrap.

## Why the complete table supplies this exact obstruction

Reduce mod the uniformizer. The weights of F split into χ-orbits of m characters. In each orbit, the representation of H is induced from the stabilizer T=ker χ acting on a chosen weight space V: representatives of H/T identify the other spaces. If a∈H has phase order n, then it has m/n cycles of length n on that orbit. Since H is abelian, each cycle wrap is conjugate to τ(a^n), for τ the representation of T on V. The determinant on this block is
```
(−1)^((dim V)(m−m/n)) · det τ(a^n)^(m/n).
```
Consequently on the full residue space
```
det ρ(a) = sgn(χ(a))^h · δ(a^m),
```
where δ is the product of the stabilizer determinants, and sgn is the sign of the regular permutation of μ_m. Thus δ on H^m must be the prescribed sign. That prescription is well-defined precisely when sgn(χ)^h kills the kernel of the m-power map.

There is no additional obstruction from the size of the residue field. Put N=|k^×|, so m divides N. If a^m∈T^N, write a^m=t^N, with t∈T. Then a·t^(−N/m) is killed by m and has the same phase as a. Therefore the prescribed character on H^m is trivial on H^m∩T^N. It gives a character on the image of H^m in T/T^N, and extends to this whole quotient: view μ_N as a subgroup of Q/Z and extend by divisibility; the quotient is killed by N, so the extension takes values in μ_N. This proves the residue condition without requiring H to be cyclic.

For sufficiency take this δ on one stabilizer basis line and put the trivial character on the other lines. Lift δ by Teichmüller and induce on each orbit with monomial transition maps in O_K. The exact comparisons with diagonal F follow from the prescribed weight shifts. The determinant calculation is unchanged over the Teichmüller units, so determinant one holds exactly. The active F can be polarized independently of that table choice: take zero offset in every orbit when h(m−1) is even, and otherwise use offset g/2 in one orbit, which is possible iff g is even. Tame averaging identifies these inertia levels with the Smith exponents, giving the claimed sharp cost.

At e=4 and m=2, a rank-two carrier exists for C₄ mapping onto C₂: the square of the marked generator carries the correcting sign on T. The table C₂ itself is impossible at that rank. On C₄×C₂, the test still passes when the extra involution has trivial phase; it fails when that involution is given the odd phase. This distinguishes the kernel of the **whole** power map from separate choices of a wrap for a displayed generator. The result complements [the odd-order table lifting test](ramified-trace-lift-preserves-prime-to-p-group-relations.md), which starts with an already approximately compatible table and a fixed active arm.

A presentation that hides the obstruction is to write H=C₄×C₂=⟨a,b⟩ using the two order-four generators a and ab. Give a the odd phase and ab the even phase. Viewed as separate cyclic arms the two order-four marks admit determinant-one models (use a signed shift for a and any determinant-one diagonal order-four operator for ab). But their quotient b is an order-two element with odd phase, so they cannot realize the full table together at rank two.
