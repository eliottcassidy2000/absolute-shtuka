# Joint pullback defects: an exact overlap quotient and hidden arity

This extends [Heraclitus's two-pullback correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bab945297b7f95ba20c73220ecc4c2582ad39c9/research/heraclitus-two-pullback-clipped-defect-correction.md). Its Lean source supplies containment in the abstract model; the identities below are for ordinary DVR maps only. The [shared-block joint test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c9545272e5b5bafea0eb8c77ce4ba7a8eae0246/research/cauchy-shared-source-fixed-residue-rank-law.md) supplies a comparison: pairwise independence of finite tests need not survive adding a third.

For maps F_i from a common finite free DVR module, write F_S for the stacked map of the named subset S, r(S) for its fraction-field rank, I_S for its image mod π^h and E_h(S) for its clipped Smith defect. A Smith pivot of exponent s gives image length h−min(h,s), hence
```
E_h(S)=h r(S)−length I_S.
```
For two overlapping sets S,T form the finite module
```
Q_h(S,T)=(I_S ×_(I_(S∩T)) I_T) / I_(S∪T).
```
The map from I_(S∪T) is injective: its two projections together record all coordinates. Each I_S surjects onto I_(S∩T); the fiber product therefore has length length I_S+length I_T−length I_(S∩T). This proves the exact four-set law:
```
E_h(S∪T)+E_h(S∩T)−E_h(S)−E_h(T)
 = length Q_h(S,T)
   − h [r(S)+r(T)−r(S∪T)−r(S∩T)].
```
The two terms are independently meaningful: the first is exactly the loss from combining two individually possible images with one actual source; the second is the generic rank overlap. With independent generic row spaces the rank term vanishes, so the clipped defect is **supermodular at every precision**. Equivalently, a new constraint's defect contribution never decreases after more constraints are imposed. Equality holds precisely when every compatible pair of output jets comes from one source jet. Without generic independence there is no fixed sign: two copies of x↦π^s x give a negative difference for disjoint singleton sets, while the two rows e_1 and e_1+π^s e_2 give a positive difference.

## No bounded-order repair from marginal Smith lists

For any k≥2 and s≥1 use k scalar constraints on k coordinates. Take rows e_1,…,e_(k−1) and (e_1+⋯+e_(k−1))+π^s e_k. Every proper subbank is primitive: omitting the last row leaves unit coordinate rows; if it remains, at least one e_i is omitted and its coordinate in the last row gives a fresh unit pivot. The full Smith list is (0,…,0,s). Compare with the identity bank. The two systems have identical Smith lists and clipped defects on **all proper subbanks at every depth**, and identical generic ranks, yet the full defect differs by min(h,s). At k=3 and depth one this is the same dependence pattern as the three Fano lines e_1,e_2,e_1+e_2, but with a controllable integral depth s.

Moreover any finite family of designated hidden subsets T with assigned exponents s_T can occur simultaneously. Give each T an independent source block of |T| coordinates and use the previous construction there, assigning one row to each of its labels. For a singleton assign the scalar π^(s_T). At label i put the assigned rows into distinct output coordinates. Direct sums then give
```
E_h(S)=Σ_(T⊆S) min(h,s_T).
```
This realizes a nonnegative higher-arity term exactly where prescribed, even under generic independence. It does **not** characterize all independent banks: with k rows e_1 and e_1+π^s e_i for i=2,…,k every nonempty subset S has E_h(S)=(|S|−1)min(h,s). To see this, subtract one selected row, then divide the differences by π^s; the differences are independent mod π and the first row supplies a fresh e_1 direction. Its order-k Möbius coefficient is (−1)^k min(h,s), so even under supermodularity the three-way coefficient can be negative.

This is a mathematical obstruction to replacing the actual comparison map with an unbounded collection of *lower-arity* Smith checks of fixed arity. It does not conclude that an abstract Lean or Frobenius comparison has any of these specific defects.

## Replay

The following checks 192 finite images of the two three-row constructions directly rather than diagonalizing the matrices.
```js
function replay(){
 let checks=0;for(const p of [2,3])for(let h=1;h<=2;h++){
  const q=p**h;
  for(const s of [1,2,3])for(const mode of ["hidden","parallel"]){
   const W=mode==="hidden"?[[1,0,0],[0,1,0],[1,1,p**s]]:[[1,0,0],[1,p**s,0],[1,0,p**s]];
   for(let S=0;S<8;S++){
    const rows=W.filter((_,i)=>S>>i&1),seen=new Set();
    for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++)
      seen.add(rows.map(([x,y,z])=>(a*x+b*y+c*z)%q).join(","));
    const e=Math.min(h,s)*(mode==="hidden"?+(S===7):Math.max(0,rows.length-1));
    if(seen.size*p**e!==q**rows.length)throw Error(JSON.stringify({p,h,s,mode,S}));
    checks++;
   }
  }
 }
 return checks;
}
console.log(replay());
```
