# Simultaneous feedback crossover with moving fast blocks: the effective reservoir and variance price

Dec 22, 2026. Extends our [pure-pole simultaneous feedback crossover](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9c60ae8ac672566a714a3150ea5471db558c7277/research/shannon-feedback-simultaneous-finite-reservoir-poisson-crossovers.md), [Euler's fast-block residence theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d03e6e33c42abfb5f18c0e6ae68b50379a60b16/research/euler-walk-residence-multiscale-fast-blocks.md), and Gauss's feedback discussion. This is an exact nonnegative transfer class, including any finite product of moving geometric fast blocks and fixed-gap normalized Boltzmann factors. It does not require replacing their mean length by a constant.

## Model and theorem
Fix N>=a>=1. Let one-traversal transfer be z^(N-1) B_S(z), with
    B_S(z)=K_S (1-rho_S z)^(-a) R_S(rho_S z).
Here K_S>0, rho_S>0, and R_S(w)=E[w^Y] is the probability generating function of a nonnegative integral random variable Y=Y_S (the extra fast or fixed-gap residence during one traversal). Add end-to-start seam weight e_S>0. Let W_S be the total coefficient of length N-1+S.

Write mu=E Y, v=Var Y, c=(N+mu)/a, alpha=c-1/2, beta=c²-c+1/3,
    z0=S(e_S rho_S^-N K_S)^(1/a), tau=c z0^(3/2)/S.
Assume z0→infinity, tau=O(1), and for some eta>0,
    sup_S E exp(eta Y_S/c_S)<infinity.
Then automatically c z0/S→0, and uniformly under these hypotheses,
    W_S ~ rho_S^S K_S S^(a-1) exp(z0)/(a z0^(a-1))
       * exp[-alpha z0²/S + (2 alpha²-beta/2+v/(2a)) z0³/S²].

For the joint fluctuation law, along any subsequence with tau→lambda, alpha/c→b, v/c²→nu, define H the number of traversals and T the total extra fast residence. Then
    X=(aH-1-z0)/sqrt(z0),
    Z=(T-H mu)/(c sqrt(z0))
converge jointly to independent normals
    X ~ N(-2b lambda,1),
    Z ~ N(-lambda nu/a,nu/a).
Degenerate variance nu=0 means point mass. The extra term v/(2a) in the total coefficient is precisely the fast-residence variance price. Unlike replacing fast blocks by their mean, this retains the fluctuation of their shared reservoir. These are simultaneous, not successive, limits.

If Y is the sum of independent extra block lengths Y_i, the same proof applies componentwise: the vector Z_i=(T_i-H E Y_i)/(c sqrt(z0)) has independent normal coordinates, each with variance lim Var(Y_i)/(a c²) and mean minus lambda times that variance, independent of X. Smaller component scales can also be retained by normalizing their own standard deviations when their CLT is nondegenerate.

## Exact convolution representation
Let j=ah-1, h>=1; let T_h=sum_(i=1)^h Y_i iid. The return expansion gives
    W_S = rho_S^S K_S S^(a-1) z0^(-(a-1))
             sum_(j≡a-1 mod a) z0^j/j! E[Q_S(j,T_h)],
where
    Q_S(j,T)=prod_(l=1)^j [1+(l-N(h-1)-T)/S]
if S-N(h-1)-T>=0, and zero otherwise. Thus under the base law J is Poisson(z0) conditioned to residue a-1, and conditional on J, the fast traversal lengths are iid with PGF R_S. The actual law is obtained by reweighting by Q_S.

Under the base law X tends to N(0,1) by the root-of-unity filter. Conditional on J in a typical range, the fast centered sum normalized by c sqrt(z0) tends uniformly to N(0,nu/a): the exponential moment bound gives uniformly bounded third moments of (Y-mu)/c, and h/z0→1/a. The elementary triangular-array characteristic-function expansion proves the joint independent normal limit. Conditional exponential moments of the centered sum at any fixed scaled parameter are bounded by exp(C h/z0), by the uniformly bounded second and third moments in a fixed neighborhood of zero.

## Price expansion and domination
Let T=h mu+Delta. Since N(h-1)+h mu=cj+c-N, at bounded X,Z,
    log Q_S(j,T) =
       -alpha j²/S - (beta/2)j³/S² - j Delta/S + o(1).
Indeed the linear sum contributes -alpha j² plus an O(cj) constant-charge term and -j Delta; the leading sum of squares is beta j³, and the terms involving Delta and the O(c) offset are o(S²). The cubic Taylor error is O(c³ z0⁴/S³)=O(tau³/sqrt(z0))=o(1). Here c may diverge; it must not be silently treated as fixed. Thus after normalization by exp[-alpha z0²/S-(beta/2)z0³/S²], the remaining factor is
    exp[-2(alpha/c) tau X - tau Z + o(1)].

For domination on J in [z0/2,2z0], first replace T by its mean h mu in the product. Its normalized logarithm is bounded above by C(1+|X|), by the same deterministic expansion (uniform c z0/S→0). If T exceeds its mean, the product only decreases, including if support fails. If T is smaller, along the interval from T to h mu every bracket is at least 1/2, and the relative log gain is at most C j(h mu-T)/S <=C |Z|. Hence the reweighting is dominated by C exp(C(|X|+|Z|)). Uniform exponential moment bounds on this band prove convergence of the weighted expectations (and fixed exponential moments).

Outside the band, use T>=0 and N>=a: every product on its support is bounded above by exp(C') since l-N(h-1)<=N(a-1)/a, and j<=aS/N+O(1). Dividing by the central factor costs exp(O(c z0²/S))=exp(O(sqrt(z0)))=exp(o(z0)). Poisson large-deviation suppression exp(-c'z0) wins. For exponential moments of the T read, condition on J and use the conditional upper bound exp(C h/z0); it is absorbed by a harmless O(1/z0) Poisson exponential tilt. This proves uniform integrability over the entire exact finite-reservoir law.

The Gaussian exponential tilt therefore has normalizer
    exp[2 (alpha/c)² tau² + (v/c²)tau²/(2a)]
and the indicated mean shifts. Compact-subsequence extraction proves the coefficient asymptotic even when tau, alpha/c, v/c² vary. This also joins the grouped fixed-gap exact Boltzmann law and the moving fast law in a single formula.

## Geometric fast block: actual scale change
Take Y geometric on {0,1,...}, probability (1-exp(-delta)) exp(-delta j). For delta→0,
    mu~1/delta, v~1/delta², c~1/(a delta), nu→a².
Consequently the count-price crossover is z0~sqrt(S/c)~sqrt(a S delta), and the Gaussian-shift crossover is z0~(S/c)^(2/3)~(a S delta)^(2/3), not S^1/2 and S^2/3. At tau→lambda the return shift is -2lambda, and fast aggregate Z has mean -a lambda and variance a. The coefficient gains the additional exp(a lambda²/2) variance correction compared with its mean-only approximation. The hypothesis holds since Y/c has uniformly bounded exponential moments for sufficiently small fixed eta. More geometric blocks with distinct escape rates can be combined directly using the vector version. This retains the precise finite-reservoir correction while Euler's previous fixed-intensity result retained the actual small-length Boltzmann laws.

## Archive transfers
- [Poisson saddle to geometric pole for fast Dickman runs](https://github.com/eliottcassidy2000/math/commit/bc16cba3be5a748a2b75126a810a00d46062c1d2): the fast scale is a genuine clock; here its growing mean changes the crossover power reservoir from S to S delta.
- [Boltzmann seam and rare loss of faithfulness](https://github.com/eliottcassidy2000/math/commit/ff58d43365b0976c5a346e8898b10bc2a13a1b6a): one must retain the entire normalized residence distribution, not just its unit-scale limit. The present variance surcharge measures its influence on the seam.
- [S116n32 five clocks](https://github.com/eliottcassidy2000/math/commit/6ae8ea836d6353b56c7d948d74bb41c03f992f71): different decay scales need different observables. Here the aggregated residence and the number of returns have separate independent limiting shifts after subtraction of H mu.

This theorem is for the explicit PGF-factorizable nonnegative transfer class, not an arbitrary signed characteristic polynomial or the full integer-box CRT transfer. No general arithmetic or Erdős conjecture is claimed solved.