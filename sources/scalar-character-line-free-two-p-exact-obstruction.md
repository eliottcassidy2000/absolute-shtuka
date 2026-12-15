# Classification of the first line-free retained character obstruction

Let S be a set of retained nonidentity projective marks for C_p^r. Normalize each character value by subtracting its value at the identity and dividing by p (changing the overall sign has no effect). Assume S contains **no whole projective line**. For |S|≤2p, the normalized integral image equals the full marked deletion order **except exactly when S is two intersecting lines with their intersection removed**. In that case |S|=2p and the index is exactly p: the sums on the two punctured lines must agree modulo p. No second p-digit is lost. This is a retained-coordinate test, not the different [erasure problem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/83a4f81ce18a834fd1fc1b68011e0d3b6b57b643), and not a projective Lean lift.

The [initial line obstruction](https://github.com/eliottcassidy2000/math/blob/4202bf59c54e838dfcd5914122d46078db24b814/research/scalar-character-mark-minimal-projective-line-obstruction.md) identifies the mod-p reductions with evaluations of all homogeneous degree-(p−1) polynomials. Also the projected integral quotient is p-primary. The [punctured-star result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3160579807ec5c18ace36bffb7654d291f67d4f3/notes/project-zeros-line-free-character-obstruction-and-punctured-star.md) gives the threshold and the star example. The refinement here is **necessity of that geometry at equality**, by an elementary separator argument in all ambient ranks.

## Separators

Fix x∈S. Group the other marks by the line they span with x, called a ray here. Since S contains no full line, each group has size at most p−1. Any pair from distinct groups can be killed by one linear form not killing x. The maximum number of such disjoint pairs among b marks in groups of largest size c is min(floor(b/2),b−c): when one group is at least half, pair it with all other groups; otherwise choose pairs from the two largest groups until at most one mark remains (the largest group never exceeds half rounded up). For |S|≤2p−1 this gives all the savings needed to isolate x using at most p−1 factors. Pad with powers of a linear form nonzero at x to achieve degree p−1.

Now let |S|=2p and p≥3. It suffices to find a triple of other marks whose span misses x and that meets every group of size p−1. Kill it by one form. The remaining 2p−4 marks have largest group ≤p−2, so they pair off with one factor per pair. This uses exactly p−1 factors. There are at most two groups of size p−1.

- If the directions in the quotient by x span rank at least three, choose three independent directions there, including the saturated directions (if present). This yields the triple.
- Otherwise all marks lie in a projective plane. If no group is saturated, choose any y≠x. More than p marks lie outside xy. The p lines through y other than xy place at least two of those marks together. They give a triple with y on a line missing x.
- If two groups are saturated, there is one point z off their two rays. Projection from z bijects the p points other than x of the first ray with those of the second. The two subsets each have size p−1, so they meet under this bijection. The resulting triple uses both saturated groups.
- If exactly one group is saturated, its line A contains x and p−1 other marks and has one unmarked point o. If any two off-A marks have a joining line meeting A in a marked point other than x, use that triple. Otherwise every pair of the p off-A marks joins through x or o. They must all lie on a single line through x or through o: if two share the x-line then a point outside it would have to lie on both of their distinct o-lines; if no two share an x-line then every pair shares an o-line. A line through x containing all p off-A marks is prohibited. Thus they are exactly the p points of a line through o other than o, and S is the symmetric difference of the two lines.

If S is not the symmetric difference, every x thus has a separating polynomial, proving surjectivity modulo p and hence over the integers by the p-primary quotient property. For p=2 the four line-free marks are dependent for degree one exactly if the sum of their four binary vectors is zero. In that case the sums of two disjoint pairs give the same missing point o; the pairs are the two punctured lines through o.

## Integral index of the exceptional set

Choose coordinates so that the missing center is [1:0:0], the two punctured groups are (t,1,0) and (t,0,1), and t runs over F_p. Every linear form on this three-dimensional span extends to the ambient space. A normalized character column for (a,b,c) has indicators [at+b≠0] and [at+c≠0]. If a=0, the blocks are independently constant; if a≠0 each block has just one zero. Thus block sums agree mod p. Subtracting those two-zero columns from the all-ones column yields every vector e_i+e_j with i and j in different blocks. These generate all integer vectors whose block sums are exactly equal, by taking differences within each block and then one cross-block pair. Add an all-ones vector on one block to change the block-sum difference by p. Hence the single congruence describes the exact integral lattice.

The difference of two incident lines also appears in [Lavrauw–Storme–Van de Voorde's incidence-code work](https://arxiv.org/abs/1201.3290). The separator proof above is for the **retained character evaluation image** and the last step identifies the integral index; no assertion is made about all codewords or larger supports.

## Reproduction

Exhaustive checks on line-free sets through size 2p in PG(2,2), PG(3,2), and PG(2,3) give 63, 1485 and 3497 sets, with respectively 7, 105 and 78 exceptional supports. The test counts supports, not nonzero scalar multiples of a dependency.

```js
const out=(()=>{
const m=(x,p)=>(x%p+p)%p;
function test(p,r){
 const P=[],dict=new Map;
 function norm(x){x=x.map(v=>m(v,p));const f=x.find(v=>v);let k=1;while(f*k%p!==1)k++;return x.map(v=>m(k*v,p)).join();}
 for(let n=1;n<p**r;n++){const x=Array.from({length:r},(_,j)=>Math.floor(n/p**j)%p);if(norm(x)===x.join()){dict.set(x.join(),P.length);P.push(x);}}
 const L=new Set;
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
  let b=1<<j;for(let a=0;a<p;a++)b|=1<<dict.get(norm(P[i].map((x,k)=>x+a*P[j][k])));L.add(b);
 }
 const lines=[...L],sym=new Set;
 for(const l of lines)for(const k of lines){const z=l&k;if(z&&!(z&(z-1)))sym.add(l^k);}
 const H=P.map(x=>P.map(y=>x.reduce((a,v,i)=>a+v*y[i],0)%p?1:0));
 function rank(S){const A=S.map(i=>H[i].slice());let k=0;
  for(let j=0;j<P.length&&k<A.length;j++){const l=A.findIndex((v,i)=>i>=k&&v[j]);if(l<0)continue;[A[l],A[k]]=[A[k],A[l]];
   for(let i=k+1;i<A.length;i++)if(A[i][j]){const u=A[k][j],v=A[i][j];for(let t=j;t<P.length;t++)A[i][t]=m(u*A[i][t]-v*A[k][t],p);}k++;
  }return k;
 }
 let checks=0,bad=0;
 function scan(i,S,B){if(S.length&&!lines.some(l=>(B&l)===l)){
  const off=S.length-rank(S);if(off!==+sym.has(B))throw Error(JSON.stringify({p,r,S,off}));checks++;bad+=off;
 }
 if(S.length<2*p)for(let j=i;j<P.length;j++)scan(j+1,[...S,j],B|1<<j);}
 scan(0,[],0);return [p,r,checks,bad];
}
return [[2,3],[2,4],[3,3]].map(([p,r])=>test(p,r));
})();
if(String(out)!=="2,3,63,7,2,4,1485,105,3,3,3497,78")throw Error("census");
console.log(out);
```

## Three reusable archive moves

- [Shared multipole secant reduction](https://github.com/eliottcassidy2000/math/commit/1e15e2f7323644646a07aa41947ed8c098853c6d): keep a secant's actual common address rather than pairwise counts.
- [Square-sum mixed port matchings](https://github.com/eliottcassidy2000/math/commit/730ba4281be3361dc6707beac7f71a999da62f4d): reserve enough distinct partners while reducing interfaces. Here a triple has to hit saturated directions before the remaining pairs are assigned.
- [Veronese unit trap](https://github.com/eliottcassidy2000/math/commit/b745326858411b8d93a881b6adc49451ad9f1957): separate a polynomial observation that is valid modulo p from its integral realization. Exact integral block generators make that distinction explicit here.
