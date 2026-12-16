# Exact feedback budget for faulty paired Ferrers reads

The [Ferrers reserve construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/03d94859d0ad4f32e9f67a1078bb10d6a328f0c8/sources/ferrers-marked-integral-carry-exact-erasure-support.md) gives one monomial at a fixed exponent for each missing-prime set F of size at most two. Its coefficient c_F is the product of the primes not in F. Here is a noisy read model on the same physical menu.

An unknown residue z modulo the product of m marked primes is zero at every prime or is 1 at exactly one named prime and zero elsewhere. A query reports c_F z modulo that product. It reads the labels in F: normalize a reply as zero, a named endpoint, or invalid. Each monomial may be read once and up to e entire reports can be wrong. A pair is one received symbol, not two independently corruptible bits. The task is to identify the marked prime or decide there is none.

**For e≥1 and m≥2e+1, the exact feedback budget is**
```
ceil(m(e+1)/2) + e.
```
**The fixed budget is** ceil(m(2e+1)/2) when m≥2e+2, and me+m at m=2e+1. At five prime labels the adaptive and fixed budgets are **6 versus 8** for one wrong report, and **10 versus 15** for two. Even if the requested task is only zero versus nonzero, the same lower bounds apply. For m≤2e no policy works: even all distinct queries give at most m distinctions between zero and one label. The no-error budget is ceil(m/2).

## Exact lower bound with feedback

Follow the all-zero transcript. It cannot end until each label has been read at least e+1 times: otherwise that label could be the hidden mark and all its queried reports could be among the e faults. Let t be the step at which the last label v reaches e+1 touches. There have been at least ceil(m(e+1)/2) queries by t, since each touches at most two labels.

Now branch **at** step t by replying v instead of zero, and thereafter answer exactly as v would. This branch is possible for hidden v, using e false negatives on its previous e touches. It is also possible for hidden zero as long as there have been at most e positive replies, including the one at t. Therefore the branch cannot stop before querying v **e more times** after t. This proves the bound even for just zero versus nonzero; no assumption about the new branch's query order is needed.

## Attainment with feedback

First read a balanced simple edge bank of size ceil(m(e+1)/2), of minimum degree e+1, using the [balanced family lemma](https://github.com/eliottcassidy2000/absolute-shtuka/blob/03d94859d0ad4f32e9f67a1078bb10d6a328f0c8/sources/ferrers-marked-integral-carry-exact-erasure-support.md). Two different nonzero labels differ on the union of their incident queries, at least 2(e+1)−1=2e+1 positions. A shared pair counts once but reports two different named endpoints in the two worlds. Thus at most one nonzero label v is compatible with e faults. If zero and v both remain, with degree d_v, there are at least d_v discrepancies between those worlds already. Their combined remaining lie budgets are at most 2e−d_v. Read v on **2e+1−d_v** previously unused queries, at most e. They exist because there are m possible distinct queries touching v, including its singleton. The two worlds cannot both survive.

## Fixed banks

The same incidence argument gives minimum degree at least 2e+1, since zero and any label must have distance at least 2e+1. That condition is also sufficient: two labels differ on the union of incidences. Balanced pairs attain the degree-sum lower bound whenever 2e+1≤m−1. At m=2e+1, each label needs all its possible touches, forcing every pair and singleton.

The adaptive saving uses the identity of the reported endpoint. Replacing it by an unlabeled OR bit changes the code and can remove that saving. Nor does this model identify an absolute shtuka or transfer the budget to Collatz tables without realizing the whole query interface.

## Independent finite minimax replay

The state keeps the unused monomials and the discrepancy count of each hypothesis. It tries every named report and one representative invalid report. The recursion also eliminates a state if two live hypotheses' remaining discrepancy budgets can still hide all possible future differences between them.

```js
function exact(n,e,depth){
 const Q=[];for(let i=1;i<=n;i++){Q.push([i]);for(let j=1;j<i;j++)Q.push([j,i]);}
 const M=new Map(),END=(1<<Q.length)-1;
 function win(mask,z,t){
  const live=z.map((k,i)=>k<=e?i:-1).filter(i=>i!==-1);
  if(live.length<=1)return true;if(!t)return false;
  const key=mask+','+t+','+z.join('');if(M.has(key))return M.get(key);
  const qleft=END^mask;
  for(let i=0;i<live.length;i++)for(let j=0;j<i;j++){
   const [a,b]=[live[i],live[j]];let c=0;
   for(let u=qleft;u;u&=u-1){const k=31-Math.clz32(u&-u);if(Q[k].includes(a)||Q[k].includes(b))c++;}
   if(Math.min(t,c)<=2*e-z[a]-z[b]){M.set(key,false);return false;}
  }
  const cand=[];for(let u=qleft;u;u&=u-1){const k=31-Math.clz32(u&-u),q=Q[k];const score=q.reduce((s,j)=>s+(z[j]<=e?e+1-z[j]:0),0);cand.push([k,score]);}
  cand.sort((a,b)=>b[1]-a[1]);
  for(const [k] of cand){
    const q=Q[k], mask2=mask|(1<<k), answers=[0,...q,-1];
    const tests=answers.map(ans=>z.map((c,i)=>Math.min(e+1,c+(ans===(q.includes(i)?i:0)?0:1)))).sort((x,y)=>y.filter(t=>t<=e).length-x.filter(t=>t<=e).length);
    if(tests.every(x=>win(mask2,x,t-1))){M.set(key,true);return true;}
  }
  M.set(key,false);return false;
 }
 const yes=win(0,Array(n+1).fill(0),depth);return {yes,states:M.size};
}
for(const [m,e,U] of [[3,1,4],[4,1,5],[5,1,6],[5,2,10],[6,2,11]]){if(!exact(m,e,U).yes)throw Error('upper');if(m<=5&&exact(m,e,U-1).yes)throw Error('lower');}
```
