# With k Ferrers faults, the sharp number of sign switches is k−4

The [per-depth graphic beta formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/43149d771f14bfffc37fbf09da5826c510629752/sources/ramanujan_ferrers_joint_fault_beta_and_first_sign_reversal.md) writes the joint Möbius coefficient as (-1)^(r+1) times a nonnegative beta invariant of a projected fault graph. For **k≥4 fault edges**, the exact maximum number of sign changes across all depths is **k−4**, reading only the nonzero coefficients. For two or three faults it is zero. The sharp construction has adjacent nonzero bands, each of absolute value one. As in the preceding work, this is an exchange-graph result, not a claim about the full arithmetic-object size predicate.

## Upper bound

Before all faults enter, the coefficient is zero. After entry, the only changes to the fault graph are vertex identifications from newly connected retained components. Once a fault becomes a loop, it persists and the coefficient is permanently zero. Otherwise the rank on the incident vertices is nonincreasing. Ignore graph-isolated vertices, which never affect the graphic matroid.

A nonzero rank-two graphic beta invariant requires a triangle in the underlying simple fault graph: a two-edge path with parallel classes gives a disconnected matroid. A later rank-one projection in the presence of such a triangle must have a loop, hence cannot be nonzero. Consequently if a rank-one nonzero band ever occurs after a rank of at least three, rank two cannot appear in the nonzero sequence. The final passage from a higher rank to one cannot improve the bound of r−2 switches starting from rank r≥2: if the preceding rank is three, the parities agree; if it is at least four, there was already an extra skipped rank. This also handles intervening zero bands.

A first nonzero rank r≤k−2 now yields at most k−4 switches. The only remaining case is r=k−1, where the connected graphic matroid consists of a single circuit, a k-cycle. A one-rank decrease identifies just two vertices of the cycle. An adjacent pair creates a loop; a nonadjacent pair creates two cycles joined at an articulation and thus beta zero. The first later nonzero rank drops by at least two. A drop of precisely two has no sign change; a larger drop can pay at most one sign change and skips at least two ranks. If the first later nonzero rank is one, the direct switch count is at most one (zero when k=4). Thus starting from the cycle cannot exceed k−4 either.

The old observation that a four-cycle has no switch does **not** mean its interaction cannot return. Identifying one opposite pair gives a zero band (two circuit components), then identifying the other opposite pair gives four parallel edges, with the **same** positive sign as the original cycle.

## Sharp construction: a triangle with a long return ear

For k≥5, use fault edges on the base triangle A–B–C–A plus a path from A to B of length ℓ=k−3, with new internal vertices v_1,…,v_(ℓ−1). Start with all faults at depth zero. At successive depths connect v_1 to C, v_2 to A, v_3 to C, and so on, using retained edges. None of these retained edges is a fault edge. At each stage the projected graph is the base triangle, some parallel A–C copies, and a shorter return path from A or C to B. It has no fault loops, is matroid-connected and loses exactly one rank at each step. There are ℓ−1=k−4 steps. Any final cleanup can connect all remaining components using retained edges via a fresh auxiliary vertex, after the nonzero bands.

Parallel copies do not change the chromatic polynomial. For a remaining path of length l with fixed distinct endpoint colors, the coloring count is ((q−1)^l−(-1)^l)/q, including l=1. Multiply by q(q−1)(q−2) for the base triangle. Its derivative at q=1 has absolute value one, giving beta one. Hence every sign actually changes, and the durations can be chosen independently.

```js
function mob(F,ret,n){
 let I=0;
 for(let mask=0;mask<1<<F.length;mask++){
  const P=Array.from({length:n},(_,i)=>i), f=i=>P[i]===i?i:P[i]=f(P[i]);
  const join=(u,v)=>{u=f(u);v=f(v);if(u===v)return 0;P[u]=v;return 1;};
  for(const e of ret)join(...e);
  let r=0,k=0;F.forEach((e,i)=>{if(mask>>i&1){++k;r+=join(...e);}});
  I-=(-1)**k*r;
 }
 return I;
}
const C=[[0,1],[1,2],[2,3],[3,0]];
if([mob(C,[],4),mob(C,[[0,2]],4),mob(C,[[0,2],[1,3]],4)].join()!=='1,0,1')throw Error('revival');
for(let k=5;k<=12;k++){
 const L=k-3,V=[0,...Array.from({length:L-1},(_,i)=>i+3),1];
 const F=[[0,1],[1,2],[2,0],...V.slice(1).map((u,i)=>[V[i],u])];
 const R=[];let prev=mob(F,R,k-1);
 if(Math.abs(prev)!==1)throw Error('base');
 for(let j=1;j<L;j++){
  R.push([V[j],j%2?2:0]);const next=mob(F,R,k-1);
  if(next!==-prev)throw Error('switch');
  prev=next;
 }
}
```
