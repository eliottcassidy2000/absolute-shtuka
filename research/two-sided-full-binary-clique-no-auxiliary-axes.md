# Full binary cliques attain the two-sided rank bound without auxiliary axes

The [two-sided color construction with auxiliary axes](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a2ebee9c767455f07ff0d6cf27253d2b34640ff/research/euler-two-sided-graph-mark-optimal-rank-with-bounded-height.md) can be made auxiliary-free for the saturated clique of all nonzero binary colors. For **every k≥3**, the complete graph on 2^k−1 coordinate axes has a rank-k integral idempotent keeping every individual axis and every pair independent and primitive at every prime **on both sides**, with no added axes. All label entries have absolute value at most one; the projection entry height is at most k. The rank is optimal by reduction mod 2. The small cases k=1 and k=2 also have their optimal ranks without auxiliaries, by the identity and the [rank-two K₃ projection](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9ce6a31290c23ab63354085de30b5df7a92b2a34/research/two-sided-coordinate-graph-corank-one-height-classification.md) respectively.

The key is that the two banks use the same set of supports but not the same alignment. One disjoint edge swap in each coordinate direction makes an exact signed pairing correction of one coordinate axis.

## Direction swaps on the binary cube

Label original axes by all nonzero u∈F₂^k. Primal label u is its usual 0–1 lift. For each coordinate j choose a pair differing exactly at j, with no zero vertex and all k pairs disjoint. For k=3 use the binary labels encoded by (2,3), (4,6), (1,5) for directions j=0,1,2. For k≥4 greedily choose pairs: in each direction there are 2^(k−1)−1 nonzero pairs, a matching, and at most 2(k−1) have been blocked by earlier endpoints. The former is larger for every k≥4. Swap the two support labels in each chosen pair to obtain the dual support at every axis, a permutation of the same nonzero supports.

Fix a coordinate j of the dual bank. Initially its support indices are the vectors with u_j=1. Any swap in a different direction leaves this set unchanged. The j-swap replaces the one vector w with w_j=1 by its neighbor w' with w'_j=0, where w−w'=e_j as integer vectors.

## Independent integral sign correction

Before that replacement sign the vectors of the hyperplane u_j=1 using the parity of any two other coordinates, times an overall sign. The signed sum of their integer vectors is exactly zero: for each coordinate of the vector at least one of the two parity bits can be flipped without changing that coordinate's value. Choose the overall sign to make the sign at w negative. Keep the other signs, transfer the negative sign from w to w', and the new signed sum is e_j. This construction is independent for each dual coordinate. The final dual labels therefore satisfy
```
Σ_(u≠0) primal(u) · dual(u)^T = I_k.
```
So with F carrying the primal columns and S the dual rows, FS=I and P=SF is the required integral idempotent. Distinct nonzero signed binary supports have a unit two-by-two minor, regardless of their signs: choose one coordinate in the support difference and a second coordinate in the other support. This proves every named pair remains primitive on each side. The norm bound comes from a length-k pairing of two bounded labels.

The construction also works on any graph with a proper (2^k−1)-coloring in which every color class has odd size: implement the scheme at one representative of each color and pair off the remaining copies of that color with opposite dual signs. The rank bound is optimal in this variant whenever χ(G)≥2^(k−1).

Exact replay checks the integral pairing and support permutation:
```js
function compile(k){
 const n=(1<<k)-1,online=new Set(),pairs=[];
 for(let j=0;j<k;j++){let a;if(k===3)a=[2,4,1][j];else for(let q=1;q<=n;q++){const r=q^(1<<j);if(!(q>>j&1)&&!online.has(q)&&!online.has(r)){a=q;break;}}
 if(a===undefined)throw Error("pair");const b=a^(1<<j);pairs.push([a,b]);online.add(a);online.add(b);}
 const col=Array.from({length:n},(_,i)=>Array.from({length:k},(_,j)=>(i+1)>>j&1)),dual=col.map(()=>Array(k).fill(0));
 for(let j=0;j<k;j++){
  let [x,y]=Array.from({length:k},(_,i)=>i).filter(i=>i!==j),at=pairs[j][1];
  let c=1^((at>>x)&1)^((at>>y)&1);
  for(let u=1;u<=n;u++)if(u>>j&1){const e=(-1)**(c^((u>>x)&1)^((u>>y)&1));dual[(u===at?pairs[j][0]:u)-1][j]=e;}
 }
 for(let i=0;i<k;i++)for(let j=0;j<k;j++){let z=0;for(let l=0;l<n;l++)z+=col[l][i]*dual[l][j];if(z!==+(i===j))throw Error("pairing");}
 if(new Set(dual.map(v=>v.map(Math.abs).join(""))).size!==n)throw Error("support");
 const h=Math.max(...dual.flatMap(v=>col.map(u=>Math.abs(u.reduce((s,x,i)=>s+x*v[i],0)))));
 return [k,h,pairs];
}
for(let k=3;k<=8;k++)compile(k);
```

This is a signed, auxiliary-free compiler for the saturated coordinate sector (and the stated odd-class extension), not a claim that every graph reaches its lower rank without auxiliary axes. It does not imply global arithmetic descent for arbitrary lattice marks.
