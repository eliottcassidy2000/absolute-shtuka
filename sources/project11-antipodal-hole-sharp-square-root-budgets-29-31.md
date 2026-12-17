# Two consecutive squares in the antipodal-hole root census

Extend the [paired-hole primitive chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5c5d460cdb1ee8954ffb3748668171dd4f95d262/sources/project11-antipodal-hole-pair-sum-packet-census.md) past its previous stopping point. Keep a nonempty hole set closed under u↦−u in the fixed chart. The exact fully split root minima are:

| Prime | Spare allowed, packets/roots | No spare, packets/roots |
|---|---|---|
| 29 | 27 / 784 = 28² | 29 / 841 = 29² |
| 31 | 29 / 900 = 30² | 31 / 961 = 31² |

These are minima at the first wild cutoff for every cluster depth, by the [two-digit lifting criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0802cd372ce2f7a92ed0cedbbbaf528c7e8209ec/sources/project11-split-wild-collision-two-digit-criterion-eleven-thirteen.md). The square arithmetic is p(p−2)+1=(p−1)² and p·p=p². It is not a theorem about unrestricted hole sets or all primes.

With one packet at every nonhole, use holes ±1 and one extra packet at 15 for p=29, or at 17 for p=31. For the no-spare minima use holes ±1, ±2 and extras (26,22,10,13,15) at 29, or (25,10,21,11,13) at 31. At the no-spare minima there are 56 labeled inventories at 29 and 30 at 31; all have two opposite hole pairs. At the spare-allowed minimum at 31 there are 30 inventories with one pair and 30 with three. At 29 there are 56, all with one pair.

The replay is the prior pair-sum interpolation with two changes: it handles one representative of each dilation orbit of the holes, then weights by the hole-orbit size; and it extends the budget through p. At this budget the residue-to-positive-integer lifting of each pair sum is still unique when d>0: there are more than half of n=(p−1)/2 occupied pairs in that chart, so no one pair can consume p packets. When d≤0 every pair total is divisible by p; the standard confluent lower bound |U|≥(p−1)/2 guarantees more than one occupied pair, ruling it out at budget p. The signed splitting step still reads the full finite-log charges, not only pair sums. Keeping hole orbit representatives is analogous to the [marked phase count at fixed rotation](https://github.com/eliottcassidy2000/math/blob/6269caf335ecdf4a33e344b4e8b5e81314f2bc9a/research/mondrian-valuation-deletion-adjacency-all-primes-and-depths.md); the [same-frame digit sparsity result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6fcb94bc6fd083252159960de9922c066a950a08/sources/project11-minimum-23-wild-packet-second-digit-sparsity.md) measures a different cost.

```js
console.log((()=>{
function run(p,cap){
const n=(p-1)/2,M=x=>((x%p)+p)%p, inv=Array(p).fill(0),ell=Array(p).fill(0), ans={};let witness={};
for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(a*b%p===1){inv[a]=b;break}
for(let a=1;a<p;a++){let x=1;for(let j=1;j<p;j++){x=x*a%p;ell[a]=M(ell[a]+x*inv[j]);}}
const seen=new Set();
for(let mask=1;mask<2**n;mask++){let H=[], A=[];for(let a=1;a<=n;a++)(mask>>(a-1)&1?H:A).push(a);
if(seen.has(mask))continue;const orb=new Set();for(let t=1;t<=n;t++){let bits=0;for(const u of H){const z=t*u%p;bits|=1<<(Math.min(z,p-z)-1);}orb.add(bits);seen.add(bits);}const mult=orb.size;
let s=2*A.length,d=n-2*H.length;if(s>cap||d<=0)continue;
let B=A.map(a=>{let z=a*a%p,b=1,w=0;for(let c of H){w=M(w*(z-c*c)+b);b=M(b*(z-c*c));}let out=[],x=1,y=0;for(let j=0;j<d;j++){out.push(M(2*(b*b*x+2*z*(2*b*w*x+b*b*y))));y=M(y*z+x);x=M(x*z);}return out;});
let rows=B.map((r,i)=>[...r,...A.map((_,j)=>+(i===j))]);let ids=A.map((_,i)=>i);
for(let j=0;j<d;j++){let i=rows.findIndex((r,i)=>i>=j&&r[j]);if(i<0)throw Error("rank");[rows[i],rows[j]]=[rows[j],rows[i]];[ids[i],ids[j]]=[ids[j],ids[i]];rows[j]=rows[j].map(v=>M(v*inv[rows[j][j]]));for(let k=0;k<rows.length;k++)if(k!==j){let t=rows[k][j];if(t)rows[k]=rows[k].map((v,l)=>M(v-t*rows[j][l]));}}
let ext=B.map(r=>Array.from({length:d},(_,i)=>M(r.reduce((a,v,j)=>a+v*rows[j][d+ids[i]],0))));
let vals=[], S=[], counts=[], holes=H.flatMap(x=>[x,p-x]);let weights=holes.map(c=>A.flatMap(a=>[M(c*ell[M(a*inv[c])]),M(c*ell[M(-a*inv[c])])]));
function splits(i,W,g){if(i===A.length){if(!M(g))return;let w=weights.map(r=>M(r.reduce((a,v,j)=>a+v*counts[j],0)));if(!w.every(x=>x===w[0]))return;let key=W+"/"+H.length;let v=ans[key]??=[0,0];v[0]+=mult;if(!w[0])v[1]+=mult;if(!witness[key]||(!w[0]&&witness[key].lambda)){const extras=A.flatMap((a,i)=>[...Array(counts[2*i]-1).fill(a),...Array(counts[2*i+1]-1).fill(p-a)]);witness[key]={H:[...H],extras,lambda:w[0],g:M(g)};}return;}
for(let c=1;c<S[i];c++){counts[2*i]=c;counts[2*i+1]=S[i]-c;splits(i+1,W,g+A[i]*(2*c-S[i]));}}
function choose(i,used){if(i===d){let W=0;for(let j=0;j<A.length;j++){S[j]=M(ext[j].reduce((a,v,l)=>a+v*vals[l],0));if(S[j]<2)return;W+=S[j];if(W>cap)return;}splits(0,W,0);return;}
for(let v=2;v<=cap-used-2*(A.length-i-1);v++){vals[i]=v;choose(i+1,used+v);}}
choose(0,0);
}
return {p,cap,ans,witness};}

const r=[run(29,29),run(31,31)];
const actual=r.map(t=>Object.entries(t.ans).sort().map(([k,v])=>k+":"+v.join("," )).join(";"));
if(actual.join("|")!=="27/1:56,0;28/1:280,0;28/2:84,0;29/1:1204,0;29/2:280,56|29/1:30,0;29/3:30,0;30/1:270,0;31/1:1710,0;31/2:360,30")throw Error(actual);
return r;
})());
```
