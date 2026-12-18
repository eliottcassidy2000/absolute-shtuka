# The persistent precision cost of a marked Witt evaluation

Start from the [exact finite-depth targeted Smith rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b08c2db0e650d9b1d3834244a406d4fbf74e960a/sources/riemann-witt-targeted-smith-precision-for-evaluation.md). It distinguishes the evaluation of a coefficient-linear map from the full Hom kernel. This note separates transient precision losses from a canonical persistent one, and gives the corresponding tensor check. It concerns proposed finite integral charts, not the extracted Lean witness.

Work over R=Z localized at p. Let D:X→Y be compatibility equations between free R-modules, and E:X→T the marked evaluations, with T finite free. Put K=ker D, I=E(K), and let I_sat be the saturation of I in T. Write π:T→T/I_sat. For each nonzero Smith direction v_i of D, let a_i be its Smith valuation and b_i be the valuation of πE(v_i) in the free quotient T/I_sat (b_i=∞ if zero). Let s(k) be the minimum input precision for the evaluated image mod p^k.

Then for all sufficiently large k,
```
s(k)=k+λ,       λ=max(0, max_i(a_i−b_i)).
```
The number λ is canonical without Smith bases. The rational map `R_E:D(X)⊗Q → (T/I_sat)⊗Q` determined by `R_E(Dx)=πE(x)` is well defined. The persistent overhead is the least λ≥0 for which `p^λ R_E` sends the saturation of D(X) in Y into T/I_sat.

## Transient and persistent terms

Choose a complement T=I_sat⊕U. For a Smith vector v_i, its evaluated class has two parts: torsion in I_sat/I of order p^(c_i), and a free component of valuation b_i. Once k≥the exponent of the entire torsion group, the additive order of the class modulo I+p^k T is p to the power `max(c_i, k−b_i, 0)`. Substitute into the finite-depth rule. Each torsion contribution is bounded independently of k. Every nonzero free component has eventual order p^(k−b_i), from which the asserted λ follows. Directions with b_i=∞ never affect the eventual overhead, regardless of how large a_i was. The saturation of D(X) has a basis obtained by dividing each nonzero Smith column by its Smith factor, proving the intrinsic interpretation.

Example: let D=diag(p⁸,p⁴,0) and E(x,y,z)=(p³ y, x+p² z). The x direction causes a transient requirement of depth 10 for k≥2, but is torsion only. The y direction imposes one extra digit once k≥4. The exact sequence begins s(1)=9, s(2)=s(3)=10, and s(k)=max(10,k+1) for k≥4. The full kernel would keep paying eight extra digits.

## Independent tensor charts

For two charts use the separate tensor compatibility equations `D_1⊗1` and `1⊗D_2`, and evaluate via `E_1⊗E_2`. The joint integral kernel is K_1⊗K_2, and the saturation of its evaluated image is `I_{1,sat}⊗I_{2,sat}`, since both factors are primitive direct summands as R-modules. A domain Smith tensor has compatibility valuation min(a_1,a_2), where kernel directions have valuation infinity. Choose free complements U_i to I_{i,sat}. Every component that survives the evaluated saturation quotient belongs to
```
U_1⊗I_{2,sat},  I_{1,sat}⊗U_2,  or U_1⊗U_2.
```
If a component has U_i on side i, then that side cannot be a kernel direction. Its own projected valuation is at least a_i−λ_i, and the other integral tensor factor cannot lower that valuation. Therefore
```
λ_tensor ≤ max(λ_1,λ_2).
```
If both integral kernel images contain a primitive vector of their respective targets, equality holds: take a direction attaining either positive offset and tensor it with such a primitive kernel evaluation on the other side. Its compatibility valuation is unchanged, and its surviving projected valuation is unchanged. If the other evaluation is uniformly divisible by p, the inequality may be strict; for example, tensor a chart D_1=p^a,E_1=1 with the entirely compatible one-dimensional chart D_2=0,E_2=p^c. The persistent offset goes from a to max(0,a−c).

This is the persistent-offset counterpart of [exact modular Hom recovery](https://github.com/eliottcassidy2000/abstract-structures/blob/d321d5ef27b49949b33752670f1752d54b822e43/abstract-concepts/witt-hom-base-change-sharp-smith-precision.md). It separates torsion caused by the chosen marked quotient from the denominator of the transported free evaluation, and separates compatibility under tensor from the regular-summand count. Actual cross-prime comparison maps and Frobenius equivariance are still needed.
