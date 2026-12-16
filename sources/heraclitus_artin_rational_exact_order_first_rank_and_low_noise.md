# Exact order in rational Frobenius: first rank, first multiplicity, and low-rank noise

The [rank-four noise formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/906ae718474ea8bb6ce5623e0c5a4f97b973c60b/sources/artin-rational-rank-four-nonsquarefree-distance-formula.md) allows order dividing m. With exact order m, there need not even be two factors in the tested rank. Here is a dimension and multiplicity classification for every m, and the complete noise profile at all ranks for the orders admitting an exact-order factor of rank at most four.

A rational local spectrum is a nonnegative sum of rational cyclotomic blocks V_d, which have dimension φ(d). Its exact order is the lcm of the block orders. For m>1 the least possible rank is
```
r0 = Σ_(p^e exactly dividing m) φ(p^e) − [v₂(m)=1 and m>2].
```
Let s be the number of distinct odd prime factors. At this very first rank the exact-order spectra are counted as follows:
```
odd m, or m=2:                 1
v₂(m)=1 with m>2:               2^s−1
v₂(m)≥2:                       2^s, plus 2^(s−1) if v₂(m)=2 and v₃(m)=1.
```
Thus sometimes a rank that admits exact order is not yet a rank at which any noise can cause ambiguity. If the displayed count exceeds one, the first rank admitting two factors is r0. Otherwise:
- for even m it is r0+1;
- for odd m>1 it is r0+(p_min−1), where p_min is the least prime factor.

## Classification by assigned full prime powers

From any feasible list of blocks, assign each full prime power p^e of m to one containing block. Costs multiply within a block. Distinct assigned factors of totient at least two cost at least the sum of their separate totients: AB≥A+B. For such factors equality is possible only when A=B=2, hence only by merging the full factors 4 and 3 as one V_12. With three or more assigned factors the inequality is strict. Every unassigned block adds a positive cost. Every extra prime power inside an assigned block increases cost, with one exception: a single factor two can be freely attached to an odd block because φ(2d)=φ(d) for d odd.

If v₂(m)=1 and there is an odd factor, assign just the odd full prime powers; the required factor two is supplied by attaching it freely. Each odd full block then chooses independently whether to carry two, and at least one must. Otherwise assign all full prime powers. The optimal blocks must be the separate full blocks, except for the optional 4-and-3 merge. Independent attachments of a single factor two to other odd blocks give the stated counts. The assignment argument also excludes additional optimal spectra that might look different under a choice of assignment: any unassigned block would increase the cost.

For even m, common order is preserved under padding with either V_1 or V_2, so a single extra unit guarantees two spectra. For odd m, the minimal spectrum is unique. Up to fewer than p_min−1 extra dimensions, the only possible modifications are trivial padding. To check this, any new nontrivial free block costs at least p_min−1, and attaching any extra odd prime factor to an assigned block costs at least that much. For two distinct odd full prime powers the merge surplus AB−A−B is at least p_min−1: when p_min=3 the smallest admissible distinct totients are 2 and 4, and when p_min≥5 any such A,B≥p_min−1 satisfy the inequality. A merge of more blocks costs no less. At p_min−1 extra dimensions one may pad with V_(p_min) instead of trivial blocks; both keep the order and differ.

## Exact-order distance where rank four can realize the order

Outside m∈{1,2,3,4,5,6,8,10,12}, no rank-four spectrum has exact order. The following table gives the first rank with a pair, the minimum distance there, and the first rank with distance one. Before the first pair there is nothing to confuse. Between the two displayed thresholds the distance stays at the given initial value; from the last threshold it is one at every rank by common trivial padding.

| m | First pair rank | Distance there | First distance-one rank |
|---|---:|---:|---:|
| 1 | none | — | none |
| 2 | 2 | 1 | 2 |
| 3 | 4 | 1 | 4 |
| 4 | 3 | 1 | 3 |
| 5 | 8 | 1 | 8 |
| 6 | 3 | 2 | 4 |
| 8 | 5 | 1 | 5 |
| 10 | 5 | 2 | 6 |
| 12 | 4 | 2 | 5 |

Thus at rank four and exact order twelve the distance is **two** rather than the order-dividing distance one; at orders five, eight and ten the rank-four exact-order spectrum is unique. Examples of the first distance-one pair: at m=10, V_1+V_2+V_5 versus 2V_2+V_10; at m=12, V_1+V_3+V_4 versus V_2+V_4+V_6.

The following independent replay enumerates only exact lcms and computes traces as Ramanujan sums. Every order in rank four divides lcm(1,2,3,4,5,6,8,10,12)=120, the lcm of the only blocks affordable at that rank. It checks the finite portions of all rows through their eventual distance-one witness.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const divis=n=>Array.from({length:n},(_,i)=>i+1).filter(i=>n%i===0);
const phi=n=>Array.from({length:n},(_,i)=>i+1).filter(i=>gcd(i,n)===1).length;
function mu(n){let y=1;for(let p=2;p<=n;p++)if(n%p===0){n/=p;y=-y;if(n%p===0)return 0;}return y;}
function solve(m,R){
 const D=divis(m), F=D.filter(d=>phi(d)<=R), rows=[];
 function go(k,ds,r,L){
   if(!r){
     if(L===m)rows.push(D.map(n=>ds.reduce((u,d)=>{const h=d/gcd(d,n);return u+mu(h)*phi(d)/phi(h);},0)));
     return;
   }
   for(let i=k;i<F.length;i++)if(phi(F[i])<=r)
     go(i,ds.concat(F[i]),r-phi(F[i]),L*F[i]/gcd(L,F[i]));
 }
 go(0,[],R,1);
 let best=Infinity;
 for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++)
  best=Math.min(best,rows[i].filter((x,k)=>x!==rows[j][k]).length);
 return {count:rows.length,best};
}
if(divis(120).filter(m=>solve(m,4).count).join()!=='1,2,3,4,5,6,8,10,12')throw Error('order list');
for(const [m,start,d,end] of [[2,2,1,2],[3,4,1,4],[4,3,1,3],[5,8,1,8],[6,3,2,4],[8,5,1,5],[10,5,2,6],[12,4,2,5]]){
  for(let r=1;r<=end;r++)if(solve(m,r).best!==(r<start?Infinity:r===end?1:d))throw Error([m,r]);
}
```

The [source inertia trace declaration](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M43301.lean#L161-L166) specifies the local trace interface. This computation concerns possible rational spectral factors and exact order at that interface, not a claim that each factor comes from a global Artin representation.
