# One relocated probe changes only the last Smith exponent in a complete packet

Let O be a DVR with normalized valuation v and finite residue field of size q. Take one transverse offset in every residue class modulo π^r, with N=q^r offsets. The greedy Newton/Smith profile of the packet is w_q(j)=sum_(k≥1) floor(j/q^k), j=0,…,N−1. Replace one offset a with a distinct offset z.

* If z occupies the same residue mod π^r as a, the profile is unchanged.
* Otherwise let b be the original offset in the same residue class as z mod π^r. Put h=v(z−a)<r and d=v(z−b)≥r. **Only the last exponent changes, by exactly d−h.**

Multiplying all offsets by π^s adds js to the exponent at position j in both profiles. An affine translation of the packet changes neither. Therefore the rule applies directly inside the [unequal normal-probe staircase](https://github.com/eliottcassidy2000/math/blob/a808c4b88b0f3765a4101283a14cb30dbd3473c0/research/hardy-witt-thick-circle-unequal-probe-distances-smith.md); at the full-matrix level this replaces one entry in the union of packet exponents, which is then re-sorted.

## First-defect recursion

Split a finite packet into its q residue classes. After removing the common low digit, let e_i(j) be the greedy cost in child i. The parent profile is the sorted merge of the lists j+e_i(j): an outside child contributes no valuation, and each of the j earlier probes inside a child contributes one additional unit. Greedy differences in each child are nondecreasing, so this is the usual merge of increasing lists. Declare any exhausted child to have cost +∞. Induction gives the universal lower bound e(j)≥w_q(j), by comparison with q copies of the same list j+w_q(j); the merged reference list is exactly w_q. The same recursion gives componentwise monotonicity upon adjoining probes, with costs weakly decreasing. For both inductions one may terminate the common residue tree when each leaf holds at most one probe.

Let D count how many entries agree with the universal profile before the first larger entry or exhaustion. If D_i are the child counts, put d₀=min_i D_i. Then

    D = q d₀ + #{i : D_i>d₀}.

Indeed, all q copies of the reference list before index d₀ are present. At index d₀ exactly the indicated children offer the reference value; later child entries are strictly above that value. This is an exact first-defect computation, not just a check of the first residue occupancy. Empty and singleton leaves have D=0 and D=1.

A full depth-r transversal has the universal profile by the merge. Deleting one leaf leaves the universal profile up to its exhaustion at N−1, either by the formula for D or by induction on the missing branch. The replacement packet contains that deletion packet. The universal lower bound and inclusion upper bound force its first N−1 entries to stay unchanged.

## Exact total loss and the last exponent

For every N-point packet (N=q^r), let n_C be the number of its offsets in a residue class C at the indicated depth. The additional total Smith loss over a complete transversal is

    (1/2) sum_(k=1)^r sum_(C mod π^k) (n_C−q^(r−k))²
        + sum_(k>r) sum_(C mod π^k) binom(n_C,2).

The sum of exponents is the valuation of the Vandermonde determinant, so it counts pairs sharing a class at each depth. Expand binom(n_C,2) about the uniform count; the linear term cancels at every k≤r. The baseline after depth r is zero. This proves the displayed mass identity for arbitrary defects, though the first-defect recursion alone does not specify how all later losses split.

For the one replacement, the shared class counts are unchanged through depth h. At every depth h+1,…,r there is one +1 and one −1 imbalance, which costs one. There is one shared pair per depth r+1,…,d and none deeper. The total premium is d−h. Because the common initial profile was already proved, that entire premium goes into the last exponent. In the dyadic example changing 3 to 4 has h=0 and d=2, recovering the reported +2 without elimination. Further, if the last premium is g>0, the unseen split depth h can take precisely min(r,g) possible values: max(0,r−g)≤h≤r−1 with d=h+g. Every such pair occurs by choosing the two depth-r classes and the lift of z, so the Smith profile does not generally recover the split depth.

## Replay

The following checks 5,427 single relocations, plus 800 mixed packets for the first-defect and total-loss laws. It uses greedy costs directly as an independent comparison to the formulas.

```js
function v(x,p){x=Math.abs(x);if(!x)throw Error("duplicate");let y=0;while(x%p===0){x/=p;y++}return y}
function greedy(A,p){A=[...A];const taken=[],out=[];while(A.length){let at=0,best=Infinity;for(let i=0;i<A.length;i++){const c=taken.reduce((s,x)=>s+v(A[i]-x,p),0);if(c<best){at=i;best=c}}out.push(best);taken.push(A.splice(at,1)[0])}return out}
function w(i,q){let n=0;while(i){i=Math.floor(i/q);n+=i}return n}
let checked=0;for(const [p,r] of [[2,1],[2,2],[2,3],[2,4],[3,1],[3,2],[3,3],[5,1],[5,2]]){const q=p**r,A=Array.from({length:q},(_,i)=>i);for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(const e of [0,1,2]){const z=b+q*p**e,R=A.filter(x=>x!==a).concat(z),exp=A.map(i=>w(i,p));if(a!==b)exp[q-1]+=r+e-v(a-b,p);if(String(greedy(R,p))!==String(exp))throw Error([p,r,a,b,e]);checked++}}
if(checked!==5427)throw Error(checked);
function prefix(A,q){if(A.length<2)return A.length;const C=Array.from({length:q},()=>[]);for(const a of A)C[a%q].push(Math.floor(a/q));const ds=C.map(z=>prefix(z,q)),d=Math.min(...ds);return q*d+ds.filter(x=>x>d).length}
let seed=21731;const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
for(let trial=0;trial<800;trial++){
 const p=trial%2?2:3,r=trial%2?4:2,N=p**r;let A=new Set();while(A.size<N)A.add(random(5*N)+Math.floor(seed/2**20)*N);
 const Z=[...A],B=greedy(Z,p),first=B.findIndex((x,j)=>x!==w(j,p));
 if(B.some((b,j)=>b<w(j,p))||prefix(Z,p)!==(first<0?N:first))throw Error("prefix");
 let mass=0;for(let j=0;j<N;j++)for(let i=0;i<j;i++)mass+=v(Z[j]-Z[i],p);
 let countCost=0;
 for(let k=1;k<=r;k++){const m=p**k,C=Array(m).fill(0);for(const z of Z)C[z%m]++;countCost+=C.reduce((s,x)=>s+(x-N/m)**2,0)/2}
 for(let i=0;i<N;i++)for(let j=0;j<i;j++)countCost+=Math.max(0,v(Z[i]-Z[j],p)-r);
 if(B.reduce((a,b)=>a+b,0)!==mass||mass-Z.reduce((a,_,j)=>a+w(j,p),0)!==countCost)throw Error("mass");
}
```

This is a local statement about available probes, not an assertion that the original Witt construction produces a complete packet or lifts it across primes.
