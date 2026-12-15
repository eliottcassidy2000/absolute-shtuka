# The released box's top coefficient turns trace into a Jacobian multiplication

[Source and integral dual](project11-integral-top-monomial-dual-without-weight-loss.md). Write A=R[y_i]/(G_i), where the released box has G_i=y_i^(a_i)+T h_i with strict weight drop in the corrections and a unique basis of complementable monomials. Let λ read the top box monomial b_Ω, of weight W. The pairing λ(ab) is unimodular, even if the trace pairing is not. We identify the exact difference using a two-copy polynomial, without a separability or a characteristic hypothesis.

For two independent box points x,y set
\[
D_{ij}(x,y) =
\frac{G_i(x_1,\dots,x_j,y_{j+1},\dots)-G_i(x_1,\dots,x_{j-1},y_j,\dots)}
{x_j-y_j}.
\]
The quotient is a polynomial; substituting x=y gives ∂G_i/∂x_j. Let B(x,y)=det D in A⊗_R A. Telescoping gives D(x,y)(x−y)=G(x)−G(y)=0 in this tensor algebra. The adjugate implies (x_j−y_j)B=0 for every j. Thus K(a)=(id⊗λ)(B(1⊗a)) is A-linear in a.

Every determinant term for B has weight at most W, because the divided difference in column j subtracts w(y_j), and the leading weight in row i is a_i w(y_i). The top-weight part is exactly
\[
\prod_i \sum_{r=0}^{a_i-1} x_i^r y_i^{a_i-1-r}.
\]
Indeed, the leading pure powers contribute only to the diagonal of D, and any correction strictly decreases weight. Reduction in either copy can never increase weight. To extract λ on the y side, the lower-weight terms cannot contribute, as the y top already weighs W. The leading expression contributes exactly 1. Hence K(1)=1, so K is the identity. This proves directly that B is the inverse tensor of the actual integral top pairing.

Now restrict x=y. The resulting element is J=det(∂G_i/∂y_j). If B=Σ e_i⊗e_i^∨ in dual bases, then J=Σ e_i e_i^∨. Consequently
\[
\operatorname{Tr}_{A/R}(m_a)=\lambda(Ja),\qquad
\operatorname{disc}(A/R)=\det(\lambda(b_\alpha b_\beta))\,\operatorname{Norm}_{A/R}(J).
\]
The first equality is the trace computed from the dual coordinate functionals; the second follows by multiplying the λ-Gram matrix by the multiplication matrix of J. The first factor in the discriminant formula is exactly the sign of the complement permutation (the remaining triangular diagonal is 1). Both identities apply at finite precision without dividing by p, by T, or by a determinant.

On the actual special fiber T=0, J=(∏a_i)b_Ω. The trace is therefore only rank times the constant coefficient, while λ is still perfect. For example, in characteristic two with x²=y²=0 the entire operator trace pairing is zero, not merely the traces of selected powers, but the complementary pairing is a permutation matrix of rank four. On this fiber the Cayley–Hamilton norm cannot itself replace the complementary pairings.

**What is and isn't transferred.** This is a polynomial Jacobian of the box equations, not the planar Jacobian conjecture. It uses the two marked copies to separate the trace's arithmetic multiplicity from the integral dual. The released determinant is not replaced, J is not assumed invertible, and the identities give no global height or selector guarantee. An actionable source test is to read the Smith factors of multiplication by J in the very same weighted box; those are exactly the trace pairing's Smith factors wherever the coefficient base is specialized to a DVR.

## A full local Smith profile, not just a determinant

Over a DVR with uniformizer π, take a binomial box G_i=y_i^(a_i)−u_i π^(s_i) with units u_i. In each coordinate multiplication by a_i y_i^(a_i−1) is a weighted permutation: the input exponent zero does not wrap, and all a_i−1 positive exponents wrap once. Thus, in mixed coordinates, each Jacobian Smith exponent is
`Σ_i v_π(a_i) + Σ_(i: β_i>0) s_i`, once for each box address β. Equivalently the multiplicity-generating polynomial is
`z^(Σ_i v_π(a_i)) Π_i (1+(a_i−1)z^(s_i))`.
No splitting field or root labelling is used. For example, over Z₃ the box (x³−3²,y²−3³) has trace Smith exponents 1,3,3,4,6,6; its total discriminant valuation 23 misses intermediate precision jumps. The common top coefficient pairing is unimodular throughout. This example computes actual local multiplicities for a finite binomial comparison family; it does not infer those binomial equations in the released arithmetic specialization.
