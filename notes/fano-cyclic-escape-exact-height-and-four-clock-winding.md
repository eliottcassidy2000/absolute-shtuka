# The 56 cyclic escapes from the Fano veto split 6/50 by exact height

In the [Fano generating-bank example](projective-primitive-blocking-banks-and-spanning-budget.md), use marks e₄ and all seven nonzero binary vectors on the first three coordinates of a basis of L. Take Δ=4. There are no elementary repairs, but the [cyclic socle count](non-elementary-primitive-gluing-socle-count-and-cyclic-escape.md) leaves 56 cyclic quotient choices. Exactly **6** have optimum height 1; the remaining **50** have optimum height 2. The sharp separation comes from winding on a marked four-cycle, not the Smith type.

A cyclic generator can be normalized to u=(a₁,a₂,a₃,1) mod 4. The condition that its socle avoid the seven-point plane and the extra e₄ is exactly: at least one a_i is odd. This gives 4³−2³=56 possibilities, all different. In L-dual coordinates the glued dual lattice is K_u={f∈Z⁴:f·u≡0 mod4}, an index-four kernel. The height of one dual row f is
```
max( |f₄|, Σ_{i≤3} max(f_i,0), Σ_{i≤3} max(−f_i,0) ).
```
This is a maximum over actual named evaluations, not a replacement by an unrelated norm.

## At cap one, integral bases wind around all four addresses

Each nonzero permissible row projects to ±e_i or e_i−e_j on the first three coordinates. Introduce a root 0 so that these are exactly the reduced incidence rows of edges of a four-vertex comparison board. Label the vertices by (0,a₁,a₂,a₃) in Z/4. The fourth row coordinate is the unique representative in {−1,0,1} of the negative signed label difference; an opposite pair has no cap-one edge. A row projecting to 0 would have fourth coordinate divisible by 4, so contributes nothing at this cap.

To obtain four independent rows, the underlying four edges must span the reduced incidence space and hence connect all four vertices. Duplicate edges only repeat the same lift, so the graph is a connected spanning unicycle. Using a spanning tree to eliminate the incidence part of the remaining row shows that the absolute determinant of the four lifted rows equals the absolute signed sum of fourth coordinates around the unique cycle. The latter is a multiple of 4, since the residues telescope, and its magnitude is at most the cycle length. A basis of the index-four kernel must have determinant ±4. Thus the cycle has length four and every one of its four oriented fourth coordinates is +1, or all are −1. Equivalently the labels go once around the four-clock. This is possible exactly for the six permutations of (1,2,3) on the other three vertices. Conversely their four winding edges give the desired basis.

## Cap two always succeeds

For each i≤3 take first coordinates e_i and fourth coordinate d_i congruent to −a_i mod4 in [−2,2]. If some a_i=2, take a fourth row by using the other choice of sign of d_i=±2 at that i. Subtracting the first row at that i then produces ±4 in the fourth direction. If no a_i=2, choose an odd a_i, so d_i=±1. Use first coordinates 2e_i and fourth coordinate −2d_i for the fourth row. It obeys the congruence, is within cap 2, and differs from twice the earlier row by ±4 in the fourth direction. In both cases the determinant is ±4, as required.

The Fano subbank fixes which lifts are legal; the marked cycle and its integer carry fix which legal lifts are short. Neither calculation substitutes for the other. This is a rank-four frame test, not a tournament path-count theorem.

## Replay

```js
const mod=x=>((x%4)+4)%4, key=v=>v.join(',');
function det3(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);}
function dual(a,b,c){return [0,1,2,3].map(i=>(i%2?-1:1)*det3(...[a,b,c].map(x=>x.filter((_,j)=>j!==i))))}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0);}
function board(h){
 let out=[];
 for(let a=-h;a<=h;a++)for(let b=-h;b<=h;b++)for(let c=-h;c<=h;c++)for(let d=-h;d<=h;d++){
  let v=[a,b,c,d];if(v.find(x=>x!==0)>0&&[a,b,c].reduce((s,x)=>s+Math.max(x,0),0)<=h&&[a,b,c].reduce((s,x)=>s-Math.min(x,0),0)<=h)out.push(v)
 }
 return out;
}
function solve(rows,u){
 const V=rows.filter(v=>!mod(dot(v,u)));
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++){
  const d=dual(V[i],V[j],V[k]);if(!d.some(x=>x!==0))continue;
  for(let l=k+1;l<V.length;l++)if(Math.abs(dot(d,V[l]))===4)return [V[i],V[j],V[k],V[l]];
 }
 return null;
}
const H=[null,...Array.from({length:4},(_,j)=>board(j+1))];
const hist={}, examples={};
for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
 if(!((a|b|c)&1))continue;
 const u=[a,b,c,1];let w=null;
 for(let h=1;h<=4;h++)if(w=solve(H[h],u)){hist[h]=(hist[h]??0)+1;examples[h]??={u,w};break}
 if(!w)throw Error('raise cap');
}
if(hist[1]!==6||hist[2]!==50)throw Error('height');
console.log({hist,examples});
```
