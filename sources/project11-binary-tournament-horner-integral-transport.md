# Project 11: removing edge weights from the marked tournament transport

[Hadamard's three-shore construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fca24e21ec97bbb567728d454e9cee0685d1b96c/sources/project11-trace-ideal-marked-three-sheet-tournament.md) realizes the companion matrix over Z, but stores integers on individual edges. Here every edge is binary: the integer lives in a marked composition of adjacency blocks. The same graph and marked sublattices work at all primes, even 2.

**Binary transport theorem.** For any integral D×D matrix C, put L=max(1,⌈log₂(1+max|C_ij|)⌉). There is one *unweighted* tournament on at most (8L+12)D vertices, with a cyclic list of distinct marked shores and a primitive rank-D sublattice on its first shore, such that the ordered shore return restricts to C on that lattice. Its j-th marked return supplies tr(C^j) integrally. This carries over both the [scalar trace ideal](https://github.com/eliottcassidy2000/absolute-shtuka/blob/88d99e6ad949f528147d9f6f12bb1a14e2e62bba/sources/project11-colliding-product-trace-ideal-exact-shift-toll.md) and [Shannon's two-column directional Smith read](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0d1b9c1e6c0ae4aa27f2b47a809fafc634a1314d/sources/project11-directional-shift-stabilizer-hankel-smith.md).

## The binary cross block

Represent one coordinate by σ=(1,1,−1,−1) on a block of four vertices. For w∈{−2,−1,0,1,2}, take a binary adjacency block E_w with rows indexed by target, columns by source. In the first two rows select |w| columns from the source's plus coordinates if w≥0 and from its minus coordinates if w<0. In the final two rows select the corresponding number from the opposite coordinates. Every unselected entry is zero. Then E_wσ=wσ, with no division. The marked rank-one lattice is primitive since the first coordinate reads the coefficient exactly. Over F₂ the minus coordinates become plus, but the embedding is still injective and the same identity holds.

For any rectangular small-entry matrix replace its entries by these blocks. Complete the underlying cross-shore orientation by orienting every pair in the reverse direction when the corresponding entry is zero. Transpose complements thus occur on the other ordered block, as required by a tournament. We only use the directed route listed in the theorem; the reverse block is not silently treated as an independent register.

## Horner return

Write C=Σ_(i=0)^(L−1) 2^i B_i with signed binary digits (each entry lies in {−1,0,1}, by taking the sign times the digits of the magnitude). First use the block for v↦(0,v) from the D-coordinate shore to a 2D-coordinate shore. Read the digits in descending order through L distinct steps,
```
 (x,v) ↦ (2x+B_i v,v).
```
Finally use the block for (x,v)↦x back to the starting shore. Each stage has entries in [−2,2]; each coordinate has four physical vertices. There are L+1 shores of rank 2D and one of rank D, for 4D+8D(L+1) vertices. The cycle has at least three distinct shores, so no unordered pair of shores is assigned twice. All unused edges and all within-shore orientations can be chosen freely. The ordered product returns Cv on the marked sublattice, and so its powers and traces are the original integral ones. This is an adjacency-and-route observer, not the trace of an ordinary power of the *whole unmarked* tournament. Rays that wander to the wrong shore are intentionally not part of the observation.

This is a matrix-to-tournament construction rather than a rephrasing of an identity of weighted matrices: all physical edges carry just orientation, and the cost of replacing magnitude H by a route is logarithmic in H. The three archive moves are the [marked matrix halves](https://github.com/eliottcassidy2000/math/commit/6d65d97821f7ddb5db7af8a7a290b295cbd0e5bd), [exact versus rounded trace probes](https://github.com/eliottcassidy2000/math/commit/b4eabcb81636b4a3ef35f1556ec076a2a61be1b1) and the [rooted line-graph observation](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb). The construction preserves this sector's data; it does not construct the released weighted null-space witness.

## Binary replay

```js
const sig=[1n,1n,-1n,-1n],I=[0,1,2,3];
const lift=A=>A.flatMap(row=>I.map(r=>row.flatMap(w=>I.map(c=>{
 const n=Number(w<0n?-w:w);
 return c%2<n && sig[c]===sig[r]*(w<0n?-1n:1n)?1n:0n;
}))));
const mul=(A,z)=>A.map(row=>row.reduce((a,w,j)=>a+w*z[j],0n));
const enc=v=>v.flatMap(w=>sig.map(q=>q*w));
const C=[[25n,-81n,0n],[1n,9n,-3n],[-4n,2n,17n]],D=C.length;
const eye=(i,j)=>i===j?1n:0n;
const mat=(n,m,f)=>Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>f(i,j)));
const digits=7;
const stages=[lift(mat(2*D,D,(i,j)=>eye(i-D,j)))];
for(let b=digits-1;b>=0;b--)stages.push(lift(mat(2*D,2*D,(i,j)=>{
 if(i<D && j<D)return 2n*eye(i,j);
 if(i>=D)return eye(i,j);
 const w=C[i][j-D],v=w<0n?-w:w;
 return (w<0n?-1n:1n)*((v>>BigInt(b))&1n);
})));
stages.push(lift(mat(D,2*D,eye)));
for(let i=0;i<D;i++){
 let x=mat(1,D,(_,j)=>eye(i,j))[0],y=enc(x);
 for(const A of stages)y=mul(A,y);
 const z=enc(mul(C,x));
 if(!y.every((q,j)=>q===z[j]))throw Error("marked return");
}
```
