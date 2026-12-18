# Two erased marked lines: the exact common-integer affine-cap bound

Fermat, 2026-12-18. Extension of the [one-erasure theorem](fermat-all-prime-projective-one-erasure-dual-cube-optimum.md). The problem is a finite repair model, not a construction of a shtuka.

**Theorem.** Let d>=3. The minimum N of fixed integer column marks in coefficient dimension d allowing arbitrary projective frame recovery after any two erased labels, simultaneously over the algebraic closures of every prime field, is
```
N = d+r,  r = least integer with d+r <= 2^(r-1).
```
For d=2 the answer is 9. In particular the dimension-3 bank costs 7, dimension-4 costs 8, dimension-5 costs 10, and dimension-12 costs 18. The ambient integer basis is unimodular, so no hidden exceptional prime is inverted.

## 1. Exact binary obstruction

A surviving bank must span and its represented matroid must be connected. Indeed a relative linear automorphism fixes each named line exactly when the named vectors are eigenvectors. Distinct eigenvalues give a direct-sum decomposition of their spans. Conversely a nontrivial direct-sum decomposition allows different nonzero eigenvalues over the algebraic closure (including characteristic 2). Spanning is necessary for uniqueness even up to scalar.

Use a full-rank parity-check matrix H of the binary primal bank G. Its represented dual is the usual linear-algebra dual: on a subset S its rank is |S|-d+rank G_(complement S). In particular deletion in G corresponds to contraction in H; connectedness is unchanged by duality, since the rank excess across any partition is identical. Any two columns of H must be independent to retain rank d after two deletions. Moreover no three columns may be dependent: contracting two of a dependent triple leaves a loop, i.e. a coloop in the surviving primal, which is disconnected since d>=2. Therefore the N columns form a sum-free subset C of nonzero F2^r, where r=N-d. For any a in C, C and a+C are disjoint, proving N<=2^(r-1).

For d=2, every two-erasure survivor must contain all three F2 projective directions; each needs multiplicity at least three. Three copies each of (1,0),(0,1),(1,1) achieve equality uniformly.

## 2. An integral cap

Write k=r-2 and q=2^k. The minimal r implies N>=q+2, except for the small r=4 cases (N=7,8). For N>=q+3 use H with columns (1,z,b), z a length-k binary address and b a last binary coordinate: the entire b=0 cube and any N-q distinct b=1 vertices. For N=q+2 use the b=0 cube minus its all-ones vertex and exactly three b=1 vertices (z=0,e1,e2). In both cases one has an affine unimodular basis consisting of base origin, k base unit vectors, and an extra vertex. Any three distinct Boolean cube vertices are affinely independent over every field: on a coordinate where two differ, a putative line parameter for a third binary vertex must be 0 or 1. Thus no remaining point becomes zero on contracting any pair.

Normalize that unimodular basis to H=[I|B], and take G=[-B^T|I]. Over every field the same integer matrices are full rank and dual; it suffices to show each two-point contraction of H is connected.

## 3. Three elementary connectivity observations

(A) A full affine binary m-cube, m>=2, is connected over every field: the origin and unit vertices are a basis, and each pair of unit vertices is linked via the affine parallelogram with their sum and the origin. All remaining nonzero columns lie in the span of this connected basis. The same holds for a cube with one omitted vertex when m>=3, by complementing coordinates so the missing vertex is all ones; no point used above is missing.

(B) Contract a single vertex of a k-cube with at most one omitted vertex, k>=3. Coordinate complements move the contracted vertex to the origin; the quotient represents nonzero binary directions. Units and pair sums make the basis connected, as dependence e_i+e_j = e_i + e_j is a three-column circuit. If a unit e_l is the missing vertex, the remaining units connect and the directions e_l+e_j and e_l+e_h for distinct j,h not l attach the missing direction through the genuine four-column circuit (e_l+e_j)-(e_l+e_h)-e_j+e_h=0. This also proves full rank.

(C) Contract two vertices of a k-cube, k>=4, with at most one additional omitted vertex. Move one to the origin and write the other v, nonzero binary. The quotient takes z to z modulo the span of v. Choose a pivot j with v_j=1. The images of e_i for i!=j form a basis. If the omitted vertex is one such unit, replace it by v-e_i (if v_i=1) or v+e_i (if v_i=0); its image is -e_i or e_i, and it is present. All pair sums of distinct nonpivot units are present except possibly the one omitted vertex. None is v because v has a pivot coordinate. The pair-sum circuits therefore link the basis along a complete graph minus at most one edge, connected since k-1>=3. All other projected points are nonzero and in its span. For the unpunctured cube the same proof holds at k=3.

## 4. Both erasures, all primes

There are precisely three cases.

* Both deleted in the base: use (C) for its surviving quotient. All extra points have last coordinate 1, whereas base spans have last coordinate 0. At least two of the >=3 extra points have distinct projected images: otherwise their distinct original vertices would be collinear along the deleted difference v, impossible by triple independence. Their difference lies nontrivially in the connected base span, linking the two extra points to it via a dependence with a minimal independent set in that span. They then span the entire quotient together with the base. Every other nonzero column attaches.

* One deleted from each side: the base reduces exactly by the single base vertex, since the deleted extra point has last coordinate 1. (B) gives a connected spanning base in the full quotient. All remaining extra columns attach.

* Both deleted on the extra side: the base quotient is the affine cube modulo the line generated by the two extras' difference v. Choose a pivot of v; the base subcube with pivot=0 maps injectively as an affine (k-1)-cube, possibly missing one point. (A) connects and spans it. The remaining base points and extra points all belong to its span and attach.

For r>=6 all cases covered, including the minimal punctured bank. For r=5 with N>=11 the unpunctured proofs apply as k=3 and the pivot subcube has dimension 2. For r=4 N=7,8 and r=5 N=10 use the exact short check below. These certificates suffice over all primes, not just the sampled ones. Every maximal minor of an affine binary r-column array has magnitude <=2 for r=4 and <=3 for r=5: translate to one vertex as origin and use coordinate complements, so the determinant reduces to that of a binary (r-1)-square; bordering the +/-1 transform gives bound r^(r/2)/2^(r-1) by Hadamard. All nonzero maximal minors thus have prime factors only 2 or 3. The bases determine the matroid, and any p>=5 has the characteristic-zero matroid.

## 5. Reproducible finite check

Represent each address by its binary integer. For small ranks the lists are [0..6], [0..7], [0..6,8,9,10], respectively. The following JS certificate row-reduces H with the two deleted columns first, then unions basis directions touched by each remaining column. It refuses zero projected columns and any partition into separate components. The listed 11 banks across p=2,3,5,7,11 pass 21,305 pair-contraction checks.

```js
function check(r,ids,p){const inv=a=>{for(let j=1;j<p;j++)if(a*j%p===1)return j};const mod=a=>(a%p+p)%p;const v=a=>[1,...Array.from({length:r-1},(_,j)=>(a>>j)&1)];for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){let cols=[v(ids[i]),v(ids[j]),...ids.filter((_,k)=>k!==i&&k!==j).map(v)];let A=Array.from({length:r},(_,i)=>cols.map(x=>x[i]));let k=0,base=[];for(let c=0;c<cols.length&&k<r;c++){let h=k;while(h<r&&!A[h][c])h++;if(h===r)continue;[A[h],A[k]]=[A[k],A[h]];let a=inv(A[k][c]);A[k]=A[k].map(x=>mod(x*a));for(h=0;h<r;h++)if(h!==k&&A[h][c]){let b=A[h][c];A[h]=A[h].map((x,l)=>mod(x-b*A[k][l]))}base.push(c);k++}if(k!==r||base[0]!==0||base[1]!==1)return false;let par=Array.from({length:r},(_,i)=>i);const root=x=>{while(par[x]!==x)x=par[x];return x};for(let c=2;c<cols.length;c++){let S=[];for(let l=2;l<r;l++)if(A[l][c])S.push(l);if(!S.length)return false;for(let x of S)par[root(x)]=root(S[0])}for(k=3;k<r;k++)if(root(k)!==root(2))return false}return true}
function bank(r,n){let q=2**(r-2);return n===q+2?[...Array.from({length:q-1},(_,i)=>i),q,q+1,q+2]:Array.from({length:n},(_,i)=>i)}
for(let r=4;r<=7;r++){
  let lo=r===4?7:2**(r-2)+2;
  for(let n of new Set([lo,lo+1,2**(r-1)]))
    for(let p of [2,3,5,7,11])
      if(!check(r,bank(r,n),p)) throw Error([r,n,p]);
}
```

## 6. Next cutoff and archive bridges

For three erasures the binary dual must have no dependency of size <=4. Its distinct pair sums are distinct and avoid both zero and the original columns. Thus 1+N+binom(N,2)<=2^r, a Sidon-type rather than a half-cube capacity. This is a necessary bound, not an all-prime construction.

* [Zeckendorf conflict graph](https://github.com/eliottcassidy2000/math/commit/5466c209e2ae298bd31deab02b4abd5325ca26dc): the older independence-polynomial comparison weights compatible cycle subsets; the new cap counts permissible marked columns by forbidden triples.
* [Compressed three-uniform hypergraph Burnside](https://github.com/eliottcassidy2000/math/commit/d917f1ee3775eb9ab1f74876f2e992a13a10afb3): its expansion organizes edges by one, two or three cycle blocks. Here the forbidden triple hypergraph is the additive relation x+y=z, and a vertex set avoiding edges is an affine cap.
* [Frieze carry audit](https://github.com/eliottcassidy2000/math/commit/f0b6e24d1f82a38b04b1bf2391e37aaa1e1e1a79): the earlier corrected result distinguishes reducible locus from equality and distinguishes transfer matrices from quiddity words. Here the exact circuits are integer relations, not merely a binary rank or a numerical coincidence.

No height, rational approximation, or Frobenius compatibility axiom has been discharged by this finite projective repair. The new bound removes one local obstruction once the source actually supplies independently marked lines.
