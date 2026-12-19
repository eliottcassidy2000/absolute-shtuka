# A direct edge changes the exact capacity of a valued theta mask

Consider the independent-deadline problem: choose the leading units of a bipartite comparison mask so that every feasible named minor attains the minimum matching valuation prescribed by the entry floors. The [odd theta-mask criterion without a direct edge](https://github.com/eliottcassidy2000/math/blob/8de9dafc225f9a72caccf440fa85283bdfb52347/research/cauchy-theta-mask-sharp-residue-field-threshold.md) gives a zero-sum-free condition on the path products. Add **one direct edge** joining the same opposite-shore endpoints. The other branches are internally disjoint odd paths of any lengths at least three.

Let \(\lambda_0\) be the floor of the direct edge. For a long branch, define its effective floor \(\lambda_i\) by summing the floors of its odd-position edges and subtracting those of its even-position edges, ordered from the row endpoint. Over the residue field \(\mathbb F_{p^f}\) the exact capacity of the long branches is:

| Effective floor of the class | Maximum number of long branches in the class |
|---|---|
| strictly less than \(\lambda_0\) | \(f(p-1)\) |
| equal to \(\lambda_0\), \(f=1\) | \(p-2\) |
| equal to \(\lambda_0\), \(f\ge2\) | no finite bound |
| strictly greater than \(\lambda_0\) | no finite bound |

These limits are simultaneous and require no choice of row deadlines after viewing the units. In particular, arbitrarily many tied long branches are possible already over \(\mathbb F_4\) when a tied direct edge is present. Without it, the capacity over \(\mathbb F_4\) is two.

## Why the direct edge changes the constraints

Every feasible named minor either has exactly one matching, or includes both endpoints and has a family of matching alternatives obtained by choosing one endpoint route. To see this, split the selected internal vertices along each path into contiguous runs. A run not touching an endpoint must be even and has just one perfect matching. A partial run touching one endpoint either forces that endpoint to be consumed or forces it to be unused, by its parity. A full path has an even number of internal vertices and can consume both endpoints or neither; either way the internal matching is unique. If one endpoint is already consumed by a partial run, there is no alternative. If both are available, the routes are precisely the included full paths and the direct edge, which cannot be removed from a named minor containing both endpoints. Every subset of the long branches occurs by retaining precisely its internal vertices along with both endpoints.

Multiply out the internal matching factors. In the route sum, a branch of length \(2a+1\) contributes the effective signed unit \(z_i=(-1)^a\) times the product of its odd-position units divided by the product of its even-position units, at exponent \(\lambda_i\). This also follows by eliminating the invertible internal blocks over the fraction field. The direct route has unit \(z_0\) and exponent \(\lambda_0\). Any desired nonzero \(z_i\) is realizable by changing one unit on its own branch. For leading coefficients, only routes of minimum exponent count.

A class below \(\lambda_0\) can be selected on its own, and every nonempty subset must have nonzero sum. The elementary abelian zero-sum-free capacity is \(f(p-1)\), the standard [Olson bound](https://www.sciencedirect.com/science/article/pii/0022314X69900213). For completeness, over \(\mathbb F_p\) the augmentation ideal of the additive group algebra is \((x_1,\dots,x_f)\) in the presentation \(\mathbb F_p[x_1,\dots,x_f]/(x_i^p)\). A product of more than \(f(p-1)\) factors \(1-[z_i]\) vanishes. The coefficient of the identity would be 1 if no nonempty subset summed to zero, a contradiction. Taking \(p-1\) copies of each additive basis element attains the cutoff.

At the tied floor the test is instead that **no subset sums to \(-z_0\)**. In \(\mathbb F_p\), adding a nonzero element to a proper partial subset-sum set increases the size of its union with the old set by at least one. Otherwise that set would be invariant under a nontrivial translation and hence be the whole prime field. Thus \(p-1\) long branches already realize every target. Taking \(p-2\) copies of \(z_0\) avoids \(-z_0\). If \(f\ge2\), assign all tied long branches to any proper additive subspace omitting \(z_0\); it can contain a nonzero element and accommodates arbitrarily many branches. Finally, a higher class never contributes to a leading sum, since the direct edge is always present when the endpoint route is tested.

The replay checks every square minor for 1,424 choices of leading units on small length-three fans over prime fields. This is a finite marked comparison result, not a global descent law.

```js
const permutations=a=>a.length?a.flatMap((x,i)=>permutations(a.filter(y=>y!==x)).map(w=>[x,...w])):[[]];
function terms(k){
 let list=[],U=1<<(k+1);
 for(let R=1;R<U;R++)for(let C=1;C<U;C++){
  const rr=Array.from({length:k+1},(_,i)=>i).filter(i=>R>>i&1);
  const cc=Array.from({length:k+1},(_,i)=>i).filter(i=>C>>i&1);
  if(rr.length!==cc.length)continue;
  const methods=[];
  for(const w of permutations(cc)){
   let n=0,path=0,ok=true;
   for(let j=0;j<w.length;j++){
    for(let i=0;i<j;i++)if(w[i]>w[j])n++;
    if(rr[j]===0){path=w[j];if(path)n++;}
    else if(!(rr[j]!==0&&(w[j]===0||w[j]===rr[j])))ok=false;
   }
   if(ok)methods.push([(n&1)?-1:1,path]);
  }
  if(methods.length)list.push(methods);
 }
 return list;
}
function nozero(a,p,f){
 const q=p**f,S=new Set([0]);const plus=(x,y)=>{let z=0,b=1;for(let i=0;i<f;i++,b*=p){z+=((x%p+y%p)%p)*b;x=Math.floor(x/p);y=Math.floor(y/p);}return z;};
 for(const b of a){const T=[...S].map(s=>plus(s,b));if(T.includes(0))return false;for(const z of T)S.add(z);}
 return true;
}

let checks=0;
for(let k=1;k<=4;k++){const L=terms(k);
 for(let p of [2,3,5])for(let v=0;v<(p-1)**(k+1);v++){
  const arr=Array.from({length:k+1},(_,j)=>1+Math.floor(v/(p-1)**j)%(p-1));
  const all=L.every(G=>G.reduce((s,[sign,i])=>s+sign*arr[i],0)%p!==0);
  const nohit=Array.from({length:1<<k},(_,z)=>arr[0]+arr.slice(1).reduce((s,x,i)=>s+((z>>i&1)?x:0),0)).every(x=>x%p!==0);
  if(all!==nohit)throw Error([p,k,arr]);checks++;
 }
}
console.log(checks);
```
