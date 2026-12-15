# Three adaptive scalars select a center in the minimum last-lift banks

This answers the [2-by-2 last-lift rank-cover question](https://github.com/eliottcassidy2000/math/blob/651f8bac139c07b89ce6bfe8efc0bf1e2c247d23/research/ramanujan_project11_two_by_two_rank_cover_ternary_quaternary.md). An unknown X in Mat₂(F_q) is read via scalar linear forms. A pre-supplied bank of centers must return some C with rank(X−C)≤1. No noise, and no request to recover X. At the minimum bank sizes 3,5,7 over F₂,F₃,F₄, the best cost is **three adaptive reads versus four fixed reads**. Over F₂ this holds for every optimal bank, not just a specially chosen one. More generally, over every q≥3, two adaptive reads require at least q² centers; the same q² threshold applies to any fixed scheme using at most three reads.

## Three reads, 2q−1 centers

Use centers whose bottom row is zero and whose top row lies on either coordinate axis. Write X=[[a,b],[c,d]]. Read c and d first. If c≠0, query the one linear form b−(d/c)a and return center [[0,b−(d/c)a],[0,0]]. If c=0 and d≠0, read a and use center [[a,0],[0,0]]. If c=d=0, no third read is needed. In the first two cases the new top row of X−C is parallel to (c,d); in the last, its bottom row is zero. This uses the same 2q−1 centers for every input. With q² centers (all possible top rows and bottom row zero), of course two fixed reads suffice.

## Why two adaptive reads need q² centers over q≥3

Any two-query nonempty transcript contains an affine plane of dimension 2, or an even larger affine flat if a read is redundant. Its directions are the common kernel of the reads on that branch. Translate the selected center to zero: every matrix in the transcript is then singular.

A singular affine 2-plane over q≥3 is a *linear* 2-plane, all matrices with one common image line or with one common kernel line. Indeed, for any direction D the polynomial det(A+tD) vanishes at q≥3 values and is identically zero, so det(D)=0. A two-dimensional linear space of singular matrices has either common image or common kernel: choose two independent rank-one tensors; if both pairs of factors were independent their sum would be invertible. In standard row or column coordinates, varying all entries of the free row or column shows that an affine translate can be singular only when the fixed row or column is zero. This also rules out a larger flat (a dimension ≥3 direction space cannot consist of singular matrices by the same rank-one argument, or by restricting to its two-dimensional subspaces).

Consequently a center usable on a two-read transcript must belong to that transcript itself. The first nonzero form has q answers; for each answer the second read must be independent, hence has q further answers. The q² disjoint transcripts therefore require q² different centers. This remains true with arbitrary branch-dependent second queries and arbitrary nonlinear decoding.

## Why three fixed reads also need q² centers over q≥3

The common kernel contains a nonzero direction D, and each affine line parallel to D must fit in a rank-one ball about some chosen center. If D is invertible the determinant on any such line has nonzero quadratic term, impossible for q≥3. Otherwise transform D to E₁₁. Modulo its span, a line is indexed by (b,c,d). For center C the line is safe exactly when d=C₂₂ and (b−C₁₂)(c−C₂₁)=0. Thus in each of the q fixed-d slabs, a center covers one row and one column of a q-by-q board. If fewer than q centers lie in that slab, some row and some column are both unrepresented and their intersection is uncovered. Hence q² centers are necessary even for three fixed reads.

## Binary exception in the geometry, not the answer

Some affine binary singular planes miss 0, so the q≥3 proof cannot be imported. The complete 16-input replay below proves all 240 optimal three-center banks take exactly three adaptive reads, and none permits three fixed scalar reads. For a fixed three-read bank one may assume its joint kernel is one-dimensional (an extra read can refine any lower-rank bank), so it suffices to test the 15 possible kernel directions.

```js
const det=x=>(x&1)*(x>>3&1)^((x>>1&1)*(x>>2&1));
const X=Array.from({length:16},(_,i)=>i), Q=X.slice(1);
const p=(v,w)=>((v&w).toString(2).match(/1/g)||[]).length%2;
const good=(x,c)=>det(x^c)===0;
let covered=0, twoAdaptive=0, threeAdaptive=0, threeFixed=0;
for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)for(let c=b+1;c<16;c++){
 const C=[a,b,c];if(!X.every(x=>C.some(z=>good(x,z))))continue;
 covered++;
 function solve(S,d){
  if(C.some(z=>S.every(x=>good(x,z))))return true;
  return d>0&&Q.some(w=>{
   const s=S.filter(x=>p(x,w)===0),t=S.filter(x=>p(x,w)===1);
   return s.length&&t.length&&solve(s,d-1)&&solve(t,d-1);
  });
 }
 twoAdaptive+=Number(solve(X,2));threeAdaptive+=Number(solve(X,3));
 threeFixed+=Number(Q.some(w=>X.every(x=>C.some(z=>good(x,z)&&good(x^w,z)))));
}
if([covered,twoAdaptive,threeAdaptive,threeFixed].join()!=="240,0,240,0")throw Error("census");
```

This is a finite last-lift search problem. The proof does not say that a scalar read on the actual Project 11 source exposes these free matrix coordinates.
