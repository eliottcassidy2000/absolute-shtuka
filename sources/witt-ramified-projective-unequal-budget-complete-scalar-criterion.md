# A complete scalar criterion for ramified unequal projective determinant budgets

The [rank-four (5,7) obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8ced3334ed923c56056300ff14a835c64f452391/sources/witt-ramified-unequal-projective-budget-actual-obstruction.md) shows that ramified active-bank SL tests are insufficient. The missing condition is nevertheless a **single scalar membership problem**, not a search through noncommuting frame matrices.

Let L/F be a finite unramified cyclic extension of any ramified local base, and let marked projective semilinear clocks have named coefficient powers τ_i and requested digit precisions k_i. For this statement assume the clocks admit a GL projective comparison frame G at all the requested precisions. Such a G can be constructed by projective descent on the active banks and moving between levels: each fixed projective matrix is represented over the fixed coefficient ring by Hilbert 90 for the étale truncated extension, and these fixed-ring projective corrections lift. There is no determinant condition in this first construction.

Define the subring of unequal marked invariants
```
S = {a∈O_L : τ_i(a)≡a mod π^(k_i) for every i}.
```
Then the requested profile has a common **SL** projective frame iff
```
det G ∈ S^× · (O_L^×)^n.
```
This criterion includes all compatibility across levels and is independent of the chosen GL frame.

## Normalize one physical entry

Every other projective frame for the same profile is of the form [G C], where [C] is fixed by each τ_i modulo that mark's own precision. Take an actual invertible matrix representative C over O_L and pick one unit matrix entry u. For each mark, τ_i changes C by a scalar modulo π^(k_i). It changes the chosen entry by precisely the same scalar. Thus D=u^(−1)C is fixed **entry by entry** at the required precisions and lies in GL_n(S). Its inverse lies there too, since a unit in S has its inverse in S, by the defining congruences. Therefore det C belongs to (O_L^×)^n S^×. Conversely any product u^n d in that group is the determinant of the allowed correction u·diag(d,1,…,1). This proves the criterion including sufficiency, with no requirement of lifting a particular truncated scalar representative. Normalizing one entry avoids comparing incompatible determinant corrections on different overlaps.

## Exact computation

Equivalently solve one coupled unit equation for x:
```
(τ_i(x)/x)^n = τ_i(det G)/det G  mod π^(k_i)  (all i).
```
Indeed y=det G/x^n then belongs to S^×, and multiplying G by diag(y^(−1),1,…,1) and x^(−1) gives determinant one. For finite budgets K=max k_i, use the [principal-unit digit presentation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f07da0e2cac098d7cd0be5bb5d4227fcf2beede9/sources/witt-scalar-return-polynomial-smith-without-seed-enumeration.md) at depth K, together with the product of truncations at the different k_i. Each ratio map is a homomorphism computed on the marked principal-unit generators. The target's joint membership in its image is an exact Smith test. Its Teichmüller component is a system of congruences in one cyclic residue-unit group: when τ_i acts by a residue power c_i, the source exponent is multiplied by n(c_i−1) for that component. Treating the principal and Teichmüller factors separately is valid because their orders are coprime; the **individual clock tests are not independent within either factor**. For unbounded precisions the same criterion applies integrally, or one uses compactness of O_L^× and compatible membership tests to obtain the correction.

The physical structure is a projectively fixed **line of matrices**, made into a literal fixed matrix by retaining one marked unit entry. In the ramified counterexample the corresponding scalar class is detected by the absolute trace of the valuation-four digit. This theorem gives a constructive local ramified gluing test; it does not assume the independent clocks occur in the released Witt completion.
