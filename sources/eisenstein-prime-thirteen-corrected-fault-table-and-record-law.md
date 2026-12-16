# Corrected prime-13 fault table and an exact record law for the scalar rail

The [pair/triple diameter criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f49cabf2b57fea4fc62b8e702a608ade47769f02/sources/eisenstein-prime-thirteen-fault-budget-pair-triple-certificate.md) remains valid. Its finite replay misses the endpoint $\beta$ of the first probe: the starts are $0,-\beta,\ldots,-(N-1)\beta$ and the complete boundary list has one further point, $+\beta$. The former extra expression $\beta-(N-1)\beta$ is already in the starts for $N\ge2$. Folding adds the antipodal translate of the **corrected** list.

With this correction the exact table is:

| Wrong bits | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Scalar shortcut | 5 | 9 | 13 | 17 | 21 | 25 | 30 | 34 |
| Either colour, folded | 3 | 5 | 7 | 10 | 12 | 16 | 19 | 22 |

For example the complete scalar eight-test list contains masks 8 and 16: their sole wins are in different locations, and both explain the all-zero report with one lie. At four folded tests, masks 2 and 4 are the analogous obstruction. The published nine-test triple example for three lies remains valid.

## Closed rule at every scalar fault budget

Write $\beta$ for the normalized angular width, approximately $0.23163144$. For integer $t\ge1$ let $K=\lceil(t+1)/\beta\rceil$. The exact horizon is **$K$ if $\{K\beta\}$ is a new strict lower record among $\{\beta\},\ldots,\{K\beta\}$, and $K-1$ otherwise.** With no lies the answer is five. This gives an all-budget exact test, not only an asymptotic.

Rotate the initial phase so the bit at index $j$ reads $\{x+j\beta\}\in(1-\beta,1)$; only open phase cells occur at the relevant marked phases. Its count over $N$ consecutive tests is $\lfloor x+N\beta\rfloor$ for $x\in(0,1)$ away from boundaries. Hence counts are $k=\lfloor N\beta\rfloor$ and $k+1$, and low words occur for $x\in(0,c)$, $c=1-\{N\beta\}$. For the scalar interval width below $1/3$ the cited criterion needs only disjoint pairs of words (or an empty word). Opposite phases give disjoint words. Thus if $N\le K-2$, any pair of opposite phases has at most $2t$ total wins when $k<t$, and when $k=t$ it suffices to choose two low words a circular distance at least $\beta$ apart. This is possible since then $(N+1)\beta<t+1$ and $c>\beta$: choose two interior low phases separated by slightly more than $\beta$ and less than $1-\beta$. At $N=K$, every word has at least $t+1$ wins, so all disjoint pairs cost more than $2t$.

At the only intermediate horizon $N=K-1$, $k=t$ and $0<c<\beta$. An index $j$ wins across the entire low interval exactly when $1-\beta<\{j\beta\}<1-c$, or equivalently $0<\{(j+1)\beta\}<\beta-c=\{K\beta\}$. Endpoint equalities do not affect this claim: $\{j\beta\}=1-\beta$ would make $(j+1)\beta$ integral, and $\{j\beta\}=1-c$ would give $j=N$, not a probe. If there is such an index, no two low words are disjoint and the $N$-test budget succeeds. If there is none, the two low words just inside opposite ends of $(0,c)$ are disjoint. In fact within this interval of width less than $\beta<1/2$ the winning phases for one index have connected intersection; a bit winning near both ends would win throughout. For a sufficiently small endpoint perturbation this fails for every index. Thus $N$ fails exactly at a new fractional-part record.

The following integer replay uses the same exact phase-cell and diameter method as the source, with the extra boundary fixed. The result addresses binary reports on the added 13 direction, not the pinned affine witness or the original two-rail schedule.

```js
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d],co=([a,b])=>[a-b,-b];
const rot=([a,b])=>[a-b,a],one=[1n,0n],turn=[1n,1n],half=[2n,1n],p13=[4n,1n];
function red(z){for(let i=0;i<6;i++,z=rot(z))if(z[1]>=0n&&z[0]>z[1])return z;throw Error()}
const cmp=(a,b)=>a[1]*b[0]<a[0]*b[1]?-1:a[1]*b[0]>a[0]*b[1]?1:0;
function words(N,k){
 let z=one,P=[];for(let i=0;i<N;i++,z=red(mul(z,p13)))P.push(z);
 let Q=[...P.map(co),p13].map(red);
 if(k===2)Q=Q.flatMap(x=>[x,red(mul(x,half))]);
 Q.sort(cmp);Q=Q.filter((x,i)=>!i||cmp(x,Q[i-1]));
 return [...new Set(Q.map((x,i)=>{
   let y=Q[i+1]??turn,z=[x[0]+y[0],x[1]+y[1]];
   return P.reduce((s,p,j)=>{
     let w=red(mul(z,p));
     return s|((cmp(w,p13)<0||(k===2&&cmp(red(mul(w,half)),p13)<0))?1n<<BigInt(j):0n);
   },0n);
 }))];
}
const wt=u=>{let t=0;while(u){t++;u&=u-1n;}return t;};
function diameter(N,k,tri=true){
 if(!N)return 0;
 const W=words(N,k);if(W.includes(0n))return 0;
 const D=W.map(x=>W.map(y=>wt(x^y)));let b=Infinity;
 for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++){
  let f=W[i]&W[j];if(!f)b=Math.min(b,D[i][j]);
  if(k===2&&tri)for(let h=j+1;h<W.length;h++)if(!(f&W[h]))
    b=Math.min(b,Math.max(D[i][j],D[i][h],D[j][h]));
 }
 return b;
}

const expected=[[5,9,13,17,21,25,30,34],[3,5,7,10,12,16,19,22]];
expected.forEach((a,i)=>a.forEach((N,t)=>{
 if(diameter(N-1,i+1)>2*t||diameter(N,i+1)<=2*t)throw Error("threshold");
}));
for(const [n,k,x,y] of [[8,1,8n,16n],[4,2,2n,4n]]){
 const W=words(n,k); if(!W.includes(x)||!W.includes(y)||x&y||wt(x)!==1||wt(y)!==1)
  throw Error("one-lie witness");
}
const W=words(9,2), T=[169n,85n,330n];
if(diameter(9,2,false)!==8||T.some(x=>!W.includes(x)||wt(x^73n)>3)||
 (T[0]&T[1]&T[2]))throw Error("third phase");
```
