# Exact order-count upper bound for iterated powers, and a strict order-only loss in S₁₁

The [squarefree support rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3499ea534b1aa1a17f99075784bfb930faf5c58a/research/erh-frobenius-power-pole-cancellation-support-rank.md) and the [full power-incidence bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/84cff9e207dd448e024f0bc9be302fd55436b28f/research/erh-power-eigen-contrasts-and-pole-free-class-packets.md) measure different ranks. For D dividing the group exponent, take only power rows indexed by divisors of D. Their rank on class functions is **at most the number of distinct gcd(D,ord(g))**, including 1. Thus the full iterated bank has rank at most the number of actual element orders. However, keeping only weights constant on element orders can lose rank even in a symmetric group: S₁₁ already gives a strict example.

## General upper bound

Parameterize rows by j=(j_p), 0≤j_p≤v_p(D), with T_p f(g)=f(g^p) and M the averaging functional. Make the triangular row change in each prime coordinate from I,T_p,… to I,(I−T_p),T_p(I−T_p),… and take their products. First average f over unit powers, without changing the measured means. If there is no element whose order valuations dominate j, the transformed row indexed by j is zero: for each input cyclic subgroup some coordinate j_p exceeds the input valuation, and its difference applies a unit power after that prime has disappeared. The indices j with an actual dominating input are exactly the realized capped order vectors, since one can power such an input to realize any smaller vector. This gives the upper bound.

## The full bank attains the upper bound in S₁₁ while order compression does not

The example shows that a general lower-bound argument cannot rely on order-only contrasts.

In S₁₁ the full row bank has rank 20, attaining the upper bound of 20 realized orders. The order-only bank has rank exactly 19. An explicit contrast invisible at all powers within the order-only space is f(g)=4·1_(ord(g)=24)−3·1_(ord(g)=18). For every power d the two output order counts have ratio 3:4 or are both zero. Why? Both output orders can only come from permutations whose orders are multiples of 24 or 18 respectively; through S₁₁ the only such orders are 24 and 18 themselves. A divisor of the exponent keeps either of these orders iff it is coprime to 6. Their cycle types are uniquely (8,3) and (9,2), whose centralizer orders are 24 and 18, respectively. Thus their weighted counts cancel identically. Nevertheless the full bank can use other powers and other, individually named conjugacy classes to attain rank 20. The contrast demonstrates lost rank specifically upon restricting the observable domain to order weights, not a claim that the two named classes are invisible separately.

The same distinction persists for n=12 through 15: the full ranks are 23,27,31,35 with modular order-only ranks 22,26,30,34. The modular full ranks give rational lower certificates matching the full upper bound. No exact rational claim for the later order-only ranks is needed here.

## Replay
```js
function partitions(n,m=n){if(!n)return [[]];const r=[];for(let j=Math.min(n,m);j>=1;j--)for(const z of partitions(n-j,j))r.push([j,...z]);return r;}
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function rank(A){const p=1000003;A=A.map(x=>x.slice());let r=0;function pow(a,n){let z=1;while(n){if(n%2)z=z*a%p;a=a*a%p;n>>=1;}return z;}for(let j=0;j<A[0].length&&r<A.length;j++){let i=r;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[i],A[r]]=[A[r],A[i]];let v=pow(A[r][j],p-2);for(let k=j;k<A[0].length;k++)A[r][k]=A[r][k]*v%p;for(i=r+1;i<A.length;i++)if(A[i][j]){let v=A[i][j];for(let k=j;k<A[0].length;k++)A[i][k]=(A[i][k]-v*A[r][k]%p+p)%p;}r++;}return r;}
function run(n){const P=partitions(n),N=P.reduce((N,x)=>lcm(N,x.reduce(lcm,1)),1);const ds=[];for(let i=1;i*i<=N;i++)if(N%i===0){ds.push(i);if(i*i!==N)ds.push(N/i);}let fac=Array.from({length:n+1},(_,i)=>i?0:1n);for(let i=1;i<=n;i++)fac[i]=fac[i-1]*BigInt(i);const ids=new Map(P.map((v,i)=>[String(v),i]));const O=[...new Set(P.map(v=>v.reduce(lcm,1)))].sort((a,b)=>a-b), place=new Map(O.map((a,i)=>[a,i]));
const ws=P.map(v=>{let D=1n,amt=new Map;for(const x of v){D*=BigInt(x);amt.set(x,(amt.get(x)||0)+1)}for(const a of amt.values())D*=fac[a];return Number((fac[n]/D)%1000003n);});
const A=[],B=[];for(const d of ds){let a=P.map(()=>0),b=O.map(()=>0);for(let i=0;i<P.length;i++){let v=P[i].flatMap(k=>Array(gcd(k,d)).fill(k/gcd(k,d))).sort((a,b)=>b-a);const j=ids.get(String(v)),k=place.get(v.reduce(lcm,1));a[j]=(a[j]+ws[i])%1000003;b[k]=(b[k]+ws[i])%1000003;}A.push(a);B.push(b);}
return [n,P.length,O.length,rank(A),rank(B)];}

for(let n=11;n<=15;n++) console.log(run(n));
```

The [marked root-fiber atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) separates a named output from its count. Here both have the same visible range of orders, but the two-dimensional permutation structure behind order alone restores a rank that projection loses. No analytic assertion about off-line zeros follows.
