# Exact-order coatom ambiguity over intermediate fields when the cheapest packet is binary

Use the [intermediate-field coatom law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/777d3e47b61f87ec87ddc514de754e1496b9ff0f/sources/artin-intermediate-field-coatom-erasure-exact-threshold.md), with H=Gal(Q(ζ_m)/(K∩Q(ζ_m))), erased conductor primes S, and h_p the image size modulo p. Put B_p=m h_p/p. Its unrestricted optimum uses one axis. Here is the exact answer for **both factors of exact order m**, under either of the two explicit hypotheses below. Set
```
C_p = B_p                               if h_p<p−1,
C_p = B_p + min_(l | m, v_p(l)=v_p(m)) [K(ζ_l):K]   if h_p=p−1.
```
Then the exact-order threshold is min C_p. In the padding term the minimum equals ([K(\zeta_{p^{v_p(m)}}):K]): any eligible extension contains this one and the prime-power index itself is eligible. 

**Upper bound.** If h_p<p−1 there are at least two nonzero residue orbits of size h_p, and both packets have exact order m. If h_p=p−1, the two primitive packets use zero versus nonzero residues; only the zero side lacks full p-order. Add a common K-irreducible block of order (p^{v_p(m)}) to both. This does not alter the observed trace agreement.

**Lower bound.** For any nonzero axis p, convexity already forces common rank ≥B_p. That suffices if any active axis has h_p<p−1. Otherwise all active axes are binary. If there is just one, its integer coefficient along the canonical binary trade has magnitude at least one. The positive and negative parts are proportional to the two canonical packets, so one side still lacks full p-order. Any common padding restoring it must include an irreducible whose order has full p-adic exponent. Thus the rank is ≥C_p.

For multiple binary axes, the proven formula applies under either of these hypotheses: at most one erased axis is binary, or every pair of distinct binary axes contains one q with B_q≥min C_p. In the latter case that q axis alone gives the needed lower bound. Thus only pairs of binary axes both below the candidate padded threshold can pose a new problem.

This separates cyclotomic padding from CRT coupling. Mixed binary axes are precisely the possible obstruction to the displayed candidate minimum under weaker hypotheses. No conclusion about global Artin data follows.
