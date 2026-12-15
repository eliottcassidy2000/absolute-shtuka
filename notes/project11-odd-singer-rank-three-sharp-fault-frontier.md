# Rank-three Singer descent banks: the first sharp odd-prime fault frontier

The [degree-seven Fano example](https://github.com/eliottcassidy2000/math/commit/8df56f561905fe0a29747d7bcc5352d4e4eb0c07) and the [degree-eight two-phase example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e8ad58475694925590651474289656eb5a6afde2/notes/project11-frobenius-partial-core-and-rank-three-two-erasures-20261215.md) show rank-three degeneracy in binary characteristic. In odd characteristic a different exact frontier is forced by projective lines. It concerns the known evaluation code for one supplied witness, in the same coefficient-functional setup as [Project 11 M63074](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M63074.lean#L99-L120), not a claim that the source extracts such a witness.

## The full projective plane as a Frobenius orbit

For any odd prime p take a primitive element alpha of F_(p^3) and its monic minimal polynomial f(T) over F_p. Set d=p³−1 and L=F_(p^d), with sigma its p-Frobenius. Since f divides T^d−1, the rank-three space W=ker f(sigma) in L has exactly p³ elements: its additive polynomial is separable (f has nonzero constant term), has degree p³, and all roots lie in L by divisibility in the commuting polynomial ring of Frobenius operators. Its sigma-action has minimal polynomial f (irreducibility and W nonzero), so it identifies with multiplication by alpha on F_(p³).

For a base-field basis of W, put b for the row of basis elements and A for the sigma-action matrix. The i-th observation row is b A^i. The first three consecutive rows are independent over L by Moore's root-count argument. Hence the F_p-linear identification alpha^i ↔ b A^i extends to an L-linear change of the three row coordinates. Up to nonzero scalar, the rows over i=0,…,p²+p run once through all the projective points PG(2,p): alpha has order p³−1 and the subgroup F_p^× has index p²+p+1. This is the odd-characteristic rank-three version of the [Singer model in arbitrary rank](https://github.com/eliottcassidy2000/math/commit/59534f504b8444c49df8feb3d8ad69405f6bc9e1).

## Sharp early fault prices

Given any bank S of named copies, its distance equals |S| minus its largest projective line load (counting repeated projective directions with multiplicity, if present). Indeed a nonzero linear form vanishes on exactly one projective line over L. A line containing two F_p points is already defined over F_p, so the extremal load can be taken among the F_p lines. Put b=2t+u for t wrong reports and u known erasures; require distance at least b+1. Then for this Singer witness the exact minimum number of reports is

| Fault load b | Minimum reports |
|---|---:|
| 0≤b≤p−2 | b+3 |
| b=p−1 | p+3 |
| b=p | p+4 |

The dimension bound starts at b+3. Equality forces every projective line to contain at most two chosen points. A nondegenerate conic supplies p+1 such points, proving equality through b=p−2. To see that p+2 is impossible, an arc (a set with no collinear triple) has size at most p+2 by counting its other members along the p+1 lines through a member. If its size were p+2, every line through a member would be a secant; in particular there would be no tangent. Counting members instead along the p+1 lines through an external point would represent the odd number p+2 as a sum of zeros and twos. Contradiction. Repeated projective directions cannot beat that bound: a repeat and any distinct point already put at least three observations on one line, while a one-direction bank has rank one.

For b=p−1 or p use the p+1 points (x,x²,1) and (0,1,0) of a conic, plus respectively two or three points from the external line y=c z with c a nonsquare. That line contains no conic point. Any other line contains at most one of the added points and at most two conic points, so the line load is at most 3. This attains p+3 and p+4, respectively, exactly one above the failed dimension bound. For example at p=5, rank-three banks handling b=3,4,5 need 6,8,9 reads.

For contrast in the **same field of extension degree d**, take h=(1,a,a²) with a of degree d. Every triple of named conjugates is Vandermonde, so that packet needs b+3 for every allowable b. Both coefficient spaces have absolute return period d and the same base rank. Their projective phase counts are not the same; the example distinguishes absolute return from projective incidence, not phase count alone.

The fault statement is about a known evaluation code. It does not recover a coefficient absent from every copy, produce an integral pivot common to primes, or assert these model packets satisfy the released source's specialized capped membership test. The [trace-dual cut](project11-frobenius-erasure-trace-dual-rank.md) gives another test for missing exponent labels, while here the projective geometry gives a closed optimum.

Replay: all 8,320 projective subsets at p=2 and p=3, and conic/exterior certificates at the ten odd primes through 31.

```js
const mod=(a,p)=>(a%p+p)%p;
const points=p=>{let A=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)A.push([x,y,1]);for(let x=0;x<p;x++)A.push([x,1,0]);A.push([1,0,0]);return A;};
const inL=(v,l,p)=>mod(v.reduce((s,x,i)=>s+x*l[i],0),p)===0;
function dist(S,L,p){let n=0;for(const l of L)n=Math.max(n,S.filter(v=>inL(v,l,p)).length);return S.length-n;}
let exhaustive=0,examples=0;
for(const p of [2,3,5,7,11,13,17,19,23,29,31]){
 const P=points(p);if(p<=3){let best=Array(P.length+1).fill(Infinity);for(let m=0;m<2**P.length;m++){let S=P.filter((_,i)=>(m>>>i)&1),D=dist(S,P,p);for(let f=0;f<D;f++)best[f]=Math.min(best[f],S.length);exhaustive++;}
 if(best.slice(0,p===2?4:4).join()!==(p===2?'3,4,6,7':'3,4,6,7'))throw Error("bound");}
 if(p===2)continue;
 let C=Array.from({length:p},(_,i)=>[i,mod(i*i,p),1]).concat([[0,1,0]]);
 let q=1;while(C.some(v=>inL(v,[0,1,-q],p)))q++;
 let A=P.filter(v=>inL(v,[0,1,-q],p));
 for(let t=0;t<=p-2;t++)if(dist(C.slice(0,t+3),P,p)!==t+1)throw Error("arc");
 for(let t=2;t<=3;t++)if(dist(C.concat(A.slice(0,t)),P,p)!==p-2+t)throw Error("external");
 examples++;
}
console.log({exhaustive,examples});
```
