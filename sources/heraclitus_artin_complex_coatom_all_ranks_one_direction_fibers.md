# Exact sizes of complex coatom fibers before prime directions mix

In the complex local trace model of order dividing m, retain rank and all trace orbits except those of conductors in a nonempty set S of primes dividing m. Put P=max S and h=m/P. At every rank r, write r=hK+s with 0≤s<h. If only one orbit is erased, the largest ambiguity fiber has size

    binom(K+P−1, P−1).

For several erased conductor primes, the same formula remains exact at every rank **below the first mixed-direction threshold**
```
r < m(1/P+1/Q−2/(PQ)),
```
where Q is the second largest erased prime. This improves the simpler regime r<m/Q. If both factors must have exact order m, in the same regime the maximum is the displayed binomial **minus one when s=0**, and unchanged if s>0 (positive ranks). Thus the first coatom collision is just the first step of a composition law, not a permanent bound on the number of factors in a fiber. Above the mixed threshold no general size formula is claimed.

## A canonical remainder counts every single-direction fiber

Work with integer multiplicities c(x) of the eigenvalues ζ_m^x. In a fiber with only the P-direction allowed, two multiplicity arrays differ by a function constant on each residue class of x modulo P, with sum zero over the P classes. For each class let t_a be its minimum multiplicity and subtract t_a from all c(x) in the class. The resulting nonnegative array z has a zero in each class and is invariant under every legal change. Conversely two arrays with the same z and rank differ by exactly such a legal class function.

Every point in the fiber now comes from one choice of t_a≥0 with Σ_a t_a=(r−|z|)/h, where |z| is the sum of its multiplicities. There are precisely binom((r−|z|)/h+P−1,P−1) possibilities. The residue |z| mod h is fixed by r, so choose |z|=s to maximize it. If s>0 then h≥2 and a single spike of multiplicity s can be placed in any chosen class without removing its zero. Thus this maximum is attained.

For exact order, if s>0 put the invariant spike at a primitive exponent, making every candidate exact-order. If s=0, all maximal-composition fibers have z=0. A positive rank spectrum then has order m unless all class mass is in the class 0 modulo P; every nonzero class contains a primitive exponent. This removes exactly one candidate. Any nonzero invariant remainder has |z|≥h and hence loses at least one composition in the upper bound already. For K=0 and positive rank, the singleton exact-order example comes from the primitive spike.

## Why several missing orbits are still one-direction below the mixing threshold

As in the [first complex coatom collision proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0efc4581c5c0c0a7120d55515f06abaabab41ae8/sources/heraclitus_artin_complex_coatom_cyclotomic_collision.md), a difference array is Σ_p f_p(x mod p), where each active axis is an integer zero-sum list. By CRT, its normalized total variation is the expectation of the absolute value of this sum on independent uniform residue classes. Every nonzero zero-sum integer list majorizes the list (1,0,…,0,−1): all its decreasing proper prefix sums are at least one. Therefore it has at least as large an expectation for every convex function. Condition away any other axes by Jensen and replace two active axes p,q by these minimal lists, conditioning on one axis at a time. Half their expected absolute sum is 1/p+1/q−2/(pq), computed by the two opposite-sign cancellations. This is minimized by the two largest erased primes. Both-axis minimal lists attain the mixed threshold directly.

Below that threshold a pair of candidates thus differs on at most one prime axis. Fix a candidate within a fiber. If two others differ from it on different axes, they differ from each other on two axes, which is impossible. The entire fiber lives on one axis, so the preceding composition classification applies. Choosing the largest prime maximizes the binomial (both the number of classes and the affordable class-mass K increase). Subtracting one in the zero-remainder exact-order case does not give another axis an advantage: at positive composition degree increasing the number of classes strictly increases the count by an integer. This complements the [rational subregular star theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bec87e52ae4e66a72f1e864b8eb16ec20c959c4f/sources/artin-rational-coatom-all-suborder-multiway-thresholds.md); it is a different, complex-eigenvalue carrier.

For a single erased conductor 3 at order dividing 12, the largest fibers at ranks 4,8,12 have sizes 3,6,10; exact order removes one at each of those ranks. For all erased conductors 2 and 5 at order dividing 30, the first mixed rank is 15. The one-axis law is exact through rank 14, including a fifteen-way fiber at rank 12 from two packets distributed among the five classes. The original [local inertia-trace interface](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M43301.lean#L161-L166) defines the reports, but these are finite spectral assertions, not global Artin realizations.
