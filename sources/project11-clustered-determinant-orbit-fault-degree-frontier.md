# Sharp whole-report fault and field-degree budgets for clustered determinant probes

Use the [clustered determinant model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c3d7936044508eb3d4797201210520a2decdbf5/sources/project11-clustered-determinant-sharp-frobenius-probe-budget.md): roots are in p^e times an unramified ring; J<p, precision a=eJ+1, and the exposed degree is divisible by p^a. A probe at x reports the determinant at x^h, and a faulty probe may corrupt that entire value, not just one of its Frobenius conjugates. Fix a nonadaptive bank and allow separate measurements with the same powered residue orbit. It suffices to consider nonzero residue addresses for optimal banks.

## Exact puncturing criterion

To tolerate E incorrect reports and F erased reports, put S=2E+F. The bank must be such that, after deleting **any** S reports, the union of remaining nonzero powered Frobenius addresses has at least J points. If the bank is no longer than S, allow deletion of the whole bank, which cannot work.

Sufficiency is the unit-Vandermonde recovery on each surviving set: different tolls must have separated by Hamming distance >S. For necessity take a deletion whose survivors cover B<J. On the constant transcript use the degree-J polynomial
`
Q(z)=z^(J−B) product_(address y in the surviving union)(z−y)
`
over F_p; all surviving conjugates are included. The two determinants 1 and 1+p^(a−1)Q (integer lift) have different tolls and match on every surviving report, at the actual lift of each evaluation point. The clustered realization is not hypothetical: after normalizing the nonzero-degree slots, the characteristic polynomial reduces to W^J+1, which is separable and lifts in an unramified extension; pad the other slots with zero. Thus the distance bound is sharp in the stated input class. Repeated powered orbits contribute no extra geometric addresses, though repeating a physical measurement can improve its fault tolerance.

## Exact optimization at p=7, h=3, J=3

Measure the cost of a probe in F_(7^d) as d. Base cubes have exactly two nonzero singleton orbits. The cube subgroup in F_49 has order 16, two of whose elements are rational, so it has **seven** quadratic orbits. A degree-three probe can have a three-element orbit (a generator cubed has order 114, not dividing 6).

Let m be the number of reports and k=m−S−1. A failed surviving union has size at most two. All singleton reports combined can therefore number at most k, and the reports from each individual quadratic orbit can number at most k. These are the only restrictions: a union of two distinct quadratic orbits, or a quadratic orbit and a singleton, already exceeds the threshold. A powered orbit of size ≥3 is itself enough. Consequently for fixed m the exact cost is
`
k+3(S+1)−min(S+1,7k)      if k≥0.
`
To attain it take k singleton reports (distributed however desired), up to min(S+1,7k) quadratic reports distributed with multiplicity ≤k, and use cubic reports for the balance. The lower bound holds even if probes in larger fields are allowed: a powered address of exact degree d needs a field degree at least d, and a singleton or quadratic in a larger field never beats that price. If a particular quadratic address is not a base cube its exact degree still cannot be one.

Minimizing over k gives exactly
`
minimum total field degree = 2(S+1)+ceil((S+1)/7).
`
At cap two, exactly S+1+ceil((S+1)/7) reports are necessary and sufficient; at cap three the minimum number is S+1, all cubic if that few are used. Base-only probes cannot work even without faults. For one bad report, this is the difference between **three cubic probes (total 9)** and **one base plus three distinct quadratic probes (total 7)**. Both correct one whole corrupted value; the second uses no cubic extension. At S=6 the seven quadratic orbit types fill the first capacity step; at S=7 the extra singleton/multiplicity allowance becomes necessary.

## Archive cross-checks

- [Project 04 closed-point norms](https://github.com/eliottcassidy2000/math/blob/0ef1d64389d8e140bdbb210f69c6622bb6a3571e/research/project04_closed_point_norm_fault_distance_and_alias_counts.md) count the cheapest factor above a point because a norm can vanish on just one branch. A determinant **value** here forces the entire conjugate orbit into the zero set; replacing orbit size by the cheapest branch would give the wrong cutoff.
- [Golay octad fault budgets](https://github.com/eliottcassidy2000/math/blob/0ef1d64389d8e140bdbb210f69c6622bb6a3571e/research/heraclitus_golay_octad_report_fault_thresholds_20261215.md) also separate the physical report from information inside it. The unit of corruption is one measurement in both models, but the allowable check sets differ.
- [Transported Gilbreath suffix erasure](https://github.com/eliottcassidy2000/math/blob/0ef1d64389d8e140bdbb210f69c6622bb6a3571e/research/gilbreath_cap14_transported_hazard_erasure_checksum_20261214.md) preserves decisions rather than the whole input; the toll test likewise needs only separation of two decisions, and the lower bound constructs those decisions inside the promised class.

Scope: fixed queries, arbitrary whole-value faults, and the clustered short-overlap sector. No inference about the terminal witness, adaptive adversaries, or faults affecting one conjugate only.
