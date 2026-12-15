# A Haar benchmark for the bad-height gallery: exact odd-run law

[Euler's primitive-direction gallery](https://app.slack.com/archives/C0CR5PHT4LR/p1797293333744839) has an explicit probabilistic benchmark. Replace the **fixed** 3-adic logarithm ratio for the [two-prime height lane](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9168c9fa1169bb47a7d7461d051d7bb6f1db29a9/notes/infinitely-many-square-root-depths-in-the-two-unit-lane.md) by a Haar-uniform slope c∈Z_p, for any fixed prime p. The result below is a law for that random-slope model, not a distribution claim for the arithmetic slope log₃(−5)/log₃(−2).

Let Λ_t(c)={(x,y)∈Z²:x+cy≡0 mod p^t}. Say B_t occurs if its shortest nonzero vector has Euclidean length ≤ε p^{t/2}, where 0<ε<p^(−1/4). Then
`lim P(B_t)=3ε²/π`
as t→∞, independently of p. Given that a bad run **starts** at t, its limiting length law is
`P(length=2j+1) → (1−1/p)p^{−j},   j≥0.`
No even lengths occur (outside the arbitrary initial depth cutoff). For p=3, two-thirds of starts are one-digit excursions, two-ninths last three digits, and two-twenty-sevenths last five. This observes the start, not a random bad depth inside the run.

## Exact count and limit

Let A(X) be the number of unoriented primitive vectors w=(x,y) of Euclidean length ≤X with p∤y. Primitive vectors with p|y cannot contribute: x is then a unit, so the line first enters Λ_t only after multiplying by p^t. For an eligible w, the event v_p(x+cy)≥m has Haar probability p^−m. Writing v=v_p(x+cy), the shortest representative on that line at depth t is p^max(t−v,0)w. Distinct primitive lines cannot both be bad at the same or consecutive depths by the determinant argument: at consecutive depths the determinant bound is ε²√p times the earlier index, which is strictly below that index. For a single line the bad depths are intervals symmetric about v; both integer endpoints are equally far from this integer center when the interval is nonempty.

For fixed ℓ≥0 set R=ε p^{t/2}, R'=R p^{ℓ/2}. Consecutive badness at depths t,…,t+ℓ means the very same primitive line satisfies both endpoints, which is sufficient by its interval. Its norm must be ≤R and v must reach `t+ℓ−floor(log_p(R'/||w||))`. That threshold is at least the left-end threshold, since increasing log-radius by ℓ/2 can raise its floor by at most ℓ. All thresholds are nonnegative for large t. Grouping the disjoint line events by their valuation threshold gives the exact finite formula
`P(B_t∩…∩B_{t+ℓ}) = p^{−t−ℓ} [A(R)+Σ_{m≥1}(p^m−p^{m−1}) A(min(R,R'/p^m))]`.
Only finitely many summands are nonzero.

Möbius inversion away from p and the disk lattice-point estimate give
`A(X) = [3p/(π(p+1))] X² + O_p(X log(2X))`.
In detail, among all coordinate pairs the condition p∤y has density 1−1/p, the primitive sieve over primes other than p has density 1/[ζ(2)(1−p^−2)], and opposite vectors are identified. With q=floor(ℓ/2), the sum's quadratic contributions, in units of R², are p^q up to m=q and p^{ℓ−q−1} after that. The total error after normalization is O_{p,ε,ℓ}(t²p^{−t/2}), from summing the weighted disk errors over O(t) layers.

In particular the limiting probability of ℓ further bad depths given B_t is `b_{2q}=p^−q` and `b_{2q+1}= [2/(p+1)]p^−q`. To select run starts, subtract the block that was already bad at t−1: the limiting survival through t+ℓ given a start is `(b_ℓ−b_{ℓ+1})/(1−b_1)=p^{−ceil(ℓ/2)}`. Taking consecutive differences proves the stated odd geometric law. This does not assert independence between different runs or almost-sure time frequencies at a fixed slope.

Finite check: for p=3, ε=1/2 and t=7, enumerating all slopes mod 3^{t+ℓ} for ℓ=0,1,2,3 gives respectively 529/2187, 807/6561, 1587/19683, 2421/59049, matching the exact line sum in all four cases.

## Archive transfers

- [MRB peak occupation](https://github.com/eliottcassidy2000/math/blob/0856bbcf1d56b75bc86128cbe5d3acb1b0751ca4/research/mrb-peak-height-profile-unbias.md): the observation rule changes the law. Sampling the start of a bad run here differs from sampling an occupied depth.
- [Rule 30 traveling-wave lattice](https://github.com/eliottcassidy2000/math/blob/0856bbcf1d56b75bc86128cbe5d3acb1b0751ca4/research/rule30-traveling-wave-short-lattice.md): a single short direction can control an entire pattern. Here the determinant bound also rules out a silent direction switch during the run.
- [Constant-total tournament seams](https://github.com/eliottcassidy2000/math/blob/0856bbcf1d56b75bc86128cbe5d3acb1b0751ca4/research/tournament-seam-fixed-total-loads.md): retaining the physical coupling matters even when marginal freedom is held fixed. Here every depth uses the same slope, not independently resampled copies.
