# Chowla cube tensors and the tournament orientation mark

Primary sources: Vlado Vojdanovski's [Ordinary Chowla proof guide](https://github.com/Vlado-V/ordinary-chowla/blob/eb022d3b81880c295389e55757edebb56e03eb8d/PROOF.md), [entry theorem](https://github.com/Vlado-V/ordinary-chowla/blob/eb022d3b81880c295389e55757edebb56e03eb8d/Chowla.lean), and [public cube definition](https://github.com/Vlado-V/ordinary-chowla/blob/eb022d3b81880c295389e55757edebb56e03eb8d/Chowla/Paper/Interval.lean). The result in that repository assumes primitive Dirichlet GRH; the local-uniformity equivalence is unconditional. This is source inspection, not an independent replay of the theorem. The finite statements below are independent of GRH and compare marked tensor and tournament reads, not the truth of Chowla.

## Where the proof preserves a common address

The sparse separator [Chowla/Minimax/Separation.lean](https://github.com/Vlado-V/ordinary-chowla/blob/eb022d3b81880c295389e55757edebb56e03eb8d/Chowla/Minimax/Separation.lean) returns one list of tests whose average separates every candidate in the source hull; the quantitative guarantee uses mτ²≥4. In [Direct/Fiber.lean](https://github.com/Vlado-V/ordinary-chowla/blob/eb022d3b81880c295389e55757edebb56e03eb8d/Chowla/Direct/Fiber.lean) and [Direct/Comparison.lean](https://github.com/Vlado-V/ordinary-chowla/blob/eb022d3b81880c295389e55757edebb56e03eb8d/Chowla/Direct/Comparison.lean), the assembled comparison has a distinguished source factor E of dimension e, and the projection's kernel injects linearly into that factor. Adding product witnesses does not multiply that kernel dimension. The quantitative local-lift theorem is then applied to the comparison projection, and the product readout transfers the resulting estimate. The polynomial orbits and the common address are still present; neither a multiset of ranks nor a graph with freshly sampled vertices at every corner supplies that datum. This is a different operation from [the released arithmetic mixed-radix alphabet bijection](./heraclitus-source-mixed-radix-mark-and-local-residue-bias-20261215.md), but both distinguish a jointly addressed structure from separate scalar reads.

## Exact finite tournament observer

Fix a sign word f on addresses 0,…,H−1. In a labeled tournament add a marked root and orient its edge to each address according to f there. The other edges may form any fixed tournament. For an integer cube with origin x and ordered steps h₁,…,h_s, read the product of the 2^s root-edge signs at its marked addresses. Negative or zero steps are allowed if contained in the interval. Repeated vertices contribute with multiplicity. This reads the exact tensor entry used by the public interval definition, not a density of unlabeled induced tournaments. The tournament is only an encoding of the common marked source; discarding positions or re-pairing edges changes the question.

For s≥2 and H≥s, the complete ordered-cube response determines a word only up to a sharp s-bit ambiguity. Indeed the quotient of two sign words is (−1)^g with g valued in F₂. Identical responses mean that every s-fold additive difference of g on the interval vanishes. Taking all steps 1 shows that Δ^s g=0, so exactly the solutions are
```text
g(n)= Σ_{j=0}^{s−1} b_j binom(n,j) mod 2.
```
The coefficients are uniquely recovered from the first s values by the triangular binomial matrix. Each such binomial polynomial has all s-fold additive differences zero for any supported steps (integer finite differences lower the binomial degree). Thus s initial root orientations resolve the ambiguity; fewer binary pins cannot distinguish all 2^s possibilities. For example the switch (−1)^n preserves the complete cube response for s≥2 but changes the sign of every odd-lag two-point product. Even preserving every cube tensor entry is not the same as preserving every marked progression statistic.

## Two banks suffice even when all observed cubes have distinct vertices

The repeated-step test above is not necessary if two suitably chosen geometric banks are available. Use only forward cubes having the fixed step lists (1,3,…,3^(s−1)) or (1,5,…,5^(s−1)), at every eligible translation. Both have distinct subset sums, hence all their cube vertices are distinct. Let
```text
F(T)=∏(T^(3^j)−1),  G(T)=∏(T^(5^j)−1),    0≤j<s,
d_F=(3^s−1)/2,      d_G=(5^s−1)/4.
```
Over F₂ each factor is squarefree because its exponent is odd. Across the two lists any pair of exponents has gcd one, hence the only common irreducible factor is T−1, occurring s times in each product. Therefore gcd(F,G)=(T−1)^s and deg lcm(F,G)=d_F+d_G−s.

Identify the response row of a translated forward cube with the polynomial formed by its address masks in F₂[T] of degree <H. The two row spaces are precisely multiples of F and multiples of G of degree <H. Their intersection consists of the multiples of the lcm, so their sum has dimension
```text
max(0,H−d_F) + max(0,H−d_G) − max(0,H−d_F−d_G+s).
```
Once H≥d_F+d_G−s, this equals H−s, and the sum is exactly the degree-<H multiples of (T−1)^s. Thus the two nondegenerate banks already have the same s-bit kernel as the entire intrinsic cube tensor; adding the s oriented-edge pins recovers the sign word exactly. This finite calculation uses a common ordered interval and a retained root. It does not supply the nilsequence geometry, the minimax approximation, or a transfer from the Chowla hypothesis to absolute shtukas.
