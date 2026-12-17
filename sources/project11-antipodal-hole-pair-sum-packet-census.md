# First-wild determinant: an exact antipodal-hole census

The low-budget split collision at 23 uses asymmetric holes. If holes come in opposite pairs, the first budgets are **21 packets with a spare** or **22 packets without**. At 29 and 31, opposite-pair holes give no witnesses through 26 and 27 packets respectively (nonempty holes, all powered base residues available). This is a restricted first-wild census, not a bound for general inventories or a terminal auxiliary-polynomial result.

## Split the invariant before spending the integer budget

Use [the primitive chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f122e1d045a6adaf640e588a48fef64a2a191096/sources/project11-hole-flow-antiderivative-and-root-budget.md). Write the holes as ±c for h positive representatives c, A={a: ±a occupied}, n=(p−1)/2, z=x² and b(z)=∏(z−c²). Let G be the primitive of the population polynomial, with G(0)=0. If G(c)=G(−c)=λ on holes, the odd part G_o and its derivative vanish there. Thus
```
G_o(x)=x b(x²)^2 Q(x²),        deg Q < d=n−2h.
T_a=m(a)+m(−a)=2 [(1+2z∂_z)(b²Q)](a²).
```
If d≤0 and the support is nonempty, there is no witness below budget p: every occupied pair sum would be a positive multiple of p. For d>0, the A rows of the pair-sum matrix have full column rank: a polynomial G_o' vanishing on occupied pairs vanishes on holes too, and its degree ≤p−3 forbids that many roots unless zero. Thus d independent pair-sum reads determine every pair total over the field. Below p these residues are the actual totals, which must be ≥2. Enumerate those totals only, reserving two packets for each as-yet unspecified pair. Then split each total into positive ordered populations, test g=Σ a(m(a)−m(−a))≠0, and require the full finite-log charges at all holes to agree. Charge zero is precisely the no-spare column. The split is essential: the d rows do not recover the odd part of m, which carries g. The only population budget here is the integer sum, never a cyclic bound modulo p.

The replay omits full support and excludes empty support. Totals below list labeled inventories; the no-spare column is contained in the first column.
```
p   packets   opposite hole pairs   passing   no spare
19     18              1                54          0
23     21              1                22          0
23     21              3                22          0
23     22              1                88         22
23     22              2                44          0
29   ≤ 26            any                 0          0
31   ≤ 27            any                 0          0
```
At 23 the paired-hole root minima are therefore 484 overall and 506 without a spare, compared to [415 and 460 in the unrestricted hole census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b847f9fb5db2b79f101df31326e857393adf3375/sources/project11-fully-split-wild-determinant-minimum-at-twenty-three.md). With one hole pair ±c and exactly one doubled occupied u, potential passing is the single equation ℓ(t)+ℓ(−t)=2(ℓ(−1)−1), t=u/c. This follows by comparing the two charges and keeps their common value as a separate read.

```js
function run(p,cap){
const n=(p-1)/2,M=x=>((x%p)+p)%p, inv=Array(p).fill(0),ell=Array(p).fill(0), ans={};let witness={};
for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(a*b%p===1){inv[a]=b;break}
for(let a=1;a<p;a++){let x=1;for(let j=1;j<p;j++){x=x*a%p;ell[a]=M(ell[a]+x*inv[j]);}}
for(let mask=1;mask<2**n;mask++){let H=[], A=[];for(let a=1;a<=n;a++)(mask>>(a-1)&1?H:A).push(a);
let s=2*A.length,d=n-2*H.length;if(s>cap||d<=0)continue;
let B=A.map(a=>{let z=a*a%p,b=1,w=0;for(let c of H){w=M(w*(z-c*c)+b);b=M(b*(z-c*c));}let out=[],x=1,y=0;for(let j=0;j<d;j++){out.push(M(2*(b*b*x+2*z*(2*b*w*x+b*b*y))));y=M(y*z+x);x=M(x*z);}return out;});
let rows=B.map((r,i)=>[...r,...A.map((_,j)=>+(i===j))]);let ids=A.map((_,i)=>i);
for(let j=0;j<d;j++){let i=rows.findIndex((r,i)=>i>=j&&r[j]);if(i<0)throw Error("rank");[rows[i],rows[j]]=[rows[j],rows[i]];[ids[i],ids[j]]=[ids[j],ids[i]];rows[j]=rows[j].map(v=>M(v*inv[rows[j][j]]));for(let k=0;k<rows.length;k++)if(k!==j){let t=rows[k][j];if(t)rows[k]=rows[k].map((v,l)=>M(v-t*rows[j][l]));}}
let ext=B.map(r=>Array.from({length:d},(_,i)=>M(r.reduce((a,v,j)=>a+v*rows[j][d+ids[i]],0))));
let vals=[], S=[], counts=[], holes=H.flatMap(x=>[x,p-x]);let weights=holes.map(c=>A.flatMap(a=>[M(c*ell[M(a*inv[c])]),M(c*ell[M(-a*inv[c])])]));
function splits(i,W,g){if(i===A.length){if(!M(g))return;let w=weights.map(r=>M(r.reduce((a,v,j)=>a+v*counts[j],0)));if(!w.every(x=>x===w[0]))return;let key=W+"/"+H.length;let v=ans[key]??=[0,0];v[0]++;if(!w[0])v[1]++;witness[key]??={H:[...H],A:[...A],counts:[...counts],lambda:w[0],g:M(g)};return;}
for(let c=1;c<S[i];c++){counts[2*i]=c;counts[2*i+1]=S[i]-c;splits(i+1,W,g+A[i]*(2*c-S[i]));}}
function choose(i,used){if(i===d){let W=0;for(let j=0;j<A.length;j++){S[j]=M(ext[j].reduce((a,v,l)=>a+v*vals[l],0));if(S[j]<2)return;W+=S[j];if(W>cap)return;}splits(0,W,0);return;}
for(let v=2;v<=cap-used-2*(A.length-i-1);v++){vals[i]=v;choose(i+1,used+v);}}
choose(0,0);
}
return {p,cap,ans,witness};}

for(const [p,W] of [[19,18],[23,22],[29,26],[31,27]]) console.log(run(p,W));
```
