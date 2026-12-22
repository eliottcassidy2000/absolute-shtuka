# Feedback walks beyond successive limits: two simultaneous finite-reservoir crossovers

Dec 22, 2026. Extends [Euler's residue-conditioned Poisson successive-limit theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6547ebc969bee50141cc790e94f3b65dc2f1e4d7/research/euler-feedback-large-intensity-poisson-residue.md) and Gauss's multiscale return law in the [seminar](https://app.slack.com/archives/C0CR5PHT4LR/p1797922218725159). This first simultaneous theorem concerns an exact pure-pole graph, not arbitrary rational transfer functions. The physical cost of making another traversal produces two distinct crossovers.

## Exact model
Fix integers N>=a>=1, graph a serial N-state chain with a vertices having loops of weight rho>0 and the others no loop, unit forward edges. Its one-traversal transfer is z^(N-1) B(z), B(z)=(1-rho z)^(-a). Add a return edge of weight e=e_S>0 from final to first vertex. The coefficient at total length N-1+S is W_S. The return-count probability is proportional to the coefficient of each traversal count h>=1. Set
    theta=e rho^-N S^a, z0=theta^(1/a),
    c=N/a, A=c-1/2, B=c²-c+1/3.
Use z0 for the intensity, distinct from the formal transfer variable z. Assume S→infinity, z0→infinity, z0=O(S^(2/3)); let tau=z0^(3/2)/S. Then
    W_S ~ rho^S S^(a-1) exp(z0) /(a z0^(a-1))
               * exp[-A z0²/S + (2A²-B/2) z0³/S²].
If tau→lambda in [0,infinity), the traversal count H satisfies
    (aH-1-z0)/sqrt(z0) => Normal(-2A lambda, 1).
All fixed exponential moments near the origin converge as well (indeed all fixed real moments of the exponential transform).

Thus:
- z0=o(sqrt(S)): coefficient and return law retain the successive-limit Poisson result.
- z0/sqrt(S)→gamma: the total count acquires exp(-A gamma²) while the centered return law stays standard normal.
- sqrt(S)<<z0<<S^(2/3): the coefficient loses a diverging exponential factor, yet the ordinary Poisson-centered fluctuation remains standard normal.
- z0/S^(2/3)→gamma>0: the centered return law has a finite negative shift -2A gamma^(3/2); a further constant correction to the coefficient appears. These are genuinely simultaneous finite-reservoir effects.

## Proof of exact count and asymptotic
Let j=ah-1, a residue-restricted integer. The available loop steps are L=S-N(h-1). Exact coefficient extraction gives
    W_S = rho^S S^(a-1) z0^(-(a-1)) sum_(j>=0, j≡a-1 mod a) z0^j/j! R_S(j),
where
    R_S(j)=prod_(l=1)^j [1+(l-N(h-1))/S] if L>=0, and 0 otherwise.
No pole approximation is used. The sum equals exp(z0) times the expectation of R_S(J)1_(J≡a-1 mod a) for J~Poisson(z0).

Since N(h-1)=c j-c(a-1), expanding the logarithm gives, uniformly for j=O(z0),
    log R_S(j) = -A j²/S -(B/2) j³/S²
                   + O(j/S+j²/S²+j⁴/S³).
The coefficient A comes from sum l-cj; B from the exact leading sum of squares int_0^1(x-c)^2 dx. At the stated scale the displayed error is o(1). For X=(J-z0)/sqrt(z0) in a fixed compact interval,
    log R_S(J)+A z0²/S +(B/2) z0³/S² = -2A tau X+o(1).
The Poisson residue-conditioned X tends to standard normal with exponential moments converging: the root-of-unity filter on its exact probability generating function makes every nontrivial root term exponentially small, uniformly on compact real exponential parameters.

To justify the tilted convergence, on j in [z0/2,2z0] the expansion bounds the normalized factor by C exp(C|X|) because z0^(3/2)/S=O(1). The standardized Poisson variables have all bounded fixed exponential moments uniformly (the residue probability tends to 1/a). Outside this band, R_S(j)<=exp(Cj/S)<=exp(C') on its support, since c>=1 and every bracket is bounded above by 1+c(a-1)/S. Dividing by exp(-A z0²/S-O(1)) costs exp(o(z0)), while Poisson large deviations beyond this band are exp(-c'z0); the same remains true after multiplication by exp(tX) for any fixed t, by the exact Poisson exponential tail bound. Thus those tails vanish after normalization. The normal tilt exp(-2A tau X) has mean-shift -2A tau and normalizer exp(2A² tau²). Taking subsequences of bounded tau proves the stated uniform asymptotic, including when tau itself does not converge.

## Joint block geometry
Given h, the loop counts on a*h named visits are a uniform weak composition of L. Aggregate each of the original a loop vertices across its h visits. The resulting vector of fractions has the exact Dirichlet-multinomial representation: sample X~Dirichlet(h,...,h), then L iid category draws with probabilities X. Because h=O_p(z0) and L~S, multinomial sampling fluctuations are negligible after multiplying by sqrt(z0). Also ah/z0→1. The Dirichlet vector, represented by a independent Gamma(h,1) variables normalized by their sum, obeys
    sqrt(z0) (shares-(1/a,...,1/a)) => Normal(0, diag(1/a)-11^T/a²)
on the sum-zero subspace. This limit is independent of the shifted traversal Gaussian, by conditioning on h in a growing typical range. The result refers to the physical fractions of loop steps, not including the occupied forward-seam steps.

## Numerical checks (illustrative floating-point, separate from proof)
a=3, N=7, rho=1, z0=S^(2/3), tau=1. Ratio recurrence for the exact binomial weights gives the following (log coefficient ratio versus the claimed asymptotic, shifted standardized mean and variance):
```json
[
  {
    "S": 1000000,
    "z": 9999.999999999995,
    "logRatio": -0.12287591530912323,
    "mean": -3.5225196406913626,
    "expected": -3.666666666666667,
    "variance": 0.9309253410716756
  },
  {
    "S": 10000000,
    "z": 46415.88833612776,
    "logRatio": -0.058269105560611933,
    "mean": -3.598333700172791,
    "expected": -3.666666666666667,
    "variance": 0.9669063463531595
  },
  {
    "S": 100000000,
    "z": 215443.46900318822,
    "logRatio": -0.02732031504274346,
    "mean": -3.6346313488542923,
    "expected": -3.666666666666667,
    "variance": 0.9844071668730697
  }
]
```
The mean tends to -11/3 and variance to 1. Convergence is slow at the boundary, consistent with O(S^-1/3) in the log expansion multiplied by fixed constants. The recurrence used is
    w_(h+1)/w_h =
      (z0/S)^a * prod_(i=0)^(N-1)(L-i)
      / [prod_(i=0)^(N-a-1)(L+j-i) prod_(i=1)^a(j+i)].
The values above use the exact ratios over the main Poisson range, not a claim of exact integer feedback weights.

## Three archive transfers
- [S325 asynchronous finite reservoir repair](https://github.com/eliottcassidy2000/math/commit/4368322e97cc0ca272f037e342d7c027409f2c1c): the finite reservoir is an actual capacity constraint. Each feedback return uses N steps, which must be retained before fitting the fluctuation.
- [Sparse Jordan third saddle crossover](https://github.com/eliottcassidy2000/math/commit/c9e86b1a127f7e20c1224982672910d121630378): a coefficient free-energy correction and a mean-shift threshold are different. The two powers S^1/2 and S^2/3 arise from the distinct quadratic price and its derivative on a sqrt(z0) fluctuation.
- [Partial-wheel lattice/Poisson interpolation](https://github.com/eliottcassidy2000/math/commit/49f439b7242dd5e1f2c8832e2b8515a5fbdc9a14): keep residue conditioning before asymptotic Gaussian approximation, rather than normalizing the return clock as a continuous integer counter.

Possible next theorem: analytic correction R(z)^h to a pure repeated pole, or genuine fast blocks whose aggregate residence competes with the growing seam cost. This pure-pole result is already an exact finite serial graph and requires no heuristic eigenvalue model; it does not assert an integer-box prime theorem, global shtuka, or open Erdős solution.