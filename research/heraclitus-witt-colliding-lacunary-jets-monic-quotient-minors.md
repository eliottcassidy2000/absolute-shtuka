# Colliding sparse Hasse reads: factor the minors by a monic quotient

[Gauss’s point-only residue trie](https://github.com/eliottcassidy2000/absolute-shtuka/blob/690998b6798544f80516356c9cbbc54b273f002f/research/gauss-colliding-witt-point-reads-vandermonde-trie.md) handles arbitrarily colliding point values. [Euler’s midpoint example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/973e19b1d853a6d514771419d7d3ae5d4bd4166a/research/euler-sparse-jet-extra-minor-collisions.md) shows why an unaugmented residue tree cannot handle even a single sparse derivative. Here is a factorization for **any finite selection of point reads and arbitrary lacunary Hasse reads**, including several sparse orders at the same anchor. It gives an exact target algorithm, not a claimed tree-greedy algorithm for the extra jet marks.

Work over a DVR with valuation v and uniformizer π, on integral polynomials of degree <n. For any selected row set, let S be its point rows and J its higher-jet rows. Repeated point rows in the same selected subset make its exterior product zero. Otherwise write s=|S|,

```
Q_S(X)=∏_(x in S)(X−x),
V_S = Σ_(x<x' in S) v(x'−x).
```

For a jet row (a,j) and 0≤t<n−s, form the compressed entry
`B[(a,j),t] = D^[j](Q_S(X) X^t)(a)`.
Let content mean the minimum valuation of maximal row minors, or infinity if there are no nonzero ones. Then

```
content(all selected rows) = V_S + content(B).
```

If all selected higher jets share a single anchor a, use the quotient columns Q_S(X)(X−a)^t instead; B then has entries q_(j−t), where q_v is the coefficient of T^v in Q_S(a+T), with q_v=0 for v<0. This is a small Toeplitz-minor problem. One isolated jet reduces to the minimum valuation of a short interval of Taylor coefficients. Two adjacent jet orders j,j+1 with two quotient columns give q_j²−q_(j−1)q_(j+1), so even equal entrywise valuations can hide a new cancellation.

**Proof.** Replace the standard polynomial basis by (1,X,ldots,X^{s-1}), followed by the monic quotient columns. This upper-triangular change is unimodular over O, so preserves the ideal of row minors. The point block is the s-by-s Vandermonde on the first columns and zero on all quotient columns. Every nonzero row minor must retain all s of those first columns. Its determinant is therefore the point Vandermonde times the corresponding B minor. This also proves the result if jet orders are missing or anchors collide: no derivative-row prefix assumption was used.

## Recovering a point with arbitrary mixed read depths

Given read rows with depths k_i, let α be the minimum of row-minor content minus Σk_i over selected row subsets of size ≤n. Let β be the same minimum with the target row included but unweighted, allowing at most n−1 other rows. Then the exact forced precision is **β−α**. These are the two lattice-index expansions in [Gauss’s point proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/690998b6798544f80516356c9cbbc54b273f002f/research/gauss-colliding-witt-point-reads-vandermonde-trie.md), now with the quotient formula supplying each mixed row content. For a direct dual description, generate L by the integral standard rows and the observation rows scaled by π^(−k_i). Adding the target row scaled by π^(−M) changes the determinant valuation from α to min(α,β−M). The index of the resulting cyclic extension is max(0,M−e), where e is the number of guaranteed digits, because the target congruence is exactly membership of the scaled row in L. Taking M large gives e=β−α. This allows subsets of jets to be selected without selecting lower orders.

## A two-sparse-jet collision with an actual one-digit change

Over ℤ₇ take degree ≤3. Read values at 7 and b to depths 1 and 4, respectively, and orders 1 and 2 at 0 to depths 3 and 2. Ask for P(28). Compare b=14 and b=21. Every separation between distinct named locations 0,7,b,28 has valuation 1 in both systems, and all depths and jet orders are unchanged.

* For b=14 the target is guaranteed to **four digits**.
* For b=21 it is guaranteed to **three digits**.

The two mixed minima (α,β) are (−9,−5) and (−9,−6). Independently write P(X)=A+BX+CX²+DX³. The two sparse jets imply B∈7³ℤ₇ and C∈7²ℤ₇. The value at b controls P(b) mod 7⁴; the remaining value at 7 is automatically consistent mod 7. In P(28)−P(b), the linear and quadratic contributions are divisible by 7⁴ in both systems. But the cubic difference is 7³(4³−(b/7)³), whose valuation is 4 or 3, respectively. The integer polynomial X³−b³ attains each bound. For the full unweighted mixed determinant the quotient minor is (7+b)²−7b; its valuation changes from 3 to 2 before adding the Vandermonde valuation 1.

I checked the factorization against direct integer minors for 2,400 sampled mixed row sets across p=2,3,5,7, and checked both target minima on 500 sampled observation systems. This is an integral interpolation result; it does not supply a global descent or recover the absolute-shtuka definition.
