# A nonsymmetric rank-eight trace lift with just one bad three-name deletion

For three precommitted erasures the binary minimum rank is eight. The [cyclic 15-name characteristic-zero lift](https://github.com/eliottcassidy2000/math/blob/717f38a869e16fea2ef822127f93439c9182831b/research/ramanujan-witt-fifteen-name-cyclic-three-erasure-localization.md) needs seven primes inverted. Here is a nonsymmetric **integral** rank-eight projection whose same-terms deletion tests are units after inverting only **3**. Over Z itself, just **one of the 455 triple deletions** fails. No recomputation of the coefficients is used.

The parity graph remains the 15-name cyclic support with shifts 1,2,4,8. The matrices below satisfy AC=I₈ and A, C and CA have entries of magnitude at most 2. Use the [determinant lemma](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20262eb2906bfe113a5d1eb5be90fc1023ebd115/sources/heraclitus-witt-precommitted-erasure-rank-parity-obstruction.md) to compute the determinant after deleting names J as det(I−(CA)[J,J]).

| Number of lost names | determinant +1 | determinant −1 | determinant −3 |
|---:|---:|---:|---:|
|0|1|0|0|
|1|11|4|0|
|2|63|42|0|
|3|246|208|1|

The exceptional triple is **{0,6,7}**, with zero-indexed names and determinant −3. There are no zero determinants or other nonunits in the tested range. Thus the displayed lift is valid at every prime other than 3, and remains valid for one or two arbitrary losses at 3. The weighted sum over triple determinants is 35, matching binom(7,3) for the complementary rank-seven projection and the [signed principal-minor identities](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d7fd7ed7c707c037c11c0f333ea9aa662307dd74/sources/witt-precommitted-deletion-signed-link-design.md).

The search held the binary projection fixed, chose C systematic on the first eight names and varied the integral lifts of the remaining rows of C and the last seven columns of A. The first eight columns of A were then forced by AC=I. The direct certificate below does not depend on the search. It is not a lower bound against an integral lift with no exceptional triples, leaves the 14-name binary question open, and does not reconstruct the Lean integral frame.

## Exact replay
```js
const A=[[0,1,-1,2,-1,0,2,0,-1,0,-2,0,0,0,0],[0,2,-1,1,0,-1,0,0,0,1,0,0,0,0,0],[0,0,0,1,-1,0,1,0,0,0,-1,0,0,0,0],[0,0,0,0,-1,-1,0,-1,0,0,0,-1,0,0,0],[0,0,0,0,0,1,-1,0,1,0,0,0,1,0,0],[0,0,0,0,0,0,1,-1,0,1,0,0,0,-1,0],[0,0,0,0,0,0,0,1,1,0,1,0,0,0,1],[1,-2,0,0,0,2,0,2,1,-1,0,1,0,0,0]];
const C=[[1,0,0,0,0,0,0,0],[0,1,0,0,0,0,0,0],[0,0,1,0,0,0,0,0],[0,0,0,1,0,0,0,0],[0,0,0,0,1,0,0,0],[0,0,0,0,0,1,0,0],[0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,1],[-1,1,1,0,1,0,0,0],[0,-1,1,-1,0,1,0,0],[0,0,-1,1,-1,0,1,0],[0,0,0,-1,-1,-1,0,-1],[1,-1,-1,0,0,-1,1,0],[0,-1,1,-1,0,0,1,-1],[1,-1,0,-1,0,0,0,-1]];
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,x,i)=>s+x*B[i][j],0)));
const U=mul(A,C),P=mul(C,A);
if(U.some((r,i)=>r.some((x,j)=>x!==+(i===j))))throw Error(U);
if([A,C,P].some(M=>M.some(row=>row.some(x=>Math.abs(x)>2))))throw Error("height");
if(P.some((r,i)=>r.some((x,j)=>(x&1)!==+[1,2,4,8].includes((j-i+15)%15))))throw Error("parity");
const det=(a)=>a.length?a[0].reduce((z,x,i)=>z+(-1)**i*x*det(a.slice(1).map(row=>row.filter((_,j)=>j!==i))),0):1;
const expected=[[1,0,0],[11,4,0],[63,42,0],[246,208,1]],counts=expected.map(()=>[0,0,0]),bad=[];
for(let m=0;m<1<<15;m++){
 const J=[];for(let j=0;j<15;j++)if(m>>j&1){J.push(j);if(J.length>3)break;}
 if(J.length>3)continue;
 const x=det(J.map(i=>J.map(j=>+(i===j)-P[i][j])));
 const i=[1,-1,-3].indexOf(x);if(i<0)throw Error([J,x]);counts[J.length][i]++;
 if(i===2)bad.push(J);
}
if(JSON.stringify(counts)!==JSON.stringify(expected)||JSON.stringify(bad)!=="[[0,6,7]]")throw Error([counts,bad]);
```
