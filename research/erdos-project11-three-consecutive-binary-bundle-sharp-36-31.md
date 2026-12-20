# Three consecutive binary reads on a path bundle: sharp ratio 36/31

The [two-read group quotient theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/22a548fb166d926fa42bde6ad4f80783a1be8bba/research/hardy-project11-two-level-all-host-finite-quotient-premium.md) handles any two selected levels. When all three consecutive binary levels are charged equally, the sharp ratio of a common potential's cost to the sum of independent costs is **36/31 on weighted path bundles**. This is not the skipped-middle-level ratio, an all-host upper bound, or a claim about integral descent.

Contract each path to its ordered total and minimum edge price. At each level any prefix disagreement between terminal difference and path total must appear on at least one edge, and all disagreements can be confined to the cheapest edge by satisfying every other edge exactly. Group the eight possible totals as leaves of the binary residue tree, with masses w_j and total W. The separate cost is 3W−S, where S is the sum of the largest prefix masses at each level. The common cost is 3W−C, where C is the largest single root-to-leaf sum of prefix masses (ignoring the root).

## Six short certificates

To prove 36S−31C<=15W, choose one winning prefix of each length. Let n_j count how many of those three prefixes contain leaf j and let h(i,j) be the common-prefix length of two leaves. A nonnegative integer vector v of total 31 suffices if
```text
sum_i v_i h(i,j) >= 36 n_j − 15   for every leaf j.
```
Indeed the path score average with weights v_i/31 is no greater than C. Permuting the binary tree lets the marked leaf be 000 and the marked length-two prefix be 00, 01 or 10. There are two root-child choices for the marked length-one prefix. The following v vectors list leaves in binary lexicographic order:

| First | Second | v |
|---|---|---|
| 0 | 00 | 31,0,0,0,0,0,0,0 |
| 1 | 00 | 19,0,0,0,3,3,3,3 |
| 0 | 01 | 13,0,9,9,0,0,0,0 |
| 1 | 01 | 5,5,5,4,3,3,3,3 |
| 0 | 10 | 19,0,1,1,5,5,0,0 |
| 1 | 10 | 7,0,0,0,12,12,0,0 |

For equality take masses (7,0,0,0,3,3,3,3), five paths in all. Then W=19, S=12+7+7=26 and C=21, so the two costs are 31 and 36. Subdivision preserves both costs and permits arbitrarily long simple paths.

```js
const B=Array.from({length:8},(_,i)=>i.toString(2).padStart(3,'0'));
const V=[[31,0,0,0,0,0,0,0],[19,0,0,0,3,3,3,3],[13,0,9,9,0,0,0,0],[5,5,5,4,3,3,3,3],[19,0,1,1,5,5,0,0],[7,0,0,0,12,12,0,0]];
const h=(i,j)=>[1,2,3].filter(k=>B[i].slice(0,k)===B[j].slice(0,k)).length;
for(let r=0;r<6;r++){
 const v=V[r], marks=[String(r%2),['00','01','10'][r>>1],'000'];
 if(v.reduce((s,x)=>s+x,0)!==31)throw Error('mass');
 for(let j=0;j<8;j++){const n=marks.filter(x=>B[j].startsWith(x)).length;if(v.reduce((s,x,i)=>s+x*h(i,j),0)<36*n-15)throw Error('row '+r+' leaf '+j);}
}
const w=[7,0,0,0,3,3,3,3], W=w.reduce((s,x)=>s+x,0);
const S=[1,2,3].reduce((s,k)=>s+Math.max(...B.map(x=>w.reduce((a,z,j)=>a+(B[j].startsWith(x.slice(0,k))?z:0),0))),0);
const C=Math.max(...B.map((_,i)=>w.reduce((s,x,j)=>s+x*h(i,j),0)));
if(3*W-S!==31||3*W-C!==36)throw Error('extremizer');
```
