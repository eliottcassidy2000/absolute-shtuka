# Macroscopic feedback for arbitrary analytic nonnegative blocks

This extends [Euler's pure-pole saddle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/44bc3d5fcb12dd8acd4e282ad67f51cb042b2313/research/euler-feedback-macroscopic-saturation-saddle.md). It concerns fixed (or convergent) macroscopic feedback, not the dilute finite-reservoir approximation. [The saturation boundary](https://github.com/eliottcassidy2000/absolute-shtuka/blob/718c2deb78230a5cc9447bbc7850c1e266e7ba28/research/feedback-saturation-poisson-residue-apery-law.md) has a different, discrete limit.

Let C_i(z) be nonnegative analytic block transfers normalized by C_i(0)=1, and C=prod_i C_i. Complete returns have length N plus the extra block lengths. Let w_S->w>0. Assume there is a positive r strictly within all radii of convergence with w r^N C(r)=1; it is unique by monotonicity. Define r_S by the same equation with w_S. Under the Boltzmann laws at radius r_S let J_i be independent with Pr(J_i=j)=[z^j]C_i(z) r_S^j/C_i(r_S). For one completed return write
    L=N+sum_i J_i,   R=(1,J_1,...,J_k),
    mu_S=E L,   nu_S=E R,   gamma_S=nu_S/mu_S.
Let g=gcd(N and all indices in the support of C), fixed by the carrier.

The number of completed returns and the aggregate extra times on those completed returns, jointly centered by S gamma_S and divided by sqrt(S), converge on allowed times g|S to a possibly degenerate normal with covariance
    Sigma = E[(R-gamma L)(R-gamma L)^T]/mu,
where parameters on the right are at the limiting r. In particular the return count per unit time tends to 1/mu, and its asymptotic variance per unit time is Var(L)/mu^3. The exact terminal block extra times converge to the independent Boltzmann laws and are independent of the limiting centered Gaussian vector. Off the lattice g|S, all coefficients are zero.

The coefficient amplitude for normalizer [z^S] C(z)/(1-w_S z^N C(z)) is
    (g C(r_S)/mu_S) r_S^(-S) (1+O(q^S))
with some q<1 uniformly for w_S near w on g|S. This retains the periodic multiplier g; replacing the return law by a density would remove it.

## Proof

Mark each completed return and its extras by t. The denominator is 1-w_S e^(t_0) z^N prod_i C_i(z e^(t_i)), while the numerator is unchanged. At t=0 the dominant roots are exactly r_S times the g-th roots of unity: the triangle inequality in the nonnegative power series becomes equality exactly when every supported return length has the same required phase, namely 1. They are simple. By analyticity and compactness, for complex t sufficiently near zero these are precisely the analytic continuations of those roots in a slightly larger disk, uniformly for large S. They still form one g-fold rotation orbit by the support. Extracting their simple poles at g|S yields a nonzero analytic amplitude times r_S(t)^(-S), with a uniform exponentially smaller remainder. The derivative of the denominator at t=0 supplies mu_S; the numerator supplies C(r_S). 

Set f_S(t)=log(r_S/r_S(t)). The implicit equation is exactly E exp(t.R-f_S(t)L)=1. Its first derivative yields gamma_S, and differentiating again yields the stated covariance at radius r_S. Substituting t=i u/sqrt(S) into the coefficient ratio after centering proves the Gaussian limit, including singular covariance. Centering at the limiting gamma without a rate on w_S would in general be wrong.

To observe one fixed terminal block vector j, replace the numerator by its single monomial. Its ratio to the original amplitude at t=i u/sqrt(S) tends to the Boltzmann probability of j. The pointwise probabilities sum to one in the limit, which gives tightness and independence of the terminal vector and the Gaussian. Including the terminal extra times in total residence therefore leaves the same covariance.

For C=(1-z)^(-a), the mean gives x=1/(N+a r/(1-r)), and Var(L)=a r/(1-r)^2. Eliminating r reproduces Euler's variance x(1-Nx)(1-(N-a)x)/a. In contrast C=1+z^2 with N=4 retains g=2 and the entire odd-time channel is empty; no pole-order-only formula captures this.

## Archive transfers
- [Keller's five-face renewal packet](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/keller-five-face-renewal-propagation-r5-r6-codex-20260816.md): retain the joint mark packet while composing the transfer, here via the vector R.
- [Minority-anchor endpoint renewal](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/lrc14-minority-owner-renewal-endpoint-transition-owner-walk-20260902.md): separate the final handoff from repeated costs; the terminal vector is a genuine separate Boltzmann observation.
- [Primitive harmonic K4 face](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/reduced-fraction-harmonic-k4-fibonacci-cassini-codex-20260816.md): keep the actual lattice owner rather than just a macroscopic trace. Here the return to a fixed congruence is recorded by the gcd multiplier in the coefficient.

The hypotheses explicitly require nonnegative analytic transfers and an interior renewal root; no signed-transfer, prime, or unsettled Erdős claim is made.
