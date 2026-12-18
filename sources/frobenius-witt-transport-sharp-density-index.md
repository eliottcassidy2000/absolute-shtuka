# The critical three-node slope is an exact Vandermonde factor

The [arbitrary fixed-node analysis](https://github.com/eliottcassidy2000/math/blob/397835f251fca444f40afdc1d13240dbfbed7bf2/research/frobenius-witt-arbitrary-fixed-node-clusters-density.md) preserves the phase diagram but generally leaves a finite cluster calculation for the constant. In the critical three-node case the constant is exactly the inverse Vandermonde norm.

Take two jets, three named marks, and one wedge plane at each of three distinct integral nodes λ₁,λ₂,λ₃ over a complete DVR O of residue size q, including q=2. Write S_t for the zero-target relative density including the constant 1. Then
```
lim_t (S_t−S_(t−1))
 = (1−q^(-3))(1+q^(-1))^3 · q^[Σ_(i<j) v(λ_i−λ_j)].
```
Thus S_t is asymptotic to that constant times t. The scaling sees all three named separations, not just their maximum.

## Reduction to a rooted residue-tree integral

A dual probe is A+zB with A,B in O^3. In the primitive layer its weight is the product of q^(2v(A+λ_i B)) over the three nodes. The dimension normalization is one (six coefficients, three planes each with conductor exponent two). For B nonprimitive and A primitive, all evaluations are primitive. For B primitive, send B to the first basis vector by an integral frame change; the independent uniform A remains uniform. Consequently the limiting increment is
```
(1−q^(-3)) [ J(λ₁,λ₂,λ₃) + q^(-3) ],
J = E_X ∏_i q^(2v(X−λ_i e₁)),      X uniform in O^3.
```
Negating or translating node centers does not change J. The integral converges because deep near any fixed distinct node only one factor remains unbounded, and the three-coordinate volume decays faster than its weight. The finite truncations therefore tend to J.

For p nodes in a single residue branch, replacing the nodes by a+πμ_i changes their J to (1−q^(-3))+q^(2p−3)J(μ). This comes from the unique residue ball for X where any weight differs from one. For distinct residue branches, the increments J−1 add because the contributing balls are disjoint. For a singleton J=G=(1−q^(-3))/(1−q^(-1))=1+q^(-1)+q^(-2).

## Why the scalar simplifies

A two-node branch of collision depth c has integral
```
J₂(c)=q^c[(2G−1)+(1−q^(-3))/(q−1)] − (1−q^(-3))/(q−1).
```
Indeed at c=0 its value is 2G−1; each common depth applies the affine rule with p=2. If there is also a singleton in a different branch, J=G−1+J₂(c). The additive terms cancel in J+q^(-3), since G−1+q^(-3)=(1−q^(-3))/(q−1). The bracket left over is (1+q^(-1))^3. If all three are residue-separated the same value holds directly, by J=3G−2.

Finally each common depth of all three nodes multiplies J+q^(-3) by exactly q^3 (use p=3). After stripping h common depths, there is either a pair of residual depth c or complete separation (c=0). The three pair valuations are h,h,h+c, so the multiplier is q^(3h+c). This argument does not require three residue classes to exist.

For example over the dyadic integers, nodes 0,1,2 have slope 189/32; over the 3-adic integers, nodes 0,1,9 have slope 1664/81. These are exact joint local rates, not global height estimates.
