# The exact physical-depth count is a Poissonized Ewens clock

In the [marked Poisson–Dirichlet spine limit](https://github.com/eliottcassidy2000/abstract-structures/blob/baa63557054f124b19a30b817120a9f0b4f97622/research/project03-marked-spine-log-poisson-clock-and-late-mass.md), let (P_i) have law PD(0,θ), and use the depth coordinate u in which the i-th discovery time is Exp(rate P_i), independent given the masses. Thus for the original spine clock θ=2 and u=2π² times limiting depth. Write N(u) for the number of discovered pieces.

There is an exact realization **after** common mass normalization:
```
N(u) = in law, jointly in u, Σ_(j≤M(u)) B_j,
```
where M is an independent rate-one Poisson arrival process, and B_j are independent Bernoulli variables of probabilities θ/(θ+j−1). In particular
```
E[z^N(u)] = e^(−u) Σ_(m≥0) (u^m/m!) (θz)_m/(θ)_m
          = e^(−u) 1F1(θz;θ;u),
```
where (a)_m is the rising factorial. The exact reveal process is not a homogeneous Poisson process in physical depth.

## First arrivals of independently sampled labels

Given (P_i), label arrivals in a rate-one Poisson process by independent draws from these weights. Distinct labels have independent thinned Poisson processes of rates P_i, so their first arrivals are precisely the desired positions. The arrival clock is independent of the discrete label partition. The [Ewens partition formula in Pitman's treatment](https://arxiv.org/pdf/math/0210396) for sampling PD(0,θ) has weights θ^k ∏(n_i−1)!/(θ)_m. Taking ratios gives conditional new-label probability θ/(θ+m) at draw m+1, constant given the entire discrete past. Thus the new-label indicators are independent, and are also independent of the arrival times. Multiplication of their generating functions proves the formula. This is a process identity, not only a one-depth count equivalence.

One can also derive the one-depth formula without discrete labels. Use unnormalized gamma jumps J_i of intensity θ e^(−y)dy/y and their total G. On conditioning G=1, the jumps have the normalized PD law; mark arrivals before depth u with probability 1−e^(−uJ_i). The joint Laplace/count transform before this conditioning is
```
E[z^N e^(−sG)] = (1+s+u)^(θz−θ) (1+s)^(−θz),
```
where N on this line counts those unnormalized marked jumps. Factor out (1+s+u)^(−θ) and expand (1−u/(1+s+u))^(−θz). Inverting termwise at G=1 and dividing by the Gamma(θ,1) density there yields the same exact series. This does not replace the normalized process by its unnormalized clock.

## Finite-radius checks and sharp large-radius constants

For the spine's θ=2 the count has
```
P(N(u)=0)=e^(−u),
E[2^(−N(u))]=(1−e^(−u))/u,
E[2^N(u)]=1+u+u²/6.
```
These follow at once by summing the series: the latter two rising-factorial ratios are 1/(m+1) and (m+2)(m+3)/6.

More generally, locally uniformly for complex z with Re(z)>0,
```
u^(−θ(z−1)) E[z^N(u)] → Γ(θ)/Γ(θz).
```
Apply the gamma ratio asymptotic to (θz)_m/(θ)_m, uniform on compact z sets. On M(u) between u/2 and 2u the power of M(u)/u converges to one in expectation by concentration; outside that range exponential Poisson tails dominate the uniform polynomial bound on the ratios, including the term m=0. The analytic factor records count fluctuations below the central-limit scale. At θ=2 the exact mean is
```
E N(u)=2[log u+γ+E_1(u)−1+(1−e^(−u))/u],
Var N(u)=2 log u+2γ+2−4ζ(2)+o(1).
```
Here E_1(u)=∫_u^∞ e^(−v)dv/v. For the mean, condition on M(u)=m, which gives 2(H_(m+1)−1); use E H_M=∫_0^1(1−e^(−uv))dv/v and E[1/(M+1)]=(1−e^(−u))/u. For the variance, the conditional Bernoulli variance subtracts 4∑_(j=2)^(m+1)1/j² from the conditional mean. The variance of that conditional mean is o(1) by Poisson concentration (use Lipschitz constant O(1/u) on [u/2,2u] and the exponential tails outside). This proves the stated finite correction.

The [archived Calkin–Wilf/Berggren replay](https://github.com/eliottcassidy2000/math/blob/2d87070a58a74fb08d06c69feb4a53ebafba83c1/05-knowledge/results/calkin_wilf_berggren_ordinal_thm4057.out) transports a named location through two exact encodings, while showing the finite reduction can change fiber counts. Here the transport is an exact thinning of a physical-time clock, and it preserves named discoveries despite the hidden repeated draws. This is complementary to [the residual extreme calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/ee21033c7aec1cda15fe2b8298acf75ba8acb0cc/research/hardy-project03-marked-spine-almost-sure-residual-extremes.md): the uncovered mass process is not determined by the count. The law is inside the marked limiting model, not a uniform estimate at finite tree height.
