# Keeping the hidden top mark costs one more packet edit at p=23

Start at the 415-root optimum with holes {2,11,20,21,22}, residue 8 doubled, and top mark g=1. Keep the normalized origin and g fixed. The exact distance to a no-spare inventory is **six packet edits**, all additions, with **four** such nearest inventories at budget 24. In [the census with g allowed to move](https://github.com/eliottcassidy2000/absolute-shtuka/blob/08d82f99b87a2cfee12bf5716a70e3040db439c4/sources/project11-prime23-packet-edit-distance-from-minimum.md) it was five edits at budget 21, and three six-edit neighbors reached budget 20. None of those budget-20 neighbors keeps g. This is a constraint on exact hidden scalar, not merely on preserving a nonzero scalar class; neither root height nor the terminal witness is priced here.

## Exact test

A net edit word is composed of disjoint deletion and addition multisets. The deletions never exceed the original occupation. Since g=Σu·m_u mod 23, at each partial edit word with one addition left its label is forced to be 1 minus the current weighted population sum. If it is zero, repeats a deleted site, or precedes the previous addition, reject that word. This keeps precisely the g=1 targets, without relying on dilation to reset the mark *after* the edits.

At each surviving inventory solve the same finite-log hole-charge equations used in the unmarked census. A common nonzero charge needs a spare; a zero charge does not. Full support has no hole constraint. The direct replay also solves moment equations: for s≤21 occupied residues solve moment rows 2,…,s+1 for the displacement sums, then verify all 22 rows (using the common charge in row 1). For s=22 use rows 1,…,22 directly; coefficients are scaled Vandermonde entries.

For a nearest witness add three packets at 2, and one each at 20, 21, 22. The mark increase is 3·2+20+21+22=69≡0. The only remaining hole, at 11, has charge zero. The replay tests all disjoint shells of radius at most six with positive net budget. The source's global census excludes budgets below 18 and says every budget-18 pass needs a spare, so those shells cannot beat the answer. The only no-spare row is (0 deletions, 6 additions), with four hits. Keeping g is natural here because in the [dilation-orbit charge observer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2a75d17dce59feb18e03a46ccc0289a8e7238efe/sources/project11-physical-23-minimum-named-charge-code.md) the mark itself names the minimum inventory; it is not a freely quotiented label.

## Exact replay

```js
function shells(){
const p=23,n=p-1, M=x=>(x%p+p)%p,inv=[0],ell=Array(p).fill(0);
for(let i=1;i<p;i++){let z=1;while(i*z%p!==1)z++;inv[i]=z;}
for(let x=1;x<p;x++){let u=1;for(let j=1;j<p;j++){u=u*x%p;ell[x]=M(ell[x]+u*inv[j]);}}
const Q=Array.from({length:p},(_,c)=>Array.from({length:p},(_,u)=>c?c*ell[u*inv[c]%p]%p:0));
const orig=Array(p).fill(1);for(const h of [0,2,11,20,21,22])orig[h]=0;orig[8]=2;
const V=orig.slice(), stat={},wit={};
function scan(a,b){
  const label=a+','+b;stat[label]=[0,0,0];
  function test(){
    let g=0;for(let u=1;u<p;u++)g+=V[u]*u;if(g%p!==1)return;
    let l=-1;
    for(let c=1;c<p;c++)if(!V[c]){
      let h=0;for(let u=1;u<p;u++)h+=V[u]*Q[c][u];
      h%=p;if(l<0)l=h;else if(l!==h)return;
    }
    // Independent direct moment check on every accepted inventory.
    const U=V.flatMap((v,u)=>v?[u]:[]),d=U.length,k0=d===22?1:2;if(d===22)l=0;
    const pow=(u,j)=>{let z=1;for(let k=0;k<j;k++)z=z*u%p;return z};
    const pop=j=>V.reduce((s,v,u)=>s+v*pow(u,j),0);
    const A=Array.from({length:d},(_,k)=>U.map(u=>(k+k0)*pow(u,k+k0-1)%p).concat(M(-pop(k+k0))));
    for(let j=0;j<d;j++){
      const q=A.findIndex((r,i)=>i>=j&&r[j]);if(q<0)throw Error('rank');
      [A[j],A[q]]=[A[q],A[j]];A[j]=A[j].map(v=>v*inv[A[j][j]]%p);
      for(let i=0;i<d;i++)if(i!==j&&A[i][j]){
        const z=A[i][j];A[i]=A[i].map((v,k)=>M(v-z*A[j][k]));
      }
    }
    for(let j=1;j<=p-1;j++)
      if(M(pop(j)+U.reduce((s,u,i)=>s+j*pow(u,j-1)*A[i][d],0)-(j===1?l:0)))throw Error('moment');
    ++stat[label][0];if(!l)++stat[label][1];
    if(M(g)===1)++stat[label][2];
    if(l)return; const type='noSpare';
    if(!wit[label+type])wit[label+type]={lambda:l,g:M(g),changes:V.flatMap((v,u)=>v===orig[u]?[]:[[u,v-orig[u]]])};
  }
  function put(start,count){
    if(!count){test();return} if(count===1){const u=M(1-V.reduce((v,k,x)=>v+k*x,0)); if(u>=start&&V[u]>=orig[u]){V[u]++;test();V[u]--;}return;}
    for(let u=start;u<=n;u++)if(V[u]>=orig[u]){V[u]++;put(u,count-1);V[u]--;}
  }
  function take(start,count){
    if(!count){put(1,b);return}
    for(let u=start;u<=n;u++)if(V[u]>0){V[u]--;take(u,count-1);V[u]++;}
  }
  take(1,a);
}
for(const [a,b] of [[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4]])scan(a,b);
return {stat,wit};
}

const r=shells();
const yes=Object.fromEntries(Object.entries(r.stat).filter(([k,[a,b]])=>b).map(([k,[a,b]])=>[k,b]));
if(JSON.stringify(yes)!=='{"0,6":4}') throw Error("unexpected optimum");
console.log(r);
```

## The first no-spare budget 20 costs ten edits with the mark fixed

The [global two-chart census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b847f9fb5db2b79f101df31326e857393adf3375/sources/project11-fully-split-wild-determinant-minimum-at-twenty-three.md) finds exactly 44 no-spare inventories there. Dilation acts freely on nonzero g and rotates its 22 possible values, so exactly two have g=1. The tables below give their disjoint edits from the named optimum. Direct substitution in the hole-charge test checks both have every charge zero and both have weighted population g=1. These two witnesses plus the global count exhaust the marked budget, with no local truncation assumption.
 
| Deletions | Additions | Distance |
|---|---|---:|
| 3,5,6,8,12,14 | 1,1,2,7,20,20,21,22 | 14 |
| 4,5,6,8 | 2,11,16,20,21,22 | 10 |

Notice that the two edit routes at the same final budget have sharply different prices: retaining the top mark raises the first no-spare budget's distance from 6 to 10, but raises the unconstrained budget optimum only from 5 to 6.

## Reading the four nearest repairs with the mark held fixed

The four solutions above cannot be distinguished by g: it is 1 for all of them. Of the 22 named charge sites, 19 each distinguish all four. For example at sites 2,3,4 the columns in replay order are (6,19,12,0), (12,8,1,0), (22,8,11,0). Hence one clean read, or three distinct reads with one wrong report, are sharp. To rule out two adaptive noisy reads, keep any two candidates: if necessary, report the first as one candidate and the second as the other, leaving both with at most one error. This reads the four residue inventories only, not the higher lifts.
