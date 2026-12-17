# Witt carry polynomials are exact from base two at every depth

The [eventual all-prime carry polynomial](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a082312e6fd6b499e675de6b297087d7965c07f3/sources/effective-ridout-all-depth-eventual-prime-polynomial-and-exact-gate.md) allows interpolation once affine domain bounds stabilize. In fact no initial exceptions need to be separated: **for every integer base p≥2, every entry of every reachable carry-transfer matrix is a single polynomial in p.** Consequently the count with m slots of weights 1,p,…,p^r, fixed total e p^r, and any separate strict integer slot cutoffs ν_i p^r, is a single rational polynomial from base two, of degree at most m r(r+1)/2−r. In particular two slots need exactly r²+1 sample bases to interpolate in the worst permitted degree, and one may use the consecutive bases 2 through r²+2. This is a statement about the counting step, not an assertion of geometric descent or of this same polynomiality for arbitrary oblique cuts.

## First cancellation: the slot polynomial already knows the empty bands

At stage j a slot contributes a sum U of j independent digits in [0,p−1]. Its incoming internal carry x satisfies x≤max(0,j−2). At the first stage x=0. After stage j the next carry x' is at most j−1: for j≥2 the numerator before division is at most j(p−1)+(j−2)<jp. Given outgoing x' and output digit a∈[0,p−1], the required sum is U=px'+a−x.

The exact digit-sum multiplicity is the ordinary inclusion-exclusion formula with summand (−1)^i binom(j,i) binom(U−ip+j−1,j−1), used only for U−ip≥0. If i>x', then U−ip≤−1 for every base and this term is always absent. If i≤x', then U−ip≥−x≥−max(0,j−2). Whenever this number is negative, the **polynomial** binomial vanishes anyway: its top lies between 0 and j−2. Thus on the entire output digit interval the multiplicity is the polynomial
```
S_j(a,p;x,x') =
  Σ_(0≤i≤x') (−1)^i binom(j,i)
       binom((x'−i)p+a−x+j−1, j−1).
```
It has joint degree at most j−1 in (a,p). No lower bounds on a remain. Extending the binomial without first discarding i>x' would in general be wrong.

## Second cancellation: the cross carry has its own strip of zeros

Let z,z' be the incoming and outgoing cross carries; they lie between 0 and m−1. The m output digits must sum to pz'−z. Enforce their upper bounds by inclusion-exclusion: for a failed upper bound in a subset J translate a_i by p. The resulting weak-composition total is
```
N = p(z'−|J|)−z.
```
If |J|>z', this is always negative; discard that choice outright. Otherwise N≥−(m−1), so a negative N again falls in a strip where the polynomial form of the moment sum vanishes. To see this expand the product of the translated S_j in the basis ∏ binom(a_i,b_i), with polynomial coefficients in p. For N≥0 its moment sum is binom(N+m−1,Σ b_i+m−1). For −(m−1)≤N<0 its top is between 0 and m−2, so the same polynomial is zero, as required. Each basis coefficient has p-degree at most m(j−1)−Σ b_i, so every term has degree at most mj−1.

Both cancellations work at every p≥2, with no change in the index sets. Multiply the stage matrices from j=1 to r and apply the same terminal coarse-count weights as in the [pinned count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3122bdeaac69a30b5a88fbeadbe751a075e978d2/sources/effective-ridout-witt-carry-exact-dimension-gate.md); these weights are independent of the base by the strict integer slot cutoff. The degree bound is Σ(mj−1).

## Independent integer replay

Use the functions choose and carryBank from the pinned count. The test interpolates each *named terminal bank entry* at larger bases, then extrapolates back to base two. It checks 6,000 states across two through nine weights, not just aggregated totals. Since no theorem claims a smaller bound than base two, no exceptional-base treatment is needed for a root-bound all-prime decision.

```js
function diffs(xs){let z=[];xs=xs.slice();while(xs.length){z.push(xs[0]);for(let i=0;i+1<xs.length;i++)xs[i]=xs[i+1]-xs[i];xs.pop();}return z;}
function bchoose(j,k){return j>=0?choose(BigInt(j),k):(-1n)**BigInt(k)*choose(BigInt(k-j-1),k);}
function ev(d,n){return d.reduce((s,a,k)=>s+a*bchoose(n,k),0n);}
let checked=0,out=[];
for(let n=2;n<=9;n++){
 const r=n-1,old=2*n+2,D=r*r,P=Math.max(2,2*(r-2)), B=Array.from({length:D+1},(_,i)=>carryBank(old+i,n));
 const keys=[...new Set(B.flatMap(b=>[...b.keys()]))];
 const poly=keys.map(k=>diffs(B.map(b=>b.get(k)??0n)));
 let mism=[];
 for(let p=2;p<old;p++){
  const K=carryBank(p,n);
  for(const k of K.keys())if(!keys.includes(k))throw Error("extra state");
  const bad=keys.filter((k,i)=>ev(poly[i],p-old)!==(K.get(k)??0n));
  checked+=keys.length;
  if(bad.length){mism.push([p,bad.length,bad[0]]);throw Error("base-two interpolation");}
 }
 out.push([n,P,keys.length,mism]);
}
if(checked!==6000)throw Error(checked);console.log(checked,out);
```

This is the same useful distinction as a [residue-tree carry versus its order mark](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md): a forbidden interval is eliminated by an exact polynomial zero, not by dropping the carry label or pretending an inadmissible integer point exists.

## Extension: laminar coalition cutoffs

The base-two argument also covers **any laminar family of strict integer coalition cutoffs**. Laminar means that two coalitions are disjoint or one contains the other. Complete the family by adding the full set and all singletons, then form its inclusion tree. The full set enforces the exact total. This extends the separate-cut theorem and the [previous eventual coalition polynomial](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a8abaae790f443ce174ba68c18d4aa6c2ffc2b11/sources/effective-ridout-witt-exact-carry-polynomial-coalitions.md). Overlapping cuts with neither contained in the other are outside the argument.

For every internal tree vertex with b children keep its own cross carry in [0,b−1]. For fixed incoming and outgoing carries across the whole tree in one digit stage, send a polynomial from each subtree to its parent in the prescribed output digit a of that subtree. The leaves send S_j. For an internal vertex with carries z,z', combine child polynomials over child digits a_1,…,a_b satisfying Σa_i=pz'+a−z. After upper-bound inclusion-exclusion the moment total is N=p(z'−|J|)+a−z. When |J|>z', it is negative throughout 0≤a≤p−1. Otherwise N≥−(b−1), exactly the interval where the polynomial binomial moment matches the empty sum. Thus the parent message is polynomial jointly in a and p. If the child degrees are d_i, its degree is at most Σd_i+b−1. At the root put a=0. In any rooted tree with m leaves, the sum of b−1 over internal vertices is m−1, so the stage degree remains at most mj−1. The root and every marked vertex's final coarse weight are recovered by summing the children's coarse weights and adding its final carry. Strict integer cutoffs therefore impose only base-independent constraints in the final sum. This proves the same degree bound from base two for all laminar marks.

A check by aggregating two disjoint coalitions before the cross carry confirmed 1,620 named bank entries at bases 2, 3, and 4, for coalitions 1|2, 2|2 and 1|3 through five weights. For that independent check reuse the Newton functions above with this driver (replace its loop, retaining the pinned `choose`):
```js
function coalition(p,n,l,r){
 let K=new Map([["0,0,0",1n]]), A=[1n],B=[1n];
 function conv(a){let b=Array(a.length+p-1),s=0n;for(let t=0;t<b.length;t++){s+=(a[t]??0n)-(a[t-p]??0n);b[t]=s;}return b;}
 for(let j=1;j<n;j++){
   for(let i=0;i<l;i++)A=conv(A); for(let i=0;i<r;i++)B=conv(B);
   let next=new Map();
   for(const [key,m] of K){
     let [x,y,z]=key.split(",").map(Number);
     for(let u=0;u<A.length;u++){
       let q=(x+u)%p,v0=(p-((q+y+z)%p))%p;
       for(let v=v0;v<B.length;v+=p){
         let dst=[Math.floor((x+u)/p),Math.floor((y+v)/p),(q+(y+v)%p+z)/p].join(",");
         next.set(dst,(next.get(dst)??0n)+m*A[u]*B[v]);
       }
     }
   }K=next;
 }return K;
}
let checks=0;
for(const [l,r] of [[1,2],[2,2],[1,3]])for(let n=2;n<=5;n++){
 const d=(l+r)*n*(n-1)/2-(n-1),start=5, K=Array.from({length:d+1},(_,i)=>coalition(start+i,n,l,r));
 const keys=new Set(K.flatMap(b=>[...b.keys()]));
 for(let p=2;p<start;p++){
  let P=coalition(p,n,l,r);
  for (const k of new Set([...keys,...P.keys()])){
   if(ev(diffs(K.map(b=>b.get(k)??0n)),p-start)!==(P.get(k)??0n))throw Error([l,r,n,p,k]);checks++;
  }
 }
}
if(checks!==1620)throw Error(checks);console.log(checks);
```
