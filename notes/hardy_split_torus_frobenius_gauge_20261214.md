# A split-torus obstruction for absolute Frobenius gluing

**Scope:** rank-one model calculation, not a reconstruction of Alpöge’s proposed object. The [MIT verification ledger](https://math.mit.edu/~drew/alpoge-anon-claude/) verifies the 41 published target statements; absolute shtuka is not itself a target in that ledger. That observation does not say whether the supplied proof code contains a relevant construction.

## Exact test over Q(T)

For distinct primes p,q, let ψ_p send T to T^p. Suppose the zeros and poles of the rank-one coefficients A_p,A_q are supported at 0, infinity, and roots of unity. Impose the commuting-square condition A_p ψ_p(A_q) = A_q ψ_q(A_p).

Then there is a unique finite product B of monic cyclotomic factors with integral (possibly negative) powers such that
```
A_p = c_p T^n_p ψ_p(B)/B,     A_q = c_q T^n_q ψ_q(B)/B,
(p−1)n_q = (q−1)n_p,           c_p,c_q ∈ Q×.
```
Write γ=gcd(p−1,q−1). The powers are n_p=(p−1)t/γ and n_q=(q−1)t/γ for an integer t. An ordinary rational gauge changes t only by a multiple of γ: the monomial obstruction is exactly Z/γ. For example (A_3,A_5)=(T,T²) is not gauge-equivalent to constants over Q(T), because the order at 0 of ψ_3(F)/F is even for every rational F. Adjoining T^(1/2) removes this obstruction. In contrast, a family containing 2 and any other prime loses even this residual class: **all horizontal cyclotomic modifications in the family can be erased by one rational gauge.** The surviving rational scalars are not erased.

**Proof.** Split the free divisor lattice on monic cyclotomic polynomials into sectors indexed by m coprime to pq. In one sector put e_ij=[Φ_(m p^i q^j)]. Pullback by p sends e_0j to e_0j+e_1j, and e_ij to e_(i+1)j for i>0; q acts symmetrically. Hence ψ_p^i ψ_q^j e_00 = Σ_(a≤i,b≤j) e_ab. These rectangles form a unitriangular Z-basis: use differences on both edges to recover e_ij. The sector is therefore Z[X,Y], with ψ_p=X and ψ_q=Y. The commuting square is (Y−1)D_p=(X−1)D_q. Modulo X−1, multiplication by Y−1 is injective, so D_p=(X−1)B; cancel X−1 to recover D_q=(Y−1)B. This gives the unique simultaneous cyclotomic gauge integrally. The valuation at 0 gives the equation for n_p,n_q. After trivializing the p=2 coefficient, any extra coefficient A_r satisfies ψ_2(A_r)=A_r. A nonconstant rational function has positive map degree and composition with T² doubles that degree, so A_r is constant.

## An additive extension test

The same lesson is not confined to determinants. Suppose two upper-unitriangular polynomial matrices A_p,A_q in U_n(Q[T]) satisfy the same commuting-square equation. A simultaneous polynomial gauge makes both equal to their constant evaluations. To see this, induct along the superdiagonals. Once all lower superdiagonals are constant, the **positive-degree** entries on the next diagonal obey the additive commuting-square relation: all cross-products come from smaller diagonals and are constant. Split TQ[T] into sectors spanned by T^(m p^i q^j), p,q not dividing m. Each sector is a free Q[X,Y] module of rank one. The same division by X−1 gives a common positive-degree additive potential in each entry. A unitriangular gauge with these potentials on that diagonal and identity elsewhere eliminates the entries without changing any smaller diagonal or evaluation at 0. Repeating finishes the proof. No Laurent negative powers, arbitrary reductive bundles, or vertical/metric data are classified by this argument.

## What to look for in the source

If a candidate's nontrivial data consist solely of rational cyclotomic factors in commuting rank-one legs on a split torus, this test rules out a nontrivial horizontal invariant once 2 participates. For polynomial unipotent extensions, a similar test removes positive-degree data. To pass, the candidate must retain something our gauge cannot erase: a marked integral lattice, vertical or archimedean data, genuinely different overlap rings, or other geometric structure. A rational gauge need not preserve integral or metric realizations. The next audit should identify which specific proof hypotheses, constructions, and comparisons supply such structure.

Prior art: [Schäfke–Singer, consistent Mahler systems](https://ems.press/journals/jems/articles/16220). This is a self-contained restricted calculation over a specified rational gauge field, including its integral divisor calculation and exact monomial residual; it is not a claim of a new general Mahler theorem.
