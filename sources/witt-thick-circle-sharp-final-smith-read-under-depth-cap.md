# Sharp worst final Smith read after a bounded number of probe relocations

Start from any complete depth-r residue packet in a DVR of residue size q. Write N=q^r and take a depth cap D≥r−1: in the modified packet no two distinct probes may agree modulo π^(D+1). Among packets obtained with at most t relocations, 0≤t≤N−1, the largest possible final Newton/Smith exponent is exactly

    P(t)=sum_(j=1)^D [min(N, q^(D+1−j), q^max(r−j,0)+t)−1].

This complements the [exact first-defect and single-move law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/83d3780d92482d6c2596e7d9e570e8963c905a36/sources/witt-thick-circle-one-relocated-probe-and-first-defect.md) and the [profile of a named set of edits](https://github.com/eliottcassidy2000/math/blob/104a9edad3e44a3334f8b6d1c3ede2f8ecc1c6fe/research/heraclitus-witt-relocated-probe-tail-by-residue-deletions.md). Here the adversary may choose where to edit; no scan over unedited branches is needed.

## Per-layer bounds and simultaneous attainment

For any final packet U, the last Smith exponent is max_(x∈U) ∑_(y≠x) v(x−y). This follows from the least determinant valuation for an (N−1)-point deletion, or from the last entry of the child-list merge. Each probe x has incident cost ∑_(j=1)^D (n_j(x)−1), where n_j(x) counts probes in its depth-j ball. That ball contains at most q^max(r−j,0) old probes, has capacity q^(D+1−j) by the separation cap, and contains at most N probes overall. This proves the bound.

To attain every summand with the same x, choose x to be one original probe. Of the old packet, keep the N−t closest probes to x, including x, resolving ties arbitrarily. Every ball on this branch then contains exactly min(N−t,q^max(r−j,0)) retained probes. At depths beyond r there is just x among the old probes on this branch. Now regard the q^(D+1) residue slots modulo π^(D+1) as the candidate positions. Fill the t unoccupied slots closest to x. Every branch ball gets the smaller of t and its free capacity, because the balls are nested. The resulting count is exactly the minimum in the formula. If an added slot formerly held a removed probe, choose a different lift at that slot; this is legal under the depth cap. Thus the formula also holds with exactly t relocations of the actual offsets, not merely at most t.

## Two consequences

* The gain from the next move is the number of levels j at which q^max(r−j,0)+t is still below both N and q^(D+1−j). The increments are nonincreasing, and any target final exponent can be inverted to an exact minimum move budget.
* The unrestricted peak at this cap is first achieved after precisely N−q^max(2r−D−1,0) moves. Put H=D+1−r. To reach the unrestricted bound every point must be in one ball of depth H (if H=0 this is automatic), since its capacity is exactly N. Such a ball contains at most q^max(r−H,0) original probes. Keeping that many and filling the same ball attains the bound. For a dyadic eight-probe packet with max shared depth D=4, the saturation budget is six; the peak sequence for t=0,…,7 is 4,8,11,14,16,17,18,18.

A common transverse factor π^s adds (N−1)s to the last exponent in every case after rescaling the depth cap to the inner packet. The statement is local to available probes. It neither forces the original Witt construction to supply them nor compares probe systems across primes.

## Exhaustive finite replay

This checks every separated final residue packet in eight small settings, using the incident sums directly. Minimum slot-edit counts give the result for budgets of at most t; lifts account for exact t moves in the proof.

```js
function vp(x,q){let v=0;while(x%q===0){x/=q;v++}return v}
function peak(q,r,D,t){const N=q**r;let m=0;for(let j=1;j<=D;j++)m+=Math.min(q**(D+1-j),N,Math.min(N-t,q**Math.max(r-j,0))+t)-1;return m}
let checked=0;
for(const [q,r,D] of [[2,1,1],[2,1,3],[2,2,2],[2,2,3],[2,3,3],[3,1,1],[3,1,2],[3,2,1]]){
 const N=q**r,B=q**(D+1),best=Array(N).fill(-1);
 function go(A,lo){if(A.length<N){for(let x=lo;x<=B-(N-A.length);x++)go(A.concat(x),x+1);return}
   const edits=A.filter(x=>x>=N).length;
   if(edits>=N)return;
   const v=Math.max(...A.map(x=>A.reduce((s,y)=>s+(x===y?0:vp(x-y,q)),0)));
   best[edits]=Math.max(best[edits],v);checked++;
 }
 go([],0);
 for(let t=1;t<N;t++)best[t]=Math.max(best[t],best[t-1]);
 if(best.some((b,t)=>b!==peak(q,r,D,t)))throw Error([q,r,D,best]);
}
if(checked!==15263)throw Error(checked);
```
