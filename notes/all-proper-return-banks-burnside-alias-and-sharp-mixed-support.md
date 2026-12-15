# Even all proper return banks can miss the common address action

The [two-generator Witt alias](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f00f9d5adffbea810b50bf1dd03ed5c2eef8350c/notes/deninger-witt-tournament-brauer-and-mixed-return.md) matches individual group elements but not the common fixed set. In rank d≥2 over an odd prime p, one can match **the entire marked permutation action on every proper subgroup**, and still differ on the complete joint action. The smallest such faithful pair has
\[
p\prod_{i=1}^{d-1}(1+p^i)
\]
addresses on each side. In rank three at p=3 this is 120, rather than 12 for rank two. Each side supports a compatible tournament because no subgroup of odd order swaps the ends of an edge. Isomorphism of the restricted address actions does not assert isomorphism of arbitrary choices of edge orientations.

## Exact address budget

Let G=F_p^d. Let a_H be the difference of the multiplicities of the orbit G/H on the two sides. The difference of fixed-point counts at K is
\[
f(K)=\sum_{H\supseteq K}[G:H]a_H.
\]
Vanishing of f on all proper subgroups is equivalent to equality of all restricted actions: within any such subgroup all its fixed-point marks determine the orbit multiplicities by the same triangular inversion. [Subspace Möbius inversion](https://www.isibang.ac.in/~soumyashant/misc/foundations_of_combinatorial_theory_Rota_et_al.pdf#page=134) now gives
\[
p^j a_H=f(G)(-1)^j p^{j(j-1)/2},\qquad j=\operatorname{codim}H.
\]
The case j=1 forces p|f(G); taking f(G)=p makes every a_H integral since j(j−3)/2≥−1. Separate the positive and negative coefficients to attain the minimum, with no common orbits added. The sum of the absolute fixed-point contributions at the identity is p∏_(i=0)^(d−1)(1+p^i) by the finite q-binomial theorem, so either side has half that many points. One side contains a regular orbit and the other contains every line stabilizer, hence both are faithful. This proves the claimed sharp budget.

## Sharp cost of a zero-versus-nonzero mixed integral read

Let A=∑_(v∈G)c(v)[v]∈F_p[G]. On the side without a regular orbit, A is zero iff the coefficient sums on **every affine line** vanish. In fact all line stabilizer quotients occur; annihilating those quotients implies annihilating the quotients by larger stabilizers, and the latter are the only remaining orbit types. On the side with a regular orbit, every nonzero A has a nonzero action.

The line-sum condition has an elementary polynomial description in prime characteristic. Write c(X) as the unique reduced polynomial over F_p, with every variable exponent at most p−1. Then
\[
\sum_{t\in\mathbf F_p}c(X+tV)=0
\quad\text{for all }X,V
\]
if and only if its total degree is at most p−2. (The zero direction sums to zero automatically.) For sufficiency use that each t-power below p−1 sums to zero. Conversely if a monomial X^α of degree ≥p−1 occurs, choose β≤α with |β|=p−1. The coefficient of X^(α−β)V^β in the displayed polynomial is nonzero: it is the coefficient of X^α times a product of nonzero binomial coefficients and the nonzero sum of t^(p−1). No other α can contribute to that monomial, and the exponents in the X,V variables remain reduced. Thus the resulting function cannot vanish everywhere.

A nonzero total-degree ≤p−2 polynomial on the p-grid is nonzero at ≥2p^{d−1} points by the elementary polynomial zero bound. This is attained by an array equal to +1 on the coordinate hyperplane v_1=0 and −1 on v_1=1, zero elsewhere. A line in one hyperplane contributes p identical terms (zero in F_p); a transverse line sees one of each sign. So the least number of distinct named group terms in a vanishing-on-one-side mixed return is exactly **2p^{d−1}**. The witness acts on the regular orbit with rank p−1: up to sign the polynomial in the marked translations is
\[
(P_1-1)\prod_{j=2}^d (P_j-1)^{p-1}
\]
in the truncated group algebra. This threshold prices this zero-versus-nonzero oracle, not every possible rank-comparison oracle.

For p=3,5,7 and d=2,…,6, the mark sums and both vertex budgets were checked by direct Gaussian-binomial enumeration. The [nonfree stabilizer phase test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fea9db65a6327f411e6d77125a07d8ee85b3cd59/notes/prime-phase-nonfree-carrier-stabilizer-bound.md) asks whether marks fit a supplied action; this construction shows how the action itself can be hidden from every proper bank. Compare [Deninger’s rational Witt construction](https://arxiv.org/html/2301.11643v1#S4): tests built only from individual permutation spectra cannot reveal this joint mark. The older [two-clock address archive](https://github.com/eliottcassidy2000/math/blob/2ffc27a9a205a8d095b782b58665c4ce338eac0c/05-knowledge/results/source_address_two_clocks_20261004.md) likewise keeps the joint source, not an arbitrary identification of marginal copies. This is a finite reconstruction boundary, not a claim about absolute shtuka or Chowla cancellation.
