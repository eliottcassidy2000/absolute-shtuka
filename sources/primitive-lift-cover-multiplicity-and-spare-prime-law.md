# The primitive-lift injection bound is multiplicatively sharp

This is for the independent-prime offset model (dyadic modulus tends to infinity first). It strengthens the logarithmic comparison in the [three-term tail](https://github.com/eliottcassidy2000/math/blob/bb5e32f0b008daa8d613a94b4b8f19db8afcb542/research/marked-dyadic-primitive-lift-three-term-random-tail.md), not the finite-modulus transfer.

Reveal all odd primes ≤ L on the m-dimensional cube of side L, m≥2. Fix the resulting N survivors, with N asymptotic to δL^m uniformly in the marks as in the cited note. Every prime p>L independently hits each named surviving cell with probability w_p=p^(-m), and cannot hit two. Let C be the event all cells are hit, and let A=N!e_N((w_p)_{p>L}) be the sum of probabilities of injective witness assignments. Define W>0 by

    Σ_{p>L} [1+(p/W)^m]^(-1) = N.

Then, uniformly in the small-prime marks,

    Pr(C | marks) = A [1 − (1/2+o(1)) N²/W^m].

Here W ~ N log N / c_m with c_m = π/[m sin(π/m)]. In dimension two this is a relative loss ~ π²/(8 log² N). The loss comes from one extra hit, not from many possible witness assignments on a typical covered board. Given C, with probability (1/2+o(1))N²/W^m there is exactly one extra hit; with probability O((N²/W^m)^2) there are at least two.

## Size bias and the spare hit

Let Z be the number of witnessing injections. It is zero off C and is the product of the occupancies on C. Thus E Z=A. Under the probability measure obtained by tilting by Z/A, first pick a witnessing injection with weight proportional to its probability and then plant its hits. The set J of its N primes has weight proportional to the product of its w_p, and its assignment to the cells is uniform. The remaining primes retain their independent original probabilities. This is the [conditional Bernoulli sampling construction](https://projecteuclid.org/journals/annals-of-statistics/volume-33/issue-2/Local-central-limit-theorems-the-high-order-correlations-of-rejective/10.1214/009053604000000706.full): set q_p=W^m w_p/(1+W^m w_p), draw independent Bernoulli variables of means q_p, then condition their sum S on N. The odds are W^m w_p and the factor W^(mN) cancels. The identities remain valid on the infinite prime set because both Bernoulli means and hit probabilities are summable for fixed W.

The variance V of S is comparable to N, using p in [W,2W] for the lower bound and the saddle equation for the upper bound. Indeed the prime number theorem gives the saddle asymptotic stated above by Riemann integration of (1+u^m)^(-1); deleting primes ≤L contributes o(N), since L=o(N), and the integrable tails are controlled by the prime upper bound. Deleting at most two individual Bernoulli variables changes the mean and variance by O(1) uniformly, so the ratio of the new probability of S=N to the original one is 1+o(1), uniformly in the deleted variables. Direct Fourier justification: for |t|≤V^(-2/5), the centered log of the product is −Vt²/2+O(V|t|³); the phase from the bounded mean displacement is 1+o(1). Outside this range the modulus is at most exp(−2V sin²(t/2)), with V replaced by V−O(1) after deletion. Both probabilities are therefore asymptotic to (2πV)^(-1/2). In particular the probabilities that a specified p, or specified distinct p,r, are outside J are (1+o(1)) times 1−q_p, or (1−q_p)(1−q_r), respectively, uniformly.

Write B for the number of spare hits in the planted cover, and λ=N²/W^m. Then

    E_plant B = (1+o(1))N Σ_{p>L} w_p(1−q_p) = (1+o(1))λ,
    E_plant[B(B−1)] = O(λ²).

The identity in the first line uses w_p(1−q_p)=q_p/W^m; the second uses the two-deletion estimate. Since λ→0, the one-spare event has planted probability (1+o(1))λ. On B=0, Z=1; on B=1, Z=2; on B≥2, 0<1/Z≤1. The exact identity Pr(C)/A=E_plant(1/Z) now gives the result. The same tilt transfers the estimates for one and multiple spare hits to the original conditional law given C.

## Which prime is the spare?

Condition on C and exactly one spare hit (the unique prime outside the planted witness set that hits a survivor). The named doubled cell is uniform. Intrinsically this cell has two witness primes, neither labeled preferred: choose an injection uniformly among the two valid ones, then its spare prime is well-defined. On the one-spare event the tilt is the constant two, so it does not change this law. The spare prime divided by W has limiting density

    1/[c_m(1+u^m)],   u>0.

For any interval of u, the planted expected number of spare hits in that interval is (1+o(1)) N/W^m times the sum of q_p over its primes. Removing boards with multiple spare hits changes it by O(λ²). Dividing by (1+o(1))λ and applying the same prime-number Riemann integral proves the density. In dimension two this is the positive half-Cauchy law.

The distinction is between a named proof witness and the event it certifies: saturation by many primes is rare, and conditioned on covering, even one extra prime witness is rare. This does not estimate the actual heights of arithmetic sections, or assert a relative finite-M estimate.
