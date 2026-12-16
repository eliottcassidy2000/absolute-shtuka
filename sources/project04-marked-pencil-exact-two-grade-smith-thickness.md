# Exact two-grade Smith thickness of the marked canonical pencil

The [two-degree specialization example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/118a91267c72ce2e73f010c20c97c09cca143668/sources/project04-marked-canonical-pencil-two-degree-specialization.md) has a missing section in each of grades 3 and 4 over the special fiber. The jump counts alone do not specify the integral comparison. Over the **same** DVR Z_7, move the same marked pole by 7^e instead of 7. The missing dimension is still one in each grade, but the exact torsion comparison is now Z_7/(7^e) in both grades.

## One family, same special mark, varying integral thickness

Let R=Z_7 and X be the smooth proper genus-two model y²=x⁵−x+1. Put P₀=(0,1), P₀⁻=(0,−1), a=7^e with e≥1, and let P_a=(a,y_a) with y_a≡1 modulo 7. Hensel gives y_a and the special curve is smooth. The divisor B_a=P_a+P₀⁻+4∞ is the pole divisor on both fibers of
```
x² + (y+y_a)/(x−a) + (y−1)/x .
```
The finite poles have unit leading coefficients; at a=0 on the special fiber the two quotients give 2y/x, so neither pole disappears. At infinity x² has the largest pole order. Let ω=dx/y. The divisor of xω³ is P₀+P₀⁻+4∞, so the marked lines in the two possible bad degrees are
```
L_3 = O(P₀−P_a),       L_4 = ω_X(P₀−P_a).
```
The generic points P₀ and P_a are distinct, and their difference is not principal (it would give a degree-one map to the line). Thus every e gives the same generic and special dimensions as the original pencil example. It is the torsion exponents, not the jumps, that change.

## Compute the two exact cokernels

Near the positive section P₀, x is a local equation for P₀ because the hyperelliptic projection is étale there. It trivializes O(P₀) by 1/x also at P_a. Use the restriction sequence
```
0 → O(P₀−P_a) → O(P₀) → O(P₀)|_(P_a) → 0.
```
The middle line has H⁰=R·1: on any fiber a nonconstant section would be a function with a single simple pole, and 1 is nonzero on the special fiber. In the indicated trivialization that generator evaluates to a. H¹(O(P₀)) is free of rank one by constant fiber dimensions and cohomology and base change. The long exact sequence therefore identifies the torsion submodule of H¹(L_3) with R/(a).

Tensor the restriction sequence by the relative canonical line. Now H¹(ω_X(P₀))=0 on both fibers and over R, and H⁰(ω_X(P₀)) has basis ω,xω; the canonical subspace already has the full fiber dimension. In the trivialization ω/x, evaluations are a,a², generating precisely (a). Consequently H¹(L_4)=R/(a) and H⁰ over R is the free rank-one kernel. Both Smith exponents equal e without a ramified base change or a new differential frame.

Over R/(7^k), the cokernel of the marked section reduction map in either grade is the 7^k-torsion of its H¹. As an R-module it is R/(7^min(e,k)). In every other grade the earlier two-degree gate gives no torsion defect. Hence special-fiber ranks, generic ranks and both pencil-generator profiles can all agree for two choices of e while their comparisons disagree at finite integral precision. This is the marked pole analogue of remembering degeneration thickness rather than just its support; it is not a uniform arithmetic height estimate or an absolute shtuka.

## The overlap also retains a projective direction

The two torsion groups are linked by multiplication by the same canonical pencil (s,t)=(ω,xω). In the evaluation diagrams above, these maps multiply the restriction value at P_a by 1 and a, respectively, after using 1/x and ω/x as frames. Hence on R/(a) torsion, s is the identity and t is zero. They do not act like two independently chosen elementary divisors.

More generally let u be any element of 7R and replace the fixed positive point by P_u=(u,y_u), the moving point by P_(u+a), and the fixed negative pole by the conjugate of P_u. Take the same mark 4∞ and use the same pencil (ω,xω). The previous pole function works with x−u−a and x−u in its denominators, and the proof uses x−u as the local equation. Thickness is again a=7^e in both grades, but now the pencil maps on torsion are (1,u+a)=(1,u) modulo a. With s,t treated as fixed degree-one polynomial variables, the entire graded boundary-torsion module is a shift to start in grade 3 of
```
(R/(a))[s,t]/(t−u s,s²).
```
Thus every u modulo 7^e with u≡0 modulo 7 gives the **same** special pencil, the same generic and special section dimensions and identical Smith exponents, while the marked pencil reads u modulo 7^e exactly. Changing u within 7R cannot be absorbed by changing generators of the two cyclic torsion groups while fixing the names s and t: their projective ratio is invariant. The relative pole mark records position as well as thickness without choosing a new frame at each level.
