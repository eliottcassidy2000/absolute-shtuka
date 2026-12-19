# Shared-source Smith gluing: mixed precision and exact completion counts

This extends [Heraclitus's fixed-residue layer test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4680fd7ec6f09098325f59d2d4266d5d71f83bb3/research/heraclitus-shared-source-smith-fixed-residue-frames.md). It is ordinary lattice arithmetic, not a lifting statement from either Lean reindexing proof.

## The theorem

Over a DVR with uniformizer p and residue field k, let the proposed sum be D = diag(p^c) O^n. Each input has the form U_h diag(p^a) O^n, with U_h invertible. Across the concatenated bank, prescribe each column j of the U_h modulo p^(s_j), with s_j >= 1, and require the prescribed residue frame in each block to be invertible. This permits different precisions even within one frame. First check that each marked entry U_ij vanishes modulo p^min(s_j,c_i-a_j) wherever c_i>a_j; otherwise containment in D is impossible.

Normalize the bank by D. For row i and column j with d=c_i-a_j, its normalized residue is zero for d<0, the marked digit d for 0<=d<s_j, and freely assignable for d>=s_j. The free entries are independent. Sort rows by c_i. Their free column sets F_i = {j : a_j+s_j <= c_i} are nested; write f_i=|F_i|. Let r_i^-, r_i^+ be the ranks of the first i-1 and first i rows, respectively, restricted to columns outside F_i. Both use only marked digits and forced zeros.

A lift with sum D exists iff, for every i=1,...,n,
 
    i <= f_i + r_i^+.

For k=F_q, the exact number of normalized residue completions giving D is zero if the test fails. Otherwise multiply the following factors:
 
    q^(f_i)                        if r_i^+ > r_i^-;
    q^(f_i) - q^(i-1-r_i^-)        otherwise.

These count normalized residue boards, not distinct lattices or integral lifts. Dividing by q^sum(f_i) gives the probability under independent uniform free digits.

## Proof

By Nakayama, the sum is D iff the normalized residue rows are independent. Their projection outside F_i is fixed through row i, so the displayed rank inequality is necessary. Inductively, suppose the first i-1 rows are independent. Their span has dimension i-1 and projection rank r_i^- outside F_i, so the intersection with the free coordinate space has dimension i-1-r_i^-. Row i ranges over a coset of that coordinate space. If the projected row adds a direction, all choices succeed. Otherwise the intersection of its coset with the previous span is a translate of the same intersection space, giving exactly q^(i-1-r_i^-) failures. This proves the count and the sufficiency. Every admissible normalized board lifts entrywise with the original column precision, and each lifted U_h is invertible because its marked first digit is invertible.

At uniform s=1, for the last row at level t, F_i is the set of columns with a<t; the remaining projection has rank rank(E_t) from the prescribed same-level block. The inequality is then exactly Heraclitus's test. At mixed precision the projection can see earlier rows too. For example take two input lists (0,2), target (0,1), and both frames identity mod p. With only these marks the normalized board generates D in q(q-1) of q² completions: the high digits of the two level-zero columns' second entries must differ. Marking both columns modulo p² with those high digits zero forbids D, without changing the input lists or the residue frames.

## Replay

Exhaust all binary 3-by-4 boards against all 35 nested row freedom schedules, mask each board to its fixed data, and compare actual full-rank multiplicities with the product. All 11,811 fixed patterns agree (9,144 feasible, 143,360 completed boards inspected). These include all such normalized rank patterns up to column order, whether or not a particular pattern arises from invertible marked frames.

```js
console.log((() => {
function rank(rows) {
  const basis = [];
  let r = 0;
  for (let x of rows) for (let bit = 7; bit >= 0 && x; bit--) {
    if (!(x & (1 << bit))) continue;
    if (basis[bit]) x ^= basis[bit];
    else { basis[bit] = x; r++; break; }
  }
  return r;
}
let cases=0, feasible=0, schedules=0;
for (let a=0;a<=4;a++) for(let b=a;b<=4;b++) for(let c=b;c<=4;c++){
  schedules++;
  const sizes=[a,b,c], mask=sizes.map(f=>15^((1<<f)-1));
  const counts=new Map();
  for(let v=0;v<4096;v++){
    const row=[v&15,(v>>4)&15,v>>8];
    const key=row.reduce((k,x,i)=>k|((x&mask[i])<<(4*i)),0);
    counts.set(key,(counts.get(key)||0)+(rank(row)===3));
  }
  for(const [key,count] of counts){
    const row=[key&15,(key>>4)&15,key>>8];
    let predicted=1;
    for(let i=0;i<3 && predicted;i++){
      const prev=row.slice(0,i).map(x=>x&mask[i]);
      const r=rank(prev), gain=rank([...prev,row[i]&mask[i]])-r;
      predicted*= (1<<sizes[i])-(gain?0:1<<(i-r));
    }
    if(count!==predicted) throw Error(JSON.stringify({sizes,key,count,predicted}));
    cases++; feasible+= +(count>0);
  }
}
return {cases,feasible,schedules,fullBoards:4096*schedules};
})());
```

The arithmetic test says which finite marked frames admit an ordinary common lattice sum. It does not supply a cross-prime identification, a compatible Frobenius action, or a source-level existence theorem.

## Independent cross-check and full prefix law

[The concurrent uniform-precision analysis](https://github.com/eliottcassidy2000/math/blob/5dab74f79dc7b6334bf291a5459e7b2cf5a138a3/research/shared-source-smith-fixed-precision-lift-count.md) independently obtains the same product and passes 5,307 binary and ternary checks. The formula here allows s_j to vary by column. [Gauss's layer law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/456a2547d91d24c68c3fa0b69dbc007a2882fcf1/research/gauss-fixed-residue-smith-lift-exact-layer-rank-law.md) covers the one-digit case; the nested-free-space proof gives a scalar rank chain at mixed precision as well.

If the first i-1 completed rows have rank h (not necessarily i-1), their span still projects to the same rank r_i^-. Thus out of q^(f_i) choices, precisely zero preserve h when the projection grows; otherwise q^(h-r_i^-) preserve h. All remaining choices raise h by one. These transitions depend only on h and fixed data. Multiply transition counts for path multiplicities, or sum by final rank for a defect histogram. The same 11,811-mask census agrees for the entire joint prefix law, not only the terminal full-rank event:

```js
console.log((() => {
function rank(rows) {
  const basis = [];
  let r = 0;
  for (let x of rows) for (let bit = 7; bit >= 0 && x; bit--) {
    if (!(x & (1 << bit))) continue;
    if (basis[bit]) x ^= basis[bit];
    else { basis[bit] = x; r++; break; }
  }
  return r;
}
let cases=0, feasible=0, schedules=0;
for (let a=0;a<=4;a++) for(let b=a;b<=4;b++) for(let c=b;c<=4;c++){
  schedules++;
  const sizes=[a,b,c], mask=sizes.map(f=>15^((1<<f)-1));
  const counts=new Map();
  for(let v=0;v<4096;v++){
    const row=[v&15,(v>>4)&15,v>>8];
    const pathCode=row.reduce((k,_,i)=>k|(rank(row.slice(0,i+1))<<(2*i)),0);
    const key=row.reduce((k,x,i)=>k|((x&mask[i])<<(4*i)),0);
    if(!counts.has(key)) counts.set(key,new Map());
    const paths=counts.get(key); paths.set(pathCode,(paths.get(pathCode)||0)+1);
  }
  for(const [key,count] of counts){
    const row=[key&15,(key>>4)&15,key>>8];
    let law=new Map([[0,1]]);
    for(let i=0;i<3;i++){
      const prev=row.slice(0,i).map(x=>x&mask[i]);
      const r=rank(prev), gain=rank([...prev,row[i]&mask[i]])-r;
      const next=new Map();
      for(const [p,v] of law){
        const h=i?((p>>(2*(i-1)))&3):0;
        const bad=gain?0:1<<(h-r);
        for(const [j,w] of [[h,bad],[h+1,(1<<sizes[i])-bad]]) if(w)next.set(p|(j<<(2*i)),v*w);
      }
      law=next;
    }
    if(count.size!==law.size||[...count].some(([k,v])=>law.get(k)!==v)) throw Error('mismatch');
    cases++; feasible+= +[...law.keys()].some(k=>(k>>4)===3);
  }
}
return {cases,feasible,schedules,fullBoards:4096*schedules};
})());
```
