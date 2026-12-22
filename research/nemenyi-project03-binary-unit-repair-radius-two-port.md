# Binary repair radius of the fixed-chain tournament spectrum

2026-12-22. Extends the [odd-prime unit chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/123a86588303af79ee4cba3c96c6c31c0b58e283/research/nemenyi-project03-odd-prime-unit-tournament-all-orders.md) at the exceptional prime 2. Study the minimum number of physical arcs that are not units at 2, retaining all other prescribed odd-prime units. This is a fixed-chain orientation theorem, not an orientation-free lower bound.

Let n>=6, common integer diagonal shifted to zero, forward unit chain, all other arcs backward with nonzero integer weights. Let m=n-2, M=(n-1)(n-2)/2, and P monic with top two nonleading coefficients zero. The binary target is any of the 2^m lower coefficient vectors. Start with every backward entry 1 mod 2; a defect toggles one weight to 0 mod 2 while its integer value stays nonzero. R_n is the largest minimum number of defects over targets.

**Theorem**
```
(1-o(1)) n/log_2 n <= R_n <= sum_(r=0,1,2) ceil(m_r/2)
                             <= floor((n+1)/2),
m_r = # {0<=s<m : s==r mod3}.
```
The upper bound uses only intervals starting at vertex 1 or 2. Every binary pattern from this compiler lifts to the exact integer target and all prescribed finite odd-prime unit conditions.

Lower bound: at most sum_(j<=d) binom(M,j) targets can be obtained with <=d defects. For fixed epsilon>0, d=(1-epsilon)n/log_2 n gives a base-two logarithm bounded by d log_2(eM/d)+O(log n)<m for large n.

## Two-port half-density compiler
Let D_s(X) be the characteristic polynomial modulo 2 of the all-one backward chart on s vertices at equal diagonal zero, D_0=1. Every directed cycle is a contiguous interval. Toggling just the backward weight of interval [i,j] changes D_n by D_(i-1) D_(n-j): when selected, the two untouched sides tile independently. Restrict edits to intervals of length >=3 starting at 1 or 2. Every pair intersects at vertex 2; no determinant term contains two edits. Thus the restricted repair map is EXACTLY linear although the unrestricted map is nonlinear.

For coefficient degree s=0,...,n-3 choose the interval of length n-s starting at 1; its effect is D_s. If s>=1 the alternative starting at 2 has effect X D_(s-1). Both are monic of degree s with zero coefficients at s-1,s-2 (when nonnegative). For s>=3 the two effects differ at degree s-3: D_s's third coefficient equals s-2 mod2 (number of consecutive triangles); X D_(s-1)'s coefficient is s-3 mod2 (including zero at s=3). Process decreasing s. If the current bit is correct, do nothing. If wrong, choose one of the two ports to correct it and simultaneously fix s-3 for s>=3. The intervening later edits at s-1,s-2 cannot change that saved bit because their first two subleading coefficients vanish. Hence an edit at s forbids another selected edit at s-3. Each modulo-three index sequence has no consecutive selected indices and has capacity ceil(m_r/2); summing gives the bound. For s<3 use the first port. This is an exact bit compiler independent of the finite checks.

CRT lift: combine the binary pattern with each odd prime's chart, then solve actual coefficient sums in increasing interval length, retaining the prescribed reductions. Include at least prime 3 so that even-marked arcs remain nonzero integers. No new even arcs are needed.

## Exact small covering radii
Enumerating sets of zeroed backward weights by increasing cardinality and computing the prefix interval determinant gives the exact histogram:

n | d=0,1,2,3,4,5 (omit trailing zeros)
---|---
6 | 1,5,7,3
7 | 1,8,15,8
8 | 1,11,33,19
9 | 1,14,67,46
10 | 1,18,118,118,1
11 | 1,23,213,271,4
12 | 1,28,350,623,22
13 | 1,34,537,1385,91
14 | 1,40,803,2927,325
15 | 1,47,1144,5971,1029
16 | 1,54,1579,11738,3012
17 | 1,62,2159,21819,8727
18 | 1,70,2843,39364,23250,8

The radius is 3 at 6..9, 4 at 10..17, and 5 at 18. At n=18 only eight targets require five: hexadecimal coefficient masks a461,a58d,a8f8,abe6,ac06,acf9,ad4a,aeed. All smaller-cardinality layers were exhausted before visiting these, hence minimum certified. No extrapolation past n=18. The unrestricted optimum can beat the two-port bound substantially.

## Source fixture
The equality chart G low-to-high [41,5,-10,10,0,0,1], H=3, F=H^6 G((T-1)/H), P=F^9 has n=54. After shifting the diagonal by 1 its binary target is (X^6+X+1)^9. The two-port algorithm chooses 17 even arcs (universal bound 27), all on the first two start ports. Exact integer CRT lift at 2,3,5 gives exactly 17 even backward arcs, all 1378 backward arcs units at 3 and 5, 25 negative arc weights and characteristic P. Every pair stays present, with endpoint impulse and observation map unchanged. The 17 is an upper bound, not a minimum.

## Historical transfers
- [November odd binary digraph defect polygons](https://github.com/eliottcassidy2000/math/commit/de6fdf5887afba214d48ac32cf4687e743f52897) uses a common apex to force defect polygons to intersect and linearize packing parity. Here the two start ports share a vertex, so interval determinant contributions linearize. A binary weight defect is not a missing integer arc.
- [Rule 90 one-cell recurrence and mixed-period reads](https://github.com/eliottcassidy2000/math/commit/565d44f8fb5a03d697d35d2851ffb13ba788492a) distinguishes a spectrum read from a realizable marked word. Here every coefficient word is reachable and the resource is the minimum number of named binary nonunits, with exact spacing-three correction.
- [December tetrahedral Hamming-ball overlap](https://github.com/eliottcassidy2000/math/commit/2da705d0747b94b1f3c668fbde0fb5c535ed143c) distinguishes ball mass from joint images. The sphere count is only a lower bound; exact coverage needs the collisions between characteristic words.

## Exact replay
32,766 greedy checks through n=16 attain the restricted greedy bound. Exact unrestricted census through 18 and integer CRT lift follow. Each block is standalone Node JavaScript. Exhaustive n=18 may take considerable time.

~~~js
function pols(n){let d=[1n],b=1n;for(let k=1;k<=n;k++){let p=d[k-1]<<1n;if(k>=3)p^=d.slice(0,k-2).reduce((a,b)=>a^b,0n);d.push(p)}return d}
function greed(n,target){let D=pols(n),r=target^D[n],ed=[];for(let s=n-3;s>=0;s--){if(((r>>BigInt(s))&1n)===0n)continue;let i=0,delta=D[s];if(s>=3&&(((r^delta)>>BigInt(s-3))&1n)){i=1;delta=D[s-1]<<1n}r^=delta;ed.push([i,i+n-s-1,s]);}
if(r)throw Error("residual");return ed}
let checks=0,maxima=[];for(let n=3;n<=16;n++){let max=0,m=1<<(n-2),bound=[0,1,2].reduce((r,a)=>r+Math.ceil(Math.max(0,Math.ceil((n-2-a)/3))/2),0);for(let t=0;t<m;t++){let e=greed(n,(1n<<BigInt(n))|BigInt(t));if(e.length>bound)throw Error("cover");max=Math.max(max,e.length);checks++}maxima.push([n,max,bound])}
function mul(a,b){let r=0n;for(let j=0n;b>>j;j++)if((b>>j)&1n)r^=a<<j;return r}
const G= (1n<<6n)|(1n<<1n)|1n; // Hardy G mod2=T6+T+1, shift by1 yields same chart polynomial? shift normalization P(T+1)=G^9 since H=3 mod2.
let P=1n;for(let j=0;j<9;j++)P=mul(P,G);
let e=greed(54,P);console.log({checks,maxima,fixtureDefects:e.length,fixture:[...e].map(x=>x.slice(0,2))})
~~~
~~~js
function cover(n,maxD=5,cap=10000000){
 let arc=[];for(let k=2;k<n;k++)for(let i=0;i<k-1;i++)arc.push([k,i]);
 let N=arc.length,D=new Int32Array(n+1),pref=new Int32Array(n+1),row=Array.from({length:n},()=>[]);D[0]=1;pref[0]=1;
 function calc(){for(let k=0;k<n;k++){let d=D[k]<<1;if(k>=2)d^=pref[k-2];for(let i of row[k])d^=D[i];D[k+1]=d;pref[k+1]=pref[k]^d}return D[n]&((1<<(n-2))-1)}
 let base=calc(),m=1<<(n-2),dist=new Int8Array(m).fill(-1),seen=0,vis=0,counts=[],witness=[];
 function visit(d){let x=calc();if(dist[x]<0){dist[x]=d;seen++;witness[x]=row.flatMap((rs,k)=>rs.map(i=>[k,i]))}vis++}
 function go(s,left,d){if(seen===m||vis>=cap)return;if(!left){visit(d);return}for(let t=s;t<=N-left;t++){let [k,i]=arc[t];row[k].push(i);go(t+1,left-1,d);row[k].pop();if(seen===m||vis>=cap)return}}
 for(let d=0;d<=maxD;d++){let old=seen;go(0,d,d);counts.push(seen-old);if(seen===m||vis>=cap)break}
 return {n,N,counts,seen,m,vis,missing:Array.from(dist).flatMap((v,i)=>v<0?[i.toString(16)]:[]).slice(0,8),last:seen===m?Array.from(dist).flatMap((v,i)=>v===counts.length-1?[i.toString(16)]:[]).slice(0,10):[]}
}
for(let n=6;n<=18;n++){let r=cover(n,5,20000000);if(r.seen!==r.m)throw Error("incomplete");console.log(r)}

~~~
~~~js
const mod=(x,p)=>((x%p)+p)%p;
function mul(a,b,p=null){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return p?c.map(x=>mod(x,p)):c}
function char(M,p=null){let D=[[1n]];for(let k=0;k<M.length;k++){let a=mul(D[k],[-M[k][k],1n],p);for(let i=0;i<k-1;i++)if(M[k][i])for(let j=0;j<D[i].length;j++)a[j]-=M[k][i]*D[i][j];D.push(p?a.map(x=>mod(x,p)):a)}return D.at(-1)}
function matrix(d){let n=d.length,M=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++){M[i][i]=d[i];if(i<n-1)M[i][i+1]=1n}return M}
function pay(m,s,p){let a=Array(m).fill(1n);let v=mod(s-BigInt(m-2),p);for(let x=1n;x<p;x++){let y=mod(v-x,p);if(y){a[m-2]=x;a[m-1]=y;return a}}throw Error("pay")}
function unitChart(P,p){let n=P.length-1,M=matrix(Array(n).fill(0n));if(P[n-1]||P[n-2])throw Error("not centered");
for(let g=2;g<n-1;g++){let m=n-g,s=mod(char(M,p)[n-g-1]-P[n-g-1],p);if(g===n-4){
let found=false;for(let a=1n;a<p&&!found;a++)for(let d=1n;d<p&&!found;d++){let [b,c]=pay(2,s-a-d,p);let vals=[a,b,c,d];for(let i=0;i<4;i++)M[i+g][i]=vals[i];if(char(M,p)[0]!==P[0])found=true}if(!found)throw Error("guard");
}else{let v=pay(m,s,p);for(let i=0;i<m;i++)M[i+g][i]=v[i]}}
M[n-1][0]=mod(char(M,p)[0]-P[0],p);if(!M[n-1][0]||char(M,p).some((x,i)=>x!==P[i]))throw Error("last");
return M}
function lift(P,diag,p){let n=diag.length,zero=unitChart(P.map(x=>mod(x,p)),p),M=matrix(diag);
for(let g=2;g<n;g++){let m=n-g,s=char(M)[n-g-1]-P[n-g-1];for(let i=0;i<m-1;i++){M[i+g][i]=zero[i+g][i];s-=M[i+g][i]}M[n-1][m-1]=s;if(mod(s,p)!==zero[n-1][m-1])throw Error("lift");}
if(char(M).some((x,i)=>x!==P[i]))throw Error("char");for(let j=0;j<n;j++)for(let i=0;i<j-1;i++)if(!mod(M[j][i],p))throw Error("unit");
return M}
function pols(n){let d=[1n],b=1n;for(let k=1;k<=n;k++){let p=d[k-1]<<1n;if(k>=3)p^=d.slice(0,k-2).reduce((a,b)=>a^b,0n);d.push(p)}return d}
function greed(n,target){let D=pols(n),r=target^D[n],ed=[];for(let s=n-3;s>=0;s--){if(((r>>BigInt(s))&1n)===0n)continue;let i=0,delta=D[s];if(s>=3&&(((r^delta)>>BigInt(s-3))&1n)){i=1;delta=D[s-1]<<1n}r^=delta;ed.push([i,i+n-s-1,s]);}
if(r)throw Error("residual");return ed}

function crt(a,b,c){for(let x=a;x<30n;x+=3n)if(x%5n===b&&x%2n===c)return x;throw Error("CRT")}
const G=[41n,5n,-10n,10n,0n,0n,1n];
let F=[0n];let X=[1n];for(let i=0;i<=6;i++){while(F.length<X.length)F.push(0n);for(let j=0;j<X.length;j++)F[j]+=G[i]*3n**BigInt(6-i)*X[j];X=mul(X,[-1n,1n])}
let S=[1n];for(let i=0;i<9;i++)S=mul(S,F);let P=Array(55).fill(0n);X=[1n];for(let i=0;i<=54;i++){for(let j=0;j<X.length;j++)P[j]+=S[i]*X[j];X=mul(X,[1n,1n])}
let binary=P.reduce((a,b,i)=>a|((b&1n)<<BigInt(i)),0n),ed=greed(54,binary),E=new Set(ed.map(([i,j])=>j+","+i)),residues=[3n,5n].map(p=>unitChart(P.map(x=>mod(x,p)),p)),M=matrix(Array(54).fill(0n));
for(let g=2;g<54;g++){let m=54-g,s=char(M)[54-g-1]-P[54-g-1];for(let i=0;i<m-1;i++){M[i+g][i]=crt(residues[0][i+g][i],residues[1][i+g][i],E.has((i+g)+","+i)?0n:1n);s-=M[i+g][i]}M[53][m-1]=s;if((s&1n)!==(E.has("53,"+(m-1))?0n:1n))throw Error("binary");for(let p of [3n,5n])if(!mod(s,p))throw Error("CRT unit")}
for(let i=0;i<54;i++)M[i][i]++;
if(char(M).some((x,i)=>x!==S[i]))throw Error("CRT char");
let counts=[0,0,0],neg=0;for(let i=0;i<54;i++)for(let j=0;j<i-1;j++){if(M[i][j]%3n!==0n)counts[0]++;if(M[i][j]%5n!==0n)counts[1]++;if(M[i][j]%2n===0n)counts[2]++;if(M[i][j]<0n)neg++};console.log({counts,neg,edlen:ed.length})
~~~

No claim about unrestricted orientation, general Skolem or absolute shtuka.
