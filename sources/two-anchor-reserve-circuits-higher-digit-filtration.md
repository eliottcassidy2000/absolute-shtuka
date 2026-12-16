# Hidden reserve circuits at higher digit precision

The [one-digit realization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/36b9284a49ac5e321431ef601b52c6567fe9358a/sources/two-anchor-prime-reserve-circuits-realization.md) is field-linear. In the same fixed two-anchor sector there is an exact realization over \(\mathbb Z/p^r\), and the field shadow need not predict which reserves are indispensable.

For odd p take a marked principal place p^(r+1), with generator 1+p, and any number of tame primes l_i≡1 mod p^r with chosen roots g_i of exact order p^r in their residue fields. Set D=p product(l_i), N=p^r. A column with entries (b_ij,c_j) in Z/p^r is realized by a prime q_j congruent to (1+p)^c_j at p^(r+1) and g_i^b_ij mod l_i. These conditions are coprime unit residues, so CRT and [Dirichlet's theorem](https://arxiv.org/abs/0808.1408) supply distinct literal primes. The target with principal coordinate one and tame coordinates zero is a unit congruent to one mod D. Exponents reduce exactly modulo p^r, hence the realized support problem is the linear system over that ring, not merely a mod-p matroid.

## Any staged increase in required reserve size

Use one distinguished column * and t other reserve columns. Take the principal row to be e_* and tame row i to be p^s_i(e_i+e_*), with 0 ≤ s_i < r. At precision j, read the exponent coordinates on the chosen cyclic groups modulo p^j, i.e. quotient each group by its p^j-th powers. The equations become
\[
 e_*\equiv 1\pmod{p^j},\qquad
 e_i\equiv -1\pmod{p^{j-s_i}}\quad(s_i<j).
\]
Thus the exact indispensable set consists of * together with exactly the indices s_i<j. The minimum determinant is the product of the primes in this set: the required exponents are nonzero and the representatives +1 at *, −1 on the active tame rows attain the minimum. Choose each s_i to prescribe the birth of its reserve. Every nondecreasing size sequence with positive initial value is realizable by assigning those birth times.

This is a filtration by **digit summaries in the local cyclic groups**. At a tame prime l_i it is not a claim that reducing an l_i-adic residue deeper reveals more of the p-group: the whole p-group was already present in the residue field. The low-digit summary is a deliberate forgetting map.

## Same literal reserve: one prime in the shadow, three for the exact lift

Use p=3,r=2 and l_1=19,l_2=37. Choose g_1=4 mod 19 and g_2=7 mod 37, both order 9. Put both tame rows at s_i=1. The two ordinary reserve primes and the distinguished reserve are 41959, 139537, 164623, with residues (at 27,19,37) respectively (1,7,1),(1,1,10),(4,7,10). These primes are verified by trial division, and 7 and 10 are the respective cubes of g_1 and g_2.

The mod-3 shadow has no tame constraint at all, hence the distinguished prime alone works in the shadow. The original target is 2110 modulo 18981, and the exact frame requires all three primes. The minimizing primitive entries are a=164623, d=5854832983, c=−2776040, so a=d+2109c. They satisfy a≡2110d mod 18981. The determinant jumps from 164623 in the projected problem to 963840170160409 in the exact one. This is a higher-digit distinction in the fixed two-anchor chart, not an arithmetic height bound for a general shtuka.
