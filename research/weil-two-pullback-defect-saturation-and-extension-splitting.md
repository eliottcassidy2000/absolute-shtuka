# The two-pullback correction separates into saturation loss and a torsion extension

The [clipped two-pullback exact sequence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bab945297b7f95ba20c73220ecc4c2582ad39c9/research/heraclitus-two-pullback-clipped-defect-correction.md) computes how much a second constraint sees of a false kernel modulo π^h. There are two algebraically distinct reasons for that correction. One can persist forever; the other is a connecting map in a finite torsion extension. In particular there is an exact criterion for **zero correction at every depth**, not just a bound at one depth.

Let F:A→B and G:A→C be maps of finite free modules over a DVR and set K=ker F, H=G|K. Write J=(F,G)(A) and S=Sat_(B⊕C) J, where Sat means intersection of the fraction-field span with the integral ambient lattice. Let P be the projection of S into B. Define the finite torsion modules
```
U = Sat_B F(A) / F(A),    Z = P / F(A) ⊂ U,
V = S / J,                W = Sat_C H(K) / H(K).
```
There is a canonical exact sequence 0→W→V→Z→0. Indeed projection is surjective by definition of P, and its numerator kernel is S∩C=Sat_C H(K) by taking fraction-field kernels first. Its denominator kernel is J∩C=H(K).

For a finite module X write X[h]={x:π^h x=0}. Let ∂_h:Z[h]→W/π^h W be the connecting map (lift to V, multiply by π^h, then take its class). The correction from the two-pullback formula is exactly
```
length(U[h]/Z[h]) + length(im ∂_h).
```
By Smith form the three clipped defects of F, (F,G), and H are the lengths of U[h], V[h], and W[h]. The multiplication-by-π^h exact-sequence diagram gives
`length V[h]=length W[h]+length Z[h]−length im ∂_h`;
subtract to obtain the result. The first term is the portion not projected from the joint saturated lattice. It eventually becomes length(Sat F(A)/P). The second vanishes once π^h kills V.

Consequently the correction is zero for every h iff (i) P=Sat F(A), and (ii) the extension 0→W→V→U→0 splits. Necessity of (i) follows at large depth. If all connecting maps vanish, choose a cyclic decomposition of U; a generator of length d lifts to an element annihilated by π^d, by ∂_d=0. These lifts give a section. Sufficiency is immediate.

## The two losses can occur separately

* Take F(x)=π^a x and G(x)=x. The joint image is saturated, and its projection is only π^a O. Here V=W=Z=0, U=O/π^a; all correction is persistent projection loss.
* Take F(x,y)=π^a x and G(x,y)=x+π^b y, a,b>0. The joint saturation projects onto B; U=O/π^a, W=O/π^b, V=O/π^(a+b). All correction is the nonsplit connecting term, namely min(h,a)+min(h,b)−min(h,a+b). It vanishes from depth a+b onward even though it is positive at smaller depths.

The [fixed-frame atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md), [observation boundary catalog](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md), and [restriction-vs-lifting distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/structural-backfill.md) explain the two different retained data: the saturated projection and the extension class. The original Lean inequality is only a source comparison; this note proves the decomposition in ordinary DVR lattices, not an abstract reduction or Frobenius descent theorem.
