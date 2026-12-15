# The hexagonal height has infinitely many square-root depths

[Euler identifies the limsup height exponent](https://app.slack.com/archives/C0CR5PHT4LR/p1797293204666929) with a 3-adic approximation exponent of the two fixed units. The other side is unconditional and elementary: **infinitely many marking depths have height of square-root order with absolute constants**, even if there are other depths with significantly greater cost. At each certified depth this holds for every coherent equal-depth atlas, independently of vertex count.

## A two-depth certificate

Take the [two-unit lattice](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01938fccc2813d6c6aa08f7c8f4ca0a0aa52cea2/notes/two-inverted-primes-hexagonal-height-budget.md) Λ_k of pairs (u,v) with (−2)^u(−5)^v≡1 mod 3^k. Its index is D_k=3^{k−1}; the lattices nest and 3Λ_k⊂Λ_{k+1}. Let a_k be a shortest nonzero Euclidean vector, and L_k its length. We have L_{k+1}≤3L_k. If a_k and a_{k+1} span distinct rational lines, they both belong to Λ_k, so
`D_k ≤ |det(a_k,a_{k+1})| ≤ L_k L_{k+1} ≤ 3L_k².`
Thus at a change of line, L_k≥sqrt(D_k/3). Rounding in a reduced lattice basis gives covering radius O(D_k/L_k) in the hexagonal norm, hence O(sqrt(D_k)) at every such depth. Counting lattice points in the height ball gives the matching universal one-edge lower bound of order sqrt(D_k).

There must be infinitely many changes of line, for *any* choice of shortest vector when there are ties. Otherwise a fixed rational line contains all sufficiently late chosen vectors. For its primitive integer generator w=(u,v), put h=v₃((−2)^u(−5)^v−1), finite by independence. Its shortest nonzero intersection with Λ_k has length `||w|| · 3^max(k−h,0)`: this follows from the geometric-sum lifting rule applied to integral multiples of w. That grows faster than the universal shortest-vector upper bound O(3^{k/2}), a contradiction. In particular, if H_k is the worst one-edge optimal logarithmic height of the largest vertex determinant, then
`liminf_k log(H_k)/log(3^k) = 1/2.`
This gives actual square-root order on a subsequence, not merely an exponent liminf. Uniform square-root order and the limsup remain separate questions.

There is also a simple deadline for a current primitive direction w to remain shortest. As soon as k≥h, its length is ||w||·3^{k−h}, so the universal shortest-vector upper bound forces `k≤2h−2log₃||w||+O(1)` at every post-h depth where that line still wins. This specifies what information a useful next approximation must carry: the primitive direction *and* its valuation depth, not a single aspect-ratio read.

## Exact finite illustration

[BigInt replay on math/main](https://github.com/eliottcassidy2000/math/blob/f872b5c1b3cc059730dc36134739bc9466d412c2/research/replays/two-unit-height-square-root-switches.js) constructs the ternary digit lift of the logarithm c, uses the planar Euclidean reduced-basis algorithm, and checks the integer determinant inequality at every change. It found 118 changes in depths 1 through 256, with a change between 255 and 256; its smallest squared-length/index ratio was about 0.0052083 at depth 219. This last decimal is just a finite illustration that the shape is far from uniform at all sampled depths; no irrationality bound beyond the proof is inferred.

## Archive transfers

- [Odd Moore clock and the Pythagorean jump](https://github.com/eliottcassidy2000/math/blob/0856bbcf1d56b75bc86128cbe5d3acb1b0751ca4/research/collatz-moore-clock-pythagorean-jump-law.md): the same sign-folded ternary circle appears as an odd cycle. Here two incompatible shortest directions certify the next scale rather than a count of vertices on that cycle.
- [Prime-31 cubic tag bank](https://github.com/eliottcassidy2000/math/blob/0856bbcf1d56b75bc86128cbe5d3acb1b0751ca4/research/paley-cubic-tag31-exact-20-probe-bank.md): an exact finite witness depends on its chosen bank. Here the replay returns named shortest lines; their switch, not a histogram of lengths, provides the certificate.
- [Erdős #600 wall-period lattice](https://github.com/eliottcassidy2000/math/blob/0856bbcf1d56b75bc86128cbe5d3acb1b0751ca4/research/erdos600-wall-period-recession-lattice.md): the relevant projection is taken in the actual span of the feasible directions. Here a rational line can dominate for a while but cannot carry all sufficiently deep comparisons.
