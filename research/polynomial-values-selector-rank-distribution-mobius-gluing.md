# The full affine-selector rank law, not just the all-prime predicate

Extend the [marked-minor selector test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/725aff9d7a2878cc3ee342e8300351d79d2a0b19/research/polynomial-values-all-dimensional-marked-minor-unit-selector.md). The decision test can let additional coordinates vanish: fewer available gradients cannot repair a failure. To count how many points fail, or by how much, the exact zero pattern has to be recovered. One Boolean Möbius transform restores it without searching a finite-field grid.

Let A be n by n over F_q and y=1+Ax. Write Z=(S,T) for a pair of requested zero sets in x and y. Put I=S^c, C=A[T,I], E=[C|1]. Let
     
    V(Z) = 0                      if rank C ≠ rank E;
           q^(|I|−rank C)         otherwise.
     
These are the points having *at least* the requested zeros. The count on the exact zero stratum is
     
    W(Z) = sum_{Z'⊇Z} (−1)^(|Z'|−|Z|) V(Z').
     
At a point of that exact stratum the corank of the available gradients is d(Z)=|S|−rank A[T^c,S], by quotienting out the available coordinate axes. Thus the full count polynomial in the defect variable u is
     
    D_A(q,u) = sum_Z W(Z) u^d(Z).
     
There are 4^n patterns, and the transform takes O(n 4^n) integer additions after the marked ranks are computed. This counts the zero sets together at one field, not independently in their two coordinate charts. Extension degrees pose no new difficulty: all marked ranks are unchanged by extension, so use q=p^f with ranks computed once over F_p.

### Integral transport and composition

For integral A choose, for each pattern, one nonzero maximal minor of each of C,E, and A[T^c,S] over Q; rank zero needs no minor. Let Δ be the product of those marked minors. At primes not dividing Δ all these ranks are unchanged (larger minors vanish integrally), and a **single polynomial in q and u** computes the full law over every extension of every such prime. Equivalently each exact stratum over Q and good fields is an affine subspace with marked hyperplanes removed; its class is given by the same formula with q replaced by the affine-line class. Exceptional primes can still be evaluated by reranking the *same* matrices. None of this supplies an archimedean height or an imported product inequality.

For a block sum, D multiplies: independent strata are paired and their coranks add. For an invertible normalized A (A1=1), the map (x,y)↦(−y,−x) identifies the A chart with the A⁻¹ chart and exchanges the two zero sets. The change of tangent coordinate is invertible; therefore D is invariant under inversion, including before aggregation if the zero sets are swapped.

### What the two mod-11 counterexamples actually lose

On [Hardy's four-coordinate example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/75adff912e5d7aff4e7727d42db8cb8e6f74daae/research/polynomial-values-four-coordinate-entry-cofactor-counterexample.md), D=14637+4u. On the [independent example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/725aff9d7a2878cc3ee342e8300351d79d2a0b19/research/polynomial-values-all-dimensional-marked-minor-unit-selector.md), D=14636+5u. Each bad point lies on its own exact support stratum. A generic bound explaining the scale: for n=4 under the two original conditions and with full matrix support, only the (2,2) support obstruction can remain. For fixed supports, a consistent pair of equations at the two y zeros has rank two: rank one would force the two restricted rows to be identical (the right hand sides both equal −1), contrary to distinct entries within a column. Thus a vanishing complementary minor sponsors at most one bad point. Each pair of rows can have at most three vanishing 2×2 minors since its four nonzero entry ratios cannot all coincide in an invertible matrix. Hence at most 18 bad points, all of corank one, in this dense four-coordinate regime. This is an upper bound, not a sharp extremum.

Exact finite replay for both F_11 matrices:

```js

function count(A,p){
 const n=A.length, V=1<<n, N=V*V, iso=x=>(x%p+p)%p, ids=Array.from({length:n},(_,i)=>i);
 const rank=M=>{M=M.map(r=>r.map(iso));let R=0;
 for(let j=0;j<(M[0]?.length??0)&&R<M.length;j++){
  const i=M.findIndex((x,k)=>k>=R&&x[j]);if(i<0)continue;
  [M[i],M[R]]=[M[R],M[i]];
  let a=1;while(iso(a*M[R][j])!==1)a++;
  for(let k=R+1;k<M.length;k++){const t=iso(a*M[k][j]);for(let l=j;l<M[k].length;l++)M[k][l]=iso(M[k][l]-t*M[R][l]);}
  R++;
 }return R;};
 const E=new Array(N), d=new Uint8Array(N), hist=new Array(n+1).fill(0n);
 for(let x=0;x<V;x++)for(let y=0;y<V;y++){
   const I=ids.filter(i=>!(x>>i&1)),J=ids.filter(j=>y>>j&1),K=ids.filter(j=>!(y>>j&1)),U=ids.filter(i=>x>>i&1);
   const C=J.map(j=>I.map(i=>A[j][i])),r=rank(C),s=rank(C.map(x=>[...x,1]));
   E[x+y*V]=r===s?BigInt(p)**BigInt(I.length-r):0n;d[x+y*V]=U.length-rank(K.map(j=>U.map(i=>A[j][i])));
 }
 for(let i=0;i<2*n;i++)for(let z=0;z<N;z++)if(!(z>>i&1))E[z]-=E[z|(1<<i)];
 const S=[];for(let z=0;z<N;z++){if(E[z]<0n)throw Error("negative mass");hist[d[z]]+=E[z];if(d[z]&&E[z])S.push([z%V,z>>n,d[z],String(E[z])]);}
 if(hist.reduce((x,y)=>x+y,0n)!==BigInt(p)**BigInt(n))throw Error("total");
 return [hist.map(String),S];
}
const M=[[[8,3,5,7],[4,2,7,10],[10,7,1,5],[6,5,8,4]],[[8,9,10,7],[2,3,6,1],[6,1,2,3],[3,10,4,6]]];
const expect=[[["14637","4","0","0","0"],[[9,5,1,"1"],[3,6,1,"1"],[5,9,1,"1"],[6,12,1,"1"]]],[["14636","5","0","0","0"],[[12,3,1,"1"],[3,5,1,"1"],[6,9,1,"1"],[9,9,1,"1"],[5,10,1,"1"]]]];
if(JSON.stringify(M.map(A=>count(A,11)))!==JSON.stringify(expect))throw Error("rank law");
```

The three transfers here are a common integer frame for marked minors, retaining the disappearing joint direction before taking a trace, and the block product law of an arrangement's observation strata. This is a finite-place distribution, not absolute-shtuka descent.
