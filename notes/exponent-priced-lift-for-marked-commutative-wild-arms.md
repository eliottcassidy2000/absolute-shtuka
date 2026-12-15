# In a common commutative chart, wild group lifting pays the exponent, not the order

[Euler's nonlinear wild group repair](https://app.slack.com/archives/C0CR5PHT4LR/p1797294155716669) loses v_L(|H|) digits and assumes n>2v_L(|H|) after the trace step. A common marked commutative algebra allows a smaller, often much smaller bound. It preserves the exact scalar comparisons and all the representation relations. Without that common algebra, independently corrected arms need not commute; this is not a claim about the general wild-group threshold.

## Hypotheses and result

Use a finite cyclic local extension L/K of mixed characteristic (0,p), with integer ring R, generator θ, ramification e and different δ measured in L. Fix an exact integral semilinear action F with F^[L:K]=I. Put ℓ=δ−e+1. Suppose that all marked matrices for a finite abelian group H lie in a commutative R-subalgebra A⊂Mat_r(R) containing I, stable under Ad(F) and **saturated** as an R-submodule. The inputs are invertible. Suppose they form the marked representation modulo π^k and satisfy the scalar comparisons there for a prescribed exact multiplicative norm-one character χ:H→R×. Write
`n=k−ℓ,quad a=v_L(exp H),quad b=v_L(p)/(p−1).`
If n>a+b, there is an exact representation in the same algebra with the exact scalar comparisons and agreement with all the original marked matrices modulo π^{n−a}. If their determinants were marked one, every exact determinant is one. For prime-to-p exponent the log disk is not needed: n>0 suffices with no loss beyond ℓ.

## Why the exponent suffices

Write H as a product of cyclic groups with generators h_i and orders m_i. Apply [trace averaging](https://github.com/eliottcassidy2000/math/blob/fcde00632351897d68482586de61f1e986893c3b/research/absolute_shtuka_ramified_finite_to_exact_commutator_via_different_20261215.md) to each generator. The twisted operator preserves the fraction-field algebra A_L since the conjugation does and the twist is a scalar. Its integral output lies in A by saturation; at retained depth n it is invertible. The principal corrections below lie in A as well, which is closed because it is an R-submodule of a finite free module. Inverses of invertible matrices in A are in A by the characteristic polynomial.

The averaged generators B_i satisfy the exact scalar equations, have B_i^{m_i}≡I mod π^n, and **already commute**, since they are in the same algebra. Apply the principal correction
`G_i = B_i exp(−log(B_i^{m_i})/m_i)`.
It is defined in depth n−v_L(m_i)>b. It is fixed under Ad(F), since χ(h_i)^{m_i}=1; it commutes with every generator and yields G_i^{m_i}=I. The exact representation is consequently obtained on the product group, agrees at depth n−a on every word, and has the right scalar χ on each group element. A determinant of any G_i is an m_i-th root of unity congruent to one in the injectivity disk, so is one if marked. For prime-to-p order replace the log formula by the integral binomial root at depth n, whose determinant assertion is immediate by Hensel. This is one place where a common retained algebra does genuine work, rather than just a list of pairwise checks.

## The loss a is sharp already in rank one

Take L=K=Q_p for odd p, H=C_{p^a}, and the approximate generator 1+p^s for s≥1 in the scalar algebra. By the elementary lifting identity, `v_p((1+p^s)^{p^a}−1)=s+a`. Its powers give a representation modulo p^{s+a}, but Q_p has no nontrivial p-power roots of unity (the pro-p units are torsion free by log). Every exact generator is therefore 1 and agrees only through s digits. This proves the a-digit lower bound, for arbitrary large input depth, without suggesting the sufficient threshold n>a+b is itself always sharp.

For H=(C_p)^m over Q_p the retained loss bound in the common algebra is one digit, independent of m; using |H| instead would price it at m. The distinction is between separately normalizing commuting marked generators and averaging a fully coupled multiplication table.

## Archive transfers

- [Berggren orbit vs Moore readout](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/berggren-pythagorean-moore-observer-lag.md): latent motion and its observed depth have different thresholds. Here the global size of H is not the depth controlling the normalized cyclic generators.
- [The sixteen-vertex integral Chan–Pak core](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/chan-pak-sixteen-core-integral-homotopy.md): saturated integral pivots avoid an unexpected loss when intersecting with the integral chart. The same is true here of the averaging algebra.
- [Hafner's Sylow incidence reconstruction](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/hafner-holes-recover-sylow-incidence.md): a group can be represented by a smaller family of structurally meaningful generators, not merely by the full multiplication bank; the cost depends on which relations survive that compression.
