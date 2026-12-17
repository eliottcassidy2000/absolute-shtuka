# The top Smith staircase in a split wild jet branch

The [tame-offset split sampler](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/project03-wild-offset-tame-stride-splitting.md) reduces the all-order local problem to the single-branch substitution. The [marked denominator comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/c2661ba60e67a568567e8fee859129e0b140f96a/research/hardy-project03-marked-wild-jet-lattice-denominator.md) gives the deepest denominator in that direction, but the determinant alone cannot tell how many other Smith factors are comparably wild. Use exterior powers of the inverse and keep the physical integer sample labels.

## Formula

Suppose the branch has length N+1, d has p-exponent s≥1, and ρ=v_R(p). Let the Smith exponents of the single-branch forward map be λ_0≤⋯≤λ_N. Define the following integer functions:
```
t(j)=s·j+v_p(j!)
q_i=floor(i/(p−1))
E(r)=Σ_(0≤i<r) (q_i+v_p(q_i!)),      a=N−r+1.
```
If **a≥E(r)** and **N−floor(N/p)≥r**, then
```
Σ_(j=N−r+1)^N λ_j = ρ [Σ_(j=a)^N t(j) − E(r)].
```
In particular (for N≥p) the largest p−1 factors are exactly ρ·t(N),…,ρ·t(N−p+2), and the p-th largest is ρ·(t(N−p+1)−1). This p-th formula also holds at N=p, where there are only p−1 unit labels. For fixed p the general formula determines a growing block of order sqrt(N) at every sufficiently large length. At p=3, s=1, N=100 it gives 17 largest exponents in units of ρ, from 148 down to 115. For the full tame-split bank take the multiset union of the branch Smith profiles; this statement prices their top segments, not the middle in general.

## Inverse exterior minors

Unit rescalings of the physical and target coordinates reduce to Y=(1+T)^d−1. The inverse sends T to (1+Y)^(1/d)−1. A column-unitriangular change from the powers of that inverse to the powers of one plus that inverse makes its (i,j) entry binom(j/d,i), 0≤i,j≤N. It is
```
d^(−i) / i! · F_i(j),     F_i(X)=∏_(0≤k<i) (X−dk).
```
For consecutive rows a,…,N the integer-polynomial minor at labels j_l is *exactly* the product of F_a(j_l) times their Vandermonde determinant: after factoring F_a the remaining row polynomials are monic of successive degrees. For arbitrary rows of least grade b, factor F_b by columns; the residual determinant is still divisible integrally by the Vandermonde, since it is alternating.

On unit labels all F_i(j_l) are units. The least possible p-valuation of a Vandermonde on r distinct unit integers is exactly E(r). For each modulus p^k, each pair of labels congruent there contributes one to the valuation. Balanced counts among the unit residues minimize that pair sum, and the first r positive unit integers balance all such moduli simultaneously. In their natural order the i-th label (starting at 0) has q_i earlier labels in its class modulo p, with differences p,2p,…,q_i p within that class. This gives the displayed formula for E.

Now maximize the inverse pole of an r-minor. On unit columns, every choice of rows pays at least E(r), and the last r rows maximize the denominator contribution Σ t(i). On a nonunit column and rows of least grade b, F_b(j) costs at least b digits (or is zero). If b<a, the loss from missing the top row set, in units of ρ, is at least t(a)−t(b)≥a−b. If b=a, the numerator already costs at least a. Thus using a nonunit can never beat the top unit minor once a≥E(r). The determinantal-divisor identity for the inverse gives the claimed sum of largest *forward* exponents.

For the boundary N=p, r=p, every top-row minor vanishes modulo p: all rows have positive degree and only p−1 distinct nonzero residues survive. A shifted row set already pays one denominator digit. At labels 1,…,p, the top-row determinant has valuation exactly one: F_1(j)=j, so its product has precisely one p-factor and the labels occupy distinct residues. This gives the remaining boundary case.

The proof is branch-local and integral. It does not establish a global Frobenius gluing condition or say that arbitrary equal-determinant physical banks have the same marked image.

## Integer replay

Use ordinary binomial integer evaluation and valuation-pivot elimination; no p-adic floating point. The checks below compare the exterior formula against 1,850 top partial sums.
```js
function choose(n,k){if(k>n)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n+1-j)/BigInt(j);return x}
function inv(a,N){let x=1n,y=0n,b=N;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("unit");return (x%N+N)%N}
function vals(A,P,L,N){let d=A.length,ans=[];const v=x=>{if(!x)return L;let i=0;while(x%P===0n){i++;x/=P}return i};
 for(let j=0;j<d;j++){let t=L,ix=-1,iy=-1;
  for(let i=j;i<d;i++)for(let k=j;k<d;k++){const h=v(A[i][k]);if(h<t){t=h;ix=i;iy=k}}
  if(ix<0)throw Error("precision");ans.push(t);
  [A[j],A[ix]]=[A[ix],A[j]];for(const row of A)[row[j],row[iy]]=[row[iy],row[j]];
  const b=P**BigInt(t),u=inv(A[j][j]/b,N);
  for(let i=j+1;i<d;i++){const c=(A[i][j]/b)*u%N;
   for(let k=j+1;k<d;k++)A[i][k]=((A[i][k]-c*A[j][k])%N+N)%N}
 }return ans;
}
function vf(p,n){let s=0;for(let q=p;q<=n;q*=p)s+=Math.floor(n/q);return s}
function E(p,r){let s=0;for(let i=0;i<r;i++){let q=Math.floor(i/(p-1));s+=q+vf(p,q)}return s}
let count=0;
for(const p of [2,3,5,7])for(const k of [1,2])for(let n=p;n<=32;n++){
 const d=p**k,pp=BigInt(p),L=220,mod=pp**BigInt(L);
 const A=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>choose(d*j,i)%mod));
 const V=vals(A,pp,L,mod);
 for(let r=1;r<=n;r++){
  const a=n-r+1,e=E(p,r);
  if((a<e||n-Math.floor(n/p)<r)&&r!==p)continue;
  let expected=-e;for(let j=a;j<=n;j++)expected+=k*j+vf(p,j);
  if(V.slice(-r).reduce((s,x)=>s+x,0)!==expected)throw Error([p,k,n,r]);
  count++;
 }
}
if(count!==1850)throw Error(count);
```
