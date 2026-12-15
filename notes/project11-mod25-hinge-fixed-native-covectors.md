# Fixed numerical covectors for the actual mod-25 hinge

The [475-report projection](https://github.com/eliottcassidy2000/math/blob/465596028af5b0bb1c10d333d6c09c87a51890d9/research/project11_hinge_projected_alias_fixed_address_budget_20261215.md) aliases the residue pairs (1,4) with (2,1), and (3,2) with (3,4). Reserving phase addresses is not the same as reserving the numerical covectors at those addresses. The native coordinate convention here is the five coefficient digits in the released fixture, before the phase-dependent pullback.

**No single nonzero phase-local covector gives a constant prescribed reply on both branches** at any common absolute **or** relative phase, for either alias. The two native two-dimensional normal spaces intersect trivially at every matched port. Even allowing a different port on the other branch does not help for the first alias; for the second there is just one cross-port intersection, a line, between relative ports 4 and 1 respectively. This rules out fully fixed scalars that must themselves be admissible in both branches; it does not rule out arbitrary stored linear measurements followed by linear recombination.

**If the branch can be revealed after collecting the reads, fixed linear storage has an exact clean price.** Record arbitrary linear forms of the five native digits at each chosen phase. Once the chart is named, recombine reads *within each phase* to extract one scalar normal to that phase and transverse to its common normal; use those extracted equations to contradict the common affine witness. This model costs:
- **six raw scalars** for either actual alias (three suitable relative phases, two stored scalars at each);
- **nine raw scalars** for all four separations, with absolute phases scheduled and native covectors fixed before t is supplied. The zero-based absolute phase multiplicities `(0,1,3,3,2)` attain nine.

These are exact costs for this within-port readback problem with no faults. A global postprocessor mixing arbitrary functionals across ports, or a decision under a separation that is never revealed, is a different problem. For arbitrary fault load in the different *reservation* model, see [fixed uncertain-center phase budgets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/47e7be77362278b02941e25040df36f5da7b2585/notes/project11-frobenius-hinge-uncertain-centre-phase-banks.md).

## How the finite audit works

At a phase, a stored vector of linear readings is precisely its row space. It can recover a transverse normal if and only if that normal lies in the row space. For a proposed subset of branches, pick one projective transverse direction from each of their native normal planes and minimize the rank of the chosen directions. This computes the exact local price: any successful bank contains such a tuple, and a basis of the tuple's span attains the rank. There are five possibilities at each branch after removing the common-normal direction. For four branches every phase individually needs dimension three to cover all four. Optimizing globally need not cover all four at every phase.

For two branches the local price is just the number served, since the two normal spaces are disjoint at each matched phase. Each branch needs at least three informative phases and has eight inconsistent triples, proving six; one common three-port triple already works for both real aliases. For four branches enumerate the sixteen possible covered subsets per port and keep those choices providing an inconsistent triple for each t. Four or more covered ports automatically contain one. The exact minimum is nine. This is a rank computation of stored measurements, not a count of different covector bases.

The [projected packet crosswalk](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/frobenius-core-projected-packet-to-affine-lift-compatibility.md) explains why preserving an address is not preserving the compatible lift. The [shared-axis comparison](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/project11-two-axis-quotients-to-finite-mark-jointness.md) likewise fixes which numerical witnesses can be reused. Compare [Tate's calibrated native three-phase calculation](https://github.com/eliottcassidy2000/math/blob/1083926c141a13bbb23cdaae61accefe9722a725/research/project11_actual_frobenius_offset_three_named_reads_20261215.md) and the [adaptive repeated-read hinge](https://github.com/eliottcassidy2000/math/blob/a166a85e6313ddb08b0be01e3f8be810d7ebf3e3/research/project11_hinge_adaptive_faults_and_universal_phase_budget.md). This is an observer calculation, not evidence that any of these directions survives terminal Witt elimination.

## Replay

Run the [original pinned defect generator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3fbfce773c3233f48a6f62531d9164a7d375e071/replay/degree60-actual-fourth-residual-second-digit.cjs), then the linked calibrated three-phase code with `globalThis.phaseTable=Table;` inserted immediately before its `const X=Table.find` statement. The following block uses the result. Normal lists retain the original five coordinates and the native covector as the seventh entry.

```js
{
const T=globalThis.phaseTable;
const Z=[0,1,2,3,4], m=x=>(x%5+5)%5, t=(d,t)=>T.find(z=>z.d===d&&z.t===t), scalar=(v,s)=>v.map(x=>m(x*s)), norm=v=>scalar(v,[1,2,3,4].find(s=>m(s*v.find(Boolean))===1)).join();
function rank(a){a=a.map(x=>x.slice());let r=0;for(let i=0;i<5;i++){let j=a.findIndex((x,k)=>k>=r&&x[i]);if(j<0)continue;[a[r],a[j]]=[a[j],a[r]];const c=[1,2,3,4].find(t=>m(a[r][i]*t)===1);for(let k=r+1;k<a.length;k++){let s=m(a[k][i]*c);a[k]=a[k].map((v,h)=>m(v-s*a[r][h]));}r++;}return r;}
function menu(z,k){
 const c=norm(z.pairs[0][2]);
 return [...new Set(z.phases[k].filter(v=>norm(v.slice(0,5))!==c).map(v=>norm(v[6])))].map(v=>v.split(",").map(Number));
}
function prices(L){
 const R=[];for(let M=0;M<(1<<L.length);M++){const I=L.filter((_,i)=>M>>i&1);let best=6,vec=[];
 function go(a){if(a.length===I.length){const d=rank(a);if(d<best){best=d;vec=a;}return;}for(const v of I[a.length])go([...a,v]);}
 go([]);R.push({best,vec});
 }return R;
}
function solve(charts,relative){
 const chartsAt=k=>charts.map(([d,s])=>relative?[t(d,s),k]:[t(k,s),0]);
 const M=Z.map(k=>prices(chartsAt(k).map(([z,l])=>menu(z,l))));
 const cap=charts.map(([d,s])=>m(2*s+1-(relative?d:0)));
 const keys=cap.map(c=>[1,2].map(d=>(1<<c)|(1<<m(c+d))|(1<<m(c-d))));
 let best=999,I=[],cnt=0;
 function walk(x,y,bank,cost){
  if(cost>best)return;
  if(x===5){if(y.every((b,i)=>{const n=b.toString(2).replaceAll("0","").length;return n>=4||n===3&&!keys[i].includes(b);})){if(cost<best){best=cost;I=bank;cnt=0;}cnt++;}return;}
  for(let z=0;z<M[x].length;z++)walk(x+1,y.map((b,i)=>b|((z>>i&1)<<x)),[...bank,z],cost+M[x][z].best);
 }
 walk(0,charts.map(()=>0),[],0);
 return {best,I,cnt,table:M.map(R=>R.map(v=>v.best)), witness:I.map((v,k)=>M[k][v].vec)};
}
const assert=x=>{if(!x)throw Error("native phase replay");};
const native=(z,k)=>new Set(z.phases[k].map(v=>v[6].join()));
function overlap(x,y,k,l){const q=native(y,l);return [...native(x,k)].filter(a=>q.has(a)).length;}
for(const [A,B] of [[[1,3],[2,4]],[[3,4],[3,1]]]){
 const x=t(...A),y=t(...B);
 for(const k of Z){
  assert(!overlap(x,y,k,k)&&!overlap(x,y,k,m(A[0]+k-B[0])));
  for(const l of Z)assert(overlap(x,y,k,l)===(A[0]===3&&k===4&&l===1?4:0));
 }
 assert(solve([A,B],true).best===6);
}
const z=solve([[1,1],[1,2],[1,3],[1,4]],false);
assert(z.best===9&&z.table.every(a=>a[15]===3));
assert(z.witness.map(rank).join()==="0,1,3,3,2");
}
```
