# The rank function is the exact dependence law for one-dimensional residue tests

The [many-test common-quotient law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/29e7efc81d2cccdda13de92c025819c19fbed63a/research/gauss-shared-residue-many-tests-failure-phase.md) uses one shared deficit space. The [two projected reservoirs result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c0e123e91a57c846ae1ad6f27739915772cd5e78/research/euler-two-projected-reservoirs-joint-rank-law.md) shows that two distinct quotient tests can be independent despite shared physical columns. With three or more quotient tests, knowing every pair's overlap is not enough, even when all quotients have dimension one.

Let X_1,…,X_d be independent uniform columns in a finite vector space V/F_q. Fix nonzero marked linear forms ℓ_i on V, one per test. Test i fails if all d projected shared columns vanish and all b_i independent uniform private scalar columns vanish. Put r(S)=dim span{ℓ_i : i∈S}. Then
```
Pr(all tests in S fail) = q^(−d r(S)−sum_(i∈S) b_i).
```
This is immediate because a shared column is required to be in the common kernel, which has codimension r(S), with independent private conditions. By inclusion–exclusion it gives the probability of every exact failure pattern. Conversely if d>0 and the private widths are known, those probabilities recover the rank of every labeled subset exactly: the full rank function, rather than pairwise overlaps, is the needed marked invariant.

For the number F of failing tests an equivalent polynomial is
```
E[z^F] = sum_S (z−1)^|S| q^(−d r(S)−sum_(i∈S) b_i).
```
In particular, given failures on S (with no conditioning on success elsewhere), test j's failure probability is q^(−b_j) if ℓ_j is already in their span, and q^(−d−b_j) if it adds a dimension. Correlation can thus be invisible until enough named tests fail.

## First example

In F_q^3 compare the triples of forms (x,y,z) and (x,y,x+y). Both have identical marginal and pairwise failure laws with the same shared bank and private widths. For the second triple, simultaneous failure costs only two shared annihilator equations per column instead of three, so its probability is exactly q^d times larger. The forecast for the third test after the first two fail differs by the same factor. This already works over F_2.

Directly enumerated 33,156 shared banks for q=2,3,5 and d=1,2 in the two triple examples, comparing every subset's survival count. Links in the [marked-quotient atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md), [joint versus marginal observation catalog](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md), and [first-layer failure law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/50d38f0435cb480a2549a50805093cf6aa75940f/research/weil-shared-source-fixed-frame-exact-lift-volume.md) motivate keeping the named relation, not just a scalar probability. This is for one-dimensional uniform linear residue tests, not arbitrary integral Frobenius data or a global shtuka construction.
