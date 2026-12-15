# Three scalar coordinates preserve all phase labels, not the lines

In [Fermat's complete degree-60 residue classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f080228703ee25658e738f1330022d5d76877012/sources/fermat-project11-degree60-complete-line-orbits-and-lift-spectrum.md), write the packet over F5 as the direct affine sum of the grid A=F5*×F5 and a noncollinear triple z_0,z_1,z_2 in a second plane. The base-field affine hull has dimension four. The 420 same-slice triples are genuine, and the only genuinely ambient cross-slice triples are the 20 marked transversals with the same (a,b) in all three slices.

**Exact compression.** Minimum rank for injectivity is three. But every injective rank-three affine read creates at least 280 collinear triples that are not ambient lines. The exact distribution over kernel lines is:

| Kernels | Cross-slice image lines | Genuine transverse ones retained | Spurious |
|---:|---:|---:|---:|
| 3 | 300 | 20 | 280 |
| 12 | 300 | 0 | 300 |
| 60 | 325 | 0 | 325 |

Of the 156 total kernel lines, the remaining 81 are not injective. If only base-field lines count as true, the minimum number of invented lines is 300; none legitimately crossed a slice. An injective rank-three projection works as an **address read** if the decoder uses the cubic-phase mark rather than taking ordinary collinearity of the image. It does not work as an incidence-preserving unmarked read. For example, keep both grid coordinates and project the cubic plane by a functional taking distinct values at the three z_t. That already recovers (a,b,t); decide same-slice lines and transverse diagonals by their different rules.

## Proof over any finite field of order q≥3

Take grid F_q*×F_q and three independent affine slice marks. No rank-two read is injective by cardinality. In rank three the grid plane must be mapped injectively, or 20 grid points (in general q(q−1)) would project to at most q. Also any two of its translated slices in the same projected plane would intersect because 2q(q−1)>q². Thus an injective projection means three distinct height coordinates in the quotient by the grid. The projection of the kernel to the cubic plane must avoid the three distinct directions between marks, leaving q−2 eligible lines. Each such line has q² possible grid shifts in the lifted kernel.

Write the translated grid in slice i as all (x,y) with x≠m_i. At a fixed ordered pair of distinct slice heights, a cross-slice triple must use all three slices, and its first two points determine the third by an affine ratio lambda≠0,1. For each of the q² choices of their y coordinates, there are (q−1)² choices of x_0,x_1, except that q−2+delta produce the missing third x value. Here delta=1 if m_2=(1−lambda)m_0+lambda m_1, and zero otherwise: on the forbidden line in two x variables remove one solution for each forbidden endpoint, restoring their intersection when both conditions coincide. This gives q²(q²−3q+3−delta) cross-slice triples.

For each eligible cubic kernel direction, the x-coordinate of the grid shift decides delta: delta=1 exactly when that component is zero. This follows because the noncollinear three marks have a nonzero affine combination in the kernel direction when their projected slice heights obey the affine relation. A true matched transversal remains collinear iff both shift components are zero. Thus the three types occur once, q−1 times and q(q−1) times per eligible cubic direction. Substitute q=5. No same-slice triples change, since that entire plane is mapped affinely and invertibly into its image. This is an exact finite readout result, not a certified prolongation inside the released Lean head; that asks whether the source retains the mark at all.

```js

function verify(){
 const M=x=>(x%5+5)%5;
 const p=[];for(let a=1;a<5;a++)for(let b=0;b<5;b++)for(let t=0;t<3;t++)p.push([a,b,+(t===1),+(t===2),t]);
 const hist={};let total=0;
 for(let n=1;n<625;n++){
  let v=Array.from({length:4},(_,j)=>Math.floor(n/5**j)%5),i=v.findIndex(x=>x!==0);if(v[i]!==1)continue;total++;
  const a=p.map(x=>x.slice(0,4).flatMap((e,j)=>j===i?[]:[M(e-x[i]*v[j])]));
  if(new Set(a.map(x=>x.join(""))).size!==60)continue;
  let count=0,trueA=0,cross=0;
  for(let x=0;x<60;x++)for(let y=x+1;y<60;y++)for(let z=y+1;z<60;z++){
   const u=a[x].map((e,j)=>M(a[y][j]-e)),w=a[x].map((e,j)=>M(a[z][j]-e));
   const j=u.findIndex(x=>x!==0);
   if(!u.every((e,k)=>M(e*w[j]-u[j]*w[k])===0))continue;
   count++;
   if(p[x][4]===p[y][4]&&p[y][4]===p[z][4])continue;
   if(new Set([p[x][4],p[y][4],p[z][4]]).size!==3)throw Error("two slices");
   cross++;
   if(p[x][0]===p[y][0]&&p[x][0]===p[z][0]&&p[x][1]===p[y][1]&&p[x][1]===p[z][1])trueA++;
  }
  if(count-cross!==420)throw Error("within");
  const tag=[cross,trueA,cross-trueA].join(",");
  hist[tag]=(hist[tag]??0)+1;
 }
 return {total,hist};}
console.log(verify());
```
