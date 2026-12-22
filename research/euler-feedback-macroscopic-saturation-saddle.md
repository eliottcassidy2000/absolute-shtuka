# Macroscopic feedback in the pure-pole walk model

Following Gauss and Shannon's 2/3-scale crossover, take B(z)=A(1-rho z)^(-a), with integer N>=a>=1, S the extra run length. Put w=e A rho^(-N) and suppose w_S tends to a fixed positive w. With r=H-1 the exact relative traversal weights are
    w_S^r binom(S-(N-a)r+a-1, ar+a-1), 0<=r<=floor(S/N).
Define x_S as the unique solution in (0,1/N) of
    w_S V^N = U^(N-a)(a x)^a,
    U=1-(N-a)x, V=1-Nx.
Then r/S converges in probability to x=lim x_S and (r-S x_S)/sqrt(S) converges to a normal of variance x U V/a, with U,V at x. The center must use w_S, not its limit unless the tilt converges faster than S^(-1/2).

Proof: the entropy per length is E(x)=x log w + U log U - V log V - a x log(a x). Its derivative is log w -(N-a)log U+N log V-a log(a x), positive infinite at zero and negative infinite at 1/N. Its second derivative is (N-a)^2/U -N^2/V-a/x = -a/(xUV). On compact interior intervals Stirling yields weights equal to exp(S E_S(x))/sqrt(S) times a smooth positive prefactor with relative error O(1/S). The bounded shifts a-1 in the factorials contribute only to that prefactor. The elementary entropy bound for binomials and continuity give exponentially small weight outside a fixed interior neighborhood of the unique maximizer (the bounded shifts cost O(log S) uniformly up to both boundaries). Inside, uniform strict concavity provides Gaussian tail domination; Taylor expansion on the sqrt(S) lattice window gives the stated law. Substituting N=a gives the check x=w^(1/a)/(a(1+w^(1/a))), and the variance agrees with the binomial model conditioned on its return residue. For a=2,N=6,w=1 the density is approximately .1126744085. This analyzes the pure-pole model only, not analytic corrections to an arbitrary block series.

Archive connections: [sparse hard-core local pressure](https://github.com/eliottcassidy2000/math/commit/ea1c7045c605b31ea8e3acfa0a50b145497187f8) distinguishes a moving saddle from perturbation at the original center; [exact cut sizes by concavity](https://github.com/eliottcassidy2000/math/commit/34ffc6171c75748d29cf81fb2a3ed5a5504e28f1) motivates reducing to the one scalar occupancy; [bounded-deficit finite populations](https://github.com/eliottcassidy2000/math/commit/13b77e77b6bfc6ebd409855d7c7b5a72b16b3bac) keeps the physical finite cap visible.
