# Complex Frobenius coatoms: first collision and the cost of mixing axes

**Proved in the finite-order local factor interface.** Let the order divide m, retain the rank, and erase the whole Galois orbit of T(m/p) for each prime p in a nonempty set S of divisors of m. Set P=max S. Over the complex numbers the first common rank of distinct factors with the same surviving traces is **m/P**. At that rank there is one collision class of **P factors**, hence binom(P,2) unordered pairs. This reverses the prime choice in the [rational result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/04d076233a79618e837f6dc05d3b1e6b94d090f3/sources/artin-rational-coatom-erasure-binary-threshold.md), which uses the smallest prime and gives one pair. It also differs from the [permutation result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b50657ae2398579a3b23f9808ebb565d83bd423b/sources/ramanujan_artin_rectangular_and_coatom_trace_erasures.md), which first collides at rank m. The [complex box law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8f65fb6e67824a5ac11b640a79f0416ed62a6c11/sources/heraclitus_artin_complex_trace_orbit_erasure_product_threshold_20261216.md) is a different shape; the coatom union is usually not a box.

## Integral additive coordinates

Write u(x) for the difference of the multiplicities of zeta_m^x, x modulo m. Fourier support is contained in the union of the character orbits of exact prime order p in S, so over C it decomposes uniquely as
```
u(x) = sum_(p in S) a_p(x mod p),    sum_(r mod p) a_p(r)=0.
```
Each a_p is **integer-valued**. Hold all other residues fixed with CRT and change only the p residue; differences of a_p are differences of integers. Thus a_p has one common fractional part with denominator dividing p, by its zero mean. The sum of these fractional parts is integral because u is integral, and the denominators have distinct prime factors. Multiply by the product of primes and reduce modulo each p to conclude all fractional parts are zero. Conversely any such integral centered functions give a valid trace difference. This is a complete lattice description, not just a real relaxation.

On a uniform x the terms are independent. The least common rank realizing a nonzero trade u is half its l1 norm, attained by its positive and negative parts. Conditioning on one active axis p yields rank at least m E|a_p|/2 ≥ m/p. Equality at m/P rules out every smaller prime, and the P-axis alone must be a single +1 and a single -1. Each of the P residue-class spectra (multiplicity one at every x of that residue) has rank m/P. On surviving nonzero traces all these spectra vanish: their geometric sums can be nonzero only at character order P. Therefore they form a single P-way collision, with no common padding possible. At m=6 and S={2,3}, these are the three opposite-eigenvalue pairs at rank 2, versus the rational pair at rank 3 and the permutation triple at rank 6.

If both spectra must have **exact** order m, the nonzero residue classes on the P-axis have that order, and the zero class does not. At P>2 the threshold stays m/P with one class of P-1 factors at that rank; at P=2 the threshold increases to m/2+1, attained by adding a common primitive m-th root to the two minimal factors.

## At least k genuinely active coatom directions

Let p_1,...,p_k be the k largest primes in S. The least rank for a trade using at least k axes is exactly
```
(m/2) E|X_1+...+X_k|,
Pr(X_i=1)=Pr(X_i=-1)=1/p_i;  Pr(X_i=0)=1-2/p_i.
```
In particular for k=2 this is **m(1/p_1+1/p_2−2/(p_1 p_2))**. Thus at m=6 mixing both axes first costs rank 3, one above the complex first collision.

Proof: every nonzero centered integer list of length p is at least as spread as the list (+1,-1,0,...,0) in convex order. For any convex test function subtract a supporting line at zero. Every entry now contributes nonnegatively, and some positive and some negative entry contribute at least the values at 1 and -1. These contributions prove the inequality. Apply it to the expected absolute value after adding the independent remaining axes, one axis at a time; first discard any extra axes by Jensen. For a fixed integer sum Y of the other sparse axes, adding such a sparse X increases E|Y+X| above E|Y| by precisely (2/p) Pr(Y=0). Hence replacing a chosen prime by a larger one cannot increase the cost, and the k largest minimize it. The sparse integer lists on those very axes realize the bound, including integrality of the resulting rank. Equivalently the distribution is given by the Laurent product of (1−2/p_i)+(z+z^-1)/p_i. This is an exact mixed-direction threshold for formal finite-order Euler factors, not a claim about global Artin realizability.
