# Keep both cyclotomic tracks: the Mordell torsion coefficient is 12

The [linear-degree binary shift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/80a81855df5cc47df42b95e935bde8e3acd01395/sources/mordell-zero-height-linear-degree-all-torsion.md) has one paired even/odd block fixing its values at ±1. It conditions out one of its two tracks at a nonreal root of unity. Keeping both tracks improves the degree from 4U+48V+2W+2 to

**4U + 12V + 2W + 2**

for U nontorsion tests, V nonreal torsion tests and W tests at ±1, with the same 0/1 nonconstant coefficients and the same constant term handling t=0. No order multiple is needed. This is a source-level avoidance result, not a Lean rebuild or a global arithmetic-height improvement.

## Two-track concentration lemma

Let b be a nonreal root of unity, q=b⁴ and m≥1. For independent fair bits ε_i,η_i, every atom of
```
S = sum_{i=0}^{m−1} (ε_i + b η_i) q^i
```
has probability at most 3/(2m). Three cases account for all orders.

**1. Real q.** The two real directions 1 and b are independent. Complement negative coins if q=−1. A prescribed sum determines two independent binomial counts, hence has probability at most 1/(m+1).

**2. Nonreal q and b outside Q(q).** Put d=ord(q), r=φ(d). The summands on the two tracks are in Q(q) and bQ(q); these spaces intersect trivially. Thus their maximum atom bounds multiply. For a single track the first min(r,m) independent powers give 2^(−min(r,m)), and the r residue classes of exponents 0,...,r−1 mod d give (d/m)^(r/2), by conditioning and the standard binomial atom bound. For m≥r the resulting two-track atom times m is at most
```
m min(4^(−r), (d/m)^r) ≤ 4d/4^r .
```
Indeed the two branches meet at m=4d, to either side of which the displayed upper envelope does not increase away from the meeting point. For r=2, d≤6 gives at most 3/2. For r≥4, d≤2r² suffices. If m<r, use m·4^(−m) instead.

**3. Nonreal q and b in Q(q).** The cyclotomic degree formula forces d odd: for even d, ord(b)=4d and φ(4d)=4φ(d). In the odd case, ord(b) is d or 2d, since ord(b)=4d would double the degree; consequently b=±q^h with h nonzero mod d.

* If d=3, complement the second-track bits when necessary to remove the minus sign. The two tracks populate the three directions 1,q,q²; the second track cyclically shifts the residue classes by nonzero h. Write m=3k+s. If s=0 all three direction counts have 2k coins. If s=1 or 2, at least two directions have ≥2k+1 coins. Choose two such independent directions, condition on the third, and use the binomial atom bounds. The result is ≤1/(2k+1) for s=0 and ≤1/(2k+2) for s>0, both at most 3/(2m).
* If d≥5, condition on the entire second track and use just the first. When m≥r, the same meeting-point argument gives m·Pr[S=x]≤4d/2^r. For r=4 the only odd d is 5; for r=6,8 the maxima over all d are 18 and 30; all give ≤3/2. For r≥10 use 8r²/2^r≤3/2. For m<r use m·2^−m.

The bound d≤2φ(d)² follows on multiplying the prime-power ratios φ(p^k)²/p^k, all at least one except p^k=2 where it is one half. Thus all low-rank order checks reduce to d≤128 for r≤8. The binomial estimate used is that the largest atom of n fair coins is at most 1/√(n+1).

## Apply the lemma to the shift block

In the cited construction let the middle block have m=3V four-slot groups rather than 12V. Concretely, after the first even prefix, set H=2W+2. For every i choose one of H+4i and H+4i+2, and one of H+4i+1 and H+4i+3. At ±1 the sums of this block are fixed. At a nonreal b, after factoring out b^H(1−b²) and a constant, its randomness is exactly the sum in the lemma. Each forbidden torsion value is hit with probability at most 3/(2m), so their union costs at most 1/2 (or zero for V=0). The final random even monomial still has 2U+1 choices, and each nontorsion exclusion costs at most one of those choices conditional on the middle block. The even prefix handles ±1 as before. The total probability of a failure is <1, and the top exponent is 2W+2+4m+4U.

The construction uses the same zero-height coefficients and finite norm-denominator interface. It does not remove the constant-term charge when t=0 forces a nonzero-height constant, nor identify the missing global shtuka comparison.
