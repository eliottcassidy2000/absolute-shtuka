# Divided Gram entries classify arbitrary marked tuples on equal alternating strings

The [primitive multimark Witt-jet test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1107d81ba75fbd57ea20b77f48fb582bf8743da/sources/littlewood-frobenius-primitive-multimark-witt-jets.md) extends to ordered tuples with arbitrary dependencies and arbitrary marked heights. Keep the exact relation module in the named coordinates, then divide in a common Smith basis. Different pairs of marks require different precision. This is the homogeneous-string sector with a perfect **alternating** coefficient-ring pairing; mixed string lengths, nonalternating form modules in characteristic two, and cross-place gluing are not claimed.

## Complete orbit test

Let R=F[t]/(t^n), V a finite free symplectic R-module, and M:R^m→V the map sending each named generator to its marked vector. Put K=ker M. Choose an R-basis z_i of the domain in which

    K = sum_i t^b_i R z_i,    0 ≤ b_i ≤ n.

Zero marks are the b_i=0 coordinates and can be ignored. For b_i>0 write Mz_i=t^(n−b_i)u_i. The divided vector u_i is defined modulo t^b_i. The surviving u_i are independent mod t: if a nonzero residue relation existed, multiplying it by t^(n−1) would give a relation of the Mz_i with coefficients c_i t^(b_i−1), not all divisible by t^b_i.

Two ordered marked maps are related by an R-symplectic automorphism if and only if they have the same K as a submodule of the **named** domain and, in one common Smith basis for K, all their divided pairings agree at the following precisions:

    G_ij = <u_i,u_j> mod t^min(b_i,b_j).

Necessity follows by carrying the divided lifts across the isometry. Each residue is independent of lift choices. For sufficiency, choose arbitrary divided lifts in each tuple. Work up from degree h=1. If two pairings differ at degree h (having already matched lower degrees), then at least one endpoint has b_i≤h and its lift may be changed by t^h times a vector. The divided frame is independent mod t; hence a change can have a prescribed pairing with just one of the other frame vectors and zero pairing with the rest. Assign one adjustable endpoint to each mismatched pair and solve all these first-order corrections together. Products of corrections vanish in degree h. This argument only uses alternation, with no division by two. Induction makes the full Gram matrices equal without changing the original marks. The primitive truncated-ring Witt extension then gives the required isometry. Because the columns z_i form a basis, equality on the transformed marks gives equality on every original named mark.

## Frobenius test and actual local model

For a primary orbit of degree e over F_q, carry K as a named submodule around the orbit. At a representative require invariance under coefficient q^e-Frobenius. Over F[t]/(t^n), an invariant K has a model over F_(q^e): take the reduced echelon basis in the ordinary coefficient coordinates of F^(mn); its uniqueness makes each row fixed, and multiplication by t preserves the resulting base-field subspace. Use Smith form over the base ring to choose the common basis above. Each divided G_ij must then have fixed coefficients through min(b_i,b_j). This condition plus relation-module descent is sufficient, not just necessary.

To construct the descended frame, lift the truncated alternating matrix to a full alternating matrix over the base ring (use zero in unchecked positions). Its reduction is the realized Gram matrix of an independent tuple over the extension, so its rank and isotropic radical fit in the same symplectic ambient dimension over the base. Choose an independent residue tuple over the base with that Gram matrix by splitting hyperbolic pairs and extending its isotropic part. Lift it and correct pairings one coefficient at a time as above, now with no restrictions on the corrections. Multiply each new column by t^(n−b_i) and undo the Smith change of named coordinates. The complete orbit test identifies its extension with the original tuple. The primary orbit is assembled by the usual coefficient-field descent and trace pairing as in the primitive proof. This is a finite-field model up to change of symplectic frame, not a fixed-frame or global comparison assertion.

## The extra precision is real

Over F4[t]/t² on one symplectic pair (e,f), let the two marks be te and tαf for α∈F4 outside F2, at a rational eigenvalue. Every raw cross-pairing vanishes, and the full relation module tR⊕tR is rational. Each named linear combination has the same individual height after twist. But the divided pairing modulo t is α and becomes α², so the tuple does not descend. More generally for any 1≤a_i,a_j<n the raw pairing only sees the divided pairing modulo t^(n−a_i−a_j) (or nothing if this is nonpositive), whereas the actual cutoff is n−max(a_i,a_j). Put the varying coefficient at degree n−max(a_i,a_j)−1 in the second unit multiple of f to witness the missing final coefficient. When that degree is zero use the nonrational unit alone, not its sum with a higher-order term.

The same orbit-test proof works over an unramified finite Witt ring with p in place of t, given a common Smith basis. The divided-before-composing issue is related to, but is not the same invariant as, the [divided-square obstruction for scalar Smith tests](https://github.com/eliottcassidy2000/math/blob/0e4fc340aeeb71a07a11eb96435c5d76c3f0271a/research/weil-witt-scalar-smith-blindness-and-divided-square.md).

## Small exhaustive check

Over F2[t]/t² in symplectic rank two, there are 256 ordered two-mark maps and 48 symplectic frames. Exhaustive enumeration gives 16 orbits, and the relation module plus weighted pair entry distinguishes every orbit. The complete comparison can be replayed as follows (vectors pack two 2-bit ring coordinates):

~~~js
const mul=(a,b)=>((a&1)*(b&1))|((((a&1)*(b>>1))^((a>>1)*(b&1)))<<1);
const sm=(r,v)=>mul(r,v&3)+4*mul(r,v>>2);
const det=(v,w)=>mul(v&3,w>>2)^mul(v>>2,w&3);
const act=(v,w,x)=>sm(x&3,v)^sm(x>>2,w);
const val=v=>v===0?2:((v&5)===0?1:0);
const div=v=>val(v)===1?(v&10)>>1:v;
const GL=[],SL=[];
for(let v=0;v<16;v++)for(let w=0;w<16;w++){
  const d=det(v,w);
  if(d&1)GL.push([v,w]);
  if(d===1)SL.push([v,w]);
}
const byKey=new Map(),byOrbit=new Map();
for(let v=0;v<16;v++)for(let w=0;w<16;w++){
  let K=0;
  for(let x=0;x<16;x++)if(!act(v,w,x))K|=1<<x;
  const C=GL.find(([c,d])=>{
    const x=act(v,w,c),y=act(v,w,d);
    return !x||!y||(det(div(x),div(y))&1);
  });
  const x=act(v,w,C[0]),y=act(v,w,C[1]);
  const b=2-Math.max(val(x),val(y));
  const key=[K,...C,b,det(div(x),div(y))&((1<<b)-1)].join(",");
  const orb=Math.min(...SL.map(([u,z])=>act(u,z,v)+16*act(u,z,w)));
  if((byKey.has(key)&&byKey.get(key)!==orb)||
     (byOrbit.has(orb)&&byOrbit.get(orb)!==key))throw Error("mismatch");
  byKey.set(key,orb);byOrbit.set(orb,key);
}
if(GL.length!==96||SL.length!==48||byOrbit.size!==16)throw Error("census");
~~~
