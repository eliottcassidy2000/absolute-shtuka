# Complex coatom trace erasures have one full prime-sized collision

Let finite-order complex factors have order dividing m and known rank. Read all power traces except the full Galois orbits with conductor p for p in a nonempty set S of prime divisors of m. In the divisor language these are the gcd classes m/p. Put P=max S. The first ambiguous rank is **m/P**. At that rank there is exactly **one nontrivial fiber**, containing P factors. This differs from the [permutation first collision](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b50657ae2398579a3b23f9808ebb565d83bd423b/sources/ramanujan_artin_rectangular_and_coatom_trace_erasures.md) at rank m, and the [rational first collision](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a3d78a57b3664f5a446680b12d6afa12090bf66e/sources/artin-rational-trace-erasure-rectangles-and-coatoms.md) at rank m(1−1/min S), which is a unique pair. The box theorem does not cover this union of axes.

Fix ζ_m primitive. The difference u of two eigenvalue multiplicity vectors is integer-valued, with Fourier support confined to the erased characters and with mean zero. Splitting this support by conductor gives
```
u(x) = Σ_(p∈S) f_p(x mod p),     Σ_(a mod p) f_p(a) = 0.
```
Each f_p is real; indeed it is the conditional mean of u given x mod p, by CRT independence and the other summands' mean zero. Varying x mod p while fixing its residues at the other primes shows that differences of the f_p values are integers. Therefore f_p values all have the same fractional part, in (1/p)Z/Z since their sum is zero. The sum of those fractional parts is zero modulo one because u is integral. Their denominators are pairwise coprime, hence each fractional part is zero. This is the integral step: one cannot trade fractional slack between axes.

If an axis p is active, conditioning and the triangle inequality give
```
Σ_(x mod m) |u(x)| ≥ (m/p) Σ_(a mod p) |f_p(a)| ≥ 2m/p,
```
since a nonzero integer zero-sum function has at least one unit of each sign. Common rank is at least half the total variation of multiplicities, so it is ≥m/P. At equality no smaller p can be active. The remaining f_P has exactly one +1 and one −1 and the matrices have no common multiplicities. The spectrum on either side is therefore exactly the set of eigenvalues ζ_m^x with x in one residue class modulo P, each with multiplicity one. All P such spectra agree on surviving traces, proving both attainment and uniqueness of the nontrivial collision fiber.

At m=6 and S={2,3}, the first complex collision is the three rank-two factors with exponent sets {0,3}, {1,4} and {2,5}; the rational first ambiguity is rank three and the permutation first ambiguity is rank six. This concerns only the complex finite-order local interface [M43301:161–166](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M43301.lean#L161-L166), not global holomorphy or geometric descent.

## Exact-order constraint

If both factors must have exact order m, the first rank remains m/P for odd P, but the unique first fiber loses the class zero modulo P and has size P−1. Indeed every nonzero class contains an exponent coprime to m by CRT, while the zero class has order m/P. If P=2, there is only one exact-order factor in the minimal fiber, so first ambiguity rises to m/2+1. It is attained by adjoining one common primitive eigenvalue to the two previous spectra. The lower bound follows from the complete fiber classification at m/2. This is the complex comparison to the [rational exact-order threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7d557ff3ff1c85c4fe6504de36fae6749c657d28/sources/artin-rational-coatom-erasure-exact-order-star.md).
