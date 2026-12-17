# Exact no-spare tail with the fixed hole pair ±1

Continue the [antipodal paired-hole census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5c5d460cdb1ee8954ffb3748668171dd4f95d262/sources/project11-antipodal-hole-pair-sum-packet-census.md) and [the unrestricted p=23 tail](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7e92e69c53336f146d3e2f8a149b42bc6a873b56/sources/project11-split-wild-complete-budget-tail-at-23.md). Even requiring exactly the same two holes at every budget, the no-spare budgets are precisely the following rays:
```
p       possible budgets (exact)
19      [19,∞)
23      [22,∞)
29      [30,∞)
31      [32,∞)
```
Consequently **among all antipodal hole sets at 23**, the complete spectrum is 21 with a spare and every budget ≥22 without one, with no lower budget. This differs from the unrestricted tail beginning at 20. At 29 and 31 the rays here need not be sharp over all antipodal hole sets.

Put one packet at each u outside {0,1,−1}, costing p−3. For each additional packet at u, its charge and mark increment in the two named hole rows, and the budget residue, are
```
(ℓ(u), −ℓ(−u), u, 1) ∈ F_p^4 .
```
The start has charges given by summing these same columns over the baseline occupied sites, and has top mark zero (opposite sites sum to zero). Traverse the directed Cayley graph by breadth-first search. The first state with both charges zero and nonzero third coordinate in each budget-residue class is optimal in that class: an ordered walk gives an allowed multiset, and any allowed multiset has an ordering giving a walk. Adding p copies of any occupied site preserves all tests and the holes, so a minimum in each residue class gives that whole tail. In the four cases, the p minimal budgets are consecutive. The replay reports a separate explicit positive witness for each base budget, as well as the lower bound by distances.
At p=23 the first three extra lists are [3,17], [5,5,12], [2,4,12,16]. Counts here are packet budgets; root count is p times the budget. No assertion about the terminal auxiliary polynomial.

```js
function tail(p){
const M=x=>((x%p)+p)%p,I=Array(p).fill(0), E=Array(p).fill(0);
for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(i*j%p===1)I[i]=j;
for(let u=1;u<p;u++){let z=1;for(let j=1;j<p;j++){z=z*u%p;E[u]=M(E[u]+z*I[j]);}}
const k=(p-1)*3,N=p**4;let A=0,B=0;for(let u=2;u<p-1;u++){A=M(A+E[u]);B=M(B-E[p-u]);}
let idx=(a,b,g,w)=>((a*p+b)*p+g)*p+w, q=new Int32Array(N), dist=new Int16Array(N).fill(-1), prev=new Int32Array(N), arc=new Uint8Array(N);
let seed=idx(A,B,0,0),h=0,t=1;q[0]=seed;dist[seed]=0;let full=Array(p).fill(-1), hit=0;
while(h<t&&hit<p){let s=q[h++],x=s,w=x%p;x=(x-w)/p;let g=x%p;x=(x-g)/p;let b=x%p,a=(x-b)/p;
if(!a&&!b&&g&&full[w]<0){full[w]=s;hit++;}
for(let u=2;u<p-1;u++){let n=idx(M(a+E[u]),M(b-E[p-u]),M(g+u),(w+1)%p);if(dist[n]>=0)continue;dist[n]=dist[s]+1;prev[n]=s;arc[n]=u;q[t++]=n;}
}
return full.map(s=>{if(s<0)return null;let W=p-3+dist[s],extras=[];while(s!==seed){extras.push(arc[s]);s=prev[s];}return {W,extras:extras.reverse()}}).sort((a,b)=>(a?.W??Infinity)-(b?.W??Infinity));}
for(const p of [19,23,29,31]) console.log(p,tail(p));
```
