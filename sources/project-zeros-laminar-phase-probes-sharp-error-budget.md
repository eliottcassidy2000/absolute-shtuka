# Sharp error-correcting probe budget for laminar grid layers

The [prime-power cut code](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2a33b3504076bddacc79ff4c3f0ee2fa21cdc30e/sources/project-zeros-commensurate-moment-tomography-prime-power-cut-code.md) reduces a bank of oriented pair reports to a graph. To correct t adversarial pair reports, every nontrivial cut in the full graph and each induced prime-power layer needs k=2t+1 probes. Multiple independent reports on the same pair are allowed and count separately.

Suppose the distinct nonempty prime-power layers form a **laminar** family: two layers are disjoint or one contains the other. Add the whole vertex set and all singletons. View inclusion as a rooted tree, and denote the number of children of an internal node A by r_A. Then the exact optimal number of probes is
```
sum_A (r_A−1)                           when k=1,
sum_A ceil(k r_A / 2)                   when k >= 2.
```
The first line is always N−1, even with many nested layers in this laminar case. For one wrong pair report, a flat tree on eight grids needs 12 reports, whereas a fully nested binary tree with eight leaves needs 21. Both counts include the whole-grid constraint. The formula works for any required integer cut size, not only odd ones.

## Proof: partition the probes by their least common layer

Assign a pair to the least layer containing both endpoints. At each internal layer A, collapse each child to a vertex. The edges of the resulting quotient graph are exactly the probes assigned to A. Its cuts are precisely the cuts separating unions of whole children, which must all contain at least k edges. Conversely, if every such quotient is k-edge-connected, every induced layer is k-edge-connected: a cut that splits any child already has at least k internal child edges by induction; one that splits no child is counted in the quotient. Quotient edges can be realized by choosing any endpoints within the designated children. The sets of assigned probes are disjoint, so minimum costs add.

For r children, a connected quotient costs r−1 at k=1. For k≥2 the degree bound gives ceil(kr/2). At r=2 use k parallel edges. For r≥3 and even k use k/2 copies of a cycle. For odd k≥3 and even r use (k−1)/2 cycle copies and one antipodal matching. A cut interrupted at four or more cycle edges is already safe; a cut interrupted at exactly two has a nonempty proper cyclic interval on one side, and the antipodal matching crosses that cut. Finally for odd k and odd r use this construction on r+1 children and contract a pair of consecutive children. Contraction preserves the cut condition, and deletes exactly (k−1)/2 cycle edges. This leaves (kr+1)/2 edges as required.

## Crossing layers can force a dense bank

For N≥3, assign a different prime p_ij to each unordered pair and set n_i to the product of p_ij over j other than i. Each p_ij then has a two-vertex layer {i,j}. At cut size k, exactly k repeats on **every** pair are necessary and sufficient, so the universal worst case is k times the complete-graph edge count. This includes the three-grid triangle and shows why a laminar budgeting rule cannot be extrapolated to arbitrary overlapping layers.

## Replay for the quotient construction

```js
let n=0;
for(let k=1;k<=13;k++)for(let r=2;r<=14;r++){
 let E=[];
 if(k===1){for(let a=1;a<r;a++)E.push([0,a]);}
 else if(r===2){for(let j=0;j<k;j++)E.push([0,1]);}
 else{
  const R=r+(k%2&&r%2?1:0);
  for(let j=0;j<Math.floor(k/2);j++)for(let a=0;a<R;a++)E.push([a,(a+1)%R]);
  if(k%2)for(let a=0;a<R/2;a++)E.push([a,a+R/2]);
  E=E.map(q=>q.map(v=>v===r?0:v)).filter(([a,b])=>a!==b);
 }
 if(E.length!==(k===1?r-1:Math.ceil(k*r/2)))throw Error([k,r,E]);
 let m=Infinity;
 for(let mask=1;mask<2**(r-1);mask++){
  let c=0;for(const [a,b] of E)c+=((mask>>a)^(mask>>b))&1;
  m=Math.min(m,c);
 }
 if(m!==k)throw Error([k,r,m]);n++;
}
if(n!==169)throw Error("coverage");
```

This is a design theorem for probes of a proposed common commensurate chart. It does not identify a chart in Lean, and it does not claim the same budget when the same physical pair cannot be measured twice.
