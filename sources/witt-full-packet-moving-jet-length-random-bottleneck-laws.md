# Random Hermite bottlenecks: Poisson versus permutation fixed points

The [m-anchor control theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/6be46df014121a74c4ee8cb2f101dbd665915a77/abstract-concepts/witt-full-packet-place-top-hermite-bottlenecks.md) extends the [two-jet random law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f283f72539cb80e4a118b77c793e3b7f3c2b20e/sources/witt-full-packet-random-linear-loss-sharp-counts.md). Here jet length can grow all the way to p−1. In particular the typical number of centers saving a digit is **not always Poisson**.

Take independent Haar lifts of the complete residue packet at an odd prime p, with equal jet length 2≤m<p. Set L=p−m. The top reciprocal coefficient divided by p, reduced modulo p, is the evaluation of a degree-L polynomial with fixed nonzero leading coefficient, by the m-anchor proof. After scaling the leading coefficient to one this is a **uniform monic degree-L polynomial** over F_p: at any L nonanchor labels its values are independent uniform, and those values determine all L lower coefficients. Thus the number Z of top columns losing at least one digit less than the worst is exactly the number of distinct field roots of this random polynomial.

For a fixed desired support S of k worst-loss centers (so the saved centers are exactly its complement), k≥m, the number of polynomials is
```
Σ_(j=0)^(k−m)  (−1)^j binom(k,j) p^(k−m−j).
```
Factor off the p−k required distinct roots; the remaining monic factor has degree k−m and must avoid all k positions in S. Apply inclusion–exclusion. In particular any of the binom(p,m) minimum-bottleneck patterns has probability p^(−L). Conditional on the entire first layer, choose m anchors from the worst-loss centers. The subsequent digits at all saved centers are independent Haar digits in p² Z_p by the anchored lifting bijection, just as in the two-jet proof.

## Two limiting regimes

The exact factorial moments are E[(Z)_r]=(p)_r/p^r for r≤L and zero for r>L. Indeed any r≤L given roots are imposed by independent linear conditions, and a degree-L polynomial cannot have L+1 distinct roots.

* If L→∞, Z converges to Poisson(1), even when m grows with p.
* If L is fixed as p→∞, Z converges instead to the number of fixed points of a uniform permutation of L letters. That finite law has factorial moments 1 through order L and zero afterward, hence it is uniquely determined by the same limiting moments. At m=p−1, exactly one center is saved, not a Poisson number. At m=p−2, the limits of the counts 0 and 2 are 1/2 each (one root remains a possibility at finite p through a double root).

A quantitative version follows by comparing with Binomial(p,1/p). For j≤L the exact-r-root inclusion–exclusion on prescribed roots agrees through order L. The first omitted term bounds the probability discrepancy by 1/(j!(L+1−j)!), using the two adjacent Bonferroni inequalities. The binomial tail above L is at most 1/(L+1)! by its factorial moment. Summing gives total variation at most 2^(L+1)/(L+1)! from the binomial law; the binomial-to-Poisson error is at most 1/p by the independent Bernoulli/Poisson coupling. These bounds are useful when L grows and show where that approximation ceases to resolve the discrete fixed-point regime.

This is a law for the named top reciprocal columns. It does not identify the full Smith profile or any comparison between arithmetic primes.
