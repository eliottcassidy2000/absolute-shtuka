# Binary tournament transport from unordered shore-deletion reads

[The binary Horner transport](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0bb59d6daf6701adc3b4dc7cd0d6b34c5f35f002/sources/project11-binary-tournament-horner-integral-transport.md) uses a chosen cyclic order on the shores. An audit can forget that order while keeping the unordered partition and the input/output coordinates on the base shore. This gives exact integral reconstruction using an unweighted tournament, at the cost of a larger read bank. It does not recover a bare-tournament invariant.

## 1. Reversible contrast blocks

Use σ=(1,1,−1,−1). In the forward binary block for a small digit w use zero for w=0, the identity for w=1, the permutation swapping the positive and negative pairs for w=−1, and select all entries of matching (opposite) signs for w=2 (w=−2). Every block E_w is symmetric and sends σ to wσ. Thus for a rectangular logical block F, the physical reverse adjacency, which is the transpose complement, acts on contrasts by −Fᵗ. Between nonneighboring shores orient all edges one way or the other: both ordered cross blocks then act by zero on contrasts. Within-shore edges may be arbitrary.

Four vertices are minimal for a zero-sum integer rank-one contrast with a binary doubling block. If Eσ=2σ, every row sum of selected σ entries lies between −P and P, where P is the sum of positive entries. Thus P≥2 max|σ_i|. One positive or one negative entry would force P≤max|σ_i|, a contradiction; at least two entries of each sign are necessary. This is a rank-one/local constraint, not a global lower bound on all tournament realizations.

## 2. Drop the order with inclusion–exclusion

Let n=L+2 be the number of shores of the Horner circuit and let 0 name just the base shore. For each subset S of the **unordered** other shores, retain S and 0 and query the matrix block (A_S^n)_{00}, using actual unweighted tournament adjacency in that induced subtournament. Compute

```
K = sum_S (-1)^(n-1-|S|) (A_S^n)_{00}.
```

A length-n walk from shore 0 back to shore 0 contributes exactly once if it visits every other shore, and zero otherwise. With n steps that forces exactly one visit per other shore and no repeated shore 0 before the end. In particular all contributions involving within-shore steps have canceled, even though within-shore adjacency need not preserve the contrast. Any remaining walk pattern using a nonneighbor crossing acts by zero on contrasts: prior cross-shore blocks preserve the contrast lattices. On a cycle of n≥3 shores the only remaining projected patterns are the two full orientations. Thus on the base contrast lattice
```
K = M + (-1)^n M^t,
```
where M is the forward logical return. Reversal transposes in reverse order, giving Mᵗ, and each reverse crossing contributes one minus sign. No division or inverse matrix occurs.

To recover arbitrary C, run Horner for M=[[0,C],[0,0]] on a base of rank 2D. Query the second copy as input and the first as output. The top-right block of K is then exactly C for both parities of n, including modulo 2. This keeps primitive integral access to that block and allows later computation of tr(C^j), its characteristic polynomial, and the derivative/stabilizer columns. It uses at most (16L+24)D physical vertices and 2^(n−1) deletion reads, or the equivalent squarefree coefficient of a multivariate marked walk product. No claim of a reduced read count.

## 3. What it does and does not recover

This is different from both [unmarked weighted trace inversion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01ad027bcaaf2e1c8c2a8de3001d85b6275ff912/research/littlewood-four-shore-unmarked-trace-inversion.md) and the [formal determinant of the isolated transfer cycle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/21a0ede96b556920f8be75c16392fe05410c09e2/research/project11-unmarked-tournament-determinant-precision-and-point-probe-repair.md): the observer here uses only induced unweighted tournament powers, but it still knows the unordered shore partition and the chosen base input/output copies.

For phase-exclusive fields this preserves the coefficient field and fixed-product tests of the **encoded C**. If the active tuple was first pooled into a different C, this audit cannot recover the lost tuple. For example the [even-return alias for directional Smith data](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0d1b9c1e6c0ae4aa27f2b47a809fafc634a1314d/sources/project11-directional-shift-stabilizer-hankel-smith.md) is not repaired by recovering those same pooled even moments at higher precision. This is a fixed-product observation, not a terminal Witt witness.

The archive patterns are [ordered matrix-half contractions](https://github.com/eliottcassidy2000/math/commit/6d65d97821f7ddb5db7af8a7a290b295cbd0e5bd) (transport), [rooted line-graph reads](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb) (projection after transfer), and [two-orientation cancellation in tournament/Ferrers shells](https://github.com/eliottcassidy2000/math/blob/f105b23715308d6f6a96a46807807aecc01a6bb3/research/twenty-four-structural-atlas-mondrian-affine-spectrum.md) (keep a named input/output rather than equating equal numerical counts).

## Integer replay

The checks construct full tournaments, use ordinary induced adjacency powers, and compare every base input column for examples with odd and even n.

```js
const make=(n,m,f)=>Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>f(i,j)));
const eye=(i,j)=>i===j?1n:0n;
function verify(C,L){
 const D=C.length,d=2*D,sign=i=>i<2?1:-1;
 const M=make(d,d,(i,j)=>i<D&&j>=D?C[i][j-D]:0n);
 const stages=[make(2*d,d,(i,j)=>eye(i-d,j))];
 for(let k=L-1;k>=0;k--)stages.push(make(2*d,2*d,(i,j)=>{
  if(i>=d)return eye(i,j);
  if(j<d)return 2n*eye(i,j);
  const x=M[i][j-d];return (x<0n?-1n:1n)*(((x<0n?-x:x)>>BigInt(k))&1n);
 }));
 stages.push(make(d,2*d,eye));
 const n=stages.length,sizes=[d,...Array(n-1).fill(2*d)].map(x=>4*x);
 const lo=[0];for(const l of sizes)lo.push(lo.at(-1)+l);
 const N=lo.at(-1), shore=sizes.flatMap((l,s)=>Array(l).fill(s));
 const A=make(N,N,(i,j)=>i>j?1n:0n);
 const edge=(x,r,c)=>x===0n?0n:x===1n?(r===c?1n:0n):x===-1n?((r^2)===c?1n:0n):((sign(r)*sign(c)===Math.sign(Number(x)))?1n:0n);
 for(let s=0;s<n;s++){
  const t=(s+1)%n;
  for(let i=0;i<sizes[t];i++)for(let j=0;j<sizes[s];j++){
   const v=edge(stages[s][i>>2][j>>2],i%4,j%4);
   A[lo[t]+i][lo[s]+j]=v;A[lo[s]+j][lo[t]+i]=1n-v;
  }
 }
 for(let col=0;col<d;col++){
  const ret=Array(sizes[0]).fill(0n);
  for(let mask=0;mask<(1<<(n-1));mask++){
   const ids=Array.from({length:N},(_,i)=>i).filter(i=>shore[i]===0||((mask>>(shore[i]-1))&1));
   let v=Array(N).fill(0n);
   for(let j=0;j<4;j++)v[col*4+j]=BigInt(sign(j));
   for(let k=0;k<n;k++){
    const w=Array(N).fill(0n);
    for(const i of ids)for(const j of ids)if(A[i][j])w[i]+=v[j];
    v=w;
   }
   const bits=mask.toString(2).replace(/0/g,"").length,W=(n-1-bits)%2?-1n:1n;
   for(let i=0;i<ret.length;i++)ret[i]+=W*v[i];
  }
  for(let i=0;i<ret.length;i++){
   const w=M[i>>2][col]+(n%2?-1n:1n)*M[col][i>>2];
   if(ret[i]!==BigInt(sign(i%4))*w)throw Error([i,col,n,String(ret[i]),String(w)]);
  }
 }
}
verify([[-1n,1n],[0n,-1n]],1);
verify([[2n,-3n],[1n,0n]],2);
verify([[6n]],3);
```
