# Inverse-free annihilator transport and the exact number of missing digits

Continue the Project 11 dependency [P.M93783.w247468](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M93783.lean#L67-L101) → [P.M30009.w475245](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M30009.lean#L85-L95), exposed as [map_annihilator](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b94ced414a1893f51b2353db4d3609de3b637ff7/RationalAbc/LocalEstimate/DualCoefficients.lean#L99-L109). Reading-edition main was unchanged at this revision when checked. The released proof pulls back by u, then by its two-sided inverse for the reverse inclusion. In the actual Witt application the inverse comes from the opposite integer translation. The following isolates when that inverse is unnecessary, and what fails if one promotes the comparison to a potentially noninvertible integral lattice map.

Let R be a discrete valuation ring with uniformizer π and finite residue size q. Let W,V be finite free, let M⊂V be saturated (so V/M is free), and let u:W→V be any linear map. Set F:W→V/M, K=ker F, and B=F*(V/M)*⊂W*. Write π^a₁,…,π^aᵣ for the nonzero Smith entries of F, including units with aᵢ=0.

* Over a field, **no inverse is needed**: F*(V/M)*=(ker F)⊥. A functional killing ker F factors through im F, then extends to V/M by completing a basis.
* Over R, B need not fill K⊥. It is saturated precisely when every aᵢ=0; in general K⊥/B ≅ ⊕ R/π^aᵢ. This is also canonically Ext¹_R(coker F,R), by dualizing 0→im F→V/M→coker F→0 and identifying (im F)* with K⊥.
* At finite precision k, put Wₖ=W/πᵏW, Kₖ=ker(F mod πᵏ), and K̄ₖ=im(K→Wₖ). Pairing by evaluation gives a **perfect duality**
```
(Kₖ / K̄ₖ) × ((K̄ₖ)⊥ / im(Fₖ*)) → R/(πᵏ).
```
In particular each group has Smith lengths min(k,aᵢ). The two procedures “annihilate the finite kernel” and “reduce the annihilator of the true kernel” need not agree. The finite direct identity im(Fₖ*)=(Kₖ)⊥ itself still holds even when Fₖ is singular.

**Sharp lookahead.** Take the image of K_(k+t) in Wₖ. Modulo K̄ₖ its direct summands have lengths
```
min(k, max(aᵢ−t,0)).
```
Thus exactly max aᵢ additional digits remove every false kernel direction, uniformly at every output precision k≥1. No smaller uniform lookahead works. In a Smith coordinate, the congruence π^aᵢ x=0 at precision k+t means x is divisible by π^max(0,k+t−aᵢ), proving all the lengths by reduction. Null directions are already true kernel directions. In the dual finite quotient, evaluation on each summand pairs with its matching coefficient modulo the listed length (multiply the ordinary product by π^(k−min(k,aᵢ))). This proves perfectness and shows that the check is independent of the Smith basis.

**Composition is not registered by two marginal Smith lists.** Take U=diag(π,1). A second map of the same Smith type can be U or V=diag(1,π). Then U² has longest ghost lifetime two, but VU has lifetime one in both directions. This is the marked middle-coordinate distinction before any global Frobenius gluing. A genuine automorphism with invariant marked lattice has no such missing-digit defect.

The integer replay verifies 3,240 size identities over p=2,3, including finite-duality cardinalities, for deterministic rank-two matrices and k=1,…,3, t=0,1,2:
```javascript
function val(p,x){if(!x)return Infinity;let t=0;for(;x%p===0;x/=p)t++;return t;}
let checks=0;for(const p of [2,3])for(let w=0;w<180;w++){
 const a=(w*73+3)%27,b=(w*w+11)%23,c=(w*19+9)%37,d=(w**3+2)%29;
 let v=Math.min(...[a,b,c,d].map(x=>val(p,x)));
 const ranks=!Number.isFinite(v)?[]:a*d===b*c?[v]:[v,val(p,a*d-b*c)-v];
 let corank=2-ranks.length;
 for(let k=1;k<=3;k++)for(let t=0;t<=2;t++){
  const N=p**(k+t),M=p**k, K=new Set();
  for(let x=0;x<N;x++)for(let y=0;y<N;y++)if(!( (a*x+b*y)%N || (c*x+d*y)%N ))K.add((x%M)*M+y%M);
  let extra=0;for(const r of ranks)extra+=Math.min(k,Math.max(0,r-t));
  if(K.size!==p**(k*corank+extra))throw Error([p,w,k,t,ranks,K.size]);
  if(t===0){const I=new Set();
   for(let x=0;x<M;x++)for(let y=0;y<M;y++)I.add(((a*x+c*y)%M)*M+(b*x+d*y)%M);
   if(I.size*K.size!==M*M)throw Error("finite duality");
  }
  checks++;
 }
}
if(checks!==3240)throw Error("incomplete replay");
```

Scope: this extends a finite linear/lattice comparison. It does not change the released Lean theorem, assert the Witt translations are noninvertible, or recover the global absolute shtuka. The two Lean declarations were read and compared, not rerun.
