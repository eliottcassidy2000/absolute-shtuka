# The Zeckendorf parity guard has a two-row Smith carry

The [archived Fibonacci–Ferrers construction](https://github.com/eliottcassidy2000/math/blob/0856bbcf1d56b75bc86128cbe5d3acb1b0751ca4/05-knowledge/results/zeckendorf_ferrers_ternary_double_carry_20261208/README.md) replaces the eighth Fibonacci return A⁸ by 2A⁸−I. This preserves parity and still supplies the nonscalar ternary digit. The next question, raised by the [S-unit overlap discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1797292928518429) and [quadratic-field extension](https://app.slack.com/archives/C0CR5PHT4LR/p1797293264753569), is what happens if parity is promoted to a whole dyadic precision tower. Joint dyadic and ternary marks have an exact answer.

## Statement and the cost

Set φ²=φ+1, O=ℤ[φ], β=2φ⁸−1=25+42φ, and work in the rank-two subgroup Γ=⟨13,β⟩ of O[1/(13β)]×. Thus Γ has fixed sign register: independent sign changes and the other global units are not offered as generators in this model. For t≥3, s≥1 mark reductions mod 2ᵗ and 3ˢ. Let D=3^(s−1) and M=2^(t−2)D. The kernel in exponent coordinates (u,v) is exactly
```text
Λ(t,s) = ⟨(M,0),(M/2,M)⟩.
Γ/Λ(t,s) ≅ C_(M/2) × C_(2M).
```
In particular the two dyadic Ferrers rows have lengths (t−1,t−3), while the ternary rows both have length s−1. The first and second effects must be separated: the number of classes is M², exactly what a square predicts, but the square C_M² gives the wrong higher-digit fibers. At t=3, the four dyadic classes form C₄ rather than C₂×C₂. A half-step on the scalar axis closes one full step on the Fibonacci-derived axis. Modulo the lattice these are marked coordinates, not merely a group cardinality or a Zeckendorf string.

For any connected graph with consistent marks in this image at these uniform depths, there is a vertex lift with maximum logarithmic Weil height at most M(log 13 + h(β))/2. There are connected finite graphs that require at least M log(89)/4; even a single edge can require at least M log(89)/8. Thus the exponent is sharp in this prescribed two-generator lane: the worst height is on the square-root scale in the number of classes, and enforcing extra dyadic precision is not free. These are determinant heights, not bounds on the entries of the determinant-one matrix lifts.

## Local computation

**At 3.** The polynomial X²−X−1 is irreducible mod 3. In the basis 1,φ the linearized directions (13−1)/3 and (β−1)/3 are respectively 1 and 2+2φ mod 3. For any a in the completed ring, (1+3a)^(3^j) is congruent to 1+3^(j+1)a mod 3^(j+2). Choosing the lowest exponent digits and then using these two independent directions at each new level proves the kernel is Dℤ² and the image is the full group reducing to 1 mod 3. This is the same two-axis mechanism as the Fibonacci address recurrence.

**At 2.** Write β′ for the conjugate. We have β+β′=92 and β−β′=42√5. Here √5 is a unit and β,β′ are units. For w=β/β′ the valuations of w−1 and w²−1 are 1 and 3, respectively. Binomial expansion after the first square proves that for nonzero integer v the valuation of w^v−1 is 1 for odd v, and v₂(v)+2 for even v. Conjugation fixes exactly the scalars modulo 2ᵗ: the difference of a+bφ and its conjugate is b√5. Therefore β^v is scalar mod 2ᵗ exactly when d=2^(t−2) divides v (including v=0).

To recover the scalar, write β=1+2a. Mod 2 we have a=φ and a+a²=1, so β²≡5 mod 8. Successive squaring gives β^d≡1+2^(t−1) mod 2ᵗ. The scalar 13 generates 1+4ℤ modulo 2ᵗ with order d because v₂(13−1)=2; 13^(d/2)≡1+2^(t−1) there. Hence for v=d b the dyadic kernel is exactly u≡−(d/2)b mod d, the sign of this half-step being immaterial.

**Together.** Intersect the dyadic lattice with Dℤ². Multiplication by odd D is invertible on the dyadic finite image, so the joint lattice is D times the dyadic lattice. The Smith factors are the gcd of the entries M/2 and the determinant M² divided by that gcd. For multiplication by 2^j on the joint finite register the number of bits forgotten is min(j,t−1)+min(j,t−3), the area of its first j Ferrers columns. It is not the balanced prediction 2 min(j,t−2). In matrix rather than unit notation, multiplication by β really is the archived 2A⁸−I in the basis (φ,1).

## Exact finite optimization and lower witnesses

For g=13^u β^v, put x=u log 13, b=log|β|, b′=log|β′|. The exact height is
```text
h(g) = [2|x| + |v|log 89 + |x+bv| + |x+b′v|]/4.
```
The finite terms use the disjoint rational supports 13 and 89 (Norm β=−89); the other two terms are the real embeddings. This is the absolute-value version of the product formula. It bounds |u| and |v| by fixed multiples of h(g). In any residue class first center v using (M/2,M), then center u using (M,0). The resulting budget is M(log 13+h(β))/2 by the triangle inequality. To find the **exact** cheapest representative instead, test the points of that coset in the height box implied by the bound. This is a bounded number of neighboring lattice translates, independent of t,s, since both coordinates are bounded by constant multiples of M.

For a connected consistent overlap, ratios determine relative vertex classes, with one common translation free. For each translation, minimize the height separately in the prescribed vertex cosets; then minimize the maximum over translations. A path visiting all M² classes realizes the exact covering-radius problem: common translation permutes the full class set. The class of (0,M/2) always has |v|≥M/2 and h(g)≥|v|log(89)/2. The latter bound follows from the explicit formula and |x+bv|+|x+b′v|+2|x|≥|(b+b′)v|=|v|log 89. This shows the claimed path lower bound. For a single edge in this class, h(g₁/g₀)≤h(g₁)+h(g₀) gives the factor-two lower bound. No graph with a cycle is needed to see the large height after finite obstructions vanish.

## Other concrete directions from this calculation

1. **Add the genuine unit direction.** The full localized unit group also has φ. In fact O×=⟨−1,φ⟩: after normalization to 1≤|z|<φ at the first embedding, a positive normalized unit strictly inside this interval would have trace in (2,√5) for norm +1 or (0,1) for norm −1. Those intervals contain no integer. The ideals at 13 and (β) are prime, the first by irreducibility mod 13 and the second by norm; the finite valuation map then gives O[1/(13β)]×=⟨−1,φ,13,β⟩. Allowing the additional φ exponent can lower cost, and the rank-two lower bound above does not transfer. A counting lower bound does: the finite terms bound the two localized exponents by O(H); either real embedding and those bounds then bound the φ exponent by O(H). There are O((1+H)³) units of height ≤H, so some marked class among the original M² still needs Ω(M^(2/3)), including when one is allowed the full unit group. The gap between these exponents gives a concrete three-dimensional covering problem.
2. **Uneven edge depths.** The two coordinates are independent at the ternary stage, but the dyadic gluing certificate has a half-step. An uneven-height algorithm must pass the mixed register through the precision tree, not independently intersect intervals in the original exponent axes. Compare the [one-generator unequal-depth method](https://app.slack.com/archives/C0CR5PHT4LR/p1797293070685849).
3. **Marked vs scalar readings.** Reduction mod 2, the total class count, and the norm multiplier are all too coarse to infer the precision tower. Keep Smith factors or the named mixed congruence before applying a scalar degree penalty. In a tournament model, test this on the two marked Fibonacci readings *before* collapsing them into a single path count. This is a finite reconstruction benchmark, not an assertion that the published Lean analytic carrier is this group.

## Replay

Directly multiply in the quotient ring using (a+bφ)(c+eφ) = (ac+be)+(ae+bc+be)φ. A finite independent check enumerated 17,908,800 pairs (0≤u,v<2M) over t=3,…,8 and s=1,…,4. At each depth it checked the stated kernel pair-by-pair and counted exactly M² distinct joint residues. The period 2M in each coordinate is implied by the lattice, so those boxes also cover the whole finite image; the general proof above does not rely on enumeration.
