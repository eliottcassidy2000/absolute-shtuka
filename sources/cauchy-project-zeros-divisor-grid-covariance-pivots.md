# All covariance pivots for an aligned divisor bank of rounding grids

The [shared-shift pair identity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/87a62107c0c6cfb4495262427c56315785e28948/sources/project-zeros-common-shift-rounding-covariance-actual-lean-step.md) gives the covariance of signed nearest-rounding errors. It applies to the same input used in [Lean's same-object map comparison, w559687](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L45-L58). Here the origins are aligned and the shift is uniform on one common period. For an arbitrary finite **divisor-closed** set S of positive integer widths in units h, we obtain every joint covariance pivot.

For width n=2^k m with m odd, its pivot in any divisibility-respecting order is
```
(h²/12) J₂(m) 4^k · 3(k+4)/(4(k+3)),
```
where J₂(m)=m² product_{p|m}(1−p⁻²). The product gives the full determinant, which is strictly positive. A pivot is the minimum residual variance when linearly predicting that error from the previous errors; this is not a claim about nonlinear prediction. For dyadic widths, earlier widths leave exactly 3(k+4)/(4(k+3)) of the variance at rung k. The shared shift does not make these errors independent, but does not create a linear relation either.

## Derivation

Remove the common scale h²/12. The pair formula reads K(n,n')=gcd(n,n')² times 1 when the dyadic valuations agree, and times −1/2 otherwise. In common prime-power coordinates this is the tensor product of odd-prime factors p^(2 min(i,j)) and the dyadic factor B with diagonal 4^i and off-diagonal −4^min(i,j)/2. For an odd prime the triangular difference factorization has pivots 1 and p^(2i)−p^(2i−2) for i≥1; summing those pivots to min(i,j) gives the factor entry.

For the dyadic factor take successive differences, keeping coordinate zero. This is a unit lower triangular change, so the variance pivots in order do not change. The transformed matrix is tridiagonal: its first diagonal entry is 1, the others are 6·4^(i−1), and the adjacent (i−1,i) coefficient is −3·4^(i−1)/2. This follows because B(i,j)=B(i−1,j) when j<i−1. If the pivot at i is 4^i z_i, the tridiagonal elimination gives
```
z₀=1,   zᵢ=3/2−9/(16 zᵢ₋₁).
```
Substitute zᵢ=3(i+4)/(4(i+3)) to verify the formula. For a full dyadic ladder of rung indices 0 to k, the determinant after normalizing each error to variance one is (3/4)^(k+1)(k+4)/3.

Finally embed S into the divisor set of its least common multiple. The tensor of the primewise unit lower triangular factors has a nonzero entry at (n,d) only when d divides n. No column outside S contributes to Gram rows indexed by S, by downward closure. The factorization therefore restricts without introducing any fill from unobserved widths. This is why the formula applies to nonrectangular divisor-closed banks as well. For the centered **floor** maps actually defined in the Lean file, the pair rule instead has no parity sign, and the same argument gives the ordinary pivot J₂(n) times h²/12. The dyadic correction is specifically a nearest-rounding effect.

This uses [marked integral lattice](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) to preserve the named bank during factorization, [residue precision](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) to distinguish the full pivot profile from marginal readings, and [clock versus cokernel](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) to keep the difference basis and its transformed quadratic form separate. The result is for aligned commensurate maps of the same law; it does not identify a common law or common lattice across the actual prime comparisons.

## Integer replay

Check 265 divisor-closed banks by exact Bareiss elimination on twice the dimensionless matrix, avoiding rational covariance entries. The pinned divisor-12 example checks an additional repeated case.

```js

const gcd=(a,b)=>b?gcd(b,a%b):a;
const v2=n=>{let k=0;while(!(n%2)){n/=2;k++;}return k;};
function bareiss(A){
 let old=1n;
 for(let k=0;k<A.length-1;k++){
  const p=A[k][k];if(!p)throw Error("zero pivot");
  for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){
   const num=p*A[i][j]-A[i][k]*A[k][j];if(num%old)throw Error("nonexact division");
   A[i][j]=num/old;
  }
  old=p;
 }return A.at(-1).at(-1);
}
function verify(S){
 const A=S.map(x=>S.map(y=>BigInt(gcd(x,y))**2n*(v2(x)===v2(y)?2n:-1n)));
 const d=bareiss(A);let num=1n,den=1n;
 for(const n of S){
  const k=v2(n),m=BigInt(n)/(2n**BigInt(k));let j=0n;
  for(let b=1n;b<=m;b++)for(let c=1n;c<=m;c++)if(gcd(gcd(b,c),m)===1n)j++;
  num*=2n*4n**BigInt(k)*3n*BigInt(k+4)*j;den*=4n*BigInt(k+3);
 }
 if(d*den!==num)throw Error(S.join());
 return d;
}
for(let n=1;n<=240;n++)verify(Array.from({length:n},(_,i)=>i+1).filter(k=>n%k===0));
for(let n=1;n<=24;n++)verify(Array.from({length:n},(_,i)=>i+1));
verify([1,2,3,4,5,6,8,9,10,12,15,16,18,24,30,32,48]);
if(verify([1,2,3,4,6,12])!==95551488n)throw Error("width 12 check");

```
