# Exact total-variation loss in the index-eleven orientation bank

Extend the [support and uniformity erasure test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e4ec7ef9bced1c5565723f245c6d63e4200604da/sources/eisenstein-index-eleven-factor-erasure-support-and-uniformity.md). For the obstruction group C₄, choose each unfrozen orientation uniformly among its e+1 options. Write `a=E(i^X)`, `b=E((-1)^X)` for the two Fourier reads of their sum (the other odd read is conjugate). Fourier inversion gives the exact distance to uniform:
```
TV = (max(|b|, 2|Re(a)|) + max(|b|, 2|Im(a)|))/4.
```
Freezing values only translates the resulting law, so their chosen values need not be retained. A factor with an order-four step contributes to |a| the value `1/(e+1), √2/(e+1), 1/(e+1), 0` as e runs through residues 0,1,2,3 modulo 4. Its contribution to |b| is `1/(e+1)` for even e and 0 for odd e. An order-two step contributes `1/(e+1)` to |a| for even e and 0 otherwise, but 1 to |b|. Trivial steps contribute 1 to both.

Let v be the number of remaining order-four factors with e≡1 mod 4. If a is nonzero, its argument is on an axis when v is even, on a diagonal otherwise. Consequently:
- If a=0 then TV=|b|/2.
- If v is odd and a≠0 then b=0 and TV=|a|/√2.
- Otherwise the answer is `(max(|b|,2|a|)+|b|)/4`.

For n≥1 exponent-one order-four factors and no other factors, this gives the exact mixing law: TV is `2^(−(n+1)/2)` for odd n and `2^(−n/2−1)` for even n. Three factors have full support but TV=1/4; four still have **exactly the same** TV, despite one more free orientation; five reduce it to 1/8. Freezing j<n of these factors replaces n by n−j, and freezing all gives TV=3/4. Thus the count gets stuck at every odd-to-even step without losing support or restoring uniformity.

## Exact worst freeze allocation, without enumerating subsets

For any total freeze allowance j, group factors by order and e mod 4. Guess how many are frozen in each category (there are a fixed number of categories). This determines all zero-mode flags and the parity v. Within a category the nonzero Fourier magnitudes are proportional to 1/(e+1), or are constant 1. For a fixed category count, freeze the factors with the **largest exponents** first: this removes the smallest nonzero magnitudes and maximizes both remaining products simultaneously. The three-case TV expression is nondecreasing in each magnitude for fixed v. Thus maximizing over category counts, with their sum ≤j, gives the exact worst variation in polynomial time, with algebraic comparisons in Q(√2). Categories whose products are already forced zero require no special treatment, because any choice in them ties for that zero product.

**Proof of the formula.** Pair the coordinates 0,2 and 1,3 in the inversion formula and use |s+t|+|s−t|=2 max(|s|,|t|). The per-factor magnitudes and the phase parity are geometric series: the order-four sums are 1,1±i,±i,0 for the four residue classes, and the order-two sums are 1 or 0.

Related archive reads: [the common-angle scalar shortcut](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3d027fcd137bc2f1e6a64dcc43cb3dfb8d9a62b4/sources/bombieri-lang-eisenstein-marked-height-angle-frequency.md), [parity-blind balanced cuts](https://github.com/eliottcassidy2000/abstract-structures/blob/main/staircase-moments/balanced-cut-parity-blind-spaces.md), and [named orbit multiplicity](https://github.com/eliottcassidy2000/math/blob/ca9cfcb702ba24ac6b946fed9a830feec6f42d28/05-knowledge/results/cyclotomic-hidden-cross-recovers-orbit-multiplicities.md). Here the physical norm is not changed by a freeze, and the law is on the surviving orientation choices, not on varying kernel depths.
