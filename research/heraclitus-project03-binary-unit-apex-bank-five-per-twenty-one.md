# Five physical binary unit defects per twenty-one characteristic bits

2026-12-22. Extends [Neményi's two-port half-density compiler](https://github.com/eliottcassidy2000/absolute-shtuka/commit/dbc0beb2b5e0c7549f5e9c7da83d7a6d46866aa3); the common apex is now fixed at vertex 20, and a whole coefficient block is decoded exactly instead of correcting one or two bits. Gauss independently improved the two-port bound by finite-state decoding; this proof uses a larger bank and gives a smaller asymptotic upper constant.

For the same fixed-chain, common-diagonal model, let R_n be the largest minimum number of even skipped weights needed for a prescribed monic characteristic P with correct top two coefficients. Then

    R_n <= (5/21)n + O(1),
    R_n <= 5 floor((n-38)/21)+38 for n>=59.

All even weights remain nonzero and all arcs are units at any prescribed finite set of odd primes, by the exact odd-prime/CRT theorem. A specific order-54 equality fixture needs at most NINE even weights, improving the prior 17. Nothing here settles the orientation-free problem or implies a matching unrestricted lower bound.

## Exact linear bank

Zero-based intervals [a,b] are allowed iff b-a>=2. In the all-one binary chart with common diagonal shifted to 0, write D_s for the s-site characteristic, D_0=1. Each cycle is an interval and toggling one interval contributes D_a D_(n-1-b). Every interval used below contains vertex 20, so the determinant cannot select two changed cycles simultaneously. The response is exactly the XOR of these columns, independent of all preceding edit choices.

An interval of length h has coefficient degree s=n-h, with monic response D_a D_(s-a). If h>=21, every a=0,...,min(20,s) is allowed and contains vertex 20. At top degree T, truncate the next 21 coefficients (degrees T,...,T-20), and allow all such columns for s=T-j, j=0,...,20. At T=100 the bank has 207 distinct columns. The exact BFS on the 21-bit XOR graph has distance histogram

    (1,207,16705,454957,1449416,175866)

for distances 0,...,5. These counts total 2^21. Thus radius exactly five for this finite bank. The BFS uses only literal XOR; distinct syndrome vectors can share a physical arc representative but no shortest path uses the same column twice.

## Why one finite bank proves an all-size bound

Define F_s(z)=z^s D_s(1/z), with constant coefficient 1. Interval determinant recurrence over F_2 gives

    F_s=(1+z)F_(s-1)+z F_(s-2)+z^3 F_(s-3), s>=3.

The polynomial X^3+(1+z)X^2+zX+z^3 has exactly one formal power-series root alpha congruent to 1 mod z, by the simple-root Hensel lemma. Factor as (X+alpha)(X^2+bX+c), so b=1+z+alpha and c=z^3/alpha are divisible by z. For g_i=F_(i+1)+alpha F_i the second-order recurrence is g_(i+2)=b g_(i+1)+c g_i. Therefore v_z(g_i)>=floor(i/2). Hence F_(i+1)=alpha F_i modulo z^k whenever i>=2k.

Reverse the order of the 21 output bits, identifying a column as z^j F_a F_(T-j-a) mod z^21. Divide all columns by the same unit F_T. For T>=62 and 0<=a,j<=20, T-j-a>=2(21-j), so the normalized column is exactly z^j F_a alpha^(-j-a) mod z^21. The normalized bank is then independent of T. Multiplication by a common unit is an invertible F_2-linear transformation and preserves covering radius; no phase is lost. Moreover direct exact bank comparison verifies equality of the normalized sets for every T=38,...,61 with the T=100 bank. (At T=37 one normalized column is missing; the equality cutoff, not necessarily radius cutoff, is sharp.)

## Compile all coefficients

For n>=59, first process h=3,...,20 in order with a single available interval through vertex 20 when its leading bit needs repair (at most 18 edits). Then for top T=n-21, while T>=38 apply a five-column decoder to the next block of 21 coefficients; smaller-degree columns cannot spoil earlier blocks. Exactly floor((n-38)/21) such blocks occur. The remaining coefficient word has length m=n-20-21 floor((n-38)/21), between 18 and 38. Use the earlier two-port spacing-three greedy decoder (both a=0 and a=1 have intervals through vertex 20 now), requiring at most sum_{r=0}^2 ceil(m_r/2)<=20. This gives the displayed bound. For small n use the earlier compiler. The same fixed common apex was used throughout; no unaccounted cross-edit term occurs.

## 54-state equality fixture

Input G=T^6+10T^3-10T^2+5T+41, H=3, F=H^6 G((T-1)/H), P=F^9. After the common shift the binary target is (X^6+X+1)^9. Nine intervals (zero-based inclusive endpoints) suffice:

    [6,9],[5,9],[3,8],[7,15],[7,16],[6,25],[6,33],[5,42],[0,50].

All contain vertex 7, so check their nine columns XOR the all-one target exactly. The shifted binary polynomial is hexadecimal 43000000004343. The integer CRT replay at 2,3,5 below uses least-absolute prefix representatives and the unique last-row repair; all 1,431 arcs are units at 3 and 5, exactly nine are even, 40 negative, maximum height 41 decimal digits. This is a witnessed upper bound, not proof nine is minimal. The separate orientation-free seven-state all-odd local theorem does not conflict.

## Three archive transfers

- [S301 waggly-distance census](https://github.com/eliottcassidy2000/math/commit/d6276ea49f57b3760a22e43ed87c369b678f4d8a) keeps physical bit flips and quotient distance separate; its finite BFS-versus-Hamming comparison motivates computing the syndrome radius rather than counting nominal columns. No all-order metagraph quotient assertion is assumed.
- [THM4880 ribbon transfer](https://github.com/eliottcassidy2000/math/commit/c586c91b31c78abf6579276a2dc11136c2e7c40f) retains an exact finite boundary profile for bounded span; here the scalar Hensel unit separates a stable coefficient window from the decaying two-dimensional register. The transfer is for a characteristic, not Hamilton counts.
- [THM828 lower-codec parity syndrome join](https://github.com/eliottcassidy2000/math/blob/030db5a2851927a18ac3ad387bd56fbf0d5e1790/01-canon/theorems/THM-828-n9-s2-parity-syndrome-join-reduction.md) uses an explicit parity code before gluing, not a scalar collision statistic; our common-apex bank gives a literal linear decoder preserving physical edit cost and a normalized syndrome coordinate. The old rank-four mirror defect is a different invariant.

## Exact replay

Run the first block, then append the normalized-set comparison. For the independent integer CRT replay use a fresh JS process. The BFS visits 2,097,152 coefficient words and can take tens of seconds.

```js
function pols(n){let d=[1n],c=0n;for(let k=1;k<=n;k++){if(k>=3)c^=d[k-3];d.push((d[k-1]<<1n)^c)}return d}
function mul(a,b){let r=0n;while(b){if(b&1n)r^=a;a<<=1n;b>>=1n}return r}
function bank(top,t,D){let masks=new Set(),mask=(1n<<BigInt(t))-1n;for(let j=0;j<t;j++){let s=top-j;for(let a=0;a<t&&a<=s;a++)masks.add(Number((mul(D[a],D[s-a])>>BigInt(top-t+1))&mask))}return masks}
let t=21,top=100,D=pols(top),masks=bank(top,t,D),q=new Int32Array(1<<t),ds=new Int8Array(1<<t).fill(-1);ds[0]=0;let tail=1,ws=Int32Array.from(masks),hist=[1,0,0,0,0,0];for(let i=0;i<tail;i++){let v=q[i];for(let k=0;k<ws.length;k++){let x=v^ws[k];if(ds[x]<0){let d=ds[v]+1;if(d>5)throw Error("radius");ds[x]=d;q[tail++]=x;hist[d]++}}if(tail===q.length)break;}
if(masks.size!==207||tail!==2**21||!hist[5])throw Error("census");
let G=(1n<<6n)|3n,P=1n;for(let i=0;i<9;i++)P=mul(P,G);D=pols(54);let E=[[6,9],[5,9],[3,8],[7,15],[7,16],[6,25],[6,33],[5,42],[0,50]],r=D[54];for(let [a,b] of E){if(!(a<=7&&7<=b&&b-a>=2))throw Error("port");r^=mul(D[a],D[53-b]);}if(r!==P)throw Error("witness");
console.log({hist,tail,masks:masks.size,fixtureHex:P.toString(16)})
function rev(v,k){let x=0n;for(let j=0;j<k;j++)x=(x<<1n)|((v>>BigInt(j))&1n);return x}
function normalized(top,t,D){let mask=(1n<<BigInt(t))-1n,f=rev(D[top]>>BigInt(top-t+1),t),inv=1n;for(let j=1;j<t;j++)if((mul(f,inv)>>BigInt(j))&1n)inv^=1n<<BigInt(j);return new Set([...bank(top,t,D)].map(v=>Number(mul(rev(BigInt(v),t),inv)&mask)))}
let base=normalized(100,21,pols(100));for(let top=38;top<62;top++){let b=normalized(top,21,pols(top));if(b.size!==base.size||[...base].some(x=>!b.has(x)))throw Error("phase");}console.log("24 boundary equality checks");
```

```js
const mod=(x,p)=>(x%p+p)%p;
function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function char(M,p=null){let D=[[1n]];for(let k=0;k<M.length;k++){let a=mul(D[k],[-M[k][k],1n]);for(let i=0;i<k-1;i++)for(let j=0;j<D[i].length;j++)a[j]-=M[k][i]*D[i][j];D.push(p?a.map(x=>mod(x,p)):a)}return D.at(-1)}
function matrix(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j===i+1?1n:0n))}
function pay(m,s,p){let a=Array(m).fill(1n),v=mod(s-BigInt(m-2),p);for(let x=1n;x<p;x++){let y=mod(v-x,p);if(y){a[m-2]=x;a[m-1]=y;return a}}throw Error("pay")}
function unitChart(P,p){let n=P.length-1,M=matrix(n);for(let g=2;g<n-1;g++){let m=n-g,s=mod(char(M,p)[n-g-1]-P[n-g-1],p);if(g===n-4){let found=false;for(let a=1n;a<p&&!found;a++)for(let d=1n;d<p&&!found;d++){let [b,c]=pay(2,s-a-d,p);for(let i=0;i<4;i++)M[i+g][i]=[a,b,c,d][i];if(char(M,p)[0]!==P[0])found=true}if(!found)throw Error("guard");}else{let v=pay(m,s,p);for(let i=0;i<m;i++)M[i+g][i]=v[i]}}M[n-1][0]=mod(char(M,p)[0]-P[0],p);if(!M[n-1][0]||char(M,p).some((x,i)=>x!==P[i]))throw Error("local");return M}
let G=[41n,5n,-10n,10n,0n,0n,1n],F=G.map((x,i)=>x*3n**BigInt(6-i)),P=[1n];for(let j=0;j<9;j++)P=mul(P,F);
let B=matrix(54),E=new Set([[6,9],[5,9],[3,8],[7,15],[7,16],[6,25],[6,33],[5,42],[0,50]].map(([a,b])=>b+","+a)),charts=[3n,5n].map(p=>unitChart(P.map(x=>mod(x,p)),p));
for(let g=2;g<54;g++){let m=54-g,s=char(B)[54-g-1]-P[54-g-1];for(let i=0;i<m-1;i++){let j=i+g,b=E.has(j+","+i)?0n:1n;for(let x=-15n;x<=15n;x++)if(mod(x,2n)===b&&mod(x,3n)===charts[0][j][i]&&mod(x,5n)===charts[1][j][i]){B[j][i]=x;s-=x;break}}B[53][m-1]=s;}
if(char(B).some((x,i)=>x!==P[i]))throw Error("char");let even=0,max=0n,negative=0;for(let i=0;i<54;i++)for(let j=0;j<i-1;j++){let x=B[i][j];if(x%3n===0n||x%5n===0n||(x%2n===0n)!==E.has(i+","+j))throw Error("unit");if(x%2n===0n)even++;if(x<0)negative++;if(x<0n)x=-x;if(x>max)max=x}
console.log({even,negative,maxDigits:String(max).length,arcCount:1378+53})
```

The counting lower bound remains order n/log n, so a large gap persists. A useful next task is to optimize simultaneous multi-block edits without losing the physical common-apex linearity.
