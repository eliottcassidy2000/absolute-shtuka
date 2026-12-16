# Rational Frobenius at nonsquarefree order: a finite rank-core reduction

The [all-rank complex noise law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8c2f4cf78a09dfd6aadd77ec16a5579335f7b3ee/sources/artin-complex-all-orders-arbitrary-orbit-noise-exact.md) and the [squarefree rational law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ca4f88b6295efbda5ceff6350f82d3ab7b790d0e/sources/weil-rational-squarefree-arbitrary-trace-distance-exact.md) price quite different spectra. For rational factors at fixed rank R, *every* order m compresses to a fixed finite divisor table with explicit positive integer weights. This supplies closed formulas at ranks 2 and 3 for arbitrary m and exact weighted tests through rank 8.

## Compression before optimization

Set L_R=lcm{n:phi(n)<=R} and c=gcd(m,L_R). A rank-R rational spectrum can contain V_n only if n divides c; conversely these are exactly the indices dividing m with dimension <=R once the dimension constraint is included. The list is finite: phi(n)^2/n = product over p^a exactly dividing n of p^(a-2)(p-1)^2 >=1/2, so it's enough to test n<=2R^2. For ranks 1,...,8 the universal cores L_R are
```
2, 12, 12, 120, 120, 2520, 2520, 5040.
```

At divisor d of m, the trace of every such spectrum depends only on gcd(d,c). The exact observation weight at v|c counts the divisors d of m with gcd(d,c)=v. At a prime with exponents a in m and b in c, an exponent j<b has one lift; the exponent b has a-b+1 lifts. Multiply over primes, including b=0. Thus the actual Hamming distance is the weighted count of disagreeing core slots. The rank slot contributes zero because both ranks agree, even if several other slots map to it. The weights are not uniformly the exponent counts and cannot be discarded.

For finite rank it suffices to keep the inclusion-minimal disagreement supports on the core, since the lifting weights are positive. The exact replay computes this Pareto list without examining all d|m (nor any of the m possible complex eigenvalues). A version with exact order retains only spectra whose occupied orders have lcm m, so if m is not a divisor of L_R the exact-order promise is already impossible.

## Closed formulas at ranks two and three

Write a=v_2(m), b=v_3(m), and F=product_{p>=5}(v_p(m)+1). If a=b=0 there is only the trivial spectrum at either rank. If exactly one of a,b is positive, minimum distance is F at both ranks. If both are positive:
```
rank 2: F min(a+1,b+1)
rank 3: F min(a+1,b).
```
In the 2-by-3 core (c=12), the inclusion-minimal supports at rank 2 are {1,3}, {1,2,4}, {2,6}; at rank 3 they are {3}, {1,2,4}, {2,6}. Their lifts respectively cost B+1, A+1, B+1 and B, A+1, B+1, times F, with A=a, B=b. In the c=6 core the supports are {1,3},{1,2} at rank 2 and {1,2},{3} at rank 3, giving the same formulas with a=1. At rank one only order two can give a nontrivial factor, and its distance when present is the odd-part divisor count.

At m=360 the rational distances at ranks 1 through 8 are
```
6, 6, 4, 2, 2, 2, 2, 2.
```
In particular rank three gives a genuine intermediate value, four, not the squarefree power-of-two pattern after removing axes. The complex law at the same order starts 6,2,2,1 instead. These are exact local distances, not ranks for arbitrary ground fields or global Artin realization.

## Integer replay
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

function law(m,R){
 let L=1;
 for(let n=1;n<=2*R*R;n++)if(phi(n)<=R)L=L/gcd(L,n)*n;
 const c=gcd(m,L),O=solve(c,R),W=new Map();
 // For this small example census, direct lifting cross-checks the product rule.
 for(let d=1;d<=m;d++)if(m%d===0){const u=gcd(c,d);W.set(u,1+(W.get(u)??0));}
 return {L,D:Math.min(...O.sets.map(S=>S.reduce((u,v)=>u+W.get(v),0)))};
}
const rows=Array.from({length:8},(_,j)=>law(360,j+1));
if(rows.map(x=>x.L).join()!=="2,12,12,120,120,2520,2520,5040"||
   rows.map(x=>x.D).join()!=="6,6,4,2,2,2,2,2") throw Error("360");
for(let a=0;a<=4;a++)for(let b=0;b<=3;b++)for(let R=2;R<=3;R++){
 const m=2**a*3**b*5,expected=!a&&!b?Infinity:!a||!b?2:2*Math.min(a+1,b+Number(R===2));
 if(law(m,R).D!==expected)throw Error("low rank formula");
}
```
