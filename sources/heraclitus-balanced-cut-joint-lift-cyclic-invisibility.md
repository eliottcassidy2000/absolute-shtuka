# Balanced-cut comparison: one joint lift can fail every cyclic detection test

The [single-permutation calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/88abc4e01c91a3b9084dab90aa3d3e3b3cf32f25/sources/balanced-cut-fixed-class-exact-lift-obstruction.md) studies the balanced-cut comparison A→Q, where A is the sum-zero integer lattice on N even named slots and Q=E/⟨1⟩ with E the even-parity binary vectors. Here the slots carry an entire finite permutation group G. A lift fixed by each element *with a different choice of lift per element* need not yield a simultaneous lift.

Let n_i be the sizes of the G-orbits, h=gcd(n_i), and for each u in G let h_u be the gcd of the cycle lengths of u. Set ε=1 if N/h is even and v₂(h)>0, and ε=0 otherwise. Let X be the space of homomorphisms G→F₂ vanishing on all point stabilizers, except set X=0 if N/2 is odd. Then the obstruction Q^G / image(A^G) lies in the short exact sequence
```
0 → F₂^ε → Q^G / image(A^G) → X → 0.
```
There is a nonzero class in this obstruction space invisible to **every cyclic restriction** exactly when ε=1 and
```
v₂(h_u) < v₂(h)  for every u∈G.
```
In that case the invisible subspace has dimension one; otherwise it is zero.

## Proof

An invariant class with representative x has u x−x=χ(u)1. The character χ is independent of the representative, is additive under composition, and vanishes on point stabilizers. Conversely such a character prescribes a binary vector on each orbit up to a constant on that orbit. If χ is nonzero, exactly half of each orbit has either value, so it represents an even-parity vector exactly when N/2 is even. Integral fixed lifts always have trivial character. This gives the claimed surjection onto X.

In the zero-character sector x is specified by orbit bits b_i with ∑ n_i b_i even, up to simultaneous complement. Integer orbit constants z_i with those parities and ∑ n_i z_i=0 exist exactly when ∑ (n_i/h)b_i is even, by Bézout after writing z_i=b_i+2k_i. If h is odd, this follows from the original parity; if N/h is odd, complementing enforces it. Otherwise this nonzero functional is well defined on the invariant classes and loses one bit. This proves the sequence.

Every nonzero character is detected by some cyclic restriction. In the remaining sector the parity functional for restriction to u is, on the orbit-constant vector b, ∑ (n_i/h_u)b_i, because each G-orbit is partitioned into u-cycles. As h_u divides h, this is the global parity multiplied by h/h_u. For the potentially invisible case ε=1, N/h_u is always even, so complement cannot change that functional. Equality of the two valuations detects the joint bit; strict inequality erases it. Thus checking one representative of every cyclic subgroup does not always suffice, even though all bits besides this one are detected.

## Eight slots are necessary and sufficient

Use two disjoint regular orbits of the Klein four group. The residue represented by x=11110000 has joint normalized parity 1 (h=4) but any nonidentity group element has h_u=2. A direct fixed lift for any nonidentity element chooses +1 on one of its two cycles in the first orbit and −1 on the other, and zero in the second orbit. A simultaneous lift would have to be constant and odd on the first orbit, constant and even on the second, and have those two constants sum to zero. That is impossible.

Below eight slots, ε can be nonzero only on four slots with orbits of sizes 2+2. The two nontrivial actions on the two-letter orbits give two proper index-two kernels. Their union is not the whole group: if they differ, multiply an element in each kernel outside the other. There is therefore a permutation swapping both orbits, with h_u=h=2, which detects the bit. Two and six slots have no eligible orbit gcd because ε requires 4|N.

## Exact finite replay

The following code enumerates all four-group actions on at most twelve slots up to marked orbit multiset (allowing nonfaithful actions), and compares the formulas to direct bounded integer-lift searches. It returns 295 actions and 11,924 invariant classes, with 17 actions admitting cyclically invisible obstructions and minimum size eight. The code is a finite replay; the Bézout and restriction arguments give the exact unbounded statement.

```js
const pop=x=>x===0?0:1+pop(x&(x-1));
const gcd=(a,b)=>b?gcd(b,a%b):a;
const types=[[0],[0,1],[0,1],[0,1],[0,1,2,3]];
const offsets=[[0,0,0,0],[0,0,1,1],[0,1,0,1],[0,1,1,0],[0,1,2,3]];
let cases=0, classes=0, hidden=0,min=Infinity;
function verify(m){
 const sizes=m.map(i=>types[i].length),N=sizes.reduce((a,b)=>a+b,0);
 if(!N||N%2||N>12)return;
 const p=offsets[0].map((_,g)=>{
   let base=0,P=[];
   for(const i of m){for(const x of types[i])P.push(base+(x^offsets[i][g]));base+=types[i].length;}
   return P;
 });
 const cap=1<<N,all=cap-1,canon=x=>Math.min(x,x^all);
 const act=(x,P)=>P.reduce((y,j,i)=>y|((x>>i&1)<<j),0);
 function cycles(P){
   let seen=0, C=[];
   for(let i=0;i<N;i++)if(!(seen>>i&1)){
     let j=i,S=0;do{S|=1<<j;j=P[j];}while(j!==i);
     seen|=S;C.push(S);
   }return C;
 }
 function lift(x,C){
   for(const y of [x,x^all]){
     let sums=new Set([0]);
     for(const S of C){
       const a=y&S;
       if(a!==0&&a!==S){sums=new Set();break;}
       const next=new Set();
       for(const s of sums)for(let z=-N+(a!==0?1:0);z<=N;z+=2)next.add(s+pop(S)*z);
       sums=next;
     }if(sums.has(0))return true;
   }return false;
 }
 const CC=p.map(cycles),O=cycles(p[0]).map((S,i)=>p.reduce((B,P)=>B|(1<<P[i]),0));
 const OC=[...new Set(O)], G=sizes.reduce(gcd), d=x=>{let y=0;while((x&1)===0){y++;x>>=1;}return y;};
 let found=0, invar=0;
 for(let x=0;x<cap;x++)if(x===canon(x)&&pop(x)%2===0&&p.every(P=>canon(act(x,P))===x)){
   invar++;let mask=0;
   for(let j=0;j<4;j++)if(act(x,p[j])!==x)mask|=1<<j;
   const y=OC.reduce((s,S)=>s+((x&S)?pop(S)/G:0),0);
   const th=mask===0&&(N/G%2!==0||y%2===0);
   if(th!==lift(x,OC))throw Error("joint");
   const blind=CC.every(C=>lift(x,C))&&!th;
   const predicted=mask===0&&!th&&CC.every(C=>d(C.map(pop).reduce(gcd))<d(G));
   if(blind!==predicted)throw Error("blind");
   if(blind)found++;
 }
 cases++;classes+=invar;if(found){hidden++;min=Math.min(min,N);}
}
function gen(m,i,N){
 verify(m);
 for(let j=i;j<types.length;j++)if(N+types[j].length<=12)gen([...m,j],j,N+types[j].length);
}
gen([],0,0);
return {cases,classes,hidden,min};
```

This is a finite integral descent diagnostic, not a claim about actual Frobenius or a reconstruction of an absolute shtuka. It is a counterexample to certifying a *joint* integral comparison by checks on all individual operators, even when they commute.
