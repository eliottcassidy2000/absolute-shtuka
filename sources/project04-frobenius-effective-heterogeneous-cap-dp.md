# Capped hidden-index jets can be verified in effective degree

The [heterogeneous-cap result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ff0e61e706ceac121ff1e1c89ec29972b537d172/sources/project04-heterogeneous-truncation-caps-np-complete-verification.md) gives a pseudo-polynomial verifier indexed by raw digit budgets. If a Frobenius stage is already certified, that budget can be much larger than the part of the polynomial still at issue.

**Result.** Let k=N−e−2t be the number of positions on which two candidate transcripts have to agree, where e erasures are flagged and t entire jets may be wrong. Suppose the hidden index is already known divisible by W=p^a in residue characteristic p. Deflate to D=d/W>1 and let R be the product of the prime-to-p primes dividing D. Given bought lengths h_i and attached caps c_i, an exact verifier computes the **minimum number of raw terminal digits an adversary must truncate to make full-index recovery ambiguous**. It uses O(N k D log(2+min(R,D))) integer operations and O(kD) memory. For R=1 it uses O(N k D) operations. The index bound is the effective degree D, not h_i, c_i, or the total truncation budget, even when those raw integers are very large. This is consistent with weak NP-completeness when W=1.

## Transform every cost, not just the total precision

The deflated data have exact effective lengths ceil(raw length/W), by the [Frobenius comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/812cc5e91e0f722f0d4a6a18d10346807885e2ab/sources/project04-positive-characteristic-hidden-index-frobenius-jet-budget.md). For position i put
```
u_i = ceil(h_i/W),     l_i = ceil(max(0,h_i−c_i)/W).
```
Any effective retained length b between l_i and u_i is possible, and the **least raw cost** to get it is zero for b=u_i and h_i−Wb otherwise. For example a length-19 jet at W=9 drops from three effective units to two after losing just one digit. Counting nine raw units per each lost effective unit would be wrong.

The [sharp full-index criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3fa69a9c44e1f8f0d9d022ea263d13cf8f0209cc/sources/project04-sharp-positive-characteristic-full-hidden-index.md) fails exactly if the remaining effective lengths sum to less than D, or sum to D with some length not divisible by R. This includes zero effective lengths by simply ignoring their empty probes. The lower-bound examples in effective degree lift back by raising to W; the separable observer realizations lift by a separable degree-W extension. Thus neither the deflation nor the equality exception weakens necessity.

Choose exactly k retained positions. A bad readout on a larger agreeing set already gives one on a k-subset by discarding data. Conversely, two candidates agreeing on a k-subset and its truncated jets can be made to match one report by erasing and splitting possible disagreements on the other N−k positions. The adversary need not spend partial-truncation digits at any of those other positions. This proves that minimizing the raw cost over bad k-subsets is the physical failure threshold.

## Frobenius rounding can reverse cap sorting without exhausting a jet

In characteristic two with d=64 and W=8 already certified, use two raw lengths (15,42) and caps {1,5}, with no whole-report losses. Their effective lengths are (2,6), totaling D=8. With bigger cap attached to the bigger jet, two lost digits at length 42 bring it to 40, reducing its effective length to five and making the bank ambiguous. With caps assigned in the opposite order, the smallest retained raw lengths are (10,41), whose effective lengths remain (2,6); even exhausting both caps does not damage the read. No permitted truncation exhausts a jet in either assignment. The [nonexhausting raw sorting rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9c512e69efbdf621481460e3272b248adffee497/sources/project04-heterogeneous-jet-caps-sorting-and-dominance-width.md) applies before deflation. Here the phase of the next ceiling jump, not the nominal length ranking, decides which cap is most dangerous.

## Dynamic program with interval minima

For each cardinality and total effective length s up to D keep two costs: unrestricted A(s), and B(s) requiring at least one selected effective length nonzero mod R. Minimize raw truncation cost in both. The point transition b=u_i is free, and if u_i is nonzero mod R it may take an unrestricted state into B.

For the other transitions put q=s−b. The new cost is
```
h_i−Ws + min_q [old_cost(q)+Wq],
               s−u_i+1 ≤ q ≤ s−l_i.
```
The interval endpoints advance by one as s advances. Maintain its unrestricted minima for A and B with monotone deques. To enter B from A because the new b disagrees with divisibility, restrict to q not congruent to s mod R. Maintain a deque per active residue and one segment tree of their minima, querying the complement of the single excluded residue with two ranges. Only min(R,D+1) residue queues are needed. Updating cardinalities in descending order reuses the state block without reusing a probe. Finally minimize A(s) for s<D and B(D) at cardinality k. The bank is safe up to, but not including, the returned integer threshold. Infinity means no allowed truncation can break it. When R=1 there is no violation state or residue tree.

The replay compares this recurrence with direct enumeration on 5,000 varying banks. It verifies the degree-64 unequal-cap example, and the deflated degree-27 bank with W=9 and four length-10 jets: after one wrong whole report leaves two agreeing positions, total shortening **one** is safe but **two** can defeat recovery by moving both surviving lengths from ten to nine.

```js
function solve(h,c,k,D,W,R){
 const bank=()=>Array.from({length:k+1},()=>Array(D+1).fill(Infinity));
 const all=bank(),bad=bank();all[0][0]=0;
 function sweep(A,B,AA,BB,h,l,u){
  const len=D+1, cnt=Math.min(R,len);
  let cap=1;while(cap<cnt)cap*=2;
  const val=Array(2*cap).fill(Infinity), qs=Array.from({length:cnt},()=>[]), at=new Uint32Array(cnt);
  const qa=[],qb=[];let ia=0,ib=0;
  function push(Q,j,kk,T){
   const x=T[j]+W*j;while(Q.length>kk&&T[Q.at(-1)]+W*Q.at(-1)>=x)Q.pop();Q.push(j);
  }
  function upd(r){
   let p=cap+r,j=qs[r][at[r]];
   val[p]=j===undefined?Infinity:A[j]+W*j;
   while(p>1){p>>=1;val[p]=Math.min(val[p*2],val[p*2+1]);}
  }
  function other(r){let p=cap+r,x=Infinity;while(p>1){x=Math.min(x,val[p^1]);p>>=1;}return x;}
  for(let s=0;s<=D;s++){
   const hi=s-l,lo=Math.max(0,s-u+1);
   if(u>l&&hi>=0){
    push(qa,hi,ia,A);push(qb,hi,ib,B);
    if(R>1){const r=hi%R;push(qs[r],hi,at[r],A);upd(r);}
   }
   while(ia<qa.length&&qa[ia]<lo)ia++;
   while(ib<qb.length&&qb[ib]<lo)ib++;
   const expired=lo-1;
   if(R>1&&expired>=0){const r=expired%R,j=qs[r][at[r]];if(j===expired){at[r]++;upd(r);}}
   const a=qa[ia],b=qb[ib], z=h-W*s;
   if(a!==undefined)AA[s]=Math.min(AA[s],z+A[a]+W*a);
   if(b!==undefined)BB[s]=Math.min(BB[s],z+B[b]+W*b);
   if(R>1)BB[s]=Math.min(BB[s],z+other(s%R));
   if(s>=u){
    AA[s]=Math.min(AA[s],A[s-u]);
    BB[s]=Math.min(BB[s],(u%R?A:B)[s-u]);
   }
  }
 }
 for(let i=0;i<h.length;i++){
  const u=Math.ceil(h[i]/W),l=Math.ceil(Math.max(0,h[i]-c[i])/W);
  for(let j=Math.min(k,i+1);j>=1;j--)sweep(all[j-1],bad[j-1],all[j],bad[j],h[i],l,u);
 }
 return Math.min(...all[k].slice(0,D),bad[k][D]);
}
function brute(h,c,k,D,W,R) {
 let min=Infinity;
 function f(i,n,s,flag,cost){
  if(n===k){if(s<D||s===D&&flag)min=Math.min(min,cost);return;}
  if(i===h.length||s>D)return;
  f(i+1,n,s,flag,cost);
  for(let j=0;j<=Math.min(h[i],c[i]);j++){
   const r=Math.ceil((h[i]-j)/W);
   f(i+1,n+1,s+r,flag||r%R!==0,cost+j);
  }
 }
 f(0,0,0,false,0);return min;
}
let seed=611;
const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>16)%n;
for(let i=0;i<5000;i++){
 const N=1+rnd(6),k=1+rnd(N), W=2**rnd(5), D=1+rnd(12),Q=Array.from({length:D},(_,j)=>j+1).filter(x=>D%x===0), R=Q[rnd(Q.length)];
 const h=Array.from({length:N},()=>1+rnd(28)),c=Array.from({length:N},()=>rnd(12));
 const a=solve(h,c,k,D,W,R),b=brute(h,c,k,D,W,R);if(a!==b)throw Error([h,c,k,D,W,R,a,b]);
}
if(solve([10,10,10,10],[1,1,1,1],2,3,9,1)!==2)throw Error("wild");
if(solve([19],[18],1,3,9,1)!==1)throw Error("ceiling");
if(solve([15,42],[1,5],2,8,8,1)!==2 || solve([15,42],[5,1],2,8,8,1)!==Infinity)throw Error("sorting reversal");
if(solve([43,46,52,64],[6,12,24,48],2,64,1,1)!==35)throw Error("heterogeneous");
```

This is finite local recovery with a previously certified Frobenius divisor, not an integral specialization theorem.
