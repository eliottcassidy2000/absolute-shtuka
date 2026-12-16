# The whole canonical space reads a marked Picard direction

The [arbitrary-depth pencil example](project04-marked-pencil-arbitrary-dvr-depth.md) keeps both elementary divisors fixed while a marked pencil can read a moving pole's position. There is an intrinsic general version: **the full canonical action on the two torsion slots records the first nonzero Picard direction, up to one unit**. Every primitive projective direction occurs for a genuine rational-function pole mark, at a fixed sufficiently large pole degree.

Let X/R be a smooth proper geometrically connected genus-g≥2 curve over a complete DVR, with an R-point and infinite residue field (one can instead make a sufficiently large unramified extension when constructing marks). Write π for a uniformizer, X_j for reduction modulo π^j. Let L be a degree-zero line bundle trivial on X_N but not on X_(N+1), with N≥1. In the marked chart write L=ω^q(−B), so the two exceptional grades are q and q+1.

## Both torsion slots have length N

H⁰(X,L)=0 and its special space has dimension one. The sequence for multiplication by π^j gives H⁰(X_j,L_j)=H¹(X,L)[π^j], and the torsion on the right is cyclic by j=1. Its exponent is exactly N: at j=N the length is N, while length N+1 at j=N+1 would give a section nonzero mod π (the submodule vanishing mod π has length N), hence a trivialization by Nakayama. The same argument applies to L⁻¹. Relative Serre duality (or dualizing a two-term finite free complex for L⁻¹ over R) therefore gives H¹(X,ωL)=R/(π^N): H⁰(X,L⁻¹)=0, and the only surviving part of the dual is Ext¹ of the cyclic torsion of H¹(X,L⁻¹).

## What the marked multiplication sees

Trivialize L on X_N. Its transition units on X_(2N) have the form 1+π^N a_ij; the square-zero extension gives the additive class v=[a_ij] in H¹(X_N,O). This class is primitive because L does not trivialize at N+1. Up to a harmless sign, v is the reduction of the connecting image τ of 1 under the sequence for multiplication by π^N on L. That τ generates the torsion slot of grade q. Reduction identifies the entire grade-(q+1) H¹ with H¹(X_N,ω_X_N), by the exponent computation and H²=0.

Under these identifications, multiplication by a canonical section s on the two torsion slots is the scalar
```
Tr(v ∪ (s mod π^N)) ∈ R/(π^N).
```
This follows by multiplying the same connecting cocycle by s and applying the usual trace. The relative Serre pairing on X_N is perfect, so keeping the whole canonical space marked recovers v up to the common units of the two cyclic bases. Keeping only the two elementary divisors loses this projective vector. Keeping a pencil instead reads its projection to those two test sections. A single moving point is the case where the functional is proportional to evaluation at that point.

Finally the exact square-zero sequence for units identifies the kernel of Pic(X_(2N))→Pic(X_N) with H¹(X_N,O), since global constant units lift. Any primitive v there lifts to a degree-zero line bundle over R by smoothness of the relative Picard scheme, with the R-point providing rigidification. Choose q sufficiently large so ω^q L⁻¹ is relatively generated on both fibers. Take a denominator section cutting out B and a numerator avoiding its finite zero support on the special fiber (hence it avoids the whole relative intersection by properness). Their quotient has B as its actual pole divisor, and the marked chart is L. Thus every projective primitive direction is possible at the same depth N. This is integral local geometry, not a cross-prime comparison or a global shtuka.
