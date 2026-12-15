# Degree-seven rank-three Frobenius banks: exact fault prices

[Source descent](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M63074.lean#L99-L120) · [Consecutive Moore threshold](project11-consecutive-frobenius-descent-threshold-20261215.md) · [Trace-dual erasure test](project11-frobenius-erasure-trace-dual-rank.md).

Work over L=F_(p^7). Given a fixed input Q and a chosen witness, suppose its coefficient space W has prime-field dimension 3. For a named exponent bank S⊆Z/7, the known matrix has rows (w_1^(p^i),w_2^(p^i),w_3^(p^i)) for i∈S and any basis of W. Price the worst-case distance of its L-linear evaluation code, uniformly over W. A rank failure is counted as zero distance since it loses a witness direction.

**Sharp result.**
- **Odd p:** every triple works and any m≥3 named rows have exact distance m−2. Against t wrong symbols and s erasures, the smallest bank has 3+2t+s labels if that is at most 7.
- **p=2:** a triple works universally exactly when it is a three-term arithmetic progression modulo 7. Every set of m≥4 has exact worst-case distance m−3. Buy three AP labels if there are no faults. Otherwise the minimum bank has 4+2t+s labels if that is at most 7. In particular one wrong symbol costs 6 labels instead of 5, and two wrong symbols are impossible uniformly even with all seven (odd primes need seven and can do it).

These are faults in a *known linear evaluation code*, not arbitrary corrupt polynomial witnesses with a hidden comparison frame.

## Input theorem and short rank argument

A triple I fails uniformly exactly when a nonzero p-linearized polynomial supported on its three exponent locations can vanish on a three-dimensional W. Consecutive rows for a Frobenius generator give Moore rank, which also handles all arithmetic progressions modulo 7. Of the 35 triples, 21 are progressions, and the others are the translates of {0,1,3} and of its negative (two disjoint orbits of size seven). Translation preserves rank; negation replaces a linearized polynomial by its adjoint under the perfect finite-field trace pairing, preserving nullity. Theorem 3.3 of [Csajbók–Marino–Polverino–Zhou](https://arxiv.org/abs/1807.08774) says the nonprogression support {0,1,3} is MRD exactly in odd characteristic. For a self-contained binary obstruction, T³+T+1 divides T⁷−1 over F₂. In a normal basis Frobenius acts by a length-seven cyclic shift, so ker(1+σ+σ³) has dimension 3. Its three supported conjugates are dependent on that W. Images under the named relabelings give the other fourteen bad triples.

Every four labels contain a progression triple and a nonprogression triple (verify the 35 four-sets in the replay below). Thus in odd characteristic at most two evaluations can vanish on a nonzero codeword, and two can be forced by dimension. At p=2 at most three can vanish, as every four contain an invertible triple; three can be forced for a suitable W in every bank of size at least four. These two statements give the exact fault prices by the code-distance criterion 2t+s<distance. They are a finite-field companion to [Pascal fault banks](https://github.com/eliottcassidy2000/abstract-structures/blob/493d449d3e1dc02ecb283e7410584a3a04167d6a/abstract-concepts/pascal-pair-min-sum-exact-suffix-error-radius.md). The all-digit carry delay is a different [information loss mechanism](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7f1c97303c79fa15e6bb647e6aa798a87cfc43c4/sources/heraclitus-project11-witt-head-split-carry-exact-delay-at-every-digit.md): here retaining the whole coordinate doesn't remove a bad placement of copies, while keeping more copies can't recover a coefficient already erased by truncation of every copy. Neither observation constructs a common integral pivot.

```js
const sets=Array.from({length:128},(_,z)=>Array.from({length:7},(_,j)=>j).filter(j=>z>>j&1));
const isAP=S=>S.some(a=>S.some(b=>a!==b&&S.includes((2*a-b+7)%7)));
let ap=0,other=0;
for(const S of sets.filter(s=>s.length===3)){
 if(isAP(S)){ap++;continue;}
 other++;
 if(![1,-1].some(e=>S.some(i=>[0,1,3].every(j=>S.includes((i+e*j+7)%7)))))
  throw Error('orbit');
}
for(const S of sets.filter(s=>s.length===4)){
 const ts=S.map(i=>S.filter(j=>j!==i));
 if(!ts.some(isAP)||ts.every(isAP))throw Error('four set');
}
console.log({ap,other}); // 21,14
```
