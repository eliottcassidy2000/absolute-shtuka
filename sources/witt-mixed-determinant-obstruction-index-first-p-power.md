# Exact size of the mixed determinant obstruction when p divides rank once

The [mixed fixed-ring determinant criterion](https://github.com/eliottcassidy2000/math/blob/48032685325f0119812e67ac712f9f31404cff4/research/witt-ramified-projective-budget-determinant-quotient.md) reduces a compatible projective GL profile to a unit-group quotient. The [first-p-power digit profile](https://github.com/eliottcassidy2000/math/blob/89b989b9bcd1f1d08ddad8e700d27f6716277c50/research/fermat-projective-witt-ramified-first-p-power-digit-profile-20261215.md) computes projective frame lift counts. Here the aim is the **index of the actual mixed determinant subgroup** after dividing by powers; this requires ruling out deeper coefficients created by cancellations between the two subgroups.

Let R be the ring of the degree-m unramified extension of a possibly ramified p-adic base with residue field F_q, q=p^f, uniformizer π and absolute ramification e. Let n have v_p(n)=1. Through digit j the allowed scalar matrices are fixed by the active coefficient group, with fixed ring S_j and residue degree b_j. These rings are nested increasingly with j. Let A^× be the mixed allowed unit group, so
```
A^× = S_1^× · ∏_(h≥1) (1+π^h S_(h+1)).
```
For G_K = R^×/(A^×(R^×)^n (1+π^K R)), the prime-to-p factor of its order is gcd(n,(q^m−1)/(q^b_1−1)). The p-primary factor is **p^L**, for H=pe/(p−1) and
```
L = f · Σ_(1≤h<K, h<H, p∤h) (m−b_(h+1)) + ε.
```
The critical contribution ε is zero unless H is an integer with H<K and there is some nonzero t in the full residue field satisfying t^(p−1)=−(p/π^e mod π). If such t exists, ε is **one** exactly when t is not in the active residue subfield at H, or when p divides the degree of the full residue field over that subfield. Otherwise ε is zero. This is a global count of local determinant classes, not a claim that each class is realized by individually normalized clocks.

## Why cancellations do not contribute extra graded directions

Split off the residue units by Teichmüller lifts. On principal units the prime-to-p part of n is invertible, so it suffices to use p-th powers. The leading graded spaces of that power subgroup are the ones in the cited first-p-power calculation: all of the residue field at h<H divisible by p, zero at h<H not divisible by p, the additive image x^p+u x at integer H with u=p/π^e mod π, and full above H. Mixed allowed units have leading residue in the subfield E_h=F_(q^b_(h+1)) at depth h.

If at some h<H two factors, one allowed and one an ambient p-th power, cancel their first nonzero digits, then p divides h and that common leading coefficient lies in E_h. A p-th root of the coefficient is already in E_h. Lift it to S_(h+1), and take the p-th power of the unit with that coefficient at depth h/p. That *power* lies in 1+π^h S_(h+1), hence belongs to both groups. Transfer it between factors to raise both depths without changing their product. Repeating this prevents all cancellation below H from creating new graded directions. At H the same transfer is unnecessary for computing that grade, and every later direction already comes from powers. So the product subgroup's grades are just the sums of the two prescribed grades. This step is what would fail if the root of a noncritical coefficient could not be chosen in the active residue field.

If the critical additive map is not onto, substituting x=tz turns its image into t^p times the trace-zero hyperplane. The only remaining condition is whether the absolute trace of t^(−p)E_H is zero. If t lies in E_H, the relative trace multiplies by the extension degree. If it does not, its Frobenius orbit over E_H is a nontrivial geometric progression of (p−1)-st roots of unity. The relative trace of t^(−p) then vanishes, because the progression sums to zero, including repetitions. These are exactly the conditions in ε. Finally the residue cyclic unit quotient gives the displayed gcd, independently of the principal part.

## Replay in the smallest ramified dyadic test

Over the unramified quadratic of Q₂(i), take n=2 and keep the nontrivial coefficient clock through digit k only. Compute the quotient at K=5 (after that the count stabilizes). The valuations 1 and 3 are the two missing noncritical layers; valuation 4 is critical. For k=1,2,3,4,5 the class counts are **1,2,2,4,8**. The trace layer is visible only at the last step, where the active fixed residue field is F₂ and its elements have absolute trace zero upstairs. The replay below enumerates the actual square and allowed-unit subgroups mod (1+i)^5, without evaluating the leading-grade formula.

```js
function census(M){
 const digs=[[0,0],[1,0],[0,1],[1,1]], add=(a,b)=>a.map((x,i)=>x+b[i]), pi=([a,b,c,d])=>[a-c,b-d,a+c,b+d];
 function wm([a,b],[c,d]){return [a*c-b*d,a*d+b*c-b*d];}
 function mul(a,b){const x=wm(a.slice(0,2),b.slice(0,2)),y=wm(a.slice(2),b.slice(2)),u=wm(a.slice(0,2),b.slice(2)),v=wm(a.slice(2),b.slice(0,2));return [x[0]-y[0],x[1]-y[1],u[0]+v[0],u[1]+v[1]];}
 const digit=([a,b,c,d])=>[(a+c)&1,(b+d)&1],div=([a,b,c,d])=>[(a+c)/2,(b+d)/2,(c-a)/2,(d-b)/2];
 function read(x){let w=[];for(let j=0;j<M;j++){const [a,b]=digit(x);w.push(a+2*b);x=div([x[0]-a,x[1]-b,x[2],x[3]]);}return w;}
 let U=[[0,0,0,0]];for(let j=0;j<M;j++)U=U.flatMap(x=>digs.map(([a,b])=>add(pi(x),[a,b,0,0])));
 U=U.filter(x=>read(x)[0]!==0).map(x=>[x,read(x)]);
 const powers=new Map();for(const [u] of U){let x=mul(u,u);powers.set(read(x).join(""),x);}
 return Array.from({length:M},(_,h)=>h+1).map(k=>{
  const seen=new Set();for(const [s,w] of U)if(w.slice(0,k).every(d=>d<2))for(const x of powers.values())seen.add(read(mul(s,x)).join(""));
  return U.length/seen.size;
 });
}
if(census(5).join()!=="1,2,2,4,8")throw Error("square classes");
```

This is a filtered local unit quotient. It does not replace the [general bounded Smith test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/099a92f4fd09298e1e7aa8f4368bc080865b591b/sources/witt-ramified-projective-unequal-budget-complete-scalar-criterion.md) for higher p-valuation of n, or give a cross-prime height bound.
