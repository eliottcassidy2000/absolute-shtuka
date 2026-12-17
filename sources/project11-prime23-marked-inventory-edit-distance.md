# The prime-23 first-wild optimum cannot be padded to 20 packets

This refines the [prime-23 exact minimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b847f9fb5db2b79f101df31326e857393adf3375/sources/project11-fully-split-wild-determinant-minimum-at-twenty-three.md) using the [finite-log hole-flow chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/acca50f8943be88d454c1869c688e7e2beb38031/sources/project11-split-wild-finite-log-hole-flow.md). Work at cutoff 23e+1 with all powered base residues, exactly as in those notes. A packet has 23 roots; the normalized-zero spare is not a packet. The starting object is an inventory, not a fixed list of individual lifted roots.

**Sharp marked distances.** Starting with any optimal 18-packet inventory, adding packets only cannot produce even a spare-assisted 20-packet solution. The first strictly larger inventory obtainable by additions alone that needs no spare has 23 packets. To reach the global 20-packet no-spare minimum, at least two old packets must be removed, and two suffice. In fact exactly 16 labeled inventory edits with two removals and four additions pass the higher moments from the chosen optimum, and exactly three also pass the linear moment. None with one removal and three additions pass even the higher moments. Removals and additions are the disjoint positive and negative parts of the net multiplicity change.

## An explicit edit

Take the reference optimum with holes {2,11,20,21,22} and one extra packet at 8. Delete one packet each at 3 and 14; add one each at 11,20,21,22. The new holes are {2,3,14}, top mark g=12, and all three hole charges are zero. In increasing occupied order the first displacements are

```
U = 1,4,5,6,7,8,9,10,11,12,13,15,16,17,18,19,20,21,22
S = 8,20,8,0,21,12,20,2,0,7,0,6,13,22,12,10,6,16,12
```

These satisfy all 22 moment equations directly. The published two-digit lift supplies actual split roots at every depth. Dilation carries the argument to the other 21 optimal inventories.

## Why a monotone extension eventually works

For any odd p in the same moment model, once every nonzero residue is occupied the linear system for the first displacements has invertible matrix (j u^(j−1)) with 1≤j≤p−1 and u in F_p^*. Thus there is no higher- or lower-moment obstruction at full support, only the requirement that g=Σ m_u u ≠0. Filling each hole exactly once makes g equal to the sum of the original excess multiplicity labels (the all-ones baseline sums to zero). Consequently the exact minimum number of additions for a passing **full-support** extension is h if that sum is nonzero and h+1 otherwise, where h counts holes. At 23 the excess label is 8, so filling exactly the five holes works, without a spare. Every larger budget can retain full support: choose each next label to avoid the single value −g. This is a statement about extension of an inventory, not about keeping the first displacements fixed.

## Executable exact census

For nonempty hole set use the linear form λ_c=Σ_u m_u c ℓ(u/c), algebraically the same as the hole-flow formula because Σ_{u≠0}ℓ(u/c)=1. A common nonzero λ needs a spare; zero needs none. Full support uses the Vandermonde argument above. Sorted enumeration gives each net edit exactly once. Here is a replay in JavaScript:

```js
const p=23, mod=x=>(x%p+p)%p, inv=[0], ell=[0];
for(let x=1;x<p;x++){let z=1;while(x*z%p!==1)z++;inv[x]=z;}
for(let x=1;x<p;x++){
 let t=1,v=0;
 for(let j=1;j<p;j++){t=t*x%p;v+=t*inv[j];}
 ell[x]=mod(v);
}
const W=inv.map(i=>inv.map((_,u)=>ell[i*u%p])).map((r,c)=>r.map(x=>c*x%p));
const H=[2,11,20,21,22];
const base=inv.map((_,u)=>u&&!H.includes(u)?1+Number(u===8):0);
function census(drop,add,source=base){
 const a=source.slice(), del=new Set(), out=[0,0];
 function check(){
  if(!mod(a.reduce((s,m,u)=>s+m*u,0)))return;
  let v=-1;
  for(let c=1;c<p;c++)if(!a[c]){
   const w=mod(a.reduce((s,m,u)=>s+m*W[c][u],0));
   if(v>=0&&v!==w)return;
   v=w;
  }
  out[0]++;if(v<=0)out[1]++;
 }
 function plus(lo,k){
  if(!k)return check();
  for(let u=lo;u<p;u++)if(!del.has(u)){
   ++a[u];plus(u,k-1);--a[u];
  }
 }
 function minus(lo,k){
  if(!k)return plus(1,add);
  for(let u=lo;u<p;u++)if(a[u]){
   const fresh=!del.has(u);
   del.add(u);--a[u];minus(u,k-1);++a[u];if(fresh)del.delete(u);
  }
 }
 minus(1,drop);return out;
}
const cases=[[0,1],[0,2],[0,3],[0,4],[0,5],[1,3],[2,4]];
const got=cases.map(args=>census(...args));
const expected=[[0,0],[0,0],[3,0],[24,0],[188,8],[0,0],[16,3]];
if(JSON.stringify(got)!==JSON.stringify(expected))throw Error(JSON.stringify(got));
console.log(got);
```

Thus the global optimum at a new size and the closest extension of a particular old optimum are different problems. Compare the [full-orbit scalar padding chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/333fae3881c8314a7b217637e5dcb6c7856407a4/sources/project11-full-orbit-scalar-grid-block-all-divisor-degrees.md): both forbid intermediate sizes, but there the obstruction is a required split correction when only full orbits are permitted, whereas here it is inconsistency among charges at the remaining holes. Neither concludes terminal auxiliary-polynomial nonvanishing.

## Even free reanchoring does not lower the six-packet edit distance

In the [origin-change chart](https://github.com/eliottcassidy2000/math/blob/c67a06f2779723d6752cd580b5dffabe2154b265/research/littlewood-wild-packet-origin-budget-spectrum.md) the completed old board has population 5 at zero. Put that board's origin at any field site *before* measuring net packet edits. The exact smallest distance to a 20-packet no-spare inventory, in packet-multiplicity L1, is still **six**. The full replay below checks every distance ≤5 for all 23 named origins, before using the explicit six-edit witness at the old origin. Dilation is free and preserves the edit norm.

With the same census function, run:

```js
const completed=base.slice();
completed[0]=5;
for(let origin=0;origin<p;origin++){
 const moved=completed.map((_,u)=>u?completed[(u+origin)%p]:0);
 const budget=moved.reduce((a,b)=>a+b,0);
 for(let distance=Math.abs(budget-20);distance<=5;distance+=2){
  const d=(budget-20+distance)/2, a=distance-d;
  if(census(d,a,moved)[1])throw Error("short edit at "+origin);
 }
}
```
