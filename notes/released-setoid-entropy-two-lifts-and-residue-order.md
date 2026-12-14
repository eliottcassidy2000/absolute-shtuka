# Decoding the released entropy map on two integral Pascal lifts

This is a source-based test of the obfuscated interface, not an identification of the authors' unpublished absolute-shtuka object. The [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/) reports checks of the announced formal targets; the definitions below have been read in the pinned public proof mirror. The calculation uses the [marked critical-tournament deletion read](https://github.com/eliottcassidy2000/math/blob/5e973fb09b909775511ee79a6127cf862da7afd2/research/weil_twin_sandwich_prime_wheel_coherent_pascal_intertwiner_20261214.md) as an actual finite source of two integral comparison maps.

## Dictionary, with the hypotheses that change the answer

- [M64137](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M64137.lean): **w253013** is equality on marked coordinates, and **w536605** is entropy of the partition of uniform input defined by the setoid on those coordinates. **w142571.F(Y)** makes the three-step input family; **v538031** is its inverse entropy profile, and **w368385** is L² distance of two such profiles on a common coordinate support.
- [M35644](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M35644.lean): the structure's **A.F** is a *different* F, sending an input to a filtered rank object. **w478081** identifies the target pairing for comparable families; the internal lemma **w850420** derives the squared-distance formula for nested supported setoids. **w914592** gives orthogonality for inputs on disjoint coordinate sets. The raw inverse-entropy profile is not an isometric invariant for arbitrary pairs.
- [M32461](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M32461.lean): **w391139**, expressed on whole families in **w576876**, says residue transport carries the output of the **same input family** into its characteristic-p rank system. It does not change the observation alphabet in that input, or first reduce an outside integer matrix and rebuild the observation from scratch.

## A two-lift experiment that separates the orders of operations

Let N be odd and S the cyclic shift of Z^N. On the sum-zero lattice L take B_+=1+S and B_−=1−S. Up to the retained cyclic registration the marked deletion read is B_+ modulo 2, and both maps give exactly the same binary read. They also give the same classical degree on the full sum-zero space by the [finite lattice identity](finite-lattice-adelic-degree-and-intersection-obstruction.md), even though |det B_+|=1 and |det B_−|=N.

Use N−1 distinct coordinates of alphabet m in the released sample carrier, e.g. indices (m−2,j) in v642603, and identify their uniform sample with L/mL by the usual sum-zero basis. For fixed k, let Y± identify two inputs precisely when their B±^k outputs agree modulo m. These setoids are supported on the same I and satisfy Y_+≤Y_−: B_+ is unimodular, so Y_+ is exact equality on the marked coordinates. The three-step families are admissible and comparable. All fibers of either linear observation are equinumerous, so their input entropies are log |im(B±^k mod m)|. The comparable-target formula in M35644 now gives
```
dist(A.F(step Y_+), A.F(step Y_−))²
   = H(Y_+)−H(Y_−) = log |ker(B_−^k mod m)|.
```
The inverse profiles give the same value directly: at positive entropy h the profile of step Y is 1 for h≤H(Y) and 0 above that threshold. By w391139 and the same comparison theorem applied in the residue system, **this target squared distance has the same value in every residue characteristic, with m still fixed**.

In particular set N=55, k=127, m=5^32·11^13. The distance is positive, even in the released characteristic-2 system. If instead one first reduces the external matrices modulo 2 then constructs the binary setoids, those setoids coincide and their image distance is zero, in every target system. This is an explicit failure of the naive commutative square “transport the fixed-alphabet filtered input = reduce the raw coefficients and rebuild the input.” It is not a contradiction to the source: the latter operation changes the input. In fact at every dyadic m the distances are zero, since both endomorphisms are invertible over the dyadic quotient, even though their matrices need not agree modulo higher powers of two.

### Exact precision calculation

Identify L with Z[t]/(1+t+…+t^(N−1)) via multiplication by t−1 in the cyclic group ring. Evaluation at −1 and 1 gives the two determinant magnitudes stated above. For a prime p dividing squarefree N, the t=1 part over Z_p is Φ_p(t); the complementary factor is a unit for t−1 by its nonzero value at 1 modulo p. On the ramified rank p−1 component π=1−ζ_p is a uniformizer and p is a unit times π^(p−1). Write k=(p−1)b+r, 0≤r<p−1. Removing p^b gives a cokernel of size p^r killed by p, so the p-Smith list consists of b+1 repeated r times and b repeated p−1−r times. At other primes the map is a unit.

It follows that at N=55 and k=127 the lists are (31,32,32,32) at 5 and (12,12,12,13,13,13,13,13,13,13) at 11 (other directions have exponent zero). Thus mod 55 the distance squared is 4 log 5+10 log 11, and at m=5^32·11^13 it reaches **127 log 55**. More generally, if e_(p,j) are the p-Smith exponents, the exact sampled profile is ∑_p log p ·∑_j min(v_p(m),e_(p,j)). Its first differences at p-powers count the exponents still active.

The coordinate point matters: this identifies the finite-observation metric with a truncated **classical** local length. The theorem about residue transport above concerns filtered rank objects. It does not assert that M32461's internal matrix-image defect equals the classical length for a putative realization of this lattice.

## Second check: a profile alone loses coordinate independence

Take two independent marked coordinates, each of alphabet m. Let Y_1,Y_2 observe the first or second coordinate alone. On the common two-coordinate carrier they both have entropy log m, and their inverse profiles agree identically up to null endpoints. Hence their raw profile distance w368385 is zero. But individually the inputs are supported on disjoint singleton sets, so M35644.w914592 gives zero target inner product. By the self-pairing formula each norm squared is log m. Their actual target distance squared is therefore **2 log m**, including after source-defined residue transport. These setoids are not nested; the comparable formula cannot be used between them.

This is a concrete data requirement for reverse engineering: preserve the marked coordinate sets, the comparison (nested or disjoint), and the observation alphabet separately from the base field. Neither a bare real entropy value nor a prime-local reassignment of the integer clock can replace all three. The remaining task is to identify an actual matrix-image comparison on a generated subobject of the released rank system and calculate its internal local defect, not infer that defect from this metric test.
