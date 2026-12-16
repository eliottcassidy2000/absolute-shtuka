# A sheet decoder need not recover its calibration frames

The [soft crossed-calibration theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4b65c2ac6b943d9c96e36dc811cbffb1fcf99ebc/sources/project04-soft-crossed-calibration-matches-hard-optimum.md) optimizes recovery of the cyclic sheet modulo d while treating chart offsets as nuisance parameters. If you also want all the chart offsets, there is a second exact bottleneck. It is a family of ordinary minimum cuts even when the sheet part uses more than two buckets. This is the same finite report model, with a stronger target, not an arithmetic calibration theorem.

A chart i of visible order D_i|d gives n_i chart reports u*j+a_i mod D_i. A calibration edge ij gives the difference a_i−a_j mod c_ij, with c_ij|gcd(D_i,D_j). Chart offsets a_i are to be recovered modulo their own D_i. A report, chart or edge, has unit Hamming cost and may be faulty.

## Gauge-only distance

For each prime p and positive level v, form V_{p,v}={i:v_p(D_i)=v}. Connect two such vertices exactly when their available calibration link has v_p(c_ij)=v. Give i the integer weight
```
w_i = n_i + number of incident links to strictly higher p-level
              whose local precision at i is full (v_p(c_ij)=v).
```
Then the minimum distance of two words on the SAME sheet and different chart frames is
```
D_frame = min over nonempty level graphs and nonempty S ⊆ V_{p,v}
              [Σ_{i∈S} w_i + |∂_{p,v} S|].
```
Parallel links may be counted with multiplicity. No other links enter this cut. In an ordinary min-cut formulation the ground vertex carries all vertex charges; minimize the cut to ground with one chart forced on the far side, then minimize over that forced chart.

The optimum over physical labels for JOINT sheet and frame recovery is
```
min(D_sheet,opt, D_frame),
```
where D_sheet,opt is the optimal crossed-calibration sheet distance in the linked source. In particular the source's same physical label construction is optimal for joint recovery too. Recovering both despite t substitutions and s erasures is possible exactly when 2t+s is smaller than this joint distance. If no chart has a nontrivial frame, omit the frame bound.

## Why a low-precision link is one-sided for this purpose

Subtract two observations on the same sheet. The resulting report vector depends linearly on the frame difference in the finite group product_i Z/D_i. Any nonzero frame difference can be multiplied by an integer to give a nonzero difference of prime order p, and multiplication cannot turn a matched report into a mismatch.

At a chart of positive p-level v, a p-order offset is p^(v−1) times a digit mod p in its primary coordinate. If a link joins different p-levels, the high-level p-order offset vanishes at the link's precision. The lower-level offset is seen precisely when the link reaches the lower chart's full p-level. This gives exactly the extra vertex charge written above. At the same level, a full link sees equality or disagreement of the digits. Replacing every nonzero digit by 1 keeps all vertex charges and cannot increase edge cost. Costs at distinct levels now add independently, so the minimum is attained by one nonempty level support. Conversely any listed support can be set to digit 1 at just that p-level and all other coordinates zero, realizing the cut exactly.

Joint recovery either changes the sheet (already measured by the source theorem) or leaves the sheet unchanged (this cut). The frame part is completely independent of the chosen labels, and that is why balancing the sheet bank still attains the joint optimum.

Example: chart orders 2 and 4 with one and four chart reports, joined by an order-2 calibration. The optimal sheet distance is already 2 with or without that calibration. The frame distance is 1 without the link and 2 with it. The link protects the order-2 frame, but cannot see the order-4 frame's element of order two. So the link buys joint erasure protection without changing sheet distance.

## Integer replay

```js
const mod=(x,m)=>(x%m+m)%m;
function vp(x,p){let k=0;while(x%p===0){x/=p;k++;}return k;}
function prime(p){if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true;}
function gaugeFormula(D,N,E) {
 let ans=Infinity;
 for(let p=2;p<=Math.max(...D);p++)if(prime(p))for(let v=1;v<=Math.max(...D.map(m=>vp(m,p)));v++){
  const I=D.map((m,i)=>vp(m,p)===v?i:-1).filter(i=>i>=0);
  for(let m=1;m<(1<<I.length);m++){
   const S=new Set(I.filter((_,j)=>m>>j&1));let h=0;
   for(const i of S)h+=N[i];
   for(const [i,j,c] of E)if(vp(c,p)===v){
    const I0=vp(D[i],p)===v,J0=vp(D[j],p)===v;
    if(Number(I0&&S.has(i))+Number(J0&&S.has(j))===1)h++;
   }
   ans=Math.min(ans,h);
  }
 }
 return ans;
}
function gaugeExhaustive(D,N,E){
 let ans=Infinity;const a=[];
 function gen(i){
  if(i===D.length){
   if(!a.some(Boolean))return;
   const d=a.reduce((s,v,j)=>s+(v?N[j]:0),0)+E.filter(([j,k,c])=>mod(a[j]-a[k],c)!==0).length;
   ans=Math.min(ans,d);return;
  }
  for(let u=0;u<D[i];u++){a.push(u);gen(i+1);a.pop();}
 }gen(0);return ans;
}
let seed=141;
function pick(n){seed=(48271*seed)%2147483647;return seed%n;}
const Q=[1,2,3,4,6,9,12];
for(let t=0;t<120;t++){
 const D=Array.from({length:2+pick(3)},()=>Q[pick(Q.length)]);
 const N=D.map(x=>pick(x+1)),E=[];
 for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)if(pick(2)){
  const V=Q.filter(x=>D[i]%x===0&&D[j]%x===0);E.push([i,j,V[pick(V.length)]]);
 }
 if(gaugeFormula(D,N,E)!==gaugeExhaustive(D,N,E))throw Error(JSON.stringify([D,N,E]));
}
if(gaugeFormula([2,4],[1,4],[[0,1,2]])!==2)throw Error("unequal-precision control");
console.log("120 mixed-order frames and the one-sided example passed");
```
