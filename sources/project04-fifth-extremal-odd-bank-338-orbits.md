# The fifth extremal odd binary sign bank has 338 stable orbits

The [centered-fiber kernel method](https://github.com/eliottcassidy2000/absolute-shtuka/blob/27c90e917c9f18766e63455f1aa6377808ef9dd9/sources/project04-odd-sign-bank-stable-orbit-kernel.md) and [independent fourth-length replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/65da33c3d53b0d8bcdbbb9014345cf421c0759f6/sources/project04-fourth-extremal-odd-bank-29-orbits.md) give a small exact enumeration for the fifth length too. Let s be the syndrome rank, u=2^(s−4), and take exactly 5u−13 distinct reports for the binary sign model with one wrong report and one erasure, unknown common phase and known rational base.

**Result:** the number of affine classes is 234 at s=9, 312 at s=10, 333 at s=11, and **338 at every s≥12**. None of these numbers is a count of sections, marked varieties, or absolute shtukas.

For s≥9 we have 5u−13>(9/2)u. Thus [Davydov–Tombak's large sum-free structure theorem, as quoted by Lev](https://math.haifa.ac.il/seva/Papers/SFF5n.pdf#page=2) puts every valid odd zero-sum bank into the intrinsic five-circuit container C×U, as in the previous length. Translation overlaps inside U are at least 5u−26, and outside U at most 2u. Recover the container by saturation. A valid complement has five odd nonempty fibers, with combined XOR zero. Center every fiber by its own XOR: their five shifts are compatible with one shear by the circuit relation. No nontrivial shear remains after centering. Equivalence is then simultaneous GL(U) and permutation of equal-size fibers.

The five unordered size patterns and stable numbers are:
```
9,1,1,1,1      19
7,3,1,1,1      59
5,5,1,1,1      58
5,3,3,1,1     129
3,3,3,3,1      73
```
The histogram by joint dimension 2,3,4,5,6,7,8 is (1,14,89,130,78,21,5). The syndrome ranks 9,10,11 permit joint dimensions only through 5,6,7 respectively. All listed classes are valid: every hyperplane of the ambient syndrome space misses at least min(2u,5u/2) available columns before deleting thirteen, more than enough to leave at least four outside. Sum-free and zero-sum conditions are already enforced, so the code contains the all-ones word and both the primal and dual constraints hold. Affine label-bank equivalence is exactly parity-check column-set equivalence as before.

## Exact small-space replay

In each nonsingleton fiber record whether it contains zero, then remove that zero. A centered nonzero list of length m is the quotient image of m−1 basis vectors and their XOR. Form the direct sum of those formal spaces, at most eight dimensions. A kernel may contain neither a position vector nor the sum of two different position vectors in the **same** list. Positions of separate lists may coincide. Classify the kernels under the generated within-list permutations and swaps of equal original fibers with the same zero status. Equal list lengths indicate precisely the same block type here, since deletion sizes are odd and removing zero makes a list even-sized. For every legal kernel each embedding of the quotient in U is equivalent by basis extension.

To enumerate all legal kernels, add one coset at a time, trying its least vector as representative. Skip any coset hitting a forbidden vector. This pruning loses no legal subspace: every subspace of a legal kernel is legal. Then take actual orbits by the generated permutations. The replay below checks every subtype separately.
```js
function census(lengths){
const n=lengths.reduce((a,m)=>a+m-1,0),N=1<<n, I=Array.from({length:n},(_,j)=>1<<j);
let cursor=0;
const slots=lengths.map(m=>{let a=I.slice(cursor,cursor+m-1);cursor+=m-1;return [...a,a.reduce((x,y)=>x^y,0)];});
const V=new Set();for(const a of slots)for(let i=0;i<a.length;i++){V.add(a[i]);for(let j=0;j<i;j++)V.add(a[i]^a[j]);}
const G=[];
for(const a of slots)for(let j=0;j+1<a.length;j++){let f=I.slice();f[Math.log2(a[j])]=a[j+1];if(j+1<a.length-1)f[Math.log2(a[j+1])]=a[j];G.push(f);}
for(let i=0;i+1<slots.length;i++)if(lengths[i]===lengths[i+1]){let f=I.slice();for(let j=0;j<lengths[i]-1;j++){let x=slots[i][j],y=slots[i+1][j];f[Math.log2(x)]=y;f[Math.log2(y)]=x;}G.push(f);}
const maps=G.map(f=>Array.from({length:N},(_,x)=>f.reduce((a,j,i)=>a^((x>>i&1)?j:0),0)));
let S=[[0]], seen=new Set(["0"]);for(let i=0;i<S.length;i++)for(let u=1;u<N;u++) {
 const C=S[i].map(x=>x^u);if(C.some(x=>x<u||V.has(x)))continue;
 let T=S[i].concat(C).sort((a,b)=>a-b),key=T.join();if(!seen.has(key)){seen.add(key);S.push(T);}}
let hit=new Set(),counts={};for(const T of S){if(T.some(x=>V.has(x))||hit.has(T.join()))continue;let Q=[T];hit.add(T.join());for(let i=0;i<Q.length;i++)for(const f of maps){
 let R=Q[i].map(x=>f[x]).sort((a,b)=>a-b),key=R.join();if(!hit.has(key)){hit.add(key);Q.push(R);}}
 const d=n-Math.log2(T.length);counts[d]=(counts[d]??0)+1;
}
return counts;
}
const L=[[8],[9],[6,3],[7,3],[4,4],[4,5],[5,5],[4,3,3],[5,3,3],[3,3,3,3]];
const expected=[{"4":2,"5":2,"6":2,"7":1},{"4":1,"5":4,"6":4,"7":2,"8":1},{"4":4,"5":7,"6":4,"7":1},{"3":1,"4":7,"5":17,"6":13,"7":4,"8":1},{"3":2,"4":4,"5":3,"6":1},{"4":5,"5":8,"6":4,"7":1},{"4":6,"5":11,"6":9,"7":3,"8":1},{"3":5,"4":17,"5":17,"6":5,"7":1},{"4":19,"5":36,"6":23,"7":5,"8":1},{"2":1,"3":6,"4":24,"5":25,"6":13,"7":3,"8":1}];
const hist=Array(9).fill(0);
for(let i=0;i<L.length;i++){
 const H=census(L[i]);
 if(JSON.stringify(H)!==JSON.stringify(expected[i]))throw Error(JSON.stringify([i,H]));
 for(const [rank,n] of Object.entries(H))hist[+rank]+=n;
}
if(String(hist)!=="0,0,1,14,89,130,78,21,5")throw Error(hist);
```

The [fixed-frame Fano seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fano-modular-joint-return-rank-and-shared-seam.md) cautions that separate ranks do not suffice for joint configurations. The [affine-complement budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9cb47303da2e3394cbfa2ce3cc5880a215d41a04/sources/project04-binary-projective-near-ceiling-affine-complements.md) retains unread labels too, but lives at the opposite end of the distance parameter. The [shared-wheel union test](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/common-wheel-switch-cubes-and-three-way-sieve-coupling.md) provides a separate example where legal individual pieces do not specify the allowed coupled configurations.
