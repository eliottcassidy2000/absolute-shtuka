# One wrong squarefree rational trace when both factors have exact order

Fix squarefree m with at least two prime factors. Use the trusted rank and allow one wrong divisor trace. The [one-error rank without full order](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9fb608d17c709130e7045c8856f8e76e37c4d5d0/sources/artin-squarefree-rational-two-erasure-arbitrary-noise.md) can increase when both rational operators must have exact order m. The following is an explicit minimum over edges, with at most five values per prime, for the new threshold. For m=30 it is **7**, compared with 3 without exact order. For m=105 it is **18**. This contrasts with the [complex exact-order noise law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b39d1bb5ccee4e1c14773f0bc51606ee8095dd92/sources/heraclitus_artin_complex_jump_rank_pair_count_exact_order_20261216.md), where the minimum distance need not change.

## Formula

For each prime p of m, let q be the smallest other prime. Set A=m(1-1/q), and let c(p,q)=(p-1)+(q-1) if both are odd, or the larger of p-1,q-1 otherwise. Put the following three candidates into the minimum:
```
 A/p+c(p,q),      A(p-1)/p+q-1,      A.
```
If there exists a second other prime r (take the next smallest), put B=2A(1-1/r) and add two more candidates:
```
 B/p+p-1,        B(p-1)/p.
```
The smallest of all candidates is the first rank. They all come from adjacent erased traces, and common copies of the trivial block extend ambiguity to every larger rank.

## Proof by marked faces, then exact-order padding

For an adjacent pair {d,pd}, write C for the nonempty set of primes of m not dividing pd. The signed rational multiplicity at V_l is
```
F_C (t B_p+z),    F_C=product_(s in C)(s B_s-1)
```
with B_s=1 exactly when l lacks s, and integral t,z. As in the linked two-erasure proof, put A_C=(m/2) product_(s in C) 2(1-1/s). The common rank before padding is A_C*((p-1)|z|+|t+z|)/p. All primes of d are present in both signs because the trade is independent of their bit positions. Degree m is not assumed; exact order means that each relevant prime appears in at least one irreducible on each side.

If C={q}, at bit B_q=0 the factor F_C has just one sign. Thus q needs common padding unless z and t+z have opposite signs. If z=0 then p is absent from both sides as well, and the cheapest such trade has rank A_C/p plus the common p,q padding. Separate prime-order blocks cost (p-1)+(q-1), except that if one prime is 2 their joint block costs just the larger. If z is nonzero and t+z=0, p is present on both signs and only q needs padding, giving A_C(p-1)/p+q-1. Both values nonzero with the same sign cost at least A_C and still need q padding, so do not win. Opposite signs need no padding and cost at least A_C; take the two values to be ±1 to attain it. These are exactly the first three candidates, minimized by taking the smallest q.

If |C|>=2, fixing B_s=0 for any s in C still leaves a signed factor on another prime axis, so every s is present in both signs. If z=0 only p needs padding, while if z is nonzero the least cost is A_C(p-1)/p with t+z=0. Products 2(1-1/s) are at least one; to minimize A_C among such sets take the two smallest primes outside p. This gives the last two candidates.

All these padding costs are necessary: the positive and negative parts of a fixed signed trade are forced, and all surplus irreducibles are common. Nonadjacent erased locations and single erased reads cannot win: even without exact order they cost at least f(m)=m(1-1/q0) for q0 the smallest prime of m. The formula includes an adjacent sign-changing face with C={q0} attaining that comparison value without padding. Finally a one-error received word is ambiguous exactly when two true words differ on at most two non-rank positions.

For m=30 one winning face uses p=3, C={2}, d=5. The exact replay below enumerates full-order spectra rather than presuming a padded difference still has the required trace agreement.

## Exact replay
```js

const gcd=(a,b)=>b?gcd(b,a%b):a,mu=n=>{let s=1;for(let i=2;i<=n;i++)if(n%i===0){n/=i;s=-s;if(n%i===0)return 0;}return s;},phi=n=>Array.from({length:n},(_,i)=>i+1).filter(i=>gcd(i,n)===1).length;
function predict(P){
 const m=P.reduce((a,b)=>a*b,1);let ans=Infinity,w;
 for(const p of P){
  const C=P.filter(q=>q!==p),q=C[0],A=m*(q-1)/q;
  const c=p===2||q===2?Math.max(p-1,q-1):p+q-2;
  const v=[A/p+c,A*(p-1)/p+q-1,A];
  if(C.length>1){const B=A*2*(C[1]-1)/C[1];v.push(B/p+p-1,B*(p-1)/p);}
  for(let k=0;k<v.length;k++)if(v[k]<ans){ans=v[k];w=[p,q,k];}
 }
 return [ans,w];
}
function check(P){
 const m=P.reduce((a,b)=>a*b,1),ds=Array.from({length:m},(_,i)=>i+1).filter(i=>m%i===0),phiD=ds.map(phi);
 const T=ds.map(d=>ds.map(k=>{const z=k/gcd(k,d);return mu(z)*phi(k)/phi(z);}));
 const [goal]=predict(P);
 for(let R=0;R<=goal;R++){
  const W=[],A=[];
  function gen(i,N,l){
   if(i===ds.length){if(!N&&l===m)W.push(T.map(row=>row.reduce((v,x,j)=>v+x*A[j],0)));return;}
   for(let k=0;k*phiD[i]<=N;k++){A[i]=k;gen(i+1,N-k*phiD[i],k?l*ds[i]/gcd(l,ds[i]):l);}
  }
  gen(0,R,1);
  let hit=false;for(let i=0;i<W.length&&!hit;i++)for(let j=0;j<i;j++){if(W[i].reduce((z,x,k)=>z+Number(x!==W[j][k]),0)<=2){hit=true;break;}}
  if(hit!==(R===goal))throw Error([P,R,goal]);
 }
}

for(const P of [[2,3],[3,5],[5,7],[2,3,5],[2,3,7],[3,5,7]])check(P);
```
