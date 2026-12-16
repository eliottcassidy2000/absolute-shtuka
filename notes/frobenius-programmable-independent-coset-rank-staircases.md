# Programmable Frobenius rank staircases from independent cosets

This extends the [sharp last-threshold bound for independent cosets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c38a58e574a33b41ba7b1401c25c8856402febf8/notes/frobenius-tower-independent-cosets-sharp-all-degrees.md). Instead of fixing only the last surviving threshold, it constructs the entire staged rank profile. This is a same-prime finite model. It is not a reconstruction of an absolute shtuka, a Lean compilation, or a cross-prime comparison.

## A genuine semilinear carrier

Let n=qs with q,s≥2. Choose a finite base field F_Q with n dividing Q−1 and a primitive n-th root ζ in it. Work over E=F_(Q^n), with coefficient Frobenius σ:x↦x^Q. Choose any s divisors h_a of q, indexed by a=0,…,s−1. In residue class a modulo s retain the character indices

    K_a = {a + s(q/h_a)j : 0≤j<h_a}.

Let K be their union and D=∑_a h_a. For each k in K choose nonzero λ_k∈E with σ(λ_k)=ζ^k λ_k. Such λ_k exist: the power x↦x^(Q−1) on E× has image the norm-one subgroup, and Norm(ζ^k)=(ζ^k)^n=1. Let L_i be the line spanned by v_i=(λ_k ζ^(ki))_(k∈K), i in Z/n. Then σ carries L_i to L_(i+1); they are all distinct since characters 0 and 1 are both kept. They span the D-dimensional ambient space by character independence.

Group the lines by i mod q, so each coset has s lines and corresponds to the intermediate field F_(Q^q). In its span B_i, the vectors v_(i+qj), 0≤j<s, split into the s residue-character blocks by an invertible length-s Fourier matrix on the index j. Thus B_i is the direct sum of one axis in each h_a-dimensional block, so all its s input lines are independent.

In block a, its chosen axis depends only on i mod h_a: up to a common scalar the coordinates are fixed λ factors multiplied by consecutive powers of an h_a-th root raised to i. These h_a axes are an independent basis. Thus the compressed charts B_i are coordinate charts in one common split carrier. Each of block a's axes appears in exactly q/h_a of the B_i.

## The exact two rank profiles

Use the staged normalization in the independent-coset model: first keep B_i up to 1/s; integrate this first profile, then weight each downstream span by 1/(qs). With ties resolved by the greatest maximizer, block a therefore contributes rank h_a exactly through downstream threshold 1/(s h_a). The **staged rank at t** is

    ∑_(a : t ≤ 1/(s h_a)) h_a.

This is independent of the ordinary scalar Hamilton or incidence counts. One justification that arbitrary subspaces cannot improve the coordinate optimizer is to choose a coordinate set on which the query projects injectively with full rank. In a coordinate chart B_i the query's intersection rank is bounded by how many of these pivot coordinates belong to B_i. The weighted objective is at most the sum of their coordinate scores. Any named axis that occurs in a query can be included among the pivot coordinates, so an axis with negative score cannot occur in a maximizer. Taking all nonnegative-score axes gives the greatest optimizer and is Frobenius invariant.

The **direct** flag is rank D through 1/D, then zero, even if non-rational query subspaces are allowed. In fact this holds for any one transitive line orbit spanning dimension D: choose an independent subset of size D and rotate it through the n orbit positions. For every set of k input lines of rank d, averaging its intersections with these rotated bases gives Dk/n≤d. A rank-d query containing k lines cannot exceed density 1/D, and the whole hull attains it. Moreover for threshold t≤1/D the difference between the whole-hull objective and the query objective is at least (D−d)(1/D−t). This proves the full direct profile, not just its ending threshold.

Example: q=6, s=3, (h_0,h_1,h_2)=(1,2,6). The direct flag has rank 9 through 1/9. The staged flag has ranks 9 through 1/18, then 3 through 1/6, then 1 through 1/3. The four levels are indexed by actual incidence blocks; preserving only the final threshold would miss the rank-3 stage.

## Sharp tradeoff at the last possible staged threshold

For *any* genuinely transitive line orbit with independent cosets, let r be the staged rank still present exactly at threshold 1/s. There it is precisely the common intersection of all B_i, since a nonzero query can achieve average intersection equal to its own rank only if contained in every B_i. Therefore D≤q(s−r)+r by passing to the quotient by that common intersection. If r>0 the staged/direct last-threshold inflation is D/s≤q−(q−1)r/s. It is sharp at every r from 1 to s: take r of the h_a to be 1 and all the others q. In particular the large threshold can carry many false ranks, but increasing that rank necessarily lowers the maximum multiplicative inflation. These are statements about this finite rank-quantile comparison, not a way to forget the actual marked operator in the released arithmetic interface.

## Replay

For rank computations the nonzero row scalings by λ_k can be removed. The small replay tests actual Fourier minors in base prime fields, the coset rank of every named subfamily, and the direct density on small instances. The genuine Frobenius realization is the norm argument above, not inferred from the replay.

```js
const ck=x=>{if(!x)throw Error("rank invariant")};
function rank(A,p){
 let a=A.map(r=>r.slice()),k=0;
 for(let j=0;j<(a[0]?.length??0)&&k<a.length;j++){
  let i=k;while(i<a.length&&!a[i][j])i++;
  if(i===a.length)continue;
  [a[k],a[i]]=[a[i],a[k]];
  let u=1;while((u*a[k][j])%p!==1)u++;
  a[k]=a[k].map(x=>x*u%p);
  for(let i=k+1;i<a.length;i++){const c=a[i][j];if(c)a[i]=a[i].map((x,j)=>(x-c*a[k][j]+p*p)%p);}
  k++;
 }
 return k;
}
let checked=0;
for(const [q,H,p,z] of [[3,[1,3],7,3],[4,[1,2,4],13,2],[6,[1,2,6],19,2],[6,[2,3,6],19,2],[4,[1,1,1],13,2]]){
 const s=H.length,n=q*s,P=[1];for(let j=1;j<=n;j++)P.push(P[j-1]*z%p);
 ck(P[n]===1&&P.slice(1,n).every(x=>x!==1));
 const K=H.flatMap((h,a)=>Array.from({length:h},(_,j)=>a+s*(q/h)*j));
 const V=Array.from({length:n},(_,i)=>K.map(k=>P[(k*i)%n]));
 const D=K.length;
 ck(rank(V,p)===D);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ck(rank([V[i],V[j]],p)===2);
 for(let mask=1;mask<(1<<q);mask++){
  const I=Array.from({length:q},(_,i)=>i).filter(i=>(mask>>i)&1);
  const W=I.flatMap(i=>Array.from({length:s},(_,j)=>V[i+q*j]));
  ck(rank(W,p)===H.reduce((v,h)=>v+new Set(I.map(i=>i%h)).size,0));checked++;
 }
 if(n<=12)for(let mask=1;mask<(1<<n);mask++){
   const W=V.filter((_,i)=>(mask>>i)&1);
   ck(W.length*D<=n*rank(W,p));checked++;
 }
}
console.log({checked});
```
