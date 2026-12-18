# Coupled Witt digit reads lose multiplicative closure at the first higher digit

The [released Witt coefficient shift](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-13/src/P/M62172.lean#L39-L104) and [original terminal-omission argument](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-13/src/P/M82888.lean#L51-L121) use named slot operators. The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/c3a8a4741ea9b063875c8935547df19f3f39c0c7/Edition/P/CoordinateModels/W/WittExponentialCoefficientIdentities.lean#L46-L119) remains on c3a8a4741ea9b063875c8935547df19f3f39c0c7. Our [regular-module computation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2a1fe22d076ad793fb696f58f491f5dc9ddc58f5/sources/heraclitus-original-witt-regular-module-over-invariants.md) concerns linear kernels. A separate obstruction appears when one wants all products of the retained directions to remain in a coupled kernel.

Work in the polynomial subring on the first coordinates x_i of the named Witt slots. Their translation law is x_i↦x_i+η_i, since the first ghost coordinate is the first Witt coordinate (see [Hesselholt's Witt-vector notes](https://math.mit.edu/~larsh/papers/s03/wittsurvey.pdf#page=1)). Let q=p^j with j≥1 and D=Σ b_i D_(q e_i), where the b_i are fixed scalars, nonzero on r slots. Every linear form is killed by D individually. For a subspace W of coefficient vectors of linear forms, the polynomial algebra K[W] is killed by D **if and only if** the following q-linear form vanishes on W in every argument:

    T(v_1,…,v_q) = Σ_i b_i v_(1,i) ··· v_(q,i).

In particular over a perfect field at most floor(r/2) independent active linear directions can be retained multiplicatively, and this maximum is attained; inactive directions can all be added. The diagonal evaluation T(v,…,v) is insufficient. Its characteristic-p collapse forgets the mixed products.

## Proof and sharp boundary

Necessity: evaluate D on the product of any q linear forms in W. The coefficient of a pure η_i^q must take one η_i from every factor, and equals the corresponding product of entries. For sufficiency choose a basis with forms L_1,…,L_d. For each i, the coefficient of u^q in F(L_1+v_(1,i)u,…,L_d+v_(d,i)u) is a sum over multi-indices I of total q, with each term equal to the ordinary multivariate Hasse derivative ∂^[I]F at the L's times ∏_a v_(a,i)^I_a. Summing in i with weights b_i kills each term by T. This avoids division by factorials.

Project W to the r active coordinates and discard any active coordinate identically zero on its projection. After extending to an infinite field, choose v in that projection nonzero on every remaining coordinate. Fix q−2 arguments of T to v. The two remaining arguments see a nondegenerate diagonal bilinear form, with entries b_i v_i^(q−2). A totally isotropic subspace for that form has dimension at most half the number of retained active coordinates by W⊆W^⊥. This proves the upper bound, including for finite K by scalar extension. For attainability pair the active coordinates. On each pair use the single form x_a+c x_b with c^q=−b_a/b_b, which exists over a perfect field. Disjoint supports remove all cross-pair products, and these floor(r/2) directions meet the condition. The order-one case j=0 instead gives an ordinary derivation and the active hyperplane Σ b_i v_i=0; that is why the first higher digit changes the rule.

Even a *largest* safe subalgebra need not exist. With three active slots of unit weights, each of K[x_1−x_2] and K[x_1−x_3] is individually killed. But D((x_1−x_2)(x_1−x_3)^(q−1))=1, because only the x_1 pure translation contributes. No safe algebra contains both. In characteristic two at j=1, the criterion is exactly total isotropy for the usual binary dot product (not merely that all generators have even weight). The following replay exhausts these isotropic subspaces up to eight active slots.

For uncoupled named slots there is a contrasting simple test: an arbitrary finite menu of the individual bottom-coordinate digits produces a kernel that is a subalgebra exactly when the selected digit indices in each slot are an initial segment. Sufficiency is the [coordinate-power invariant ring](https://github.com/eliottcassidy2000/absolute-shtuka/blob/54299eed26779fa29737ac1fda2b7b631445f100/sources/heraclitus-original-witt-frobenius-kernel-operator-digits.md) for that slot's chosen depth. If j is selected but j−1 is not, both x_i^(p^(j−1)) and x_i^((p−1)p^(j−1)) are killed by all selected operators: lower derivatives vanish by Frobenius and higher ones by degree. Their product is not killed by the selected j. This proves necessity. The coupled calculation is local algebra only: it neither contradicts the published named-slot elimination nor supplies an absolute comparison functor or cross-prime gluing.

```js
const par=x=>{let r=0;for(;x;x&=x-1)r^=1;return r;};
function isotropic(r){
 const layers=[new Map([["0",[0]]])];
 for(let d=0;d<r;d++){
  const more=new Map();
  for(const S of layers[d].values())for(let v=1;v<1<<r;v++){
   if(S.includes(v)||par(v)||S.some(w=>par(v&w)))continue;
   const T=S.concat(S.map(w=>v^w)).sort((a,b)=>a-b);more.set(T.join(","),T);
  }
  if(!more.size)break;
  layers.push(more);
 }
 if(layers.length-1!==(r>>1))throw Error("dimension");
 return layers.map(M=>M.size);
}
console.log(Array.from({length:8},(_,i)=>isotropic(i+1)));
```
