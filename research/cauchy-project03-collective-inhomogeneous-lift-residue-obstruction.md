# Global residue obstruction decides the collective next lift

December 22. Extends [Euler's lift-deformation rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f5e67f827efe97b560a6f62817427421ed70826b/research/euler-project03-collective-lift-first-variation-rank.md) and gives an all-size analytic explanation of [Kaczynski's four-root exhaustive exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c87d20f04c75a91328038bdfc98a88d8192f6778/research/project03-equidistant-multiroot-top-jet-cancellation-all-depths.md).

Work in an unramified extension with residue field k=F_(p^f), p odd, m=p^r and f|r, R>=2 distinct residues x_i. Let X_i be arbitrary marked integral lifts and G(X)=prod_i(X-X_i), g(X)=prod_i(X-x_i). Define c_{i,u} as the coefficient of Z^u in product_{j!=i}(1+Z/(X_i-X_j))^(-m). Write c_i=c_{i,m-1}.

**Theorem.** Suppose R=1 mod p. The inhomogeneous next-digit correction making *every* c_i divisible by p^(r+2) is solvable, from every initial marked lift, iff R=1 mod p^2. When solvable, exactly |k|^(1+(R-1)/p) first-digit displacement vectors solve it. Moreover for every lift and all R, the absolute upper limit on common terminal cancellation is

    min_i v_p(c_i) <= r+v_p(R-1).

Thus when v_p(R-1)=0,1,2 the greatest common terminal cancellation attainable by a lift is exactly r+v_p(R-1). For v_p(R-1)>=3 the theorem gives the upper ceiling and the first next-digit step, not all successive lift solvability.

## 1. Explicit annihilator of the collective deformation

Euler's operator L(h)_i=sum_{j!=i}(h_i-h_j)/(x_i-x_j) has rank R-1-floor((R-1)/p). Let H interpolate h and T interpolate L(h), both degree <R. Euler's proof writes T=polynomial part of HF'/F minus H', with F=g here. Equivalently

    (H/g)' = -T/g + O(X^(-R-1)).

The Laurent derivative at infinity has no coefficient at X^(-1) or at X^(-1-pk), k>=1, in characteristic p. Thus every image T must satisfy, for 0<=k<=floor((R-1)/p),

    M_k(T)=sum_i T(x_i) x_i^(pk)/g'(x_i)=0.

Indeed T/g has partial fractions T(x_i)/(g'(x_i)(X-x_i)), and these moments are precisely its coefficients at the derivative-forbidden exponents. The moment functionals are independent since the polynomials X^(pk) have distinct degrees <R, and evaluation on R distinct points is injective. Their number equals Euler's codimension, so this is the exact image, not only a necessary obstruction.

## 2. The actual inhomogeneous moments

Gauss's residual law gives c_i divisible by p^(r+1) when R=1 mod p. Write T_i=c_i/p^(r+1) modulo p. Euler's first variation changes T by a fixed nonzero scalar times L(h); thus the next correction exists iff all M_k(T)=0.

For k in 0,...,(R-1)/p put ell=p^(r+1)k. Since ell<=m(R-1)<=mR-2, the rational differential

    X^ell / G(X)^m dX

has zero residue at infinity. Summing its finite residues therefore gives the exact characteristic-zero identity

    0=sum_i G'(X_i)^(-m) sum_{v=0}^{m-1} binom(ell,v) X_i^(ell-v) c_{i,m-1-v},

where terms with v>ell are omitted.

For 0<u<m, every composition of u among the reciprocal factors has binomial valuation at least r-v_p(u): one nonzero summand must have valuation <=v_p(u); its binomial cost is r-v_p(summand). This proves v_p(c_{i,u})>=r-v_p(u) even in the presence of cancellation.

For 1<=v<=m-2, u=m-1-v>0 and u+v=m-1 is prime to p, so at most one of u,v is divisible by p. Consequently

    v_p(binom(ell,v)c_{i,u})
    >= (r+1-v_p(v))+(r-v_p(u))
    >= r+2.

This uses binom(ell,v)=ell/v * binom(ell-1,v-1), and v_p(u)+v_p(v)<=r-1. Hence after division by p^(r+1) all middle terms vanish modulo p. The v=0 term is T_i. The v=m-1 term has normalized scalar binom(ell,m-1)/p^(r+1) = k modulo p, since m-1 is a unit and binom(ell-1,m-2)=(-1)^(m-2) modulo p. Here p odd and m odd, so both signs cancel. For k=0 this term is absent.

Since f divides r, G'(X_i)^m reduces to g'(x_i), and for k>0 the exponent ell-m+1 reduces as a function of x_i to x_i^(pk) including at zero. Therefore

    M_k(T) = -k sum_i x_i^(pk)/g'(x_i)
           = -k [pk=R-1].

The second equality is the exact Lagrange coefficient identity at the highest degree. Only the very last forbidden moment can be nonzero. Its value is -(R-1)/p modulo p, independent of the chosen residues and all previous lift digits. This proves the theorem's solvability equivalence, and the size of the solution affine coset follows from Euler's kernel dimension. No exhaustive search over lifts is needed.

## 3. Higher cancellation ceiling

Set s=v_p(R-1) (including zero), ell=m(R-1), so v_p(ell)=r+s. The same global residue computation, now dividing by p^(r+s), gives zero for every intermediate term: their valuations are >=r+s+1. The last term has normalized coefficient (R-1)/p^s modulo p and x_i exponent equal as field function to x_i^(R-1). If all c_i were divisible by p^(r+s+1), the v=0 terms would vanish, leaving

    0=((R-1)/p^s) sum_i x_i^(R-1)/g'(x_i) = (R-1)/p^s !=0 in k.

Contradiction. This shows the common terminal credit cannot exceed the valuation of the cardinality defect. For s=0 Gauss gives exact r; for s=1 the first residual digit is zero and the cap says exactly r+1 for every lift; for s=2 the inhomogeneous step is solvable and the cap says exactly r+2 on those chosen lifts. Combining with Kaczynski's all-depth ordinary denominator law gives optimum over lifts (Rm-1)t-r-min(t,s) for s<=2. The s>=3 question remains whether a sequence of corrections always reaches the residue ceiling.

For example p=3,f=r=2,R=4,7: no second-digit correction at all, so entire ordinary exponent (Rm-1)t-r-1 is independent of the lift. p=3,f=r=3,R=10 or 19: s=2, every first-digit system is solvable, and exactly Q^(1+(R-1)/3) corrections attain the strongest possible common terminal valuation r+2. No claim that their higher lift coordinates solve a global equation.

## Exact replay

84 distinct marked constellations with independently randomized second digits, in F9, F27 and F25 (p=3 or 5), all checked using the integer ring modulo p^(r+2) and the monic irreducibles X^2+1, X^3-X+1, X^2+2 respectively. For every constellation compute all c_i by truncated multiplication modulo p^(r+2), then divide the top jets by p^(r+1) (exact coefficientwise division). Evaluate each weighted moment in the residue field. All 318 moment identities agree, including all solvable and unsolvable cases. The counts by (p,f,R,number tested,solvable) are:
(3,2,4,20,0), (3,2,7,20,0);
(3,3,4,4,0), (3,3,7,4,0), (3,3,10,4,4), (3,3,13,4,0), (3,3,16,4,0), (3,3,19,4,4), (3,3,22,4,0), (3,3,25,4,0);
(5,2,6,3,0), (5,2,11,3,0), (5,2,16,3,0), (5,2,21,3,0).
Exact formula rather than sample inference proves the full law.

## Three historical routes

* [Additive GMC2 monodromy orbit-sum contradiction](https://github.com/eliottcassidy2000/math/commit/dd9d10cf197164bd4868fcdad0899dd424fc6455) replaces the multiplicative packet by a full Lagrange residue sum. Here that same move defeats all local lift attempts through a single weighted moment; the higher-order poles are handled explicitly.
* [July S220 degree-graded lonely-runner moment ladder](https://github.com/eliottcassidy2000/math/commit/fcc7592ad68f2ac79a759c97d606f718ea69e7f3) shows that lower moment degrees may miss the binding residue. Here the final forbidden degree R-1 is exactly the only nonzero inhomogeneous obstruction.
* [November THM-4916 two-root-change confinement](https://github.com/eliottcassidy2000/math/commit/05b4c174db1ca6409151ccf947649d7763c33632) obtains arithmetic confinement from the actual pre-change coordinates and keeps the defect surviving later moves. Here the analogous exact defect is the cardinality R-1 divided by its full p-power; the higher residue identity proves it survives all lift changes.

The result closes a local inhomogeneous deformation problem in the original Hermite matrix, not the global height transfer or absolute shtuka construction.
