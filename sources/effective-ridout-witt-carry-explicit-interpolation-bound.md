# An explicit interpolation cutoff for balanced Witt carry counts

In the [fixed-size carry transfer](effective-ridout-witt-exact-carry-polynomial-coalitions.md), let K=ar be the maximum number of digits in one shore column. The eventual polynomial for each dimension count already works for every integer base **p≥2K+3**. This bound is only a sufficient cutoff; no optimality claim is intended. Degree at most ar(r+1)−r then fixes the exact number of evaluations needed.

Indeed take one inclusion-exclusion term in each shore; denote their indices by j and l. Eliminate β using β=ph'−h−α. The interval for α has lower endpoints
    0, (h'−1)p+1−h, (j−u')p+u
and upper endpoints
    p−1, h'p−h, (v'+h'−l)p−v−h.
The shore incoming carries satisfy 0≤u,v≤K and the sum carry h is 0 or 1. All affine slopes are integers and all intercepts lie in [−K−1,K] (including 1−h, since K≥1). So for p≥2K+3 any two bounds with differing slopes compare by slope alone. Equal slopes compare by their intercepts, independent of p. This proves stable max/min choices and permanent emptiness or nonemptiness for each term. Ordinary polynomial power sums apply immediately.

Consequently the count can be interpolated from D+1 consecutive integer bases starting at 2ar+3, D=ar(r+1)−r, and is valid at all primes at or above that bound. No test at a prime is needed for the interpolation itself. The replay below also compares the exact carry transfer against a direct coefficient convolution on 450 cases, including composite bases, and does not rely on asymptotics.

```js

const C=(n,k)=>{if(n<k||k<0)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a};
function calc(p,a,r,e,nu){
 const d=a*(r+1)-1;
 let M=new Map([["0,0,0",1n]]);
 for(let i=0;i<r;i++){
  const k=a*(i+1),W=Array(k*(p-1)+1).fill(0n);
  for(let s=0;s<W.length;s++)for(let j=0;j<=k;j++)W[s]+=(j%2?-1n:1n)*C(k,j)*C(s-j*p+k-1,k-1);
  let N=new Map();
  for(const [z,m] of M){const [u,v,h]=z.split(",").map(Number);
   for(let s=0;s<W.length;s++)for(let t=0;t<W.length;t++){
    const x=s+u,y=t+v,j=(x%p)+(y%p)+h;if(j%p)continue;
    const key=[Math.floor(x/p),Math.floor(y/p),j/p].join(",");
    N.set(key,(N.get(key)??0n)+m*W[s]*W[t]);
   }
  }
  M=N;
 }
 let A=0n,R=0n;for(const [s,m] of M){const [u,v,h]=s.split(",").map(Number),E=e-u-v-h;
  for(let z=0;z<=E;z++){const n=m*C(z+d,d)*C(E-z+d,d);A+=n;if(z+u<nu)R+=n;}
 }return [A,R];
}
function direct(p,a,r,e,nu){
 const P=p**r,T=e*P,W=Array(T+1).fill(0n);W[0]=1n;
 for(let k=0;k<=r;k++)for(let i=0;i<a;i++)for(let j=p**k;j<=T;j++)W[j]+=W[j-p**k];
 let A=0n,R=0n;for(let i=0;i<=T;i++){const n=W[i]*W[T-i];A+=n;if(i<nu*P)R+=n;}return [A,R];
}
for(let p=2;p<=6;p++)for(let a=1;a<=2;a++)for(let r=1;r<=3;r++)for(let e=1;e<=5;e++)for(let n=1;n<=e;n++)if(String(calc(p,a,r,e,n))!==String(direct(p,a,r,e,n)))throw Error([p,a,r,e,n]);

```
