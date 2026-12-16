# The quartic repair fiber has an exact Witt lifting obstruction

The [finite-field quartic normal form](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d6688269208cb659d6a3323f793ffe0aa578ebfb/notes/quartic-frobenius-cross-ratio-descends-to-one-rational-module.md) identifies all descended repairs with invariant subspaces of one base-field operator. The next comparison needs the operator at integral precision: even with identical chart ranks and identical special-fiber repair lattices, a candidate may fail to lift at an arbitrarily late digit.

This note uses actual unramified Witt lattices and finite étale descent. A lifted repair means a descended direct summand satisfying the six exact pair-splitting equations in the complementary chart; it is not a claim about an independently defined optimization over nonsaturated integral subobjects.

## The cross-ratio normal form lifts integrally, including at 2

Let O=W(F_q), O'=W(F_(q^4)), and σ the coefficient Frobenius fixing O. In the quadratic intermediate ring choose α with α+σ(α)=1 and non-base residual value. Such a residual value exists for every q, and trace-surjectivity lifts it with trace exactly one. Let δ=α−σ(α)=2α−1, a unit. For an O-linear operator S put
```
T=α I+S/δ,     T(T−I)=Q(S),
Q(z)=z²/δ²+z+α(α−1) ∈ O[z].
```
The roots of Q modulo p are the two distinct conjugate non-base values −αδ and (1−α)δ. Suppose Q(S) is invertible, so T and T−I are invertible. Put A=O[S], a finite torsion-free, hence free, commutative O-algebra. The norm on (O'⊗A)^× onto A^× is surjective: modulo p this is the finite-algebra norm from the finite-field proof (first reduce the nilpotent radical, then lift by trace). At every subsequent Witt digit a unit correction 1+p^j x changes the norm by 1+p^j Tr(x) modulo p^(j+1); the trace is onto by finite-field trace surjectivity and freeness. Completeness gives an exact norm solution c with N(c)=Q(S). Here Q(S)^(-1) belongs to A by Cayley–Hamilton.

Use b=c^(-1)σ. Then bTb^(-1)=I−T and b⁴=Q(S)^(-1), so the [quartic chart matrix](https://github.com/eliottcassidy2000/absolute-shtuka/blob/95a2822d77f64f79ba84b654bcb7ce940e8a2f0a/notes/quartic-complementary-frobenius-median-cross-ratio.md) gives genuine order-four semilinear descent on the ambient Witt lattice. A simultaneous split summand is D⊕D, as the elementary axes/diagonal argument holds over every O'/p^j; the fourth asks T(D)=D. Since T is affine in S with unit slope, this condition is S-invariance. On such a summand c and c^(-1) preserve D, so b-invariance becomes σ-invariance. By finite étale descent the lifted repairs are exactly S-stable direct summands over O/p^j. The argument needs no division by two: α and δ are the integral replacement for the characteristic-dependent centering.

## The one-step obstruction is a marked Sylvester cokernel

Take a stable direct summand D_j modulo p^j and choose any free lift and a complementary chart modulo p^(j+1). In these coordinates the lower-left block of S is p^j C, with C taken modulo p. Let A₀ be the induced endomorphism on the special fiber D₁ and B₀ the endomorphism on the quotient E₁/D₁. Every one-digit lift of D_j is the graph of p^j X, where X:D₁→E₁/D₁. Computing the lower-left graph condition gives precisely
```
C + B₀ X − X A₀ = 0.
```
The quadratic term disappears modulo p^(j+1) because 2j≥j+1. A different preliminary lift adds an image of the same Sylvester map, hence the obstruction is the well-defined class of C in its cokernel, with the source and quotient named. If it vanishes, the lifts are a torsor under Hom_(k[t])(D₁,E₁/D₁), so there are exactly q^dim(Hom) of them. In particular disjoint spectra give a unique continuation at every digit, while a common eigenvalue can carry a nonzero extension obstruction invisible on the residue fiber.

## No finite residue depth is enough

Over any k take a two-by-two matrix C₀ with irreducible characteristic polynomial, and let C be an integral lift. Compare S=0 and S'=p^N C for arbitrary N≥1. Their matrices, and T, agree through precision p^N. So can the norm lifts used for b: choose the same initial c modulo p^N and solve the further norm discrepancies by the digit trace argument. Thus the actual Frobenius chart carriers can agree through that precision.

Every special-fiber line is a repair for both carriers, and every line summand modulo p^N is stable in both. In the first carrier every such line lifts forever. In the second carrier at precision p^(N+1) the graph condition is exactly invariance of its residual line under C₀; none exists. This realizes an arbitrarily delayed first failure with identical finite repair lattice and identical pairwise complement observations before the critical digit. It is an integral obstruction to split-repair lifting at one prime, not the construction of a cross-prime global object.
