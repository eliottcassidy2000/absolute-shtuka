# Icosahedron four-edge repair: exact cyclic and asymmetric determinant census

This extends [the four-edit cyclic repair theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6a6f50f1ea2d475cbf1639a090603ddb558770f9/research/euler-project03-icosahedral-four-edge-cyclic-repair.md) and the [rank-optimal asymmetry obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/00dbf829320df06824c2d6fb96b8b79bafb1ba76/research/euclid-project03-rank-optimal-planar-torsion-forces-complete-asymmetry.md). The exact scope is four distinct edge weights changed from 1 to 2, all other weights 1. No minimization over arbitrary positive integer edits or long p-primary clock attainment.

Use the twelve-vertex icosahedron in the same labeling: top ring 0..4, bottom 5..9, apices 10,11. The six edges at ring index i are (10,i), (11,5+i), (i,i+1), (5+i,5+i+1), (i,5+i), (i,5+i-1), with ring indices modulo five. Let L be its reduced unit Laplacian grounded at 11.

All 27,405 possible sets S of four doubled edges have been exactly classified.

| selection condition | number of sets | maximum determinant | maximizing sets |
|---|---:|---:|---:|
| none | 27405 | 18074112 | 60 |
| cyclic critical group | 14940 | 18044546 | 60 |
| trivial weighted automorphism group | 23880 | 18047216 | 240 |
| both cyclic and trivial weighted automorphism group | 13800 | 18021314 | 120 |

The unconditional maximizer doubles (10,0),(1,6),(11,7),(2,3) and has determinant 2^9*3*7*41². The cyclic maximizer doubles (10,0),(11,5),(2,3),(7,8) and has squarefree determinant 2*13*523*1327. It has a remaining order-two stabilizer. Requiring full asymmetry as well only loses 23232 additional tree units: (10,0),(11,5),(6,7),(2,3) gives squarefree determinant 2*59*152723, with trivial stabilizer. All 120 maximizing sets in the latter class comprise one full orbit under the 120 unweighted automorphisms. Its peak is about 0.292% below the unconditional four-edit maximum. So the physical symmetry repair and the cyclic Smith repair can be simultaneously cheap at this scale, though maximal-order torsion at eligible p is a different question.

The mod-2 corank distribution is exactly:
```
corank   1      2     3     4    5
count    17280  2400  7560  60   105
```
Among the corank-one candidates, 2340 fail a higher-prime rank check. The determinant spectrum has 229 distinct values, reduced to 129 among cyclic groups. This explains why checking only the mod-two obstruction is insufficient.

## Method and full replay

L has determinant D=5184000. Let b_e be the reduced signed incidence column. The transfer matrix T=(b_e^T L^(-1)b_f) has exact common denominator 60 (entries of 60T in {-11,-8,-3,-2,-1,0,1,2,3,8,11,22}). The rank-four determinant lemma gives det(L+sum b_e b_e^T)=D det(I+T[S,S]). This turns all determinant computations into four by four integer minors. The cokernel of a nonsingular integral matrix is cyclic iff its nullity over every prime field is at most one; primes with valuation one in det automatically pass, so test mod 2 and the repeated odd primes. Full weighted automorphisms are exactly the original graph automorphisms preserving S, found by neighbor-preserving backtracking. Exact replay follows.

```js
const E=[];for(let i=0;i<5;i++)E.push([10,i],[11,5+i],[i,(i+1)%5],[5+i,5+(i+1)%5],[i,5+i],[i,5+(i+4)%5]);const N=11;
function lap(S=[]){let L=Array.from({length:N},()=>Array(N).fill(0));for(let e=0;e<E.length;e++){let [u,v]=E[e],w=1+(S.includes(e)?1:0);if(u<N)L[u][u]+=w;if(v<N)L[v][v]+=w;if(u<N&&v<N){L[u][v]-=w;L[v][u]-=w}}return L}
function det(L){let a=L.map(r=>r.map(BigInt)),n=a.length,s=1n,p=1n;for(let k=0;k<n-1;k++){if(!a[k][k]){let j=k+1;while(j<n&&!a[j][k])j++;if(j===n)return 0n;[a[k],a[j]]=[a[j],a[k]];s=-s}let q=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)a[i][j]=(a[i][j]*q-a[i][k]*a[k][j])/p;p=q;for(let i=k+1;i<n;i++)a[i][k]=0n}return s*a[n-1][n-1]}
const L=lap(),D=det(L),adj=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>((i+j)%2?-1n:1n)*det(L.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))));
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
const rr=(e,f)=>{let [u,v]=E[e],[x,y]=E[f],z=(i,j)=>i<N&&j<N?adj[i][j]:0n;return z(u,x)-z(u,y)-z(v,x)+z(v,y)};
const R=E.map((_,i)=>E.map((_,j)=>rr(i,j)));let G=D;for(let a of R)for(let x of a)G=gcd(G,x);const den=D/G,T=R.map(r=>r.map(x=>x/G));
if(D!==5184000n||den!==60n)throw Error("transfer");
function factor(n){let p=[];for(let i=2;i*i<=n;i++)if(n%i===0){let e=0;while(n%i===0){n/=i;e++}p.push([i,e])}if(n>1)p.push([n,1]);return p}
function rank(M,p){let a=M.map(r=>r.map(x=>(x%p+p)%p));let k=0;for(let j=0;j<N;j++){let i=k;while(i<N&&!a[i][j])i++;if(i===N)continue;[a[i],a[k]]=[a[k],a[i]];let v=a[k][j];for(let i=k+1;i<N;i++)if(a[i][j]){let w=a[i][j];for(let l=j;l<N;l++)a[i][l]=(v*a[i][l]-w*a[k][l])%p}k++}return k}
const adjG=Array.from({length:12},()=>Array(12).fill(0));for(let [u,v] of E)adjG[u][v]=adjG[v][u]=1;
let perm=Array(12).fill(-1),used=Array(12).fill(false),aut=[];
function rec(i){if(i===12){aut.push([...perm]);return}for(let j=0;j<12;j++)if(!used[j]&&perm.slice(0,i).every((v,k)=>adjG[i][k]===adjG[j][v])){used[j]=true;perm[i]=j;rec(i+1);used[j]=false}}rec(0);
if(aut.length!==120)throw Error("automorphisms");
let em=new Map(E.map(([u,v],i)=>[Math.min(u,v)+","+Math.max(u,v),i]));
let ep=aut.filter(p=>p.some((x,i)=>x!==i)).map(p=>E.map(([u,v])=>1<<em.get(Math.min(p[u],p[v])+","+Math.max(p[u],p[v]))));
let stats=Array.from({length:4},()=>({count:0,best:0,ties:0})),dets=new Set,cycdets=new Set,corank2=new Map,facts=new Map;
function add(i,v){let s=stats[i];s.count++;if(v>s.best){s.best=v;s.ties=1}else if(v===s.best)s.ties++}
for(let a=0;a<27;a++)for(let b=a+1;b<28;b++)for(let c=b+1;c<29;c++)for(let d=c+1;d<30;d++){
 let S=[a,b,c,d],mask=(1<<a)|(1<<b)|(1<<c)|(1<<d);
 let num=D*det(S.map((i,k)=>S.map((j,h)=>T[i][j]+(k===h?den:0n))));
 if(num%den**4n)throw Error("integer");
 let v=Number(num/den**4n),M=lap(S),r2=rank(M,2);
 if(stats[0].count%263===0&&det(M)!==BigInt(v))throw Error("direct determinant");
 add(0,v);dets.add(v);corank2.set(N-r2,(corank2.get(N-r2)??0)+1);
 let asym=!ep.some(p=>(p[a]|p[b]|p[c]|p[d])===mask);if(asym)add(2,v);
 if(r2<N-1)continue;
 let fs=facts.get(v);if(!fs){fs=factor(v);facts.set(v,fs)}
 if(fs.some(([p,e])=>e>=2&&p!==2&&rank(M,p)<N-1))continue;
 add(1,v);cycdets.add(v);if(asym)add(3,v)
}
const expected=[[27405,18074112,60],[14940,18044546,60],[23880,18047216,240],[13800,18021314,120]];
if(JSON.stringify(stats.map(s=>[s.count,s.best,s.ties]))!==JSON.stringify(expected)||dets.size!==229||cycdets.size!==129||[1,2,3,4,5].some((k,i)=>corank2.get(k)!==[17280,2400,7560,60,105][i]))throw Error("census");
```

All numbers are exact; modular rank uses integer arithmetic with repeated prime factors at most sqrt(18074112), safely below Number's exact integer range for the row operations.

## Three archived mechanisms

- [September Collatz coincidence atlas, golden antipodal folds](https://github.com/eliottcassidy2000/math/blob/9edafc84f46405ddb406b791c5873af5cae55827/05-knowledge/results/collatz_coincidence_atlas_20260927.md) retains the actual icosahedral antipodal folding to K6. Here the maximizing cyclic repair still has one stabilizer; a second criterion is needed to distinguish genuine marked asymmetry, not an arbitrary quotient.
- [March S90bm Platonic-prime atlas](https://github.com/eliottcassidy2000/math/blob/0a6ab552daf14e951717794c33a498f2b9d55ebd/04-computation/platonic_primes_s90bm.py) records the solid's structural counts 12,30,20,60,120 built from 2,3,5. The optimized weighted critical-group determinants introduce 13,523,1327 or 59,152723; the geometric prime support therefore does not control the arithmetic torsion of a marked perturbation.
- [June S1 even-graph/sandpile/zeta observer](https://github.com/eliottcassidy2000/math/blob/4b8fe93e55341be90177ea493cb9775e453e230b/07-reflections/three-avenues-even-graph-cycle-sandpile-cut-zeta-spectrum-through-the-observer-opus-20260630.md) puts the actual sink on the integral cut side. Our grounded Laplacian sees the cyclic invariant, whereas the mod-two cycle rank is only the first repair gate.

This is a local finite weighted-graph result, no global shtuka or compatible long p-power claim.
