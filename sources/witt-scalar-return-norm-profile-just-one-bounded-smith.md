# One bounded Smith calculation gives the entire norm profile

The [coupled Smith test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f07da0e2cac098d7cd0be5bb5d4227fcf2beede9/sources/witt-scalar-return-polynomial-smith-without-seed-enumeration.md) computes a joint power and norm fiber. For unequal budgets it is unnecessary to enlarge the Smith matrix when only the norm depth grows. This is a sharper implementation of the [unequal-budget count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b9b72a90d76a1109a298483cb53b89b1aa5aaa75/sources/witt-scalar-return-unequal-power-and-norm-budgets.md).

Fix power depth k≥1, put t=vπ(n), choose J=floor(e/(p−1))+1 and set r=max(J,k−t). The exact unit subgroup satisfying the power congruence contains U_r, and the unramified norm maps U_r(L) onto U_r(F). Consequently the image of the power-compatible units under the norm is completely determined modulo π^r, even for norm targets that are not roots of unity. To compute both the image and every fiber, one can do better when k≥J: represent the power constraint modulo A_micro=U_1(L)/U_min(k,J+t)(L), and the norm only modulo U_J(F), as follows.

For each norm class modulo U_J, the coupled Smith calculation on
```
 A_micro → A_micro ⊕ U_1(F)/U_J(F),   x ↦ (n x, N x)
```
counts the admissible shallow seed classes, after division by q^[h(min(k,J+t)−J)]. This factor is exact because all lifts of a seed agree in both tests at this precision. For k≤J+t, **every** admissible seed has all exact norms in its base residue class, by surjectivity on U_J. For k>J+t, each seed has one exact n-th root ρ and the possible norms form N(ρ)U_r(F); for a torsion target λ the norm matches exactly if it already matches modulo π^J, by torsion-freeness of U_J(F). For a general target β in that depth-J class, the missing higher norm read is genuine: check β/λ∈U_r(F), where λ is the unique torsion lift of the seed norm of order dividing n. Uniqueness holds since U_J(F) has no nontrivial torsion. If the depth-J class has no such lift it cannot come from a surviving seed in this deep case.

Thus a single Smith matrix of depth at most J+t counts exact returns for arbitrary target norm precision ℓ; the deeper trace digits only change the explicit fiber. Specifically, once k,ℓ≥J and a seed is compatible, it contributes q^[h(M−r)−max(0,ℓ−r)] modulo π^M, M=max(k,ℓ). This does not presume that correcting roots are in the coefficient field.

## Nonsplit witness

For the [rank-eight nonsplit example](https://github.com/eliottcassidy2000/math/commit/0d75a8401baa7d821bbe378aa814d727b110ce33), J=5 and t=12. Its published equal-depth counts therefore decode the following **numbers of depth-five seed classes** with norm i:
```
power depth k   5,…,12    13    14    15    ≥16
seed classes      16       8     8     4      0
```
Indeed divide the equal-depth counts by 2^(k−5) up through k=15. In particular power depth 15 with norm prescribed *exactly* still leaves four seed classes. Power depth 16 eliminates all four, no matter how many norm digits are read. This identifies the independent test that empties the fiber; the extra norm readings are not additional arithmetic evidence of return.
