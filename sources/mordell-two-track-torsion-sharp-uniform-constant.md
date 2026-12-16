# Sharp uniform two-track atom constant for zero-height Mordell shifts

In the [paired-block refinement](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a6104da427c131828a5325f267343f004cc9440/sources/mordell-zero-height-torsion-two-track-twelve.md), let b be any nonreal root of unity, q=b⁴, and let ε_i,η_i be independent fair bits. Every atom of
```
S = Σ_(i=0)^(m−1) (ε_i + b η_i) q^i
```
has probability at most **2/(π m)**, for all m≥1. The uniform constant 2/π is sharp: for b=i the two coordinates are independent binomial counts, and m times the largest atom tends to 2/π. When q is nonreal, the proof gives the smaller bound **5/(8m)**. The key improvement is not to condition away a whole cube-root direction.

In the original block construction take m=ceil(4V/π) for V nontrivial nonreal torsion tests, or omit the block when V=0. Their union now has cost below 1/2, so the degree bound becomes **4U + 4 ceil(4V/π) + 2W + 2**, with U nontorsion tests and W tests at ±1. The independent [nontorsion reuse of the same block](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3bba769d69e7191898b8b5598235cc960e8a4dc0/sources/ramanujan_mordell_nontorsion_polylog_zero_height_shift.md) can also use the new torsion budget. All shifts and scope are as in those inputs, with binary nonconstant coefficients. This is a source proof refinement, not an updated Lean build or an arithmetic height theorem.

## Real q: the sharp case

Let p_n be the maximum binomial probability for n fair bits. For even n=2k, p_n=Γ(k+1/2)/(sqrt(π)Γ(k+1)), and Cauchy–Schwarz on the Gamma integral gives p_n²≤1/(πk). For odd n, p_n=p_(n+1), which gives the same bound p_n²≤2/(πn). If q=±1, complement some bits to remove the sign. The two counts in the directions 1,b are independent and uniquely determined by a target, giving p_m². Stirling gives the limit at b=i.

We will also use the elementary inequality p_n²≤2/(3n+2), valid starting at n=0. For n=2k it follows by induction from the squared successive ratio ((2k−1)/(2k))² and the inequality ((2k−1)/(2k))²≤(3k−2)/(3k+1); the odd case follows from p_n=p_(n+1).

## Nonreal q and separate tracks

Write d=ord(q) and r=φ(d). If b∉Q(q), the two tracks lie in disjoint rational directions Q(q) and bQ(q), so multiply the two single-track atom bounds. For r≥4, the earlier two-track estimate gives m·Pr≤4d/4^r when m≥r, and m·4^(−m) otherwise. Since d≤2r², both are at most 1/2. For r=2 we have d∈{3,4,6}. For d=6 identify opposite powers by complementing bits; for d=4 do the same. In all cases two independent directions in one track get at least k=floor(m/3) bits each. At m≥6, m times the two-track atom is at most m p_k⁴≤4/(3k+2)≤1/2. At m<6, the first min(m,2) independent powers directly give m·4^(−min(m,2))≤1/2.

## Nonreal q and joined tracks

If b∈Q(q), the degree formula forces d odd and b=±q^h. Complement the negative track if needed. For d≥5, each of the r basis directions has at least 2k bits with k=floor(m/d) from the two tracks. When m≥d the bound after conditioning on the other directions is
```
m·Pr ≤ d(k+1)/(3k+1)^(r/2) ≤ 2d/4^(r/2).
```
For r=4,6,8 the maximal odd d are 5,9,15 respectively (check d≤2r²). The bound is then at most 5/8. For r≥10 use d≤2r² and 4r²/2^r≤5/8. If m<d, the first min(m,r) independent powers of the first track already give m times the atom at most d/2^r for m≥r, or m/2^m otherwise, again at most 5/8.

For d=3 write m=3k+s. The three direction counts of fair bits are (2k,2k,2k) if s=0, (2k,2k+1,2k+1) if s=1, and (2k+1,2k+1,2k+2) if s=2, up to permutation, since the second track shifts the residues by a nonzero h. A target atom is a sum of products of three translated binomial mass functions (because 1+q+q²=0). By Hölder it is at most `(F(n₁)F(n₂)F(n₃))^(1/3)`, where F(n)=8^(−n)Σ_j binom(n,j)^3.

The [Franel recurrence, as recorded and proved in Strehl’s binomial-identity paper](https://oerior.uniud.it/wp-content/uploads/2018/12/Strehl1994.pdf), gives
```
8n²F(n) = (7n²−7n+2)F(n−1) + (n−1)²F(n−2).
```
Inductively F(n)≤3/(8n+3). The cases n=0,…,4 follow by substitution. For n≥5, after inserting the inductive majorant, the required positive difference has the sign of
```
72/(n+3/8) − 23/(n−5/8) − 25/(n−13/8).
```
Both ratios (n+3/8)/(n−5/8) and (n+3/8)/(n−13/8) decrease, and checking n=5 suffices. Hence
```
m·Pr ≤ 3m / [(8n₁+3)(8n₂+3)(8n₃+3)]^(1/3) ≤ 9/16.
```
The last denominator is at least 16m/3: this is immediate for s=0 and s=2; for s=1 cube the inequality (x+3)^(1/3)(x+11)^(2/3)≥x+16/3 at x=16k≥0 and compare coefficients. Thus order three or six does not set the sharp constant. Real q does.
