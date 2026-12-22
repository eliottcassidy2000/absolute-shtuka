# Archimedean height of the simultaneous unit tournament lift

2026-12-22. Extends [Neményi's simultaneous odd-prime unit theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/123a86588303af79ee4cba3c96c6c31c0b58e283) and [the arbitrary ordered-diagonal theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/9787ff47684b2bc08af4026ca51990b155b9845c). The latter supplies the local charts; the question here is the archimedean cost of retaining their exact residues. Unlike the earlier unrestricted size estimate, the cost is graded by the length of each final interval. No prime condition is inferred from height.

## Exact basis and defect coefficient bound

Use the interval tournament on n>=6 sites numbered 0,...,n-1: forward adjacent weights 1, backward skips w_{ji} (j>=i+2), ordered integer diagonal d_j. Let P monic integral with first two trace sums matching the diagonal. Independently fix every backward weight above the last row, |w_{ji}|<=Q, and |d_j|<=D. Write K for any upper bound on the complex root moduli of P. Set the final backward weights to zero provisionally. Let D_i(X) be the leading i-site characteristic polynomials of this provisional array, D_0=1. Expansion along the last row gives exactly

    X D_i = D_{i+1} + d_i D_i + sum_{j<=i-2} w_{ij} D_j.

For i=n-1 the last sum is zero. Since D_i are monic of degree i, expand P=sum_i b_i D_i integrally; b_n=1 and b_{n-1}=b_{n-2}=0 by the two trace conditions. The unique last-row repair is w_{n-1,i}=-b_i (i<=n-3), because its determinant changes by minus that weight times D_i. It retains the required endpoint delay: the only length n-1 forward path is the prescribed chain, no shorter path reaches the endpoint.

For every 3<=h<=n the following nonnegative coefficient majorant holds:

    |w_{n-1,n-h}| <= [z^h] (1+Kz)^n (1+Dz+Q z^3/(1-z))^n.                 (1)

Indeed multiplying D_i by X is a weighted step of the basis index, increasing by one or staying still or jumping backwards by at least two. Compared with a forward step, these have deficits 0,1,>=3, respectively. Thus in X^k, the coefficient of D_i counts weighted walks with deficit k-i, bounded by [z^(k-i)] (1+Dz+Q z^3/(1-z))^k. For P the absolute monomial coefficient of X^(n-j) is at most binom(n,j)K^j by its roots; use the k<=n coefficientwise domination, multiply and sum. This avoids a triangular recurrence in which each solved coefficient is pessimistically charged as a fresh large independent variable.

Put L=max(2,K,D,Q^(1/3)). Evaluation of the positive majorant at z=1/L gives (1+K/L)<=2 and (1+D/L+Q/L^3/(1-1/L))<=4, so

    |w_{n-1,n-h}| <= 8^n L^h.

For common diagonal shift to zero before applying the estimate, the factor 8 becomes 6; shifting back only changes the diagonal. Thus the maximum weight is at most (8L)^n, with no n factor in the base. For a finite prime set let M be its squarefree modulus (including 2 only when the forced characteristic matches). Choose each fixed prefix entry to be a least-absolute residue representative, Q<=M/2, and repair the last row. The same expansion works over Z/MZ since the basis is monic, so it exactly preserves the local last-row residues, not just the characteristic. The result applies to arbitrary fixed ordered diagonals by the cited local theorem. Bit cost of the complete array is O(n^2(1+log(2+K+D)+log M)); this is a fixture bound, not a global height theorem for absolute shtukas.

## Sharp exponent in the fixed prefix

Fix n, the target and diagonals. Each final weight of gap h is a polynomial of total degree at most floor(h/3) in the prefix skip weights. This follows from the same deficit count: every occurrence of a skip consumes at least three units. No cancellation can require a higher degree.

The floor is sharp at *every* h=3,...,n. Take P=X^n, zero diagonal, and every prefix skip equal to Q>0. All coefficients of X^n in the D-basis are nonnegative because every transition in the basis rule is nonnegative. Write h=3a+r (0<=r<3). A path from index 0 makes a-1 triangular returns (0->1->2->0), then one length 3+r return (forward up to 2+r, then back to 0), then n-h forward steps. All the return weights occur strictly before the final row since n>=6. This term alone has Q^a. Thus the repaired weight has magnitude at least Q^floor(h/3), and all final skipped entries are actually nonzero. More generally, starting with ANY valid unit residue chart for the nilpotent target, choose prefix representatives in [M,2M] with those residues. The same lower bound M^floor(h/3) holds while all repaired entries retain their local residues. This gives the exact growth exponent for arbitrary prescribed prefix lifts, not a lower bound on the best possible choice of CRT representatives; n-dependent constants and minimizing over lift choices remain open.

## Cross-archive mechanisms

- [S34 Newton polygon of the odd-cycle packing polynomial](https://github.com/eliottcassidy2000/math/commit/50e4176ff5fc0b24d698aa49a891f1e43b0ea832): retains pack counts of actual cycles rather than only their vertex sets. Here the defect grading keeps the actual number of backward arcs, counting repeated returns rather than disjoint cycles; the exponent floor(h/3) is a walk constraint, not an OCF coefficient.
- [Bigraded cyclic Tor staircase determinant](https://github.com/eliottcassidy2000/math/commit/60f62c3082438ed730707481a39512e7ac379a2e): its common-word triangular/rank-one determinant reduction motivates the exact monic prefix basis; the present last row likewise enters linearly, but the recurrence is a polynomial basis multiplication.
- [THM-560 odd-cycle orientation-bit degree ladder](https://github.com/eliottcassidy2000/math/blob/6ae8ae8acc1025be14f47ab45a0c3263406c76ae/01-canon/theorems/THM-560-ocf-degree-ladder-magic-onset.md): reversal cancels top orientation-bit degree there. Here degree suppression is instead a minimum backward-walk deficit, no reverse orientation cancellation needed. Both distinguish variable-degree from cycle length; they apply to different observables.

## Replay

280 signed fixed-order diagonal examples, n=6,...,40, with integer-root targets and varied signed prefix entries; 5,880 gapwise sharp lower-bound comparisons. All determinant comparisons use integers. The following JS verifies the coefficient majorant and every sharp gap.

```js
function mul(a,b,lim=a.length+b.length-1){let c=Array(Math.min(lim,a.length+b.length-1)).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length&&i+j<c.length;j++)c[i+j]+=a[i]*b[j];return c}
function char(M){let D=[[1n]];for(let k=0;k<M.length;k++){let a=mul(D[k],[-M[k][k],1n]);for(let i=0;i<k-1;i++)for(let j=0;j<D[i].length;j++)a[j]-=M[k][i]*D[i][j];D.push(a)}return D}
function lift(M,P){let n=M.length,D=char(M),b=P.slice();for(let i=n;i>=0;i--){let x=b[i];b[i]=x;for(let j=0;j<i;j++)b[j]-=x*D[i][j]}for(let i=0;i<n-2;i++)M[n-1][i]=-b[i];if(b[n-1]||b[n-2]||b[n]!==1n)throw Error("trace");return b}
function major(n,D,Q,K){let v=[1n],G=[1n,D,0n,...Array(n-2).fill(Q)];for(let i=0;i<n;i++)v=mul(mul(v,[1n,K],n+1),G,n+1);return v}
const abs=x=>x<0n?-x:x;
let count=0,sharp=0;
for(let n=6;n<=40;n++)for(let j=0;j<8;j++){
let Q=BigInt(2+j*3),d=Array.from({length:n},(_,i)=>BigInt((i*i+7*j*i+3*j)%9-4)),K=4n;
if(j===0)d.fill(0n);
let P=[1n];for(let x of d)P=mul(P,[-x,1n]);let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,k)=>i===k?d[i]:k===i+1?1n:i<n-1&&k<i-1?BigInt((i*i+11*k+j)%Number(2n*Q+1n))-Q:0n));
let b=lift(M,P),A=major(n,K,Q,K),C=char(M).at(-1);if(C.some((x,i)=>x!==P[i])||b.some((x,i)=>abs(x)>A[n-i]))throw Error("bound");count++;
let B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,k)=>k===i+1?1n:i<n-1&&k<i-1?Q:0n)),Z=Array(n+1).fill(0n);Z[n]=1n;let c=lift(B,Z);for(let h=3;h<=n;h++){if(c[n-h]<Q**BigInt(Math.floor(h/3)))throw Error("sharp");sharp++;}
}
console.log({count,sharp})
```

An unresolved improvement is the smallest archimedean maximum when the prefix representatives themselves may vary over a fixed residue class. Neither the height bound nor the local unit realization establishes the global A/C inequality or the announced arithmetic object.
