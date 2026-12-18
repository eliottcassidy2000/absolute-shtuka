# All three cross-ratio brackets double the uniform height exponent

Strengthen the [maximum cross-ratio height bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e78f8b9cccd0df6146fb6d465a6cce532a8f6eb/sources/frobenius-witt-residual-product-cross-ratio-northcott.md) for the normalized split residual product U. Let g be the number of named nodes, δ=(g−3)/(3(g−1)), and H the maximum height of an ordered cross-ratio. For a cross-ratio x=a/b in lowest terms with b>0, set B(x)=|ab(a−b)|. Let B_* be the maximum over quadruples. Then
```
U ≪_(g,ε) B_*^(−δ+ε) ≪_(g,ε) H^(−2δ+ε).
```
On an archimedean compact subset of the labelled moduli space, the exponent improves to 3δ−ε. There is no assertion here that either bound is optimal for full g-node rational families.

## Exact charged depth on four selected names

Use a local clade tree and let L_p be the total length of genuinely charged clades (size between 2 and g−2), as in the [forest estimate](https://github.com/eliottcassidy2000/math/blob/83e8d0d23d3a3e9aeafce7fd9994f8dafe110a14/research/frobenius-witt-graphic-forest-factor-uniform-euler-upper.md). For one fixed quartet, restrict each clade to its four names. Clades with zero, one, three, or four names contribute no valuation to any cross-ratio. All clades with two names give the *same* unlabelled 2|2 split: laminarity forces two distinct two-element restrictions to be disjoint, hence complementary. Consequently the pair-valuation contrasts never cancel on this quartet. The quantity
```
s_p = max(|v_p(x)|, |v_p(1−x)|, |v_p(x/(1−x))|)
```
is exactly the sum of lengths of clades restricting to that 2|2 split. This distinction is the same as keeping the named cut in the two-state forest gluing: a scalar maximum loses which split carries the length, but retaining all three bracket matchings recovers its full charge.

Coprimality makes a,b,a−b pairwise coprime, so at most one can have positive p-adic valuation and s_p=v_p(B(x)). Every clade in this sum is genuinely charged. Thus B(x) divides ∏_p p^L_p (and the corresponding inequality holds for each majorant if one works place by place). Absorb the forest polynomial as in the previous proof: U ≪_(g,ε)(∏_p p^L_p)^(−δ+ε). Taking the largest B(x) proves the first estimate.

## Archimedean geometry and counting

Let h=max(|a|,b). Two of |a|, b, |a−b| are at least h/2 and the third is at least one, giving B(x)≥h²/2. If x stays uniformly away from 0, 1, and infinity, each of the three is ≫h and B(x)≫h³. Selecting a quartet attaining H proves the advertised powers.

In particular the count of labelled rational configurations modulo PGL₂(Q) with U≥u, for 0<u≤1, is O_(g,η)(u^(−(g−3)/δ−η)) for any η>0. Normalize three names to infinity, zero and one; the other g−3 rational coordinates each have height O(u^(−1/(2δ−ε))) and there are O(T²) rational numbers of height ≤T. This count does not claim optimality or include a comparison with nonsplit models.
