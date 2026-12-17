# Prime 11: exact top-mark surcharge for spare removal

At the 89-root optimum of the fully split first-wild determinant problem, the top mark g=Σu m_u is nonzero, and a spare root in normalized residue zero is unavoidable. When zero stays fixed, keeping the *value* of g (not just its nonvanishing) costs one additional packet edit on **both** minimum orbits. At a prescribed target of ten packets the two orbits behave differently.

| Starting orbit representative | Start g | Nearest no spare | Nearest no spare with same g | At W=10, free g / same g |
|---|---:|---:|---:|---:|
| U={1,2,3,4,5,6,9}, doubled at 9 | 6 | 3 | 4 | 4 / 4 |
| U={2,4,5,6,7,8,9,10}, all single | 7 | 2 | 3 | 2 / 4 |

The [minimum census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0802cd372ce2f7a92ed0cedbbbaf528c7e8209ec/sources/project11-split-wild-collision-two-digit-criterion-eleven-thirteen.md) has exactly 20 passing labeled inventories at eight packets. Each dilation orbit has size ten because g≠0 scales by the multiplier, hence has trivial stabilizer. The two displayed profiles are distinct and exhaust the minimum. Dilation preserves the edit metric and equality of top marks, so one representative each suffices.

## Certificates and exclusion

An edit inserts or deletes one packet of 11 roots at a named nonzero normalized residue. A shell of distance k is the disjoint positive and negative parts of the population difference, totaling k. No solution below eight packets can occur by the minimum census, so in distance k only numbers of deletions a≤floor(k/2) matter. Test each shell by the [exact finite-log equations](https://github.com/eliottcassidy2000/absolute-shtuka/blob/acca50f8943be88d454c1869c688e7e2beb38031/sources/project11-split-wild-finite-log-hole-flow.md): all holes must have zero charge, and g must be nonzero (or equal its initial value in the stricter search). With full support, the j=1,…,10 displacement matrix has full Vandermonde rank, so there is no hole test. The named-pair lift makes every accepted inventory realizable at every cluster depth.

For the doubled representative, adding at 2,8,10 attains cost 3 (budget 11, g=4); adding at 1,3,8,10 attains cost 4 with g=6 (budget 12). At budget ten, instead delete at 3 and add at 7,8,10 to retain g. For the all-single representative, add at 1,5 to attain cost 2 (budget ten, g=2). Add at 1,3,7 to attain cost 3 with g=7 (budget 11); to retain g at budget ten delete at 5 and add twice at 1 and once at 3.

This is a top-mark surcharge on repair, not a digit sparsity or extension-degree bound. Compare the [prime-23 fixed-mark edit cost](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d14259fadefbc881f17a100540b15bf2b2d3fbe4/sources/project11-prime23-packet-edits-with-top-mark-fixed.md) and the [independent extension-degree budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/79699c8aaf5e868deb7e80c07be8ebff920d089c/sources/project11-binomial-frobenius-noisy-extension-degree-budget.md). The latter keeps a different mark, the largest allowed probe degree, so its cost is not predicted by the edit counts. Neither computes the terminal Witt witness.

## Exact replay

```js
function search(base,target){
const p=11,n=p-1,M=x=>(x%p+p)%p,I=[0],L=Array(p).fill(0), V=base.slice();
for(let i=1;i<p;i++){let k=1;while(i*k%p!==1)k++;I[i]=k;}
for(let x=1;x<p;x++){let z=1;for(let j=1;j<p;j++){z=z*x%p;L[x]=M(L[x]+z*I[j]);}}
const Q=Array.from({length:p},(_,c)=>Array.from({length:p},(_,u)=>c?c*L[u*I[c]%p]%p:0));
const top=v=>M(v.reduce((z,m,u)=>z+m*u,0)),g0=top(base);
let best=0,same=0, table=[],ex={};
for(let k=1;k<=8;k++){
 let row=[0,0],budgets={};
 for(let a=0;a<=Math.floor(k/2);a++){
  const b=k-a;if(target!==undefined&&8+b-a!==target) continue;
  function test(){
   const g=top(V);if(!g)return;
   for(let c=1;c<p;c++)if(!V[c]&&M(V.reduce((z,m,u)=>z+m*Q[c][u],0)))return;
   const hold=Number(g===g0), label=[a,b].join(), W=8+b-a;
   for(let i=0;i<=hold;i++){
    row[i]++;(budgets[W]??=[0,0])[i]++;
    if(!ex[k+','+i])ex[k+','+i]={g,W,changes:V.flatMap((m,u)=>m===base[u]?[]:[[u,m-base[u]]])};
   }
  }
  function put(u,j){if(!j){test();return;}for(let i=u;i<=n;i++)if(V[i]>=base[i]){V[i]++;put(i,j-1);V[i]--;}}
  function take(u,j){if(!j){put(1,b);return;}for(let i=u;i<=n;i++)if(V[i]){V[i]--;take(i,j-1);V[i]++;}}
  take(1,a);
 }
 table.push({k,row,budgets});
 if(!best&&row[0])best=k;if(!same&&row[1])same=k;
 if(best&&same)break;
}
return {g0,best,same,table,ex};
}
const cases=[[0,1,1,1,1,1,1,0,0,2,0],[0,0,1,0,1,1,1,1,1,1,1]];

const r=cases.map(x=>[search(x),search(x,10)]);
if(JSON.stringify(r.map(y=>y.flatMap(x=>[x.best,x.same])))!=="[[3,4,4,4],[2,3,2,4]]")throw Error("distances");
if(JSON.stringify(r.map(y=>y.map(x=>x.table.map(z=>z.row))))!=="[[[[0,0],[0,0],[4,0],[36,4]],[[0,0],[0,0],[0,0],[10,1]]],[[[0,0],[4,0],[20,1]],[[0,0],[4,0],[0,0],[21,2]]]]")throw Error("counts");
console.log(r);
```
