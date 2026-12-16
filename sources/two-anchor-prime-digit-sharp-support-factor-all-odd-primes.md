# Sharp support overhead at every odd principal digit

The [one-digit factor-two example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba195bbb832f04cadb2cadb37f1cb68851dbcb02/sources/two-anchor-five-adic-support-overhead-sharp-factor-two.md) gives the sharp answer at p=5. For a single affine F_p constraint system in the one-digit reserve sector, put m=(p−1)/2 and let W be the ratio of the largest to smallest log-prime weights. The general upper bound mW on support inflation is asymptotically sharp. For p≥7, the unweighted factor m can moreover be attained asymptotically by unique optima whose supports are **not inclusion-minimal**.

## Sharp factor with weights

Let A,B be positive integers, with A≥B. Split the bank into A cheap and B expensive columns, of unit cost and cost W respectively. Prescribe the affine fiber
```
x(k)=((1−k)·1_A, m k·1_B),   k∈F_p.
```
This is an affine line of the standard quotient realization: take the image of x(0) as target in the quotient by the direction of the line. At k=0 cost is A, support A; at k=1 cost is mWB, support B. All remaining k use both entire blocks, with each cheap coordinate costing at least one and every expensive coordinate nonzero. Hence A<mWB makes k=0 uniquely optimal, and as A/B approaches mW from below the bound is sharp. The upper bound follows because a centered lift uses absolute exponent at most m per supported coordinate, while every supported coordinate of the optimizer costs at least the smallest weight. The case mW=1 is tautological.

For literal prime weights use the [one-digit CRT realization by reserve primes](https://github.com/eliottcassidy2000/absolute-shtuka/blob/36b9284a49ac5e321431ef601b52c6567fe9358a/sources/two-anchor-prime-reserve-circuits-realization.md): after choosing the finite affine line, place the prescribed cheap primes in (Y,2Y) and the expensive primes in (Y^W,2Y^W) in their assigned reduced classes using the prime number theorem in progressions, as in the linked factor-two result. The normalized weights approach 1 and W; the strict cost margin survives. The achieved weight ratio tends to W rather than being required to equal it exactly.

## Sharp factor while defeating pruning to minimal supports

For p≥7 let B≥2 and A=(m−1)B−1. Use instead
```
x(k)=((1−k)·1_A, (1+(m−1)k)·1_B).
```
At k=0 all A+B=mB−1 coordinates equal one, giving that cost. At k=1 only the B coordinates remain and each costs m, so the smallest support is B (the other vanishing block produces support A≥B). At k=2 the A coordinates retain magnitude one and the B coordinates have centered magnitude two, making the cost larger. At all other k the A coordinates have magnitude at least two, and 2A>A+B since (m−2)B>1. Thus the unique optimum has full support, strictly containing smaller feasible supports, and its ratio to B tends to m. The p=5 factor-two construction supplies this version at p=5; p=3 with equal weights cannot distinguish determinant-weight length from support length.

For instance p=7 and B=2 give A=3: the optimal five-column solution costs 5, the two-column solution costs 6, and the other cancelled block leaves three columns of magnitude two. Using near-equal log-prime weights preserves these strict comparisons. This sharpens a finite one-digit model, not an unrestricted shtuka descent statement.
