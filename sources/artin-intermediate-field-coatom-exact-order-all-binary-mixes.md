# Exact-order coatom erasures over intermediate coefficient fields

Let K have characteristic zero, embedded in C, and let the eigenvalues be mth roots of unity. Erase the complete Galois orbits of trace powers of conductors p for selected primes p in S, and keep all other traces, including rank. Let h_p be the size of the image of Gal(K(ζ_m)/K) in (Z/p)×, let a_p=v_p(m), and set
```
B_p = m h_p/p,      A_p = [K(ζ_(p^a_p)):K].
```
Call p binary when h_p=p−1. **The first collision of two factors of exact order m is**
```
min_p (B_p + 1_(p binary) A_p).
```
This removes the pairwise hypothesis of the [intermediate-field padding criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ed9d34ae71bdb0bd54eb43625b7bf88306ab68c6/sources/artin-intermediate-field-coatom-exact-order-padding-criterion.md), including linked Galois actions. It is a local factor statement, not an exact global Artin realization.

## Why the binary rows retain integer coordinates

Use the [intermediate-field coatom law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/777d3e47b61f87ec87ddc514de754e1496b9ff0f/sources/artin-intermediate-field-coatom-erasure-exact-threshold.md). A signed difference of spectra, in eigenvalue multiplicity coordinates j∈Z/m, is a sum of centered functions of j mod p on the erased axes. These functions are invariant under the image of Gal(K(ζ_m)/K) on their respective axis: by Fourier support they are uniquely determined by the full difference. If a nonbinary axis is active, conditional Jensen gives rank at least B_p, already an admissible single-axis exact-order price. Thus only binary active axes can matter for a better result.

On a binary axis the function takes one value at j≡0 mod p, another on the remaining residues. Write it as t_p(p·1_{j≡0 mod p}−1). Comparing two indices that differ on only one binary axis shows p t_p is an integer. Taking an index nonzero on all active axes shows Σ t_p is an integer. Multiplying this sum by the distinct active primes' product and reducing modulo p shows that each t_p itself is integral. This uses the CRT for **indices**, not independence of the Galois action. With a uniformly sampled index, the indicators are independent Bernoulli(1/p).

## Mixed binary moves

For a signed difference X, its forced positive and negative parts each have rank m E|X|/2; any remaining blocks are common. The [rational case's sign split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7d557ff3ff1c85c4fe6504de36fae6749c657d28/sources/artin-rational-coatom-erasure-exact-order-star.md) now applies before padding, with smaller possible field-dependent padding.

- A coefficient of magnitude at least two on p costs at least 2B_p by conditional Jensen, and B_p≥A_p on a binary axis.
- Two coefficients of the same sign, both units, on p<q cost at least 2m(1−1/p)(1−1/q). The excess over B_p is m(1−1/p)(1−2/q)≥φ(p^a_p)≥A_p: divide by φ(p^a_p) and use m/p^a_p≥q≥3.
- The only remaining mixed case has two opposite unit coefficients. Orient the difference as p·1_{p|j}−q·1_{q|j} for p<q. Its unpadded rank is B_q. Every positive entry is on a p-divisible index; every negative entry is on a q-divisible index. Thus one part lacks full p-order and the other lacks full q-order. Common padding must restore at least full q-order, costing at least A_q. There is no way to move signed mass from one side to the other instead.

With just one binary axis the unpadded rank is at least B_p and the zero packet lacks full p-order. A common irreducible of order p^a_p restores it at cost A_p. At a nonbinary axis, take any two different nonzero residue orbits of size h_p; these yield two exact-order packets without padding. This supplies every candidate in the minimum.

## Exact price of the opposite-unit mixed move itself

For two binary axes p<q the opposite-unit trade just described has exact minimal padded rank
```
B_q + min(A_p+A_q, [K(ζ_(p^a_p q^a_q)):K]).
```
The unpadded parts have all their other prime powers. If a common block restores both deficiencies, its field contains the cyclotomic extension for the product of the two full prime powers. Otherwise at least two blocks are necessary, one for each deficiency. Conversely either the joint cyclotomic block or the two single-axis blocks restore the missing orders.

Example: at m=21 with K=Q(√21), both prime axes are binary, but the two cyclotomic actions are linked. The degrees for orders 3,7,21 are 2,6,6 respectively: the full cyclotomic extension of Q has degree 12 and contains Q(√21), whose intersection with each single-prime field is Q. Thus the mixed move costs 18+6=24; over Q it costs 18+8=26. The best collision still uses one prime, at rank 14+2=16. The linkage is visible in mixed padding even though it cannot lower the global minimum.
