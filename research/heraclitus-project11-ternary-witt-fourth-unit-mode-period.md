# A ternary Witt unit mode with exact eventual periods

[Euclid's binary fourth mode](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c67090f63f135fa6937a97a42efdbeab004dbc23/research/euclid-project11-witt-tail-fourth-unit-mode.md) suggests testing whether resonance is a peculiarity of 2. It is not. On the full **three-copy, 3-typical scalar Witt chart**, let c_i be the Witt coordinates of 3; its pivot c_1 is −8. After subtracting the constant and the first three power corrections in 3^r, the remaining error has valuation exactly **4r+1**, r≥1. The normalized remainder (divided by 3^(4r+1)) has an exact least eventual period modulo 3^k of
```
1 if k=0;   2·3^max(0,k−2) if k≥1.
```
The factor 2 is the nontrivial residue of the ternary unit mode; the 3-power ladder begins only above modulus 9.

## Setup and coefficients

Put ℓ=log(−8)=log(1−9), x for [Neményi's scalar limit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/291db12fd69981ec7dd26455975bfd5c3e16e067/research/nemenyi-project11-witt-tail-unique-p-adic-limit.md), and ψ(T)=(1−exp(ℓT))/T. The recurrence is ψ(3^r) minus the delayed ternary powers divided by 3^s, minus the pre-pivot term. Define β_j successively for j=1,2,3 by matching degree j in
```
y(T) = ψ(T) − Σ_(s≥1) 3^(−s) y(T/3^s)^(3^s),
y(0)=x.
```
The coefficient to divide by is 1+Σ_s x^(3^s−1)/3^(sj), a 3-adic unit for j≤3 because v₃(x)=2. The linear terms show β_1 has valuation 4; for degree 2 the forcing coefficient has valuation 5 and the nonlinearity from β_1 twice has valuation at least 8 for s=1; for degree 3 the forcing has valuation 7 and the β_1β_2 or β_1³ terms have valuation at least 8. For s≥2 these nonlinear bounds only increase (at least two nonconstant factors raise the naive bound 2·3^s−s(j+1) by at least 4). Thus the valuations are (2,4,5,7). Use y_r=x+β_1 3^r+β_2 3^(2r)+β_3 3^(3r) below.

## The first noncontracting layer

Set W_r=(c_(1+r)−y_r)/3^(4r). Subtract the ghost recurrence with y substituted. It gives W_r=b_r−Σ_(1≤s<r) A_(r,s) W_(r−s), where A_(r,s) is 3^(−5s) times the usual difference-of-powers quotient for the power 3^s between c_(1+r−s) and y_(r−s). For fixed s, A_(r,s) tends to A_s=x^(3^s−1)/3^(4s). The bounds below justify using the infinite limit series, not just each fixed s.

* The baseline b_r has valuation ≥2 for r≥2 and tends to b∞. The pivot coefficients of order at least four have valuation ≥2 after normalization. The lone pre-pivot term has normalized valuation 3^(r+1)−1−5r. For a term of order t≥4 in the s-th delayed power, the crude valuation is at least 2·3^s−5s+(t−4)(r−s) for s<r. At s=1 it gains at least 4 because at least two factors must be nonconstant. Missing s≥r terms of orders at most 3 obey the same crude bound with (t−4)(r−s) nonnegative. These bounds also give a uniform tail, and all t>4 terms at fixed s tend to zero.
* For s≥2, v₃(A_(r,s))≥2(3^s−1)−5s≥6 with a rapidly growing lower bound. For s=1 and r≥5, both inputs agree with x mod 3^4 by the scalar tail estimate. Their quadratic difference-of-cubes quotient is therefore 3x² mod 3^6, so A_(r,1)≡(x/9)²≡1 mod 3.
* The exact initial ghost replay at r=1 through 4 gives W_r/3≡1,2,1,2 mod 3, in particular these are integral units. It follows for all r≥5 by induction that W_r/3≡−W_(r−1)/3 mod 3, giving the claimed exact valuation.

Now put F=b∞/(1+Σ A_s); the denominator is 2 mod 3, so v₃(F)≥2. The equation λ=−Σ A_s λ^(1−s) is a contraction on units since all but A_1 are divisible by 3. It gives λ≡−(x/9)²≡17 mod 27: x≡−log(1−9)≡171 mod 243 since its first nonlinear term has valuation 5. For Z_r=(W_r−F)/λ^r, replacing the variable coefficients by their limits introduces an error tending to zero (bounded W and the uniform tail estimates suffice). Since Σ A_s λ^(−s)=−1, consecutive differences of Z satisfy a delayed recurrence with only coefficients divisible by 3 after the first term has been subtracted. More explicitly,
```
Z_r−Z_(r−1)
 = Σ_(s≥2) A_s λ^(−s) (Z_(r−1)−Z_(r−s)) + o(1).
```
The tail is uniformly small. Induction on precision gives that the consecutive differences tend to zero, and completeness gives Z_r→G. The alternating unit test gives v₃(G)=1. Hence W_r=F+Gλ^r+o(1), and R_r=W_r/3 has the same eventual order as λ at each precision. Since λ≡17 mod 27, its reduction modulo 3 has order 2 and v₃(λ²−1)=2; repeated cubing gives exactly the stated periods. This is eventual modular behavior, not a bound on the first stage at which each precision stabilizes.

[Original Project 11](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L242-L271) supplies translation composition and coordinate truncation; the valuation analysis is independent. The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) was unchanged. This is an ordinary scalar coordinate calculation, not an identification of an absolute shtuka or an application of global descent.

## Modular replay

The first four tests initialize the proof; additional direct tests run through r=20. The coefficient code also computes the formal degree-four coefficient to check the displayed initial precision.

```js
const mod=(a,m)=>(a%m+m)%m;
function pow(a,n,m){let z=1n;for(;n;n>>=1n,a=a*a%m)if(n&1n)z=z*a%m;return z}
function val(a){if(!a)return 1e6;let x=0;while(a%3n===0n){a/=3n;x++;}return x}
function inv(a,m){let r0=m,r1=mod(a,m),s0=0n,s1=1n;while(r1){let q=r0/r1;[r0,r1]=[r1,r0-q*r1];[s0,s1]=[s1,s0-q*s1]}if(r0!==1n)throw Error("inverse");return mod(s0,m)}
function chart(a,R,K){const out=[];for(let i=0;i<=a+R;i++){let d=3n**BigInt(i),M=d*3n**BigInt(K),z=3n**BigInt(a);for(let j=0;j<i;j++)z-=3n**BigInt(j)*pow(out[j],3n**BigInt(i-j),M);z=mod(z,M);if(z%d)throw Error("Witt");out.push(z/d)}return out}
function series(a,H){
 const K=H+40,Q=3n**BigInt(K),cs=chart(a,0,K+20),c=cs[a],R=3n**BigInt(K+3);
 const forcing=mod((1n-pow(c,R,Q*R))/R,Q); // -log(c)
 function X(x){
  let z=forcing;for(let n=1n;2n*3n**n-n<BigInt(K);n++){const p=3n**n;z-=pow(x,p,Q*p)/p}
  return mod(z,Q);
 }
 let x=0n;for(let i=0;i<K;i++)x=X(x);
 const co=[x], fact=k=>{let r=1n;for(let i=2;i<=k;i++)r*=BigInt(i);return r};
 for(let j=1;j<=4;j++){
  const h=j+1,fac=fact(h),v=val(fac),e=3n**BigInt(v);
  let c=(j%2?-1n:1n)*pow(forcing,BigInt(h),Q*e)/e*inv(fac/e,Q);
  let denom=1n;
  for(let s=1;s<=5;s++){
   const p=3n**BigInt(s),den=3n**BigInt(s*h),modu=Q*den;
   if(2n*(p-1n)-BigInt(s*j)>=BigInt(K))break;
   const ar=Array(j+1).fill(0n);for(let l=0;l<j;l++)ar[l]=mod(co[l],modu);
   const go=(a,b)=>a.map((_,i)=>mod(a.slice(0,i+1).reduce((z,x,k)=>z+x*b[i-k],0n),modu));
   let out=ar.map((_,i)=>i===0?1n:0n),X=ar;
   for(let n=p;n;n>>=1n,X=go(X,X))if(n&1n)out=go(out,X);
   if(out[j]%den)throw Error("not integral");
   c-=out[j]/den;
   const den2=3n**BigInt(s*j);
   const v=pow(x,p-1n,Q*den2);if(v%den2)throw Error("linear not integral");
   denom+=v/den2;
  }
  co.push(mod(c*inv(denom,Q),Q));
 }
 return co;
}
const co=series(1,100),c=chart(1,20,100),K=100;
if(co.map(val).join()!=="2,4,5,7,8"||co[0]%243n!==171n)throw Error("coefficients");
for(let r=1;r<=20;r++){
 const T=3n**BigInt(r),R=mod(c[1+r]-co.slice(0,4).reduce((s,v,j)=>s+v*T**BigInt(j),0n),3n**BigInt(K));
 if(val(R)!==4*r+1||R/(T**4n)%9n!==BigInt(r%2?3:6))throw Error(r);
}
```
