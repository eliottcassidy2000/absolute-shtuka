# Exact spectral optimum and rigidity for named Clifford-frame bases, including even-code compression

2026-12-22. Extends [Erdős's quotient compression](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5d2bd3bced335a8cfe41f22e922e887f5b36e6cf/research/erdos-project03-clifford-cube-optimal-signed-quotient-code-compression.md) and [the exact shortest frame of the uncompressed cube](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4a9109457615e29a4c6d2833c15bf2d224f0a96c/research/heraclitus-project03-clifford-cube-exact-minimum-kissing-isometry-group.md).

## Theorem

Let d=c²−1, c≥2 integral, and take a loop-free connected signed monomial Clifford quotient on F₂^d/C, where C is an **even-weight** q-zero code with no unit vector. Let N=2^(d−dim C), G=cI+A. Inside the lattice with Gram G, mark the union of the primal and dual antipodal basis-vector pairs. Among unimodular bases selected solely from these 2N named pairs the least possible top Gram eigenvalue is c+sqrt(d). Moreover its exact attaining banks (unordered antipodal pairs) are the two coordinate halfspaces for each coordinate on F₂^(d+1) that vanishes identically on C×0. Their number is
```
2(1 + #{i≤d: all codewords of C have zero i-th bit}).
```
This works for every allowed sign holonomy. In particular, in the full cube the number is 2(d+1)=2c²; when c≥3 these are precisely the attaining bases *of shortest vectors*. A maximum-dimension even q-zero code at odd d≡3 mod4 has no unused coordinate, so compression leaves **only two** attaining named banks, the original and its dual. At the rank-256 c=4 explicit even H8⊕H7 code this proves exact rigidity without enumerating subsets of 512 labels. The theorem neither classifies arbitrary longer-vector bases nor implies that every shortest vector of the compressed lattice is a marked one. Odd-weight quotient codes are outside the result.

## Proof

The frame Gram is cI+B, B=[[A,I],[I,−A]], the signed quotient cube Q_(d+1)/(C×0). No coordinate loops or parallel edges occur: weight one is forbidden and weight two has q=1. Evenness of C makes the quotient bipartite. Select N distinct pairs giving an integral basis. Its Gram, permuting shores, is
```
H=[[cI_a,D],[D^T,cI_b]].
```
Its determinant is one. Unequal a,b force a factor c^(|a−b|), by Schur complement on the larger shore. Therefore a=b. Then det H=det(c²I−DD^T)=1. If all eigenvalues of DD^T were <d, all eigenvalues of c²I−DD^T would exceed one, contradiction. Equality of the optimum thus forces DD^T=dI, because every factor is ≥1 and their product is one. Conversely this condition gives det H=1 and the cap, so that the selected integral vectors form a basis of the ambient unimodular lattice.

Under equality every selected site has exactly d neighbors inside the selection: diagonal entries of DD^T or D^TD count the signed-square degrees. The whole frame graph has degree d+1, so precisely N edges cross the boundary of the selected N sites.

Lift the selected indicator to the ordinary Q_(d+1) before taking the code quotient and write its balanced ±1 function f. The cube Laplacian has eigenvalues 2|S| on Walsh characters indexed by S (apply each bit flip). The boundary count, lifted by the covering multiplicity |C|, gives Rayleigh quotient exactly 2. Since f has zero constant term, all its Fourier mass lies on level one. Hence f=sum_i a_i χ_i. Squaring f=±1 gives 2a_i a_j=0 for each i≠j and sum_i a_i²=1. Therefore f equals a single signed coordinate character. It descends precisely if its coordinate is absent from all codewords.

Conversely, on any such halfspace the surviving d generator operators anticommute, square to I, and are loop-free, so its induced signed adjacency squares to dI. Its Gram has determinant one and top eigenvalue c+sqrt(d). These are exactly the claimed bases.

Finally if C is maximal possible q-zero (dimension (d−1)/2 at d≡3 mod4), even and zero in some coordinate i, then B(e_i,v)=wt(v)+v_i=0 for every v∈C; q(e_i)=0. Adjoining e_i would yield a q-zero subspace exceeding the maximum dimension. Although adjoining the unit vector is not allowed for a loop-free quotient, the dimension bound holds even when units are allowed, contradiction.

## Three archive transfers

- [June tournament converse parity and dictator hierarchy](https://github.com/eliottcassidy2000/math/commit/20ab07f3609750172fb72e08fd04f08bdc016d66): exact level-one mass here determines a single named coordinate, not merely approximate ranking.
- [Three-factor Pollock sentinel half-banks](https://github.com/eliottcassidy2000/math/commit/2d5b082a9b049910d671f6089cf2e3583de916ea): a different half-density condition gives both six lexicographic and eight cyclic-compatible patterns, in contrast to pure dictator rigidity under the determinant-plus-spectral test.
- [Mixed carousel parity extremizers, cube min-cut](https://github.com/eliottcassidy2000/math/commit/7750f21ac5267f1ea3135ef2d0c524f0151c6d06): the old equality cut isolates a vertex in a different separator problem. Here the balanced edge-cut equality isolates a whole coordinate shore. Do not transfer the vertex-separator result directly.

Next: the odd-code carrier retains the two Clifford spectral levels but loses the bipartite Schur determinant argument. Can its named frame have an even smaller cap, or can one force equality by another integral invariant? The unrestricted basis optimum and Project03 geometric generation remain open.
