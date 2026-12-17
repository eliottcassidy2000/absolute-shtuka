# The sharp hard-edge constant from the split-prime analytic germ

This extends the [fixed-field source-germ estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3a087f2b9c9761d1f28473172b98922d4a2c3ca0/research/erh-split-prime-window-logarithmic-error-from-local-analyticity.md). The radius gives an explicit endpoint price, and a positive reciprocal lattice proves it is optimal under the germ hypothesis alone. This is a paper-model result, not Lean replay or a claim of sharpness for primes.

## Bound

Let μ be a positive measure on [1,∞) whose Laplace transform plus log(z)/n extends holomorphically to |z|<R. Let ν=dt/(nt) on [1,∞). For every 0<δ<R/(2π), uniformly for b≥a→∞,

    |μ([a,b]) − (1/n)log(b/a)|
       ≤ (1/(2nδ))(1/a + 1/b) + o(1/a).

Thus at the unit threshold c=exp(n), writing b=ca+u, any fixed u>π(c+1)/R forces eventual mass >1, and any u<−π(c+1)/R forces eventual mass <1. In prime coordinates these are explicit multiplicative factors exp(u) at the upper endpoint. No assertion at equality.

## Proof

Use the classical Beurling majorant B for sign, with Fourier convention exp(−2πixξ): B has distributional bandwidth 1 and nonnegative error E=B−sgn of integral 1, bounded by O((1+|x|)^(−2)). Its reflection −B(−x) minorizes sign. See [Carneiro–Littmann–Vaaler, Gaussian Subordination](https://www.ams.org/tran/2013-365-07/S0002-9947-2013-05716-9/S0002-9947-2013-05716-9.pdf), introduction. Combine two half-sign majorants at δ(t−a) and δ(b−t) to sandwich the *closed* interval. At endpoints this still holds: by continuity B(0)≥1, and the minorant there is ≤0 after combination. The majorant and minorant S± have Fourier bandwidth δ, bounded size uniformly in a,b, and Oδ(dist(t,[a,b])^−2) decay off the interval. The signed Lebesgue errors are the sums of two translated E/2 terms (reflected for the minorant), up to a set of Lebesgue measure zero.

Choose a Schwartz K whose Fourier transform equals 1 on [−δ,δ] and is smooth supported inside the analytic frequency interval (−R/(2π),R/(2π)). Then K*(μ−ν) is Schwartz, by the same boundary-distribution argument as in the source note, and S±*K=S± (choose K even). Hence the integral of S± against μ−ν is O(a^−2), uniformly in b: inside |t|≤a/2 use the off-interval decay, outside use the bounded size of S± and rapid decay of K*(μ−ν). Interchange is justified by the O(log T) cumulative growth (positivity and the Laplace transform at 1/T), and the O(t^−2) tail of each S± and its absolute convolution with K for fixed a,b.

Each E edge at e=a,b, either orientation, contributes (1/(2nδe))+o(1/e) after integrating against dt/(nt). For t≥e/2, multiply by e and apply dominated convergence in t−e, using e/t≤2. For 1≤t<e/2 the contribution before multiplying is Oδ(log e/e²). The estimates depend only on the endpoint, giving the stated uniformity. At b=ca+u the baseline mass is 1+u/(nca)+O(a^−2); take δ up to R/(2π).

## Sharpness even among positive atomic models

Let h=2π/R and μ place mass 1/(nj) at each t=hj, j≥1; discard finitely many positions less than 1 if necessary. Its Laplace transform is −log(1−exp(−hz))/n up to a finite entire correction. The logarithmic remainder extends to the open radius-R disc and has singularities at ±iR. For large a,b the closed-window error, from harmonic-number asymptotics with A=a/h and B=b/h, is

    (h/n)[(1/2−(ceil(A)−A))/a + (1/2−{B})/b] + O(a^−2).

At b=ca+u with c=exp(n) for n a positive integer, c is irrational. Density of the rotation by c allows A just below an integer and B just above an integer along one sequence, and the opposite choices along another, approaching the boundaries arbitrarily closely. The normalized error a·(μ([a,b])−log(b/a)/n) therefore has limsup +h(1+1/c)/(2n) and liminf its negative. In particular no smaller fixed absolute offset can decide the sign from that radius alone.

## Archive transfers, not analogies mistaken for proof

- [MRB Poisson smoothing](https://github.com/eliottcassidy2000/math/blob/80e8c5c552e1ee65afd5b27468dbe305c4f82692/research/level-five-converse-gaussian-mrb-quotients.md): inspect frequency control, then ask what survives the discontinuous readout. Here the nonzero dual frequencies of a lattice obstruct better hard-edge accuracy.
- [Octadic Gilbreath fold convolution](https://github.com/eliottcassidy2000/math/blob/e033a2f6174cc8d45b4a95ab737506e970b6da21/research/gilbreath-fold-convolution-weak-uniform-singular.md): quantitative weak smoothing can coexist with a singular measure. Here the sharp model is even atomic.
- [Marked smoothing cuts](https://github.com/eliottcassidy2000/math/blob/6084f3b0f7c77b1e89286fcffa84c32f995aa89d/research/smoothing-cut-continuity-and-bott-adams-smith.md): the sharp readout is a second operator, not the smoothed observable. Here positive upper/lower envelopes recover it with a separately priced endpoint.
