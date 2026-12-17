# Finite-log hole symmetries and the one-doubled-packet limit at 29

This uses the [finite-log hole criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/acca50f8943be88d454c1869c688e7e2beb38031/sources/project11-split-wild-finite-log-hole-flow.md) and the [canonical antiderivative](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f122e1d045a6adaf640e588a48fef64a2a191096/sources/project11-hole-flow-antiderivative-and-root-budget.md). In the first-wild, fully split sector, suppose every occupied nonzero residue has one packet, except that optionally **one** has two. Then at p=29 the sharp root count in this restricted sector is **754**, attained without a spare. In particular, any improvement on 754 must use at least two excess packets, not just find a better placement of the unique doubled residue. This is not a global minimum at 29.

Normalize one hole to 1 for uniform occupancy, or the doubled residue to 1 when present. At p=29 the uniform inventory only passes with one hole; the doubled inventory passes for k=1,2,3 holes with respectively 27,24,3 normalized choices, and none for k≥4. Among the three k=3 choices only {3,8,24} has zero charge, giving 29(28−3+1)=754. At p=23 the same check independently sees the unique five-hole doubled configuration up to dilation, H={6,10,14,17,20}, charge 21 and top mark 3. Multiplication by 8 gives the [known 415-root witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b847f9fb5db2b79f101df31326e857393adf3375/sources/project11-fully-split-wild-determinant-minimum-at-twenty-three.md), where the unrestricted minimum is already proved by a different census.

## Two uniform holes: a rigid Möbius selection

For uniform occupancy and two holes normalized to {1,t}, the criterion is L(t)=(1−t)/2 with t≠−1, where L is the finite logarithm. Use
```
L(1−t)=L(t),       L(t^−1)=−L(t)/t.
```
The first follows from the integral polynomial (1−X^p−(1−X)^p)/p reduced mod p; the second follows by reindexing the logarithm. Therefore inversion preserves the criterion, but a simultaneous hit at t and 1−t forces t=1/2. Every generic six-element orbit under inversion and complement contains at most **one inverse pair** of passing ratios. The two-element orbit t²−t+1=0 (when present) never passes: complement equals inversion, and the identities force L(t)=0. The three-element orbit {−1,2,1/2} passes exactly at 2,1/2 when 4q_p(2)=1 mod p (where q_p(2)=(2^(p−1)−1)/p); evaluate the integral polynomial at 1/2, where it gives q_p(2) mod p. The excluded −1 commutes with the symmetry discussion but has top mark zero. Thus for p≥5 the number of admissible unordered inverse pairs is at most (p−5−2·1_(p≡1 mod 3))/6 plus the harmonic-orbit indicator. Over primes 5≤p<1000, the counts of primes with 0,1,2,3 inverse pairs are 101,48,14,3; the harmonic pair occurs only at 7 and 17 in that range. Uniform two-hole passes still require a spare.

## Dense replay

The antiderivative G has degree at most p−1. At each passing hole G−λ has a double zero and its leading coefficient is the nonzero top mark. Therefore k≤(p−1)/2. Compute L and test all normalized hole subsets in this range. A split mask lets each charge be evaluated with two precomputed sums. Neither a root-height assertion nor a terminal Witt witness follows.

```js
function census(p,E){
 const n=p-1,w=n>>1,M=x=>(x%p+p)%p,inv=Array(p).fill(0),L=Array(p).fill(0);
 for(let d=1;d<p;d++){let j=1;while(d*j%p!==1)j++;inv[d]=j;}
 for(let d=1;d<p;d++){let z=1;for(let j=1;j<p;j++){z=z*d%p;L[d]=M(L[d]+z*inv[j]);}}
 const size=1<<w, mask=size-1, weight=new Uint8Array(size), F=[];
 const v=i=>32-Math.clz32(i&-i);
 for(let i=1;i<size;i++)weight[i]=(weight[i&(i-1)]+v(i))%p;
 for(let c=1;c<p;c++){
  const X=new Uint8Array(size),Y=new Uint8Array(size);
  for(let i=1;i<size;i++){const j=i&(i-1);X[i]=M(X[j]+c*L[v(i)*inv[c]%p]);Y[i]=M(Y[j]+c*L[(w+v(i))*inv[c]%p]);}
  F[c]=[X,Y,M(c*(1+(E?L[inv[c]]:0)))];
 }
 const rows=[];
 for(let k=w;k>=1;k--){
  let pass=0,zero=0, limit=1<<(n-E);
  for(let b=(1<<k)-1;b<limit;){
   const h=b<<E, x=h&mask, y=h>>w;
   if((E||h&1)&&(weight[x]+weight[y]+w*k-w*pop(x)-E)%p!==0){
    const charge=c=>F[c][2]-F[c][0][x]-F[c][1][y];
    const a=h&-h,z=charge(v(a));let good=true;
    for(let j=h^a;j;j&=j-1)if((charge(v(j))-z)%p!==0){good=false;break;}
    if(good){pass++;if(z%p===0)zero++;}
   }
   const a=b&-b,d=b+a;if(d>=limit)break;b=d|(((b^d)>>>2)>>>(v(a)-1));
  }
  if(pass)rows.push([k,pass,zero]);
 }
 return rows;
}
function pop(n){let k=0;for(;n;n&=n-1)k++;return k;}
const X=[census(23,0),census(23,1),census(29,0),census(29,1)];
if(JSON.stringify(X)!=="[[[1,1,0]],[[5,1,0],[3,4,1],[2,10,1],[1,21,0]],[[1,1,0]],[[3,3,1],[2,24,0],[1,27,0]]]")
 throw Error(JSON.stringify(X));
```
