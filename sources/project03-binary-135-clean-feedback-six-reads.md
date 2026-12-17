# Clean precision with feedback: exactly six reads for roots (1,3,5)

For each integer t≥1, recover the three coefficients modulo 2^t of

    y_n = a + b·3^n + c·5^n

from distinct nonnegative time reads modulo Q=2^(t+3), with at most one arbitrary wrong answer. The exact worst-case adaptive budget is **six**. Any five-read strategy fails, even if allowed arbitrarily large fresh times. The [clean fixed budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0b860f60d041cc88a7014ca6463d7f42d3e67b5d/sources/littlewood-project03-binary-three-root-all-precision-and-noise.md) is seven; no extra bit is used here. The upper bound is an explicit strategy for all t; the lower bound is a finite decision-tree certificate. This does not assert a six-read universal upper bound for all odd triples.

## A six-read strategy

Read times 0,1,2,3. They satisfy the recurrence parity check with coefficient row h=(−15,23,−9,1), all units. If the transcript has zero syndrome, the one erroneous reply cannot have changed any value and the clean inverse applies. Otherwise let s be the negative syndrome. The four possible corrected states are the reported four-vector plus (s/h_j)e_j, one for each suspect index j. Discard any impossible states if desired. In this branch the only possible lie was already used, so all later replies are true.

If s is nonzero modulo Q and 4 divides Q/gcd(Q,s), use times 4 and 5. On the basis of times 0,1,2 their recurrence rows are respectively (135,−192,58) and (870,−1199,330). Relative to a common baseline, divide the predicted corrections by s and reduce mod 4. The pairs for j=0,1,2,3 are

    (3,2), (0,3), (2,2), (0,0),

respectively. They are all distinct. Knowing the actual reported residues identifies the candidate; dividing is justified by working modulo Q/gcd(Q,s), which is a multiple of four.

Otherwise s=Q/2. Read two fresh repeats of the even time classes 0 and 2, for example add Q to both times; Euler's theorem makes those repeats exact modulo Q. These reads identify an even suspect if there is one. If both repeat values agree with the original even reads, only j=1 or j=3 remains. Their difference in the four readings is (0,Q/2,0,Q/2). This reading difference is produced by the coefficient vector 2^(t−1)(0,4,12), which is zero modulo 2^t. The clean inverse then shows the two candidates have the **same target**, so distinguishing those full reading states is unnecessary.

The clean inverse used here costs three bits: the rows at times 0,1,2 have determinant 16 (up to sign), and every two-by-two minor is even with at least one of valuation one. Thus the largest inverse denominator has valuation three.

## Exact five-read obstruction

At t=1 all true and reported values are taken mod 16, and 3 and 5 have period 4. Therefore a fresh time can only ask one of four questions. The certificate below restricts the adversary to even reports and even-valued codewords. There are 128 such codewords, partitioned by their coefficient parities. For a transcript the lists A,B contain the codewords that have disagreed zero or one times, respectively. A node is won precisely when both lists together have at most one target, or there is a question for which **every** feasible next reply yields a won child. The replay shows none of the four opening questions is won with five reads. A strategy using fewer reads can be padded to five, so this excludes all smaller budgets.

For any t≥1, restrict coefficients to multiples of 2^(t−1) and multiply all answers in this adversary by that factor. It then acts on precisely the same four questions, and the parity targets remain distinct modulo 2^t. Hence the obstruction lifts unchanged to every target precision t.

```js
const words = new Map();
for (let a=0;a<16;a++) for (let b=0;b<16;b++) for (let c=0;c<16;c++) {
  if ((a+b+c)%2) continue;
  const ys = Array.from({length:4}, (_,j)=>(a+b*3**j+c*5**j)%16);
  const k=ys.join(","), target=a%2+2*(b%2)+4*(c%2);
  if (words.has(k) && words.get(k).target!==target) throw Error("clean inverse");
  words.set(k,{ys,target});
}
const replies=[0,2,4,6,8,10,12,14], C=[...words.values()];
function won(A,B,d) {
  const target=(A[0]??B[0])?.target;
  if (A.every(w=>w.target===target) && B.every(w=>w.target===target)) return true;
  if (!d) return false;
  for (let j=0;j<4;j++) if (replies.every(y=>won(
    A.filter(w=>w.ys[j]===y),
    B.filter(w=>w.ys[j]===y).concat(A.filter(w=>w.ys[j]!==y)),
    d-1
  ))) return true;
  return false;
}
if(C.length!==128 || won(C,[],5)) throw Error("five-read obstruction");
```

The [first-hit shadow card](https://github.com/eliottcassidy2000/abstract-structures/blob/65f0d4e690c5636a3d81344344c100712fecc94b/abstract-concepts/first-hit-shadow-and-microscopic-read-floor.md) records a related distinction: the requested target can be strictly coarser than the full set of observations. Here the distinction is exact and enables the final feedback step, rather than a stochastic analogy.
