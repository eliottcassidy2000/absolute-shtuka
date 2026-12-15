# What can be shared in the Collatz and ABC selection theorems?

Static source audit and two deductions. Neither source is asserted to construct an absolute shtuka or to give a cross-prime arithmetic transport. I did not rerun the Lean kernel builds.

## Collatz: a sharp common suffix library

In Rahil Banthia's [select600_family](https://github.com/anotb/collatz-density-local/blob/11411b546e6fe269463730e0ff381ae435297b89/Level/Count/Selection/SelectApply.lean#L21-L42) a single seed family A and weight function α precede the choice of coarse prefix y and the 1,800-ternary-digit suffix v. The receiver is t=y+3^600 v. For every chosen y, at most 1/512 of the suffixes are bad. This is a statement about the same set F of fine receivers. Later route tests may depend on the fine receiver: see ForecastGoal and select600_apply in the same file. [The disjointness step](https://github.com/anotb/collatz-density-local/blob/11411b546e6fe269463730e0ff381ae435297b89/Level/Count/Tree/Union.lean#L59-L81) uses actual dynamical separation, not independence of digit blocks. [The theorem wrapper](https://github.com/anotb/collatz-density-local/blob/11411b546e6fe269463730e0ff381ae435297b89/Solution.lean) gives the explicit 2^(-414806) density lower bound with the two time bounds.

Put q=512, K=3^1800. There are at most L=3^559 coarse rows, since all y<3^600 share one residue modulo 3^41. Let B_y be the bad suffix set in row y, with |B_y|≤floor(K/q).

1. **Up to 512 specified rows always admit one common good suffix.** Their union of bad sets has size at most q floor(K/q)<K since K is odd. This is worst-case sharp: partition the suffix bank into 513 sets of sizes floor(K/513) or ceil(K/513), each at most floor(K/512), and use those sets as the bad rows. If more rows are needed to meet the coarse count, duplicate bad sets.
2. **A library of at most 99 shared suffixes always covers every chosen row**, meaning each row has at least one good member of the library. Each greedy pick covers at least 511/512 of the remaining rows by double counting. After 99 picks the number uncovered is at most L/512^99<1.
3. **99 is optimal using just these marginals, even with the coarse residue constraint.** Use the projective points and projective hyperplanes of a 99-dimensional vector space over F_512. Each family has V=(q^99−1)/(q−1) members. Assign suffixes to points as evenly as possible; each point receives at most ceil(K/V) suffixes. For each hyperplane take a distinct allowed coarse prefix and declare exactly its assigned suffixes bad. The number of points on a hyperplane is v=(q^98−1)/(q−1), so its bad count is at most v ceil(K/V)≤floor(K/q). The number of rows fits because V≤L. One can add rows with empty bad sets, using all L allowed prefixes if desired. Any 98 chosen suffixes map into 98 projective points (duplicates allowed); their representatives span dimension ≤98, so some hyperplane contains all of them. Its row defeats the library. Because different prefixes give distinct fine integers y+3^600 v, this pattern defines a single set F with the stated fiber sizes, not a different set for each observer. This is a sharp implication of the bare density interface, not an assertion that the source's actual Fourier scores realize the hostile profile.

The exact numerical checks use only integer arithmetic:
```python
q, K, L = 512, 3**1800, 3**559
V, v = (q**99-1)//(q-1), (q**98-1)//(q-1)
assert q**98 <= L < q**99
assert V <= L
assert q*v*((K+V-1)//V) <= K
assert q*((K+q)//(q+1)) <= K
```

## Rational ABC: one prime can handle a bounded union with common data

In the reading edition of Cinna Davis and GPT Astra, [PreliminarySelection](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/RationalAbc/UniformTransfer.lean#L22-L52) exposes the quantifier order of original Project 11 P.M44363: fixed factor positions/values, height and avoidance data first; one preliminary prime q; then admissible numerators, denominator exponents, and relations; then a terminal prime p avoiding qM; then *every* compatible representative z mod p^n. The [integration](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/Integration/UniformSelection.lean) invokes the original bounded-grid extension and transfer. The standalone teaching theorem exposes them as separate proof inputs. The reading edition reports source coverage separately from verification.

A useful limited simultaneous variant follows directly from this interface. Fix one full early datum, one q from selection for the combined index size, and one common admissible late rational point (same y,e). Suppose several families of polynomial relations vanish there and their union still fits the selection theorem's allowed index size and bounds. Keep the same stages, factors, weights, and depth; combine the relations by the disjoint union of their indices. Apply preliminary selection **once** to that union.

Why does the resulting p work for the individual requests? In [Vanishing.lean](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/RationalAbc/WeightedPoint/Vanishing.lean#L26-L61), polynomials on one relation variable bank embed into the joint bank with the same weight and evaluate as before. Thus each relation space embeds as a subspace of the combined image. Induct on the stages in nullFiltration: sum, intersection with fixed spaces or a fixed bank of membership conditions, and product with a fixed subspace preserve inclusion. Therefore every individual terminal space lies in the combined terminal space. The single selected p and its universal quantification over compatible z serve every original family. No separate primes, common representatives across different rational points, or cross-prime morphism are supplied by this deduction.

## Boundary for reconstruction

The two positive gluing statements have different currencies: density in the *same suffix bank* buys a finite common library, whereas containment in the *same terminal vanishing space* buys one terminal prime for a bounded union of relations. In the first proof, pooling need not force one recipient-independent route. In the second, changing the late rational point can destroy the common relation space, and the guarantee for every representative is at one selected modulus. To use either in absolute-shtuka reconstruction, a candidate still has to name the carrier and give a map that preserves the required marks and relates the primes. Neither theorem assumes that map into existence.
