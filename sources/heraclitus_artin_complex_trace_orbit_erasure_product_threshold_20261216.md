# Complex Frobenius factors: exact trace-erasure rank for cyclotomic boxes

The [rational prime-chain formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d89de2c39f4f663a202c66b090b0ee7ca73a10ee/sources/artin-rational-prime-chain-erasure-exact-rank.md) and [permutation boxes](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b50657ae2398579a3b23f9808ebb565d83bd423b/sources/ramanujan_artin_rectangular_and_coatom_trace_erasures.md) use divisor traces. For arbitrary complex finite-order matrices one must instead specify which **whole Galois orbits of power traces** were lost. Once this is done there is a sharp box formula without assuming rationality or permutation structure. It applies to the finite-order local trace and determinant interfaces, not to arbitrary global Artin realizations.

Let m=∏p^e be an order bound. Read the trace of A^j in a full residue system modulo m, with the rank read at 0 retained. For each prime p|m, let H_p be a nonempty subset of {0,…,e}. The erased exponents are exactly those for which the order of ζ_m^j has p-adic exponent in H_p for **every** p. Let h_p=max H_p, and s be the number of primes for which H_p is not the full interval {0,…,h_p}. Because the rank trace is retained, at least one H_p omits zero, so s≥1. The first common rank of distinct factors agreeing on the surviving traces is

    2^(s−1) ∏_p p^(e−h_p).

If an arbitrary erasure list loses only part of a Galois orbit, that part has no effect on equality testing: one surviving trace anywhere in the orbit determines whether two factors agree on all of it. In particular erasing just one actual complex-valued power trace has no effect unless its orbit is a singleton. This is a different measurement model from erasing a divisor trace of a rational factor.

## Fourier proof

Fix ζ_m primitive. Two matrices have eigenvalue multiplicities c_x,c'_x in nonnegative integers, and T(j)−T'(j)=Σ_x (c_x−c'_x) ζ_m^(jx). Thus the integer difference vector u=c−c' has Fourier support among erased exponents. For each unit a modulo m, T(aj)−T'(aj) is the Galois conjugate of T(j)−T'(j), since multiplicities are integers; zero in one position forces zero in the whole orbit. The rank condition says Σ_x u_x=0. The least common rank that realizes u is exactly ||u||₁/2, obtained from its positive and negative parts.

Use CRT on the group of eigenvalue exponents, identifying it with ∏ C_(p^e), and on its character group. Every line parallel to an axis has Fourier support in the allowed one-axis orders, since inverse-transforming over the other coordinates cannot introduce a new frequency in that axis. For one axis, every vector with allowed frequency orders p^i, i∈H_p, repeats p^(e−h_p) times a vector on C_(p^h_p). If H_p is the whole interval, one coordinate in the shorter vector suffices, and the sharp support is p^(e−h_p). Otherwise one coordinate is impossible: a nonzero spike has a nonzero Fourier value at every frequency. The sharp shorter support is two, attained by the signed difference of spikes at 0 and p^(h_p−1). Its Fourier transform vanishes exactly at the nonprimitive frequencies, so it uses only the allowed top order. An incomplete H_p necessarily has h_p≥1.

These support lower bounds multiply. Pick any nonzero line parallel to the first axis. It exhibits at least the first-axis minimum number of distinct coordinate values with nonzero slices on the remaining axes. Each slice obeys the remaining line restrictions, so induction gives the product. Taking the tensor product of the sharp one-axis examples realizes the bound with all nonzero coordinates ±1. Nonzero integer entries have absolute value at least one, so the support lower bound is also a sharp ℓ¹ bound. Taking the positive and negative parts yields the threshold.

## A single missing orbit

If the missing traces are exactly the j with gcd(j,m)=d<m, put q=m/d. The formula simplifies to rank d·2^(ω(q)−1). Compare the [rational case](https://github.com/eliottcassidy2000/absolute-shtuka/blob/47795063c976c53fce61e46df5ab733ea1b75fc6/sources/artin-one-missing-trace-rational-and-exact-order-thresholds.md), which additionally costs φ(rad(q)), and the [permutation case](https://github.com/eliottcassidy2000/absolute-shtuka/blob/010642e66d7e698227e5f914d4b75ff43496a7bd/sources/heraclitus_artin_dedekind_missing_divisor_trace_exact_rank_20261216.md), which additionally costs rad(q). At m=12,d=2 the ranks are 4, 8, 24 respectively. A complex rank-four pair uses exponent multisets {0,1,6,7} and {3,4,9,10} modulo 12; its difference is (1+X^6)(1+X)(1−X^3) on the twelfth roots, nonzero exactly at j=2,10. Both spectra have exact order 12.

The pinned original [inertia trace M43301:161–166](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M43301.lean#L161-L166) and [finite-order determinant M41335:32–43](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M41335.lean#L32-L43) are the source inputs. The box theorem is an independent finite reconstruction assertion at that interface, not a claim that the Lean source proves it or that the local spectra arise globally.

For the [multiprime rational example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ff38fd35d137db90e63c00e08a8fb99400137f89/sources/artin-multiprime-rectangular-trace-erasure-product-law.md), take m=180 and erase all trace exponents in the gcd classes 6,12,18,36. The allowed conductor-exponent sets for 2,3,5 are respectively {0,1},{0,1},{1}. Only the 5-axis is incomplete, while the 2- and 3-axes have repetitions 2 and 3. The exact complex ambiguity rank is **6**, compared with rational rank 24 and permutation rank 30.

## Exact noise budget at prime-power order

Let m=p^e, e≥1, and let rank r≥1 be trusted. Keep all named traces (one per exponent modulo m), rather than one per orbit. The minimum number of differing power traces among distinct complex local factors of rank r is
```
a = max(1, e−floor(log_p r));
distance = φ(p^a).
```
For the lower bound, let p^b be the largest conductor of a nonzero difference trace. The integer eigenvalue-multiplicity difference repeats p^(e−b) times. The rank trace vanishes on this difference, so the shorter repeated vector has sum zero and at least one positive and one negative entry. Thus r≥p^(e−b), giving b≥a. The entire cyclotomic orbit of the nonzero trace differs, so the Hamming distance is at least φ(p^b)≥φ(p^a). For attainment use the signed two-spike pattern of exact conductor p^a, repeated p^(e−a) times, and pad both factors by common trivial summands to rank r.

Consequently t independent wrong complex trace reports and u identified erasures can always be corrected exactly when 2t+u<φ(p^a). Equality already permits ambiguity, by dividing one minimum-distance pair's difference positions between the erased sites and the two sets of wrong reports. For m=27 the minimum distances are 18 at ranks 1–2, 6 at ranks 3–8, and 2 at all ranks ≥9. This prices the full named complex-trace channel, not the one-per-orbit channel or the rational-chain measurement model.
