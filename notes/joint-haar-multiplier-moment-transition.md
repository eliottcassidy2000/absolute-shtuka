# A moment transition for the common Haar multiplier

Fix a nonempty finite set S of primes, independent Haar slopes c_p∈Z_p, and depths t_p. Set D=∏p^t_p and consider the joint integer lattice x+c_p y≡0 mod p^t_p for every p. On the event that its shortest nonzero length is at most ε√D for fixed 0<ε<1, there is exactly one primitive unoriented short line: two independent short vectors would have determinant smaller than D, though the determinant is a multiple of D. For a primitive generator w=(x,y) of that line, the actual shortest lattice vector is Mw, where
```
m_p=max(0,t_p−v_p(x+c_p y)),     M=∏p^m_p .
```
The [primitive multiplier law](https://github.com/eliottcassidy2000/math/blob/b418f92dfe4e5786e0517872d3efe28f5ad3c0d6/research/heraclitus_joint_haar_primitive_multiplier_law_20261215.md) gives the joint limiting deficit distribution and the divergent first moment. Mean raw height alone does not describe the large multipliers.

**Theorem.** As every t_p tends to infinity, without a comparability assumption, for each fixed real s>1 the moment conditional on shortness satisfies
```
E[M^s | short] ≍ D^((s−1)/2) · [∏(1+t_p)] / [max_p(1+t_p)].
```
The estimate also holds after conditioning on any fixed finite tuple of slope digits. Its constants may depend on that tuple, S, ε and s. For 0≤s<1 the same conditional moment converges to the product of explicit finite factors
```
∏ { p/(p+1) + [(p−1)/(p+1)] · p^(s−1)/(1−p^(s−1)) }.
```
At s=1 the order is instead ∏t_p, with the leading constant given by the first-moment law. For example at two primes with depths T and T², the second moment is of order T√D, not T³√D. This is an ensemble law, not an almost-sure empirical moment or a bound for any of the fixed arithmetic slopes.

## Upper bound

Let m be a candidate vector of deficits with product M. A relevant primitive vector has length at most R=ε√D/M, so M≤ε√D. For a fixed primitive vector and one place the probability of the requested deficit is at most p^(m_p−t_p). When y is a unit this follows by Haar uniformity of x+c_py; when y is not a unit, x is a unit and the only possible deficit is t_p. Independence gives at most M/D. The disk has O(R²) possible nonzero primitive lines when R≥1. Thus the probability associated to one m is O(1/M). Conditioning on fixed digits increases this upper bound by at most a fixed constant, and the shortness probability remains bounded below by the joint limiting shortness law.

For s>1 sum O(M^(s−1)) over the allowed deficit vectors. Choose a coordinate j of maximum depth. Fix all other deficits: in the j coordinate the sum is a geometric series with a largest term at most (ε√D)^(s−1), regardless of the available upper endpoint. The number of other deficit vectors is ∏(1+t_p)/(1+t_j), as desired. For s<1 the bound O(M^(s−1)) is summable on the infinite coordinate grid. Dominated convergence with the limiting independent deficits in the primitive multiplier law gives the displayed product.

## Lower bound

If the digits are prescribed, fix one primitive generator w=(x,1) such that x+c_p≡0 at each of those prescribed depths by CRT; otherwise take w=(0,1). Let H=||w||, and set B=log(ε√D/H). Choose j now to maximize t_j log j, which differs from a maximum-depth choice only by fixed factors. For each p≠j take integer m_p in a small fixed relative window about t_p/2, of half-width t_p/(8|S|). Put
```
m_j = floor((B−∑_{p≠j}m_p log p)/log j).
```
For large depths m_j lies in the interior middle half of its range: the cumulative variation of the other coordinates is at most t_j log j/8, and B differs from the half-total by a fixed constant. There are ≫∏_{p≠j}(1+t_p) such deficit vectors; each has M between ε√D/(jH) and ε√D/H. All coordinates are interior and t_p−m_p eventually exceeds every prescribed digit depth.

The exact probability for **this same w** to have a specified interior deficit vector is ∏(1−1/p)M/D before conditioning, and is multiplied by a fixed factor after conditioning on valid prescribed digits. The events for distinct m are disjoint, each supplies a short vector, and determinant uniqueness ensures its short line is w. Weighting each event by M^s gives ≫D^((s−1)/2) times the number of choices. The deficit shell therefore contributes the high moments; the bulk of the deficit box contributes the critical first moment. No independence between different lines was used.

This distinction is a small control for any reconstruction that retains only typical local multipliers: weak convergence of all finite marginals can coexist with divergent costs concentrated near a *joint* product boundary.
