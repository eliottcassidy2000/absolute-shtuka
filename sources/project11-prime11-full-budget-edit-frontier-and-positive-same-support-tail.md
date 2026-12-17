# Prime 11: the complete no-spare edit frontier and a retained-support tail

Continue the [fixed-top-mark repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c6f8849fcfa7cae8e432745433f45aae2599aa99/sources/project11-prime11-top-mark-preserving-packet-edits.md) at the two 89-root split first-wild minimum inventories. Keep zero fixed, and count one unit of population at a named nonzero residue as one packet edit. The doubled inventory has holes {7,8,10} and g=6; the all-single inventory has holes {1,3} and g=7, in the source's representatives.

## Exact target-budget distances

| Target number of packets | Doubled, free g / fixed g | All-single, free g / fixed g |
|---|---|---|
| below 10 | impossible | impossible |
| 10 | 4 / 4 | 2 / 4 |
| 11 | 3 / 5 | 3 / 3 |
| W≥12 | W−8 / W−8 | W−8 / W−8 |

Here free g still means nonzero. The new bump is at W=11 for the doubled inventory: fixing the mark costs **two** extra edits at that budget, even though it costs only one when the budget can vary. At that target, free g fills 7,8,10 in three edits. One marked five-edit repair deletes a packet at 9, adds three at 7 and one at 10. There are three marked five-edit repairs at that budget.

For the low bounds enumerate all compositions of W on ten sites, using the [finite-log charge criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/acca50f8943be88d454c1869c688e7e2beb38031/sources/project11-split-wild-finite-log-hole-flow.md) and the known root minimum to skip W<8. For the tail fill every hole once. This costs 3 at the doubled representative, 2 at the all-single. At W≥12 there is at least one extra slot. The desired sum for the remaining slots is 8 in the doubled case and 7 in the all-single case, modulo 11. One slot realizes that sum directly, and two or more nonzero slots realize any fixed field sum (choose the last two away from zero). The support is full so the hole condition is vacuous. The lower bound W−8 is just the net population change.

## Positive repairs that keep every hole

If **deletions and filling holes are both forbidden** but one may increase existing populations, and g must be kept, the absolute first target is **17** packets for the doubled inventory and **13** for the all-single inventory. The complete sets in this original-support chart are:
- Doubled: budgets **17 and every W≥20**.
- All-single: budgets **13,14 and every W≥16**.

To compute these unbounded tails, retain (total count modulo 11, top mark, charge at each surviving hole). Each added packet at an occupied site is one fixed vector in this finite group. Breadth-first search gives the least exact budget in each residue mod 11. Every reachable witness extends at the *same* residue by adding eleven packets to an occupied site, preserving all charge tests and the mark. Thus for a residue class it suffices and is necessary to be at or above its listed minimum. The replay also gives the least budgets for any allowed subset of holes filled first, with the remaining holes still required at zero charge. This is a support-constrained sum of named slot changes, not a nearest-point calculation in a lattice that allows negative edits.

The [p23 edit result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d14259fadefbc881f17a100540b15bf2b2d3fbe4/sources/project11-prime23-packet-edits-with-top-mark-fixed.md) motivates keeping the mark and target budget separately. The [exact CRT phase frontier](https://github.com/eliottcassidy2000/math/blob/6269caf335ecdf4a33e344b4e8b5e81314f2bc9a/research/mondrian-valuation-deletion-adjacency-all-primes-and-depths.md) motivates the per-residue tail. The [third-digit sparsity census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6fcb94bc6fd083252159960de9922c066a950a08/sources/project11-minimum-23-wild-packet-second-digit-sparsity.md) distinguishes packet budget from individual digit motion. None supplies the terminal Witt witness.

```js
console.log((()=>{
const p=11,n=p-1,mod=x=>((x%p)+p)%p;
const bases=[[0,1,1,1,1,1,1,0,0,2,0],[0,0,1,0,1,1,1,1,1,1,1]];
const inv=[0], L=[0];
for(let i=1;i<p;i++){
 let k=1;while(i*k%p!==1)k++;inv[i]=k;
 let r=1;L[i]=0;
 for(let j=1;j<p;j++){r=r*i%p;let a=1;while(j*a%p!==1)a++;L[i]=mod(L[i]+r*a);}
}
const Q=Array.from({length:p},(_,c)=>Array.from({length:p},(_,u)=>c?mod(c*L[mod(u*inv[c])]):0));
const dot=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i],0)),u=Array.from({length:p},(_,i)=>i);
const baseG=bases.map(b=>dot(b,u));
function solve(W){
 const v=Array(p).fill(0),best=bases.map(()=>[Infinity,Infinity]),num=bases.map(()=>[0,0]),ex=bases.map(()=>[null,null]);let pass=0;
 function rec(k,left){
  if(k===n){v[k]=left;const g=dot(v,u);if(!g||u.some(i=>i>0&&!v[i]&&dot(v,Q[i])))return;pass++;
   for(let j=0;j<bases.length;j++){const cost=v.reduce((s,x,i)=>s+Math.abs(x-bases[j][i]),0);
    for(let t=0;t<=Number(g===baseG[j]);t++){
     if(cost<best[j][t]){best[j][t]=cost;num[j][t]=0;ex[j][t]=v.flatMap((x,i)=>x===bases[j][i]?[]:[[i,x-bases[j][i]]]);}
     if(cost===best[j][t])num[j][t]++;
    }
   }return;
  }
  for(let a=0;a<=left;a++){v[k]=a;rec(k+1,left-a);}
 }
 rec(1,W);return {W,best,num,ex,pass};
}
const low=[8,9,10,11,12].map(solve);if(JSON.stringify(low.map(r=>r.best))!=='[[[null,null],[null,null]],[[null,null],[null,null]],[[4,4],[2,4]],[[3,5],[3,3]],[[4,4],[4,4]]]')throw Error('edit distances');
function tail(base){
 const H=u.filter(j=>j&&!base[j]);const ret=[];
 for(let mask=0;mask<(1<<H.length);mask++){
   const fill=H.filter((_,i)=>mask>>i&1), holes=H.filter((_,i)=>!(mask>>i&1)), dirs=[u,...holes.map(j=>Q[j])], start=base.slice();for(const j of fill)start[j]++;
   const W=8+fill.length, target=[mod(dot(base,u)-dot(start,u)),...holes.map(j=>mod(-dot(start,Q[j])))];
   const nums=dirs.length+1,N=p**nums, step=u.filter(j=>j&&start[j]).map(j=>[1,...dirs.map(r=>r[j])]);
   const id=z=>z.reduceRight((a,b)=>p*a+b,0);
   const dist=new Int16Array(N).fill(-1),queue=new Int32Array(N);dist[0]=0;
   let len=1;
   for(let q=0;q<len;q++){
      const x=queue[q], v=[];let k=x;
      for(let j=0;j<nums;j++){v.push(k%p);k=(k-v.at(-1))/p;}
      for(const d of step){
       let y=0;for(let j=nums-1;j>=0;j--)y=p*y+mod(v[j]+d[j]);
       if(dist[y]<0){dist[y]=dist[x]+1;queue[len++]=y;}
      }
   }
   const a=u.map((r)=>{const z=dist[id([mod(r-W),...target])];return z<0?null:z+W});
   ret.push({holes,filled:fill,leastByResidue:a,min:Math.min(...a.filter(v=>v!==null)),reachable:len})
 }
 return ret;
}
const z=bases.map(tail);
if(z[0][0].leastByResidue.join()!=="22,23,24,25,26,27,17,29,30,20,21"||z[1][0].leastByResidue.join()!=="22,23,13,14,26,16,17,18,19,20,21")throw Error('unchanged support');
return {low,z};
})());
```
