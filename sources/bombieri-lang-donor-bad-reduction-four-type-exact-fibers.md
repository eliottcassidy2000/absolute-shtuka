# Bad reduction distinguishes the four tournament types

The [binary donor modulus menu](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5011d5b826cf84841374e0adc23d275a4f0f08ba/sources/bombieri-lang-binary-donor-exact-bad-reduction-moduli.md) states when a rationally inconsistent chart might look consistent. For each orientation type on four vertices, here is the exact number of the 64 labelled binary assignments that are consistent:

| sorted score sequence | over Q | q dividing B+1 | q dividing B²+B+1 | q dividing B²+1 |
|---|---:|---:|---:|---:|
|0,1,2,3|6|10|6|6|
|0,2,2,2|4|10|4|4|
|1,1,1,3|4|10|4|4|
|1,1,2,2|2|10|4|4|

As in the modulus menu, n=4, q≥2 and gcd(q,B(B−1))=1. Outside the three exceptional lanes the rational column is unchanged. The three lanes are pairwise disjoint under these assumptions, by elementary gcd comparisons. **Only the strong type gains false lifts in the order-three and order-four lanes.** The order-two lane erases all four shape distinctions at tetrahedral size.

The order-two count is actually 2n+2 for any full tournament of n≥4, even over the allowed composite moduli. When B≡−1, every edge condition is the unoriented sum z_u+z_v∈{0,−1}. If two distinct values x and y appear, every third vertex must have value z with both x+z and y+z in {0,−1}. Their difference has to be ±1, and then z is uniquely determined because q is odd. Thus all other n−2 vertices share a value (one of x,y, since there is no third distinct solution value). There is exactly one outlier. The repeated value a has 2a in {0,−1}; those are two allowable choices since 2 is a unit. The outlier is uniquely prescribed by the other allowable sum. This gives the two constant assignments and two choices for each possible outlier, and each gives unique binary labels. To see directly that three values cannot occur, take the three mutual sums: if two sums agree, cancelling their common value equates two distinct vertices, whereas there are only two admissible sums.

For the degree-three and degree-four lanes at four vertices, enumerate the same 4,096 symbolic residual lists as the modulus proof and group by score sequence. Canonical normalization divides by factors B and B−1 that are units. A row divisible by the corresponding monic cyclotomic factor vanishes on that entire lane. Otherwise reduce each residual modulo the monic factor and take its norm in the formal cyclotomic algebra. Any q dividing both the factor evaluated at B and all the residuals also divides those norms. The gcd of the nonzero norms has no allowed prime factor, with one exceptional pair: on the order-four lane, {1+2B+2B²,1+2B} gives norm gcd 5. Its two reductions have sum 4B, a unit, which still rules out every q. The replay checks this and counts the symbolic classes. Thus no proper or prime-power submodulus adds cases.

```js

const h=(() => {
const add=(a,b,s=1)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+s*(b[i]||0));
const X=a=>[0,...a], W=[-1,1], Z=[0], mul=(a,e)=>a.map(x=>x*e);
const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a};
let hist={},by={};
for(let m=0;m<64;m++)for(let t=0;t<64;t++){
 let es=[],f=0;let E=Array.from({length:4},()=>Array(4).fill(null));for(let i=0;i<4;i++)for(let j=i+1;j<4;j++,f++){let [u,v]=(m>>f)&1?[j,i]:[i,j]; E[u][v]=(t>>f)&1;es.push([u,v,E[u][v]])}
 let a,b,c;outer:for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)if(E[i][j]!==null&&E[j][k]!==null&&E[i][k]!==null){[a,b,c]=[i,j,k];break outer}
 let T=[E[a][c]-E[b][c],-E[a][b]],N=Array(4);N[a]=X(T);
 for(let v=0;v<4;v++)if(v!==a)N[v]=E[a][v]!==null?X(X(add(T,mul(W,E[a][v])))):add(T,X(mul(W,E[v][a])),-1);
 let rows=es.map(([u,v,e])=>trim(add(add(N[v],X(N[u]),-1),X(X(mul(W,e))),-1))).filter(x=>x.length).map(a=>{while(a[0]===0)a.shift();return a.at(-1)<0?mul(a,-1):a});
 let key=JSON.stringify(rows);hist[key]=(hist[key]||0)+1;
const sc=E.map(r=>r.filter(v=>v!==null).length).sort().join(); (by[sc]??=[]).push(rows);
}
globalThis.symbolicBanks=by;return hist;
})();
const normalize = a => {
 const r=[];
 for(let i=a.length-1;i>=1;i--) r[i-1]=a[i]+(r[i]||0);
 if(a[0]!==-r[0])throw Error("B-1 not a factor");
 return JSON.stringify(r);
};
const easy=new Set(["[1]","[1,1]","[2]","[-1,1]","[1,1,1]","[1,2,1]","[1,0,1]"]);
const pairs=new Set([
 ["[1,2,2]","[1,2]"],["[1,2,2]","[1,2,2,1]"],
 ["[1,1,2]","[1,1,2,1]"],["[1,1,2]","[1,1,1,1]"],
 ["[1,2,2]","[1,2,1,1]"]
].map(p=>p.sort().join(" ")));
let n=0;
for(const [s,c] of Object.entries(h)){
 const r=JSON.parse(s).map(normalize);n+=c;
 if(r.length&&!r.some(x=>easy.has(x))&&!pairs.has(r.sort().join(" ")))throw Error(s);
}
if(n!==4096)throw Error("wrong census");


const Y={"0,1,2,3":[144,240,144,144],"0,2,2,2":[32,80,32,32],"1,1,2,2":[48,240,96,96],"1,1,1,3":[32,80,32,32]};
for(const [key,V] of Object.entries(symbolicBanks)){const counts=[null,[1,1],[1,1,1],[1,0,1]].map(F=>V.filter(L=>L.every(a=>{
 if(!F)return !a.length;
 const z=JSON.parse(normalize(a));
 for(let i=z.length-1;i>=F.length-1;i--){let n=z[i]||0;for(let j=0;j<F.length;j++)z[i-F.length+1+j]-=n*F[j];}
 return z.every(x=>x===0);
})).length);if(counts.join()!==Y[key].join())throw Error('symbolic table');}

function reduced(a,F){
 const z=a.slice();for(let i=z.length-1;i>=F.length-1;i--){const n=z[i]||0;for(let j=0;j<F.length;j++)z[i-F.length+1+j]-=n*F[j];}
 return z.slice(0,F.length-1);
}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function rob(a,F){
 const z=reduced(a,F);if(z.every(x=>!x))return 0;
 if(F.length===2)return Math.abs(z[0]);
 const [u,v=0]=z;
 return Math.abs(u*u-u*v*F[1]+v*v*F[0]);
}
for(const V of Object.values(symbolicBanks))for(const L of V){
 for(const F of [[1,1],[1,1,1],[1,0,1]]){
  if(L.every(row=>reduced(JSON.parse(normalize(row)),F).every(x=>!x)))continue;
  let q=L.reduce((s,a)=>gcd(s,rob(JSON.parse(normalize(a)),F)),0);
  while(q%2===0)q/=2;if(F.length===3&&F[1]===1)while(q%3===0)q/=3;
  if(q!==1&&(F.join()!=='1,0,1'||q!==5||L.map(normalize).sort().join('|')!=='[1,2,2]|[1,2]'))throw Error('remaining norm '+q);
 }
}

```
