# Boundary height transport: the next coefficient and the opening law

The [boundary activation calculation](https://github.com/eliottcassidy2000/math/blob/ac1c7e328a7ae0fb5010d1ca1d51a800d99e4b8e/research/absolute-shtuka-source-entropy-boundary-activation-coefficient.md) identifies the t log(1/t) term. The coefficient at order t also has an exact finite variational form, and it selects one limiting vector of new entry masses.

Use the same fixed board and feasible quota ray b(t)=b₀+tδ. Let W₀ be the entropy optimizer at b₀; E₀ is its positive support, and Z consists of the remaining **allowed** entries. Let P be the projection onto Z of the first-order transport system: on Z require z≥0, and require a signed array d on E₀ so that (d,z) has row sums 0 and column sums δ. This is a nonempty compact polytope in the z coordinates; the exposing potential of the old feasible quota face bounds all new coordinates, as in the activation proof.

Let η_i, θ_j be row and column multipliers for the entropy gradient on E₀, meaning ∇F(W₀)_ij=η_i+θ_j there. Write a_ij for the positive marked weight on an allowed position. Define
```
A(z)=Σ_Z z_ij,
G(z)=Σ_j θ_j δ_j
     + Σ_Z z_ij [log a_ij − η_i − θ_j − log z_ij],
A*=max_P A,       G*=max_(P with A=A*) G.
```
Zero terms have their continuous value. The paired gauge of the multipliers does not change G because of the signed constraints on E₀.

Then
```
H(b₀+tδ)=H(b₀)+t log(1/t) A*+t G*+o(t).
```
Moreover W*(b₀+tδ)|_Z / t converges to the unique maximizing z in the definition of G*, since G is strictly concave on the activation face. Thus the total amount of newly activated transport is not the only surviving mark: at the next order one gets a named allocation.

## Proof

For any fixed z in P, the required old-entry margins of d are affine in z. A linear right inverse on the image of that row/column map gives a uniformly bounded choice of d because P is compact. Consequently W₀+t(d,z) is feasible for all sufficiently small t, uniformly in z. Taylor expansion on the positive old support has O(t²) error there. On Z the objective term is exact: t log(1/t)A(z) plus t times its local entropy. Gradient multipliers turn the old first derivative into Σ θ_j δ_j−Σ_Z (η_i+θ_j) z_ij. Conversely, for any actual feasible W at b(t), take z=W|_Z/t. It is in P. Concavity on the old entries bounds their score by the very same tangent term, without assuming a bound on the derivative of the optimizer there.

It follows that H(b(t))−H(b₀) equals
```
t max_(z∈P) [log(1/t) A(z)+G(z)] + O(t²).
```
For L→∞, the maximum of LA+G minus L A* tends to G*: evaluation at a maximizer on the activation face gives the lower bound, and compactness forces every subsequential maximizing limit onto that face, giving the upper bound. The same squeeze applies to the exact optimizer's z even with the O(t²) comparison. Strict concavity gives convergence to one named opening law. This is conditional on the given ordinary marked board and quota direction. It provides no primewise gluing or arithmetic height axiom.
