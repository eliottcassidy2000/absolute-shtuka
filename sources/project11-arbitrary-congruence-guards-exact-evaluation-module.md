# Project 11: exact evaluation modules for nonhomogeneous congruence guards

Let I be a finite Ferrers downset of monomial exponents in d variables, of cardinality N. At prime p, let the legal node set be a nonempty finite union of p-adic boxes
```
a + (p^k1 Z_p, ..., p^kd Z_p),
```
where the depths can vary with the box and direction. Unit predicates on x, y, and any collection of integral, possibly nonhomogeneous guard polynomials, or finite valuation thresholds on them, are of this form. For exact equality or unbounded valuation conditions one would need a different argument.

**Result.** For each box take the N integer points a + (p^k1 i1,...,p^kd id) for i in I. The stacked evaluation matrix of these points computes the entire evaluation row lattice over Z_p and hence all unavoidable precision losses. A subset of exactly N points already realizes the same lattice. For any finite set of primes one can combine their independently chosen N-point banks to get **one bank of N named integer addresses** preserving all valuations and all prescribed local guards. The inter-prime bank need not itself be a Cartesian or Ferrers grid. This extends the [homogeneous slope construction](https://github.com/eliottcassidy2000/absolute-shtuka/commit/4e650535a182c1632f8b476807ee416bda805a27) and the [homogeneous prefix-tree variant](https://github.com/eliottcassidy2000/absolute-shtuka/commit/dcf8ff0c85590cbc32da9cdf1e34434699a1c9dc) by an exact algorithm, not by a separated closed formula.

## Why the finite sample is exact

Write x=a+s·u coordinatewise on a single box. For every polynomial supported on I its expansion in the product binomial basis has the same downset support and is
```
P(a+s·u) = sum_{j in I} [Delta^j P(a+s·u)]_(u=0) prod_l binom(u_l,j_l).
```
Indeed this is ordinary forward Newton interpolation in each coordinate; the binomial polynomials are a triangular basis in each variable and the monomial set is a downset. Each finite difference on the right is an integral linear combination of values with indices 0≤i≤j, which are in I. Each binomial in u is p-adically integral: it has integer values on nonnegative integers and extends continuously to Z_p. The *same* coefficients therefore express the evaluation row at an arbitrary p-adic point of the box as a Z_p combination of the finite sampled rows. The reverse containment is immediate. Stacking covers all boxes, with no assumption that their lattice factors into independent axes across the union. This is the multivariate finite-difference counterpart of the one-variable sampling issue in [Bhargava's P-ordering work](https://collaborate.princeton.edu/en/publications/p-orderings-and-polynomial-functions-on-arbitrary-subsets-of-dede/).

One full box already separates polynomials in characteristic zero, so the row lattice L is free of rank N. Its finite generators span L/pL; choose N whose reductions there are independent. Nakayama (or a unit determinant in a basis of L) gives an actual basis from those rows. If its largest Smith valuation is λ, then p^(λ+1) Z_p^N ⊆ pL. Mark each of the N points to at least λ+1 digits, and at least as many digits as its box requires. Changing a point within that marked congruence class changes its evaluation row by a vector in pL, hence the new rows form another basis of the same L. Combine these marked coordinate residues independently by CRT across the prime bank. Each resulting integer address remains legal and sees the same complete row module at every selected prime, in every precision.

## Nonhomogeneous example and replay

At p=3, x,y and 1−x−y units allow exactly the residue boxes (1,1),(1,2),(2,1). These are not rectangular in the original coordinates. For total degree at most four (N=15), the exact loss valuations are 0,1,2 with multiplicities 3,6,6. Without the guard, unit x,y give multiplicities 4,8,3. The finite description therefore quantifies the loss from one missing residue box without replacing it by independent marginal unit reads.

```js
const p=3n,m=p**25n,d=4, boxes=[[1,1],[1,2],[2,1]],I=[];
for(let i=0;i<=d;i++)for(let j=0;i+j<=d;j++)I.push([i,j]);
const mod=x=>(x%m+m)%m;
const v=x=>{x=mod(x);if(!x)return 100;let k=0;while(x%p===0n){x/=p;k++;}return k;};
const inv=x=>{let [a,b,u,w]=[x,m,1n,0n];while(b){const q=a/b;[a,b]=[b,a-q*b];[u,w]=[w,u-q*w];}return mod(u);};
const M=boxes.flatMap(([a,b])=>I.map(([i,j])=>I.map(([h,k])=>
 mod(BigInt(a+3*i)**BigInt(h)*BigInt(b+3*j)**BigInt(k)))));
const hist={};
for(let k=0;k<I.length;k++){
 let r=-1,c=-1,h=100;
 for(let i=k;i<M.length;i++)for(let j=k;j<I.length;j++){
  const z=v(M[i][j]);if(z<h){r=i;c=j;h=z;}
 }
 if(r<0)throw Error("insufficient precision");
 hist[h]=(hist[h]??0)+1;
 [M[r],M[k]]=[M[k],M[r]];for(const R of M)[R[c],R[k]]=[R[k],R[c]];
 const f=p**BigInt(h),z=inv(M[k][k]/f);M[k]=M[k].map(x=>mod(x*z));
 for(let i=k+1;i<M.length;i++){const t=M[i][k]/f;for(let j=k;j<I.length;j++)M[i][j]=mod(M[i][j]-t*M[k][j]);}
}
if(JSON.stringify(hist)!==JSON.stringify({0:3,1:6,2:6}))throw Error("loss census");
```

The output is a marked evaluation lattice and interpolation cost. It supplies neither the auxiliary Witt polynomial nor descent data across an absolute shtuka. The next arithmetic question is a closed loss formula for nonrectangular residue palettes, or finding common node choices of controlled archimedean height in place of arbitrary CRT representatives.
