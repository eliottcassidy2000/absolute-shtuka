# Exact persistent precision under tensor products of marked integral charts

The [persistent-offset theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f42a54faca12294873184eb9c8f2083cf09688a6/sources/witt-targeted-precision-persistent-offset-and-tensor-check.md) bounds the tensor overhead by the larger of the factor overheads. Here is an exact formula from per-factor filtration data, and a consequence: repeated tensoring of the **same** chart can strictly reduce its persistent precision requirement.

In factor i, work over R=Z localized at p, with free modules and maps D_i:X_i→Y_i (compatibility) and E_i:X_i→T_i (evaluation). Let K_i=ker D_i and I_i=saturation of E_i(K_i) in T_i. For integer t≥1 define
```
X_i(t) = {x : D_i x∈p^tY_i}.
u_i(t) = valuation of the content of E_i(X_i(t)) in T_i.
w_i(t) = valuation of the content of E_i(X_i(t)) in T_i/I_i.
```
Content valuation is the largest exponent of p dividing the whole image, with +∞ for image zero. The tensor chart uses independent compatibility equations in each factor and evaluates by ⊗ E_i. Its exact persistent overhead is
```
Λ = max(0, max_(t≥1,i) [ t − w_i(t) − Σ_(j≠i) u_j(t) ]).
```
Although the full simultaneous solution module at depth t need not be the tensor product of the individual solution modules at that depth, the displayed recipe gives the exact *persistent* offset. It makes no assertion about the finite small-depth torsion transient.

## Proof

Choose input Smith bases for D_i, and call the valuation of a basis direction a_j (include +∞ for a kernel direction). If a direction v has evaluated content β in the quotient T_i/I_i and content e in T_i, then on X_i(t) it contributes β+(t−a_j)_+ and e+(t−a_j)_+, respectively. This follows directly from the diagonal compatibility equations.

The independent tensor compatibility equations split by tensor basis direction. On a pure basis tensor the effective Smith valuation is a_min=min_j a_j: the several resulting coordinates in the direct-sum target are a vector of p-powers with that gcd, and the target coordinates for distinct input basis tensors are disjoint. The saturated true evaluation image is ⊗ I_i, since the true kernel is ⊗ K_i and each I_i is a primitive direct summand. Choose complements U_i to I_i. Projection modulo ⊗ I_i of a product of evaluated vectors retains precisely the components with at least one U_i. Its content valuation is thus min_i [β_i+Σ_(j≠i)e_j], using the direct-sum decomposition and additivity of content on pure tensors. The persistent-offset theorem now gives Λ as the maximum over basis tuples and one projected factor i of the positive part of
```
a_min − β_i − Σ_(j≠i)e_j.
```
Tuples entirely in the kernel have all β_i infinite and do not enter.

To get the claimed coordinate-free formula, expand the minima defining w_i,u_j at a fixed t. For each chosen tuple the combined contribution is
```
t − Σ_j(t−a_j)_+ − β_i − Σ_(j≠i)e_j.
```
The maximum over t≥1 (allowing 0 for the outer positive part) of its first two terms is a_min: it is achieved at t=a_min, and for t>a_min at least one subtraction pays every extra step. Interchanging finite maxima with this maximum proves the formula and shows that no t beyond the largest nonzero Smith valuation is needed.

## Self-tensor saturation and a sharp staircase

For s identical factors the offset becomes
```
Λ_s = max(0, max_t [t−w(t)−(s−1)u(t)]).
```
Thus Λ_s is nonincreasing and eventually stabilizes at the maximum attained on depths where the unprojected evaluation still has a unit, u(t)=0 (or zero if none). In particular eventual loss of all persistent extra precision is possible, even with factors having nonzero offset. This differs from the tensor rule for *counting free summands*.

For a two-coordinate example with a≥b+c and c≥1, take D=diag(p^b,p^a) and E(x,y)=x+p^c y. Then K=0 and u=w. The formula gives
```
Λ_s = max(b, a−s c).
```
Indeed at t≤b the minimum valuation is zero; for b<t≤a it is min(t−b,c), so t−s u(t) is largest at one of the endpoints b or a. For t>a the expression stops increasing. For b=0 this realizes an arbitrarily long strict drop followed by zero; for b>0 it exhibits a nonzero persistent floor.

The [fixed-depth Smith cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/d321d5ef27b49949b33752670f1752d54b822e43/abstract-concepts/witt-hom-base-change-sharp-smith-precision.md) concerns the full kernel rather than the marked free quotient. The [rank-one tensor erosion criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/232d2d361513aa2536b9e0f53ad901e6a7b2672b/sources/witt-rank-one-tensor-support-and-direction-erasure.md) concerns discarded names rather than valuation. The [single-scalar normalized Frobenius tower](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fe5a904ea14ea31e133a3b00c97fcd353b2792ae/sources/witt-two-depth-normalized-frobenius-tower.md) gives a different form of precision stability across changing windows. None of the three establishes that the source’s actual Lean operator realizations share the common integral charts used here.
