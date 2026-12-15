# The three-way mark in the first fresh Project 11 stage

The [number-field and rational vanishing interface](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L78-L101) contains a concrete three-way mark, beyond knowing three marginal ranks or all pairwise lifting images. At a fixed prime and stage j, let W be the intersection of the two upper weight cuts. At j=0 the old null space is zero. With f a fixed labeled factor, put
```
E_f = W ∩ ((span U_(0,f) + relationSpace) · weightAtMost(1,k)).
```
For three chosen factors f₁,f₂,f₃, the mark is the **same coefficient vector G** in the three E_f. The block presentation keeps independent membership witnesses x_i but ties all outputs to G. The observed row is the evaluation of the common G at the marked integer Witt point. This aims at the fresh output, not a canonical choice of the three x_i. At a later stage keep the old term separate and include the previous null space in each membership branch.

The reading edition [StageMembershipLifting](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Edition/P/ExplicitBounds/S/StageMembershipLifting.lean) explicitly proves the infimum by `(Submodule.mem_iInf _).2 fun f => ...`: the homogenized left side does not change with f, whereas the membership certificate and Bézout identity do. [VanishingFromLoweredSystem](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Edition/P/ExplicitBounds/V/VanishingFromLoweredSystem.lean) splits old from fresh and transfers the evaluation only after verifying that fresh membership. This is a source-level place to preserve the mark, not proof that particular witness coefficients are transported canonically.

## An adjacent-depth test on a *proposed* common chart

Fix a common marked integral presentation for these three branches and the two weight cuts. At coefficient levels h and h+1, let P_ij be the projection onto the shared output of the level-(h+1) equalizer for branches i and j, reduced to level h. Define P_123 by the full equalizer. Compare the **subgroups in the same marked output**, not their dimension or abstract isomorphism type:
```
P_123 ⊆ P_12 ∩ P_13 ∩ P_23 .
```
The quotient is a three-way lifting defect. For the actual proof one can additionally project to the named evaluation and ask whether the lost common polynomials are visible there. This is not the same test as intersecting three abstract ranks. The [two block-index formula](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e2259d792ca1131f09bbbf7da83debde280ef597) computes the image sizes after the common chart and the output map have been specified. If changing the number of Witt *coordinates* rather than just the coefficient precision, the compatibility of the monomial menu and two cuts under truncation has to be proved separately; nothing here silently identifies those changes.

**Exact failure at every depth.** In three coordinates over Z/p^(h+1), take the three branches x=0, y=0, x+y+p^h z=0. Each pair lifts **every** vector (0,0,z) of the level-h line, with distinct corrections allowed upstairs. All three together impose p^h z=0 mod p^(h+1), and so reduce to just the multiples of p on that line. The two branch diagrams with last equation x+y+p^h z=0 versus x+y=0 have identical reductions and all the same pairwise lifting images at level h. The named evaluation z distinguishes the common lifting images by one digit. This is a module-level falsification fixture for a proposed decoder, **not a claim that these specific matrices occur in the release**.

```js

function liftTest(p,h){
 const H=p**h,L=H*p;
 const rows=[([x,y,z])=>x%L===0,([x,y,z])=>y%L===0,([x,y,z])=>(x+y+H*z)%L===0];
 const got=[new Set(),new Set(),new Set(),new Set()];
 for(let z=0;z<L;z++){
  const r=(L-H*z%L)%L;
  for(const [i,a,x] of [[0,[0,1],[0,0,z]],[1,[0,2],[0,r,z]],[2,[1,2],[r,0,z]],[3,[0,1,2],[0,0,z]]])
      if(a.every(j=>rows[j](x)))got[i].add(z%H);
 }
 if(got.slice(0,3).some(s=>s.size!==H)||got[3].size!==H/p||[...got[3]].some(z=>z%p))throw Error([p,h]);
}
for(const p of [2,3,5,7])for(let h=1;h<=4;h++)liftTest(p,h);

```
