# The rational Frobenius distance at rank four: a closed formula for every order

The [finite core](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a5def1d6a63bc948c6f00a85b8d4e9c33824ac3a/sources/artin-rational-small-rank-core-and-nonsquarefree-orbit-distance.md) for rank four divides 120. Put a=v₂(m), b=v₃(m), c=v₅(m), and let H be the product of (v_p(m)+1) over primes p≥7. If a=b=c=0 there is only the trivial factor. Otherwise the exact minimum distance at rank four is H times the following table:

| Condition | Distance divided by H |
|---|---:|
| c=0, or a=b=0 | 1 |
| c>0, a=0, b>0 | min(b+1,c+1) |
| c>0, a>0, b=0 | min(a+1,c+1) |
| c>0, a>0, b>0 | min((a+1)(b+1),c+1) |

The formula is for order **dividing** m; imposing exact order can change the available spectra. A fixed count of errors and erasures is possible precisely when 2e+u reaches this distance. For example, at order 360 (a,b,c)=(3,2,1) the distance is 2. At orders 120 and 600, increasing only the 5-adic exponent from 1 to 2 raises the distance from 2 to 3.

**Proof.** For the core 2^min(a,3)·3^min(b,1)·5^min(c,1), all inclusion-minimal disagreement supports are in the table in the replay. There are only 16 cores, each with at most 24 distinct rank-four spectra. The positive lift weights mean it suffices to price these minimal supports. At 2-adic exponent three in the core, the highest layer alone has weight a−2; at positive highest 3 and 5 layers the corresponding weights are b and c. Other layers have weight one. Thus every support weight is the sum of at most six monomials in these three factors. When 5 is absent one of the singleton patterns always costs one. When 5 is present and another axis is present, the winning candidates are a pair of weight c+1 (for instance {1,5} when 2 is present), or the support on the divisor subcube where 5 is absent. That subcube costs the divisor count on the other axes, namely (a+1)(b+1); in the case a=0 use {1,3} for b+1. Comparing the listed supports shows all other weights are dominated by one of these two. The code checks the minimal support lists and the resulting formula on a grid of exponent values.

```js

const gcd=(a,b)=>b?gcd(b,a%b):a,mu=n=>{let s=1;for(let i=2;i<=n;i++)if(n%i===0){n/=i;s=-s;if(n%i===0)return 0;}return s;},phi=n=>Array.from({length:n},(_,i)=>i+1).filter(i=>gcd(i,n)===1).length;
function solve(m,R){
 const ds=Array.from({length:m},(_,i)=>i+1).filter(i=>m%i===0),ks=ds.filter(i=>phi(i)<=R),mat=ds.map(d=>ks.map(k=>{const h=k/gcd(k,d);return mu(h)*phi(k)/phi(h)})), words=[];
 function f(i,N,x){if(i===ks.length){if(!N)words.push(mat.map(a=>a.reduce((s,v,j)=>s+v*x[j],0)));return;}for(let j=0;j*phi(ks[i])<=N;j++)f(i+1,N-j*phi(ks[i]),[...x,j]);}
 f(0,R,[]);
 const S=new Set();for(let a=0;a<words.length;a++)for(let b=0;b<a;b++){let s=0n;for(let j=0;j<ds.length;j++)if(words[a][j]!==words[b][j])s|=1n<<BigInt(j);S.add(s);}
 const I=[];for(let x of S){if(I.some(y=>(x&y)===y))continue;for(let i=I.length-1;i>=0;i--)if((I[i]&x)===x)I.splice(i,1);I.push(x)}
 return {n:words.length,types:ks,sets:I.map(u=>ds.filter((x,i)=>u>>BigInt(i)&1n))};
}


const expected=[[0,0,0,[]],[0,0,1,[[1]]],[0,1,0,[[1]]],[0,1,1,[[1,5],[1,3]]],[1,0,0,[[1]]],[1,0,1,[[1,5],[1,2]]],[1,1,0,[[3],[1],[2]]],[1,1,1,[[1,2,3,6],[3,15],[1,5],[2,10]]],[2,0,0,[[2],[1]]],[2,0,1,[[1,5],[1,2,4],[2,10]]],[2,1,0,[[2,4],[2,6],[3],[1]]],[2,1,1,[[2,4,10,20],[2,6,10,30],[1,2,3,4,6,12],[3,15],[1,5]]],[3,0,0,[[4],[2],[1]]],[3,0,1,[[1,5],[1,2,4,8],[4,20],[2,10]]],[3,1,0,[[2,4,8],[2,6],[4,12],[3],[1]]],[3,1,1,[[2,4,8,10,20,40],[2,6,10,30],[1,2,3,4,6,8,12,24],[4,12,20,60],[3,15],[1,5]]]];
for(const [a,b,c,S] of expected){
 const T=solve(2**a*3**b*5**c,4).sets;
 const canon=L=>L.map(x=>x.join(",")).sort().join(";");
 if(canon(S)!==canon(T))throw Error([a,b,c]);
}


function distance(a,b,c){
 if(!a&&!b&&!c)return Infinity;
 if(!c||(!a&&!b))return 1;
 if(!a)return Math.min(b+1,c+1);
 if(!b)return Math.min(a+1,c+1);
 return Math.min((a+1)*(b+1),c+1);
}
for(let a=0;a<=12;a++)for(let b=0;b<=12;b++)for(let c=0;c<=12;c++){
 const A=Math.min(a,3),B=Math.min(b,1),C=Math.min(c,1);
 const S=expected.find(x=>x[0]===A&&x[1]===B&&x[2]===C)[3];
 const lift=(d,p,e,f)=>d%(p**f)===0?e-f+1:1;
 const D=Math.min(...S.map(L=>L.reduce((t,d)=>t+lift(d,2,a,A)*lift(d,3,b,B)*lift(d,5,c,C),0)));
 if(D!==distance(a,b,c))throw Error([a,b,c,D]);
}
```
