# Exactly one extra affine coordinate repairs both four-dimensional examples at 11

Start from the two explicit finite-field counterexamples to using only entry/cofactor checks: [Euler's frame](https://github.com/eliottcassidy2000/absolute-shtuka/blob/75adff912e5d7aff4e7727d42db8cb8e6f74daae/research/polynomial-values-four-coordinate-entry-cofactor-counterexample.md) and [Hadamard's independent frame](https://github.com/eliottcassidy2000/absolute-shtuka/blob/725aff9d7a2878cc3ee342e8300351d79d2a0b19/research/polynomial-values-all-dimensional-marked-minor-unit-selector.md). Over F_11, append **1−x₁−x₂−x₃** to either library. Every residue point then has a unit-valued tangent basis. If one wants only two nonzero gradient entries, **1+2x₁+x₃** works for both. No single extra coordinate supported on one original variable can repair both; no common two-variable form has coefficient height one. This is a fixed-prime repair, not an all-prime claim or the imported global height estimate.

## General one-form test

For each marked possible zero pattern, let L be its affine zero flat, allowing additional zeros, and H the span of the gradients outside the required zero set, before any additional zeros. Ignore empty flats and full-rank H. If a nonempty flat has codimension of H at least two in tangent space, a single extra form cannot fix it. Otherwise H is a hyperplane. A new form c+g·x repairs the whole library if and only if, for every remaining flat,

1. g is outside H;
2. g annihilates the direction space of L;
3. c+g·x₀≠0 for one point x₀ in L.

Necessity follows because every point in L is a failure already, even if some additional coordinates vanish. An affine function on a nonempty affine flat avoids zero exactly when constant and nonzero there. For sufficiency use the *exact* zero pattern of any failed point. Then H is its actual available span, and adjoining the new nonzero value and independent gradient fixes the rank. Thus the original three marked matrices can also describe one-coordinate repair without conflating the flat's primal direction with the missing tangent.

The count can be organized in the parameter space (g,c). Intersect the linear annihilator constraints from the flats, and avoid the tangent and value hyperplanes there. Equivalently, for each g satisfying the tangent and flat-direction tests, remove the distinct forbidden constants −g·x₀. This uses the actual joint bad points, not separate samples of tangent and value conditions.

## Exact mod-11 counts

Euler's four failed points and Hadamard's five all have tangent corank one and are distinct. The numbers of valid coefficient vectors (c,g) are **75,190** for Euler alone, **61,500** for Hadamard alone, and **29,510** common to both. Among common repairs, **350** have two nonzero gradient entries, **11,630** have three, and **17,530** have four. Count projectively by dividing by ten if forms differing by a nonzero scalar are identified.

The joint missing tangent supports include exactly the distinct pairs 12, 13, 14, 23, 34. A support of size two that hits them all must be {1,3}. Normalizing c to 1, all four choices g₁,g₃=±1 fail: opposite signs miss tangent (1,0,1,0); equal positive signs give zero at (10,0,0,4), and equal negative signs give zero at (1,10,0,0). For c=0 the opposite signs have the same tangent obstruction, and equal signs give zero at (0,8,0,9), where x₁=x₃=0. This also excludes height-one two-variable forms with zero constant. The simple three-variable example has height one; the two-variable example has height two.

Three archive analogues: the [Witt blocker cut](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90aefdfd8bf87839bd13dfabb0a72fc36fde62b6/notes/witt-prime-selection-height-budget-and-robust-entropy-routing.md) motivates one simultaneous repair rather than one per input, [Ferrers CRT cuts](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3ae21655ad12a79287af77a18982f6cda1638f56/sources/project11-raw-ferrers-residue-crt-splitting.md) preserve the named flat, and [Moore holonomy](https://github.com/eliottcassidy2000/math/blob/4a60a99788bfa2aacd95cb678626e6b72abe7638/research/moore57-rooted-holonomy-three-types-and-mod5-test.md) distinguishes local transport from a global basis. None supplies the missing height bound.

```js
const p=11, n=4,mod=x=>(x%p+p)%p;
const I=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
const cases=[[[8,3,5,7],[4,2,7,10],[10,7,1,5],[6,5,8,4]],[[8,9,10,7],[2,3,6,1],[6,1,2,3],[3,10,4,6]]];
const all=Array.from({length:p**n},(_,j)=>Array.from({length:n},(_,i)=>Math.floor(j/p**i)%p));
const dot=(a,b)=>mod(a.reduce((s,v,i)=>s+v*b[i],0));
function rank(C){const A=C.map(x=>x.slice());let t=0;for(let i=0;i<n&&t<A.length;i++){const j=A.findIndex((a,k)=>k>=t&&a[i]);if(j<0)continue;[A[t],A[j]]=[A[j],A[t]];for(let k=t+1;k<A.length;k++){const a=A[k][i],b=A[t][i];A[k]=A[k].map((x,l)=>mod(b*x-a*A[t][l]));}t++;}return t;}
function run(A){
 const bad=all.flatMap(x=>{const L=I.filter((_,i)=>x[i]).concat(A.filter(a=>mod(1+dot(a,x))));return rank(L)<4?[[x,L,all.find(v=>v.some(Boolean)&&L.every(f=>dot(f,v)===0))]]:[];});
 const good=all.filter(g=>bad.every(([,L,v])=>dot(g,v))).map(g=>[g,[...new Set(bad.map(([x])=>mod(-dot(g,x))))]]);
 return {bad:bad.map(([x,L,v])=>[x,rank(L),v]),tangents:good.length,count:good.reduce((a,[,b])=>a+11-b.length,0),
  simple:good.filter(([a,b])=>a.filter(Boolean).length===1).slice(0,15),
  hom:good.filter(([,b])=>!b.includes(0)).length};
}
const r=cases.map(run),bad=r.flatMap(x=>x.bad);
const good=g=>bad.every(([x,,v])=>dot(g,v)!==0&&mod(1+dot(g,x))!==0);
const counts=Array(5).fill(0);
for(const g of all)if(bad.every(([, ,v])=>dot(g,v))){const b=new Set(bad.map(([x])=>mod(-dot(g,x))));counts[g.filter(Boolean).length]+=11-b.size;}
if(r.map(q=>q.bad.length).join()!=="4,5"||bad.some(q=>q[1]!==3)||
   r.map(q=>q.count).join()!=="75190,61500"||counts.join()!=="0,0,350,11630,17530"||
   !good([-1,-1,-1,0])||!good([2,0,1,0]))throw Error("repair");
const height1=all.filter(g=>g.every(x=>[0,1,10].includes(x))&&good(g));
if(height1.length!==10||Math.min(...height1.map(g=>g.filter(Boolean).length))!==3)throw Error("height");
```
