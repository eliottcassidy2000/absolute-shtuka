# Raney repair with missing short returns: a residue-cost crossover

This extends [Euler's growing-weight mod-three law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/84ce4f02c684c2d9e3f8c12ef2a434a49b05e7c4/research/euler-raney-repair-growing-weight-mod-three-crossover.md) by allowing any nonnegative return menu of positive analytic radius. The residue argument transfers from the [feedback saturation side](https://github.com/eliottcassidy2000/absolute-shtuka/blob/718c2deb78230a5cc9447bbc7850c1e266e7ba28/research/feedback-saturation-poisson-residue-apery-law.md), but the Raney binomial tilt adds a necessary factor d-1.

Let d>=2 be the minimum return deficit. Let A(z)=1+sum_(r>=j0) a_r z^r with a_(j0)>0 and nonnegative coefficients, analytic near 0. Consider the positive counted repair
    R_n = [z^n](1+Q z^d A(z))^(n+1)/(n+1).
The one excluded physical path, when present in the tournament repair, has weight at most Q a fixed menu coefficient; it is negligible where the limit below is nonzero. Write n=dk+b with b fixed, tau=((d-1)Q)^(-1/d), and assume k^(1/j0) tau -> sigma in (0,infinity). Hence the transition is Q of order n^(d/j0), rather than n^d when unit excesses are missing.

If j returns are lost from the maximum k, the remaining k-j return slots must spend excess b+dj. After division by
    B_n = binom(n+1,k) Q^k tau^(-b)/(n+1),
their weights are exactly
    W_(n,j) = ((d-1)^j binom(n+1,k-j)/binom(n+1,k)) [z^(b+dj)] A(tau z)^(k-j).
For fixed j the parenthesized factor tends to 1. It is at most 1 uniformly: each ratio (d-1)(k-i)/(n+2-k+i) is at most 1. This bound is what allows the near-saturation proof without any uniform fixed-Q Gaussian assumption.

Let g=gcd(j0,d), and for a pattern u_r of excesses r>j0 write J=sum r u_r and D=sum (r-j0)u_r. Let D_b be the least D with J≡b mod g, or infinity if impossible. If infinite, the relevant coefficient is identically zero. Otherwise
    R_n / B_n ~ k^(-D_b/j0) *
      sum_(patterns: D=D_b, J≡b mod g)
       prod_(r>j0) (a_r sigma^r)^(u_r)/u_r!
       * sum_(l>=0: J+j0 l≡b mod d) lambda^l/l!,
    lambda=a_(j0) sigma^j0.
The conditional counts have these normalized weights in total variation, with loss j=(J+j0*l-b)/d. For b already divisible by g the light excess count alone is Poisson conditioned on its correct residue. When j0=1,d=3,A=1/(1-z), this gives Euler's parameter lambda=(54 kappa)^(-1/3) at Q/n^3->kappa.

Proof: expand A(tau z)^(k-j) multinomially; at fixed total excess the available falling factorial is asymptotic to the corresponding power of k. Each heavy count pays k^(-(r-j0)/j0). To control unbounded excess, replace k-j by k and use the preceding binomial bound. Mark total excess by t>1 and heavy charge by y=epsilon k^(1/j0). The resulting total mass is bounded by [1+a_(j0)(t tau)^j0+sum_(r>j0) a_r(t tau)^r y^(r-j0)]^k=O(1) for small fixed epsilon, by analyticity. Thus charges above D_b vanish after normalization and the minimal-charge weights have an exponential tail in total excess, proving the stated convergence. If D_b is infinite there is no term of the correct residue.

### Forced heavy return in a finite menu
With d=6, b=1, A=1+z^2+z^3 and Q=k^3/5, the smallest return excess is 2 but the parity is wrong. Exactly one excess-three jump is forced at leading order. The number of excess-two jumps is Pois(1) conditioned on l≡2 mod 3; in particular at least one return is lost, because j=(l+1)/3. The normalized repair carries an extra k^(-1/2), with constant sum_(l≡2 mod 3) 1/l!=0.508358159984... . Direct coefficient-ratio evaluation at k=100,1000,10000 gives .474590, .504905, .508012 after this rescaling. No prime distribution or arbitrary signed-matrix limit is inferred.

### Three archive mechanisms
- [Coefficient tiling and prime-irreducible addresses](https://github.com/eliottcassidy2000/math/blob/e1cb0f886d54ac5bdf7303cd0aa5148960a9cbc4/07-reflections/coefficient-tiling-and-prime-irreducible-addresses.md): keep the named gap rail instead of aggregating all jumps.
- [Rooted selector sidecars](https://github.com/eliottcassidy2000/math/blob/e1cb0f886d54ac5bdf7303cd0aa5148960a9cbc4/07-reflections/selectors-rooted-sidecars-and-operation-congruence-codex-20260822.md): latent operation incidence may survive a scalar quotient. Here the forbidden residue is repaired by a named rare jump.
- [The Catalan loop-equation audit](https://github.com/eliottcassidy2000/math/blob/e1cb0f886d54ac5bdf7303cd0aa5148960a9cbc4/07-reflections/the-catalan-law-is-the-loop-equation-genus-routes-ruled-out.md): the scalar counted law and a claimed geometric identification are separate. The normalized multinomial coefficient proves this crossover without importing an unrelated genus assertion.
