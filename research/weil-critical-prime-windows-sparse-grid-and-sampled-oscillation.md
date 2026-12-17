# Critical split-prime windows on sparse grids

The [perfect-square GRH test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7579f937e0ef704d845a1797c6ce12b7def50ca8/research/erh-split-prime-critical-window-one-sided-grh-perfect-squares.md) uses integer counting to fill the gaps between samples. Counting actual primes gives a sparser GRH test and, on the square grid, preserves unbounded oscillations at their smaller normalization. The two statements use different gap budgets.

Let Q be any set of rational primes, λ>1 fixed, and D(x)=sum_{x<p<=x^λ, p∈Q}1/p − δ log λ. For a strictly increasing unbounded grid x_j, the following hold.

1. If Q consists of completely split primes of a fixed finite Galois field of degree n and δ=1/n, Dedekind GRH is equivalent to D(x_j)>=−C log(x_j)/sqrt(x_j) eventually on **any** grid with x_(j+1)−x_j=O(sqrt(x_j) log² x_j). For example, integer samples floor(j² log⁴ j) work.
2. Over Q=the rational prime set, unconditionally, sqrt(x_j) log(x_j) D(x_j) is unbounded in both directions on **any** grid with gaps O(sqrt(x_j)). In particular this holds at perfect squares and at λ=e, the unit-mass endpoint.

## Verified endpoint interpolation

Use Montgomery–Vaughan [The large sieve, eq. (1.12)](https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf), π(Y+H)−π(Y) ≤ 2H/log H for H>1. For k=0 or 2, if y∈[x,x+C sqrt(x) log^k x], the reciprocal mass between x and y is O(log^(k−1) x/sqrt(x)), uniformly in the prime subset. Apply the bound using the *enlarged* interval of length C' sqrt(x) log^k x, so very short actual gaps need no special assumption. Each term is at most 1/x. At the other endpoint, the mean value theorem gives y^λ−x^λ=O_λ(x^(λ−1/2) log^k x); use the enlarged length of that order and terms at most x^−λ. Since λ>1, its length logarithm is again comparable to log x. Subtracting the two edge increments gives
```
D(y)−D(x) = O_λ(log^(k−1) x / sqrt(x)).
```
The constants also depend on the grid gap constant. For k=2 the sample lower bound transfers to all real x with a changed constant. The proved all-real criterion in the linked GRH argument now applies; its forward implication already gives every sample bound. No prime-gap upper bound or unsplit-prime density estimate was used.

## Unbounded rational oscillation survives dilation and sampling

For all primes, let M(x)=sum_{p<=x}1/p − log log x − B, with B the Mertens constant. Then M(x)→0 and D(x)=M(x^λ)−M(x). [Lay, Theorem 1, i=2](https://arxiv.org/pdf/1505.03589) gives unbounded positive and negative values of sqrt(x) log(x) M(x) unconditionally. Put f(x)=1/(sqrt(x) log x). Dilation telescopes, and
```
−M(x) = sum_{j>=0} D(x^(λ^j)),    sum_{j>=0} f(x^(λ^j)) = (1+o(1))f(x).
```
The first sum converges by Mertens. In the second, the j-th ratio is λ^(−j) x^(−(λ^j−1)/2), bounded by x^(−j(λ−1)/2) for j≥1. Thus an eventual lower bound D(x)>=−C f(x) on all real x would give an eventual upper bound M(x)<=C(1+o(1))f(x), contradicting Lay. The upper-bound contradiction uses the negative oscillation in exactly the same way. This upgrades the [real-endpoint sign-only transfer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0bcca4ee41a5313dce00d5ffe189bffef19922cd/research/heraclitus-erh-critical-rational-window-oscillation.md) to both unbounded normalized signs.

Finally take the left grid neighbor of any real x. The k=0 interpolation error is O(f(x)), and the two normalizers have ratio tending to one. Therefore a bound on either normalized side along the grid would extend to that side on all reals, which has just been ruled out. No smallness hypothesis is needed for M(x^λ) compared directly to M(x), so the proof does not silently assume RH.

The two exact checks are the short-interval exponent at each endpoint and the geometric dilation tail; integer-counting alone loses the logarithm needed for the oscillation conclusion. As in the atlas [coherent junction seams](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/tight-junction-skeleton-and-seam-prices.md) the endpoints require separate estimates; the [envelope-tail criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/delayed-congruence-envelope-collapse.md) suggests budgeting discarded tails after exact finite transfer; the [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) distinction here is between the coarse GRH error and the finer observable oscillation scale. This is a fixed-field sampling criterion, not a proof of Dedekind GRH, a uniform discriminant bound, or a Lean replay.
