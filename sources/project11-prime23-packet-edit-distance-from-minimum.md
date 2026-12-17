# Prime 23: the exact packet-edit distance out of the 415-root orbit

The [prime-23 census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b847f9fb5db2b79f101df31326e857393adf3375/sources/project11-fully-split-wild-determinant-minimum-at-twenty-three.md) gives one dilation orbit of 18-packet inventories with a spare root, none at 19, and both spare and no-spare witnesses at 20. This note computes the **shortest inventory surgery from any 18-packet optimum** with the normalized origin fixed:
- The first larger passing inventory is three additions away. There are exactly three addition-only choices at distance three, all at 21 packets and all still needing a spare.
- The closest no-spare inventory is **five edits** away: one deletion and four additions, at budget 21. There are exactly five such neighbors of each optimum.
- Staying at the first globally available no-spare budget, 20, costs **six edits**, two deletions and four additions. Exactly 16 passing neighbors first appear at that distance, and precisely three of them avoid a spare. In particular, the 19 gap cannot be jumped by two additions, or by a single compensating deletion and three additions.

One edit adds or removes one packet of p roots at a single *named nonzero normalized residue*. This is not a cost in actual root motion, total height, or modifications to second digits. Spare roots are not packet slots. All statements use the same first-wild, fully split comparison; the previously proved named-pair lift applies at every cluster depth.

## Local census, with the top mark retained

At the minimum fix H={2,11,20,21,22} and make residue 8 doubled, all other occupied sites single. Its top mark is g=1 and charge λ=7. Since dilation preserves the named L1 edit count and the zero/nonzero status of λ, this one representative handles all 22 optima.

Let a be the number of removed packets and b the added packets. For each target these are read from the negative and positive parts of its difference from the start; the parts are disjoint. The exact distance is a+b and target budget 18+b−a. Enumerate removals without letting any population go negative, then enumerate additions outside the removed sites. Use nondecreasing residue labels separately for removals and additions to count each target once. At each leaf test g=Σu m_u≠0 and compare the exact finite-log charges from the [hole-flow formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/acca50f8943be88d454c1869c688e7e2beb38031/sources/project11-split-wild-finite-log-hole-flow.md). Equal zero charges are the no-spare case. Independently solve the higher moment equations on the occupied sites at each accepted leaf, replay all moments, and check that the correction in the first is exactly the negative of the common charge. Full support cannot pass in these shells: the only full-support candidate has exactly one packet per nonzero residue and g=0.

| removals, additions | packet budget | passes | no spare | preserves g=1 |
|---|---:|---:|---:|---:|
|0,0|18|1|0|1|
|0,1|19|0|0|0|
|0,2|20|0|0|0|
|0,3|21|3|0|0|
|0,4|22|24|0|1|
|1,1|18|0|0|0|
|1,2|19|0|0|0|
|1,3|20|0|0|0|
|1,4|21|36|5|3|
|1,5|22|397|19|16|
|2,2|18|0|0|0|
|2,3|19|0|0|0|
|2,4|20|16|3|0|

The listed shells cover everything needed for the three sharp distances: lower budgets cannot pass by the global minimum; at budget 20 all smaller even distances are listed; and every possible larger budget within distance four already appears in the table. The resulting distinction is between changing *where zero is marked* and editing the populations with zero fixed. In the [reanchored optimum](https://github.com/eliottcassidy2000/math/blob/c67a06f2779723d6752cd580b5dffabe2154b265/research/littlewood-wild-packet-origin-budget-spectrum.md), all choices below 23 still need the spare; the five-edit witness already removes its need at 21. This says neither that changes of origin cost packet edits nor that the direct fixed-origin edit distances persist if reanchoring is free.

For a 21-packet no-spare witness subtract one at 1 and add one each at 2,11,19,21 (top mark 7). For a 20-packet no-spare witness subtract one at each of 3 and 14 and add one each at 11,20,21,22 (top mark 12). A distinct [fixed-prefix construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4787d3c1c3c8be6dca46832501df6cf51634dc60/sources/project11-arbitrary-frobenius-types-fixed-split-prefix-padding.md) drops a final moment to restore split padding at the same degree; the present calculation instead keeps the tests and pays for changing integer populations. Neither result controls the terminal weighted auxiliary-polynomial witness.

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
    let g=0;for(let u=1;u<p;u++)g+=V[u]*u;if(g%p===0)return;
    let l=-1;
    for(let c=1;c<p;c++)if(!V[c]){
      let h=0;for(let u=1;u<p;u++)h+=V[u]*Q[c][u];
      h%=p;if(l<0)l=h;else if(l!==h)return;
    }
    // Independent direct moment check on every accepted inventory.
    const U=V.flatMap((v,u)=>v?[u]:[]),d=U.length;
    const pow=(u,j)=>{let z=1;for(let k=0;k<j;k++)z=z*u%p;return z};
    const pop=j=>V.reduce((s,v,u)=>s+v*pow(u,j),0);
    const A=Array.from({length:d},(_,k)=>U.map(u=>(k+2)*pow(u,k+1)%p).concat(M(-pop(k+2))));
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
    const type=l?'spare':'noSpare';
    if(!wit[label+type])wit[label+type]={lambda:l,g:M(g),changes:V.flatMap((v,u)=>v===orig[u]?[]:[[u,v-orig[u]]])};
  }
  function put(start,count){
    if(!count){test();return}
    for(let u=start;u<=n;u++)if(V[u]>=orig[u]){V[u]++;put(u,count-1);V[u]--;}
  }
  function take(start,count){
    if(!count){put(1,b);return}
    for(let u=start;u<=n;u++)if(V[u]>0){V[u]--;take(u,count-1);V[u]++;}
  }
  take(1,a);
}
for(let a=0;a<=2;a++)for(let b=0;b<=6-a;b++)if(b>=a&&b-a<=4)scan(a,b);
return {stat,wit};
}
const out=shells();
const expected={"0,0":[1,0,1],"0,1":[0,0,0],"0,2":[0,0,0],"0,3":[3,0,0],"0,4":[24,0,1],"1,1":[0,0,0],"1,2":[0,0,0],"1,3":[0,0,0],"1,4":[36,5,3],"1,5":[397,19,16],"2,2":[0,0,0],"2,3":[0,0,0],"2,4":[16,3,0]};
for(const [k,v] of Object.entries(expected)) if(String(out.stat[k])!==String(v)) throw Error('shell '+k);
console.log(JSON.stringify(out,null,2));
```
