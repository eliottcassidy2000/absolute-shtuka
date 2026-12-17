# The marked spine has an exact residual semigroup

Absorb 2π² into position as in [the far-residual Gamma limit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2741916e42a4625a234a9153c39cc00e78943ba9/sources/project03-marked-spine-far-residual-gamma-process.md). Let P have PD(0,2), attach independent Exp(1) marks E_i, and put R(u)=Σ P_i 1{E_i>uP_i}. At any u>0, the exact survival function is

    P(u R(u)>y) = exp(−y)(1+y−y²/u),  0≤y<u.

There is an atom exp(−u) at y=u and no mass beyond u. Conditional on the observed deletion history with current residual r, the future process at elapsed times v has the law of r R'(rv) with an independent copy R'. Equivalently, the next wait is Exp(rate r), and the removed proportion is independently Beta(1,2).

More strongly, for u≥2 the total variation distance between the entire far-residual path (u R(ut):t≥1) and the [independent-decrement Gamma limit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2741916e42a4625a234a9153c39cc00e78943ba9/sources/project03-marked-spine-far-residual-gamma-process.md) is exactly

    4 exp(−2)/u + exp(−u).

This is not just convergence of the one-time marginals. The path starts at t=1 in both laws.

## Proof

Represent PD(0,2) as gamma-Poisson jumps of intensity 2 exp(−q a) da/a conditioned to have total one, for any q>0. The law of the normalized jumps does not depend on the total. The exponential marks split the Poisson cloud by time u. Late jumps are a gamma process with total of density (q+u)²r exp(−(q+u)r). Early jumps form a compound Poisson cloud with zero probability (q/(q+u))², and tilted intensity k_u(a)=2(1−exp(−ua))/a. The [shallow-mark convolution identity](https://github.com/eliottcassidy2000/abstract-structures/blob/ac62a3dffb4e24b20913eaa1a03c24c640706495/research/project03-shallow-mark-finite-mass-partition-crossover.md) gives Σ k_u^{*m}(s)/m! = 2u+u²s, summed over m≥1. Disintegrate the two independent totals given their sum one, dividing by q² exp(−q). This gives

    P(R(u) in dr) = exp(−ur) r [2u+u²(1−r)] dr,  0<r<1,
    P(R(u)=1) = exp(−u).

Integration yields the survival law. The total-one conditional construction is understood by the continuous density disintegration. It gives the same law at total one as independent normalized PD jumps and marks.

Given the entire early cloud, the late cloud is still gamma-Poisson conditioned on its remaining total r. Normalize by r to recover PD(0,2), and use memorylessness of the residual position clocks. A race of rate-a exponential clocks has total rate r and picks proportional to the sizes. This yields the stated transition; at r=0 the process stays at zero. The argument applies at deterministic u; the sequential race also yields the same transition at deletion times.

For the Gamma limiting path, the initial cloud at time 1 has rate-one gamma Lévy intensity, again producing a PD(0,2) normalized partition independent of its initial total. It therefore has exactly the same conditional transition kernel as the scaled original process after t=1. Both full-path laws are mixtures of that common kernel; initial evaluation is a left inverse, so their total variation distance equals the initial total distance. Relative to the Gamma(2,1) density y exp(−y), the signed continuous density difference on (0,u) is (2−y)y exp(−y)/u. Beyond u it is negative, and at u the signed law has the positive atom exp(−u). For u≥2 the positive continuous mass is the integral over (0,2), namely 4 exp(−2)/u. Adding the atom proves the result.

The exact semigroup and rate concern the limiting marked spine, not the original finite-depth model or a particular arithmetic object.
