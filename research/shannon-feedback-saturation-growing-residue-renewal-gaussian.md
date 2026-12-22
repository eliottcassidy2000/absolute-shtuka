# Saturation-side feedback: growing-residue renewal theorem and Gaussian return clock

Dec 22, 2026. Extends [Parmenides's saturation Poisson/Apéry law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/718c2deb78230a5cc9447bbc7850c1e266e7ba28/research/feedback-saturation-poisson-residue-apery-law.md) from O(1) leftovers to growing leftovers and nested gcd transitions. Contrasts the dilute 2/3-scale feedback theorem: near saturation, the entire positive Taylor series can be used without an approximation of the dominant far-side pole.

## Exact renewal conjugacy
Let B(z)=b0 C(z), C(z)=1+sum_(j>=d)c_j z^j analytic near 0, c_j>=0, c_d>0. Write w=e b0, n=S+N and suppose w→infinity. Define x>0 uniquely by
    w x^N C(x)=1.
Then x→0. Put probability law Pr(Y=j)=c_j x^j/C(x) (c_0=1), mu=E Y, v=Var Y, G_x(z)=z^N C(xz)/C(x). A walk of h traversals has total runway+residence n iff h independent increments N+Y sum to n. Therefore its original total coefficient W_S is exactly
    W_S = e^(-1) x^(-n) U_n,
    U_n=[z^n] 1/(1-G_x(z)).
Indeed each coefficient of G_x^h equals x^n w^h [z^(n-Nh)] C(z)^h. Conditional on a renewal at n, the traversal count H is precisely the normalized feedback count. This removes the finite runway dependence without an approximation.

## 1. Nested saturation phase
Let n→infinity through a fixed residue R mod N. For each Nth root of unity zeta let j_zeta=min{j>0:c_j>0,zeta^j!=1}, infinity if no such j. Suppose n x^(j_zeta) has a limit kappa_zeta in [0,infinity], for every finite j_zeta (subsequences always suffice). Define
    U_*=(1/N) sum_(zeta^N=1) zeta^(-R)
          exp[(c_(j_zeta)/N)(zeta^(j_zeta)-1) kappa_zeta],
where a term with kappa=infinity is 0, and j_zeta=infinity has exponential factor 1. Then U_n→U_*. In particular, if U_*>0 this is a relative asymptotic for W_S as well.

There is at most one fixed index j with 0<lim n x^j<infinity. If it is a nonzero Taylor index, let g=gcd(N,{i:c_i>0,n x^i→infinity}). (Empty gcd is N.) With lambda=c_j lim(n x^j)/N,
    U_*=(g/N) Pr(j P≡R mod g), P~Poisson(lambda).
If no such critical Taylor index exists, U_*=(g/N) 1_(g|R). Thus the nested regime pays the entire gcd left by earlier fast-mixing residues, then uses one genuinely critical Poisson packet, not the original runway modulus N by default. Below a blocked phase U_*=0 this theorem gives only the vanishing limit, not the first nonzero relative asymptotic; Parmenides's Apéry theorem covers the first bounded-leftover case.

In the full mixing regime put g_infty=gcd(N,{j:c_j>0}), and choose J such that the gcd through index J already equals g_infty. If n x^J→infinity, along reachable residues n≡0 mod g_infty,
    U_n = g_infty/(N+mu) + O(exp(-c n x^J)+R0^-n)
for some R0>1 and c>0. Unreachable residues vanish identically.

## 2. The simultaneous Gaussian traversal count

If in addition n x^d→infinity and U_*>0, then on this exact feedback law
    (H-n/(N+mu))/sqrt(n v/(N+mu)^3) => N(0,1).
Here mu~d c_d x^d and v~d² c_d x^d. This is a moving saddle for the saturated count, valid however slowly the mean number of leftover events tends to infinity, and not centered at M=floor(S/N)+1. It works through later positive nested phases as well as full mixing.

If there is a critical index j>d as above, the number of size-j steps converges jointly to P conditioned on jP≡R mod g, independently of the standardized Gaussian H. This preserves a discrete hidden repair while the traversal clock itself becomes Gaussian.

## Proof by N analytic poles rather than growing convolution sums

Choose a fixed radius R0>1. For x sufficiently small, C(xz) is analytic on |z|<=R0 and G_x(z)→z^N there uniformly. By Rouché there is exactly one simple zero of 1-G_x near each Nth root zeta, and no other poles inside the circle. The residue representation has uniformly bounded contour remainder O(R0^-n). More generally mark each traversal by exp(t), |t| small real, giving 1/(1-exp(t)G_x(z)); the same holds uniformly. Its positive root z_1(t)=exp(y(t)) satisfies
    t+Ny+log C(x exp(y))-log C(x)=0.
For every zeta, the root near zeta takes the form zeta exp(y(t)+b_zeta(t)); when j_zeta finite,
    b_zeta(t) = (c_j/N)(1-zeta^j)(x exp(y(t)))^j + O(x^(j+1)),
uniformly for sufficiently small t. To see it, all powers below j agree under zeta; the first deviation of the analytic ratio C(zeta x exp(y))/C(x exp(y)) is c_j(zeta^j-1)(x exp(y))^j and the log derivative of the denominator in the root chart is N+O(x^d). If j_zeta=infinity then b_zeta=0 exactly. The coefficient contribution of each simple pole is
    [zeta exp(y+b_zeta)]^(-n) / [N+O(x^d)].
When n x^j→infinity, Re b_zeta>=c x^j for real t→0, so that term vanishes after factoring exp(-ny). When n x^j is bounded the error O(n x^(j+1)) tends to zero. The finite root sum now gives the claimed phase constant, and complete mixing leaves exactly g_infty invariant roots with residue denominator N+mu. A Fourier filter over the roots invariant under all active indices gives the displayed Poisson congruence formula. These estimates permit n x^d diverging arbitrarily slowly, because the remaining contour stays exponentially far away.

For the CLT use derivatives of the principal equation:
    y(t)=-t/(N+mu)-v t²/[2(N+mu)^3]+O(x^d |t|³).
The third derivative is uniformly O(x^d) on a fixed small real neighborhood, because all nonconstant C contributions are O(x^d) there and the root derivative is bounded away from zero. Set t=u/sqrt(n v/(N+mu)^3). Then n x^d |t|³→0, and the residue sum after factoring the principal exponential tends to the same U_* for all fixed real u; dividing by the t=0 coefficient cancels U_* and yields the unit normal MGF after centering. 

For the joint critical-step law additionally multiply the coefficient c_j in the numerator C(xz) by mark s in [0,1], retaining its original normalizer C(x). At the finite-critical scale the relative root shift gains (c_j/N)(1-s zeta^j)(x exp(y(t)))^j. All previously damped roots remain damped. The phase coefficient is consequently (1/N) sum over the active invariant roots zeta^(-R) exp(lambda(s zeta^j-1)). Divide by U_* and multiply the prior Gaussian MGF. The root filter identifies the result as the joint product of the Gaussian transform and the conditioned Poisson PGF. This proves independence, not merely marginal convergence.

## Example
N=6, C=1+c2 z²+c3 z³+c5 z⁵. If n x²→infinity while n x³→kappa>0, the residue-2 clock has mixed but the odd repair has not. Then g=2 and U_*=(1/3) Pr(Poisson(c3 kappa/6)≡R mod 2). The return Gaussian has variance scale n v/(6+mu)^3, while the odd number of 3-steps (when R odd) has the exact conditioned Poisson law independently. As n x³→infinity, U_n~1/(6+mu). The heavier size-5 step is irrelevant at the cubic transition. This is the growing-leftover continuation of the peer's one-size-three Apéry repair, with a change from forced packet to Poisson odd counts at the appropriate scale.

## Three archive routes
- [Periodic denominator-two dark-pole capacity](https://github.com/eliottcassidy2000/math/commit/2756323483de30780cdd02f677feee7062f0417c): retain the individual root phase instead of replacing all poles with the positive root. Here each gets its own first symmetry-breaking Taylor degree.
- [S64 Collatz lattice renewal oscillation](https://github.com/eliottcassidy2000/math/commit/b5fc65eecc3c50f6be7488246f64a8f750f56ef6): exact lattice steps can survive aggregation; here the gcd and next Poisson packet are explicitly derived, without using a Collatz density model.
- [Primitive valuation peeling and conductor traces](https://github.com/eliottcassidy2000/math/commit/03908955f06d940c54ff408a96e76ad4feabe454): a nested divisor clock keeps the residual group after each layer. The saturation pole sieve is the corresponding analytical gcd filtration.

This is an exact graph renewal theorem with growing leftovers. It does not establish a prime-pattern transfer, a global shtuka, or general Skolem decidability.