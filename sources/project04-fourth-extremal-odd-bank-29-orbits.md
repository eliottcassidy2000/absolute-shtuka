# The fourth extremal odd sign bank: 26 then 29 marked geometries

Continue the [third odd length classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8471b8d8aebd0bb191dfbe9d20529a0cb52157b5/sources/project04-third-extremal-odd-bank-five-orbits.md) for one wrong report and one erasure with unknown common scale and known rational base. Let the syndrome rank be s, U have dimension s−4, and u=2^(s−4). At length 5u−11 there are exactly **26 affine bank classes at s=9 and 29 at every s≥10**. Here a bank read rank is the number of independent signs, 5u−11−s−1; s itself is the parity-check rank.

## Canonical container and all centered holes

For s≥9 we have 5u−11>(9/2)u. Apply [Davydov–Tombak's structure theorem, quoted by Lev](https://math.haifa.ac.il/seva/Papers/SFF5n.pdf#page=2), just as in the preceding length. An odd zero-sum bank is not inside a proper affine hyperplane or a coset contained in one. The only remaining container of sufficient size is C×U, where C is a five-circuit in F₂⁴. It is intrinsic: a translation outside U overlaps the bank in at most 2u places (at most one unordered pair of distinct circuit points has any given sum), while a translation in U overlaps in at least 5u−22>2u. Saturating by U then recovers the container.

Deleting eleven points from C×U leaves XOR zero iff all five fiber sizes are odd and their five fiber-coordinate sums add to zero. More explicitly, the odd sizes are (7,1,1,1,1), (5,3,1,1,1), or (3,3,3,1,1); the projected deletion sum vanishes because the circuit's only linear dependency is the sum of all five points. Each odd fiber can be **centered by its own coordinate sum**. This translation is a valid linear shear simultaneously on all fibers: the five specified shear values sum to zero, precisely the relation required on the five circuit labels. After centering, each fiber sums to zero and no residual shear is possible, even with permuted fibers. Thus the remaining equivalence is a simultaneous linear map of U and arbitrary permutation of fibers of the same size.

Every valid centered pattern yields a bank: the container itself is sum-free, and any hyperplane either misses at least two circuit fibers or misses 5u/2 points. Removing eleven still leaves at least four points outside any hyperplane. This is the distance-four and distinct-label dual condition.

## Exact small kernel census

The resulting counts by joint fiber-coordinate span dimension are as follows:
```
odd fiber sizes       rank 2  rank 3  rank 4  rank 5  rank 6
7,1,1,1,1               0       1       2       2       1
5,3,1,1,1               0       2       5       3       1
3,3,3,1,1               1       3       5       2       1
```
Thus the total stable count is 6+11+12=29; exactly three classes use dimension six.

A zero in a centered fiber is fixed by every linear map and can be removed from its list, but record whether it was there. The seven-point case therefore uses lists of six or seven nonzero positions; the mixed case has four or five nonzero positions in its first list and three in its second; the three triples have no zeros. The singleton fibers have centered coordinate zero.

For each nonzero list of length m, start in an abstract binary space of dimension m−1. Use m−1 unit labels and let the final label be their XOR. This builds in the one required sum relation without assuming it is the only relation. Direct sum these abstract spaces. A real configuration is exactly the quotient by the kernel of its map into U: the kernel may not contain an individual position label or a difference of two positions in the same list. Equal coordinates in different lists are allowed. Conversely every kernel satisfying those tests embeds into U if its quotient dimension fits. All choices of embedding are equivalent by basis extension. Permuting positions within a list and permuting equal-sized lists generates exactly the remaining action on kernels.

The following exhaustive replay covers at most a six-dimensional space and enumerates all kernels by successive adjunction. It verifies the two subtypes separately rather than depending on a precomputed classification of plane triples.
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
let S=[[0]], seen=new Set(["0"]);for(let i=0;i<S.length;i++)for(let u=1;u<N;u++)if(!S[i].includes(u)){
 let T=S[i].concat(S[i].map(x=>x^u)).sort((a,b)=>a-b),key=T.join();if(!seen.has(key)){seen.add(key);S.push(T);}}
let hit=new Set(),counts={};for(const T of S){if(T.some(x=>V.has(x))||hit.has(T.join()))continue;let Q=[T];hit.add(T.join());for(let i=0;i<Q.length;i++)for(const f of maps){
 let R=Q[i].map(x=>f[x]).sort((a,b)=>a-b),key=R.join();if(!hit.has(key)){hit.add(key);Q.push(R);}}
 const d=n-Math.log2(T.length);counts[d]=(counts[d]??0)+1;
}
return counts;
}
const L=[[6],[7],[4,3],[5,3],[3,3,3]];
const expected=[{"4":1,"5":1},{"3":1,"4":1,"5":1,"6":1},{"3":2,"4":2,"5":1},{"4":3,"5":2,"6":1},{"2":1,"3":3,"4":5,"5":2,"6":1}];
for(let i=0;i<L.length;i++)if(JSON.stringify(census(L[i]))!==JSON.stringify(expected[i]))throw Error(i);
```

The centering reduction also works for any fixed odd hole count h≥5 in the range 5u−h>(9/2)u. The five positive odd fiber sizes sum to h, and all centered configurations live in dimension at most h−5, so for fixed h the orbit count stabilizes once s−4≥h−5 and the density threshold holds. This does not assert any classification of much larger defects.

Cross-checks: [near-ceiling affine complements](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9cb47303da2e3394cbfa2ce3cc5880a215d41a04/sources/project04-binary-projective-near-ceiling-affine-complements.md) keep omitted sets but optimize their occupancy for a different fault regime. [Common-wheel switch cubes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/common-wheel-switch-cubes-and-three-way-sieve-coupling.md) likewise require compatibility of three individually legal pieces; here the shared kernel retains their cross-list incidences. [The Fano modular seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fano-modular-joint-return-rank-and-shared-seam.md) is another common-frame test: separate ranks of the centered lists do not determine the joint geometry. These are finite sign-bank equivalences, not global descent.
