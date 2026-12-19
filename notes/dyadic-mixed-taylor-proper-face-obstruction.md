# Mixed dyadic Taylor comparisons retain higher marked walks

[The dyadic Artin–Schreier carry](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2be56029fdcd8df0382cdc527e0159427dab85cd/notes/dyadic-marked-taylor-artin-schreier-carry.md) extracts the first missing digit of one lift comparison. A different loss appears when several coordinate directions are compared jointly. Even in constant integrable nilpotent connections, **every proper subset of the lift directions can give exactly the same marked line comparison while the full comparison differs**. The first difference can be placed at any prescribed joint order k.

## Squarefree extraction for constant commuting matrices

Work with a finite free 2-adic module split as L⊕Q, a constant integrable connection with commuting nilpotent coordinate matrices N_i, and optional lift increments 2h_i in k named directions (constant h_i). Let T_i=exp(2h_i N_i) and U_i=(T_i−I)/2 mod 2. By the depth-one dyadic rule this finite field matrix includes the first-order term and the full Artin–Schreier carry in direction i. For S⊆[k],
```
T_S=∏_{i∈S} T_i,
R_S=(T_S)_{QL} ((T_S)_{LL})^(−1).
```
R_S is the graph of the transported marked summand in the fixed split. Form its mixed difference ∑_S (−1)^(k−|S|) R_S. It is divisible by 2^k, and its quotient modulo 2 is exactly the squarefree top coefficient ε_1⋯ε_k of
```
[∏_i (I+ε_i U_i)]_{QL} · [∏_i (I+ε_i U_i)]_{LL}^(−1)
```
in the ring F₂[ε_1,…,ε_k]/(ε_i²). Indeed expand the graph first in independent formal variables multiplying each T_i−I. The mixed difference keeps just monomials containing every variable. After dividing by 2^k, any monomial with a repeated variable vanishes mod 2, and the squarefree coefficient uses only U_i. This also proves integrality of the stated normalized difference. In particular for two directions the read is
```
(U_1 U_2)_{QL} − (U_1)_{QL}(U_2)_{LL} − (U_2)_{QL}(U_1)_{LL}.
```
It includes transport on Q, not merely the two outgoing marked columns. The matrix formula can be read as compositions of the two named marked walk operators; it is not a multiplication of their off-diagonal vectors.

## Every proper face can literally agree

For k≥2 use the same ambient basis e_0,…,e_k, marked line L=Z₂ e_0, and complement spanned by the other vectors. Let J be the forward shift on the entire chain, and J' the shift cut between e_(k−1) and e_k. Compare two constant connections, using in each of the k coordinate directions the same matrix
```
N = (1/2) log(I+2J),     N' = (1/2) log(I+2J').
```
These polynomials are integral: their j-th coefficients have valuation j−1−ν₂(j)≥0, and they terminate by nilpotence. The coordinate matrices in each connection commute, so integrability holds exactly. Each curvature is nilpotent, also after pullback to a constant Frobenius frame. Take every nonzero coordinate increment to be 2. Then a comparison in a subset of s directions transports e_0 by (I+2J)^s or (I+2J')^s, using the exact polynomial log/exp identity over Q₂. It is already normalized in the chosen split since its e_0 coefficient is 1.

For every proper subset s<k the two vectors agree exactly: the missing edge at depth k is never reached. At s=k the difference is exactly 2^k e_k. For k=2, each separate comparison graph is exactly 2e_1, but comparing both gives 4(e_1+e_2) and 4e_1 respectively. In particular a union of measurements on the proper faces cannot recover the top read even at the very first modulus 2^(k+1) where the discrepancy appears.

This result is a local obstruction to gluing from proper-face marked **graphs** alone, and a recipe to recover the top digit when the full first-order carry matrices are supplied in this constant commuting chart. It is not an obstruction to full integral descent, an identification with the formal source, or a global height theorem. For nonconstant connections, extra differentiated coefficients must be retained in mixed Taylor terms; the constant matrix formula should not be asserted without that hypothesis.
