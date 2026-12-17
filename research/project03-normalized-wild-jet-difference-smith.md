# Exact Smith disagreement of two normalized wild-jet samplers

The [marked logarithmic lattice](https://github.com/eliottcassidy2000/math/blob/50891528af34a697bf0f90892ae243cd6e4ba6af/research/project03-normalized-jet-logarithmic-marked-lattice.md) is the same for every wild stride after normalizing each grade by its stride power. The **named maps** are still different. Here is the exact Smith profile of their difference, measured in that common lattice.

Let R be a mixed-characteristic DVR, ρ=v_R(p), Z=log(1+T), and truncate above grade N≥2. Define f_d(Z)=(exp(dZ)−1)/d for wild d∈pℤ_p, including f_0(Z)=Z. Write B_d for the substitution matrix sending the named grade j to f_d(Z)^j in the common Z basis. For distinct d,e∈pℤ_p put τ=v_p(d−e)−v_p(2). If τ≥1, **all N−1 nonzero Smith exponents** of B_d−B_e are

    ρ·(τ+v_p(j)),  j=1,…,N−1,

listed here in named grade order rather than sorted order. The kernel is exactly the span of the constant and top grade. In particular, for odd p the result covers every pair of distinct wild strides; for p=2 it covers pairs congruent modulo 4, including comparison to the formal limiting sampler in that range.

## Factor the marked difference before charging torsion

Let λ=(d−e)/2. In degree n≥2 the coefficient of f_d−f_e is (d^(n−1)−e^(n−1))/n!. Factoring out d−e leaves a sum of products of n−2 wild factors. This has valuation at least n−2, and v_p(n!)≤n−2+v_p(2). The latter follows from v_2(n!)≤n−1 and, for odd p and n≥3, v_p(n!)≤(n−1)/(p−1)≤n−2 (n=2 is direct). It follows that f_d−f_e lies in λZ²R[[Z]] with leading coefficient λ. Since f_e/Z is an integral unit, C=(f_d−f_e)/f_e lies in λZR[[Z]] and has linear coefficient λ.

For j≥1,
```
f_d^j−f_e^j
 = f_e^j · j C · Σ_(k=1)^j [ binom(j−1,k−1)/k ] C^(k−1).
```
The last factor is integral: τ≥1 gives (k−1)τ≥v_p(k), so each displayed division is paid by the corresponding power of C. Its constant coefficient is 1. Hence the j-th column is exactly λj times an integral vector beginning in degree j+1 with coefficient 1. On rows 2,…,N and columns 1,…,N−1 the divided vectors form one triangular integral matrix with unit diagonal. All other rows and columns of the undivided difference are zero. This proves both the Smith law and the named kernel without replacing the paired sampling maps by independent lattice bases first.

A consequence is an exact rank count for the disagreement after removing the common precision λ: modulo p^k the named grade j can be nonzero exactly when v_p(j)<k, up to the one invertible common output change. At p=3, N=9, d=9 and e=3, six channels have one p-digit and two have two. This is an operator comparison in one marked logarithmic frame, not a marked inclusion of the original unnormalized lattice.

## The exceptional first 2-adic layer really differs

Take p=2, d=2, e=4 and N=5. Then τ=0. In the common logarithmic basis, f_d≡Z+Z²+Z⁴ and f_e≡Z modulo 2 through degree five. The first three difference columns reduce to Z²+Z⁴, Z⁴, and Z⁴+Z⁵, which are independent. Thus the nonzero four-by-four block has rank three modulo 2. Its triangular diagonal is λj, so its determinant valuation is v_2(4!)=3. The exact exponents are **(0,0,0,3)**, not the extrapolated **(0,0,1,2)**. The common lattice itself did not change; the failure is that division by j is no longer protected by a power of 2 in C.

## Replay

The replay uses the independent coefficient formula j! S(n,j)(d^(n−j)−e^(n−j))/n!, where S is the Stirling number of the second kind. It compares 589 complete profiles with modular DVR elimination and finds the first exception for d=2,e=4 at degree five.

```js
console.log((()=>{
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


const K=40,S=Array.from({length:K+1},()=>Array(K+1).fill(0n)),F=[1n];S[0][0]=1n;
for(let n=1;n<=K;n++){F.push(F.at(-1)*BigInt(n));for(let j=1;j<=n;j++)S[n][j]=S[n-1][j-1]+BigInt(j)*S[n-1][j]}
function vp(x,p){if(!x)return Infinity;let v=0;while(x%p===0n){x/=p;v++}return v}
function diff(p,d,e,N){
 const P=BigInt(p),D=BigInt(d),E=BigInt(e),prec=150,Q=P**BigInt(prec);
 const A=Array.from({length:N-1},(_,i)=>Array.from({length:N-1},(_,j)=>{
  const n=i+2,k=j+1;if(n<=k)return 0n;
  const val=vp(F[n],P),g=P**BigInt(val);
  const a=F[k]*S[n][k]*(D**BigInt(n-k)-E**BigInt(n-k));
  if(a%g)throw Error("nonintegral");
  return (((a/g)*inv(F[n]/g,Q))%Q+Q)%Q;
 }));
 return vals(A,P,prec,Q);
}
let checked=0;
for(const p of [2,3,5,7])for(let N=2;N<=32;N++)
 for(const [d,e] of [[p,p*p],[p*p,2*p*p],[p,p+p*p],[p**3,0],[2*p**2,3*p**3]]){
  const tau=vp(BigInt(d-e),BigInt(p))-Number(p===2);if(tau<1)continue;
  const want=Array.from({length:N-1},(_,j)=>tau+vp(BigInt(j+1),BigInt(p))).sort((a,b)=>a-b);
  const a=diff(p,d,e,N);if(a.join()!==want.join())throw Error([p,d,e,N,a,want]);checked++;
 }
let exception;
for(let N=2;N<=K;N++){
 const a=diff(2,2,4,N),w=Array.from({length:N-1},(_,j)=>vp(BigInt(j+1),2n)).sort((a,b)=>a-b);
 if(a.join()!==w.join()){exception={N,a,w};break}
}
return {checked,exception};
})())
```
