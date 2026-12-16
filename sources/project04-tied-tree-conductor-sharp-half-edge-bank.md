# One sharp half-size edge bank for all tied tree Smith minima

For the [tree conductor order](https://github.com/eliottcassidy2000/absolute-shtuka/blob/584e81cb75099acad2eece32784e10260bda6378/sources/project04-tree-conductor-exact-smith-matching-and-mark-lower-bound.md) on n vertices, assume **all generic scalar branch valuations are equal** to m. One can select at most floor(n/2) named edge differences whose continued correctness, together with the scalar branches, guarantees the **entire** Smith profile after specialization. This is one bank reused across all minor sizes, not a half-size estimate for each size separately. The alternating-depth connected path attains the bound.

Use c_v for the conductor depth of the edge above v and c_root=0. Put h_v=v(q_v−q_parent(v)) at each nonroot vertex, and define s_v=m+c_v−h_v. If the difference is zero omit v as a start. For a nontrivial upward tree path with start a and end b, give it gain s_a−c_b. Let W_j be the maximum total gain of a vertex-disjoint collection of *at most* j such paths. Then the exact valuation of the smallest k-minor is
[
\mu_k=km-W_{\min(k,n-k)}.
]

## From a minor to disjoint paths

Use the cancellation-free minor from the tree formula. In its matching, ignore own-column diagonal matches. A selected row that is not itself a selected column starts an upward path to its nearest selected ancestor and contributes the factor q_a−q_parent(a). A selected column with an incoming match can also use its own row upward, now contributing −q_parent(v). This relays the same path, rather than starting a second one. A selected column with no upward row terminates it. Draw the intermediate tree edges between successive selected vertices. These paths are vertex-disjoint: a selected column cannot receive two incoming matches, and at an unselected common vertex two upward requests would both see the same closest selected column and collide. A diagonal match is outside those paths.

Each path uses at least one row and column, and leaves its start column unselected and its terminal row unselected. So their number is at most min(k,n−k). Intermediate column and row powers of π cancel on the path. Its valuation relative to m per match changes by h_a−m−c_a+c_b=−(s_a−c_b). Conversely, for any disjoint collection with j paths, use just the start/terminal matches to realize size j. Choose any internal path vertices as relays and any vertices off the paths as diagonal matches. Each increases the size by one independently, and the largest size attainable is n−j. Thus the whole interval j≤k≤n−j has the same gain for the collection. This proves the formula.

## One bank across all sizes

To pick the same edges for every maximum, send unit flow upward through the rooted tree, with a capacity-one gate at every vertex. A source arc at v earns s_v, a terminal arc at w costs c_w, and upward transport has zero cost. These are exactly vertex-disjoint paths. A path of length zero has gain s_v−c_v=m−h_v≤0, because both scalar valuations equal m. Such a path can be removed whenever optimizing over at most j paths.

Start with zero flow and successively augment along a best simple residual source-to-sink path, stopping as soon as the added gain is not positive, or at floor(n/2). To see this is optimal at every cardinality reached, the difference from a best flow of the next size decomposes into one augmenting path and residual cycles; the cycles cannot improve an already optimal flow at the old size. If no positive path remains, larger feasible flows cannot improve the total either, by the same decomposition into several paths and cycles. Each augmentation preserves previously used source arcs: reversing one would revisit the supersource. Hence the start sets are nested even when interior routes change. At each strictly improving step there can be no zero-length path in the optimum; removing one would attain the improved value with one fewer path.

Take the final starts as the marked edge bank. The count is also instance-optimal **for minimum-minor certificates using only the observed edges**: if e augmentations improved the gain, W_(e−1)<W_e. A minimum e-minor therefore needs e distinct path starts, so no smaller bank can contain a witness for that minor. This does not assume that erasing one particular mark is always physically attainable for arbitrary tuples. Every k admits a minimizing determinant using only these edge differences and scalar branch factors, because the optimal paths for the earlier budgets have nested starts. After integral specialization, unmarked edge valuations cannot decrease; the chosen determinants stay at the old minima if all branch valuations and bank edges are preserved. This is why the flow certificate works without insisting on one fixed path collection for every k.

The connected alternating-depth path has all scalar valuations equal and g independently necessary marks on 2g vertices. For odd size append an extra terminal coordinate equal to its attachment with conductor depth zero: the order becomes the old order times one split DVR, and the new diagonal factor cannot erase a rise in the older determinant profile. Thus the worst-case bound is sharp at every size. The theorem treats a common m; unequal scalar valuations were not replaced by a common m in the argument.

## Replay

This compares the nested-flow bank with the exact all-tree recursion on 1,980 instances, using ranks 2 through 23.
```js
function treeSmith(par,c,q,v,allowed){
  const n=par.length, children=Array.from({length:n},()=>[]);
  for(let i=1;i<n;i++)children[par[i]].push(i);
  const min=(A,k,z,x)=>{while(A.length<=k)A.push([Infinity,Infinity]);A[k][z]=Math.min(A[k][z],x);};
  function solve(i){
    let a=[[0,Infinity]];
    for(const j of children[i]){
      const b=solve(j),h=[];
      for(let k=0;k<a.length;k++)for(let l=0;l<b.length;l++)
       for(let z=0;z<2;z++)for(let w=0;w+z<2;w++)min(h,k+l,z+w,a[k][z]+b[l][w]);
      a=h;
    }
    const b=[], delta=i&&allowed(i)?v(q[i]-q[par[i]])-c[i]:Infinity;
    for(let k=0;k<a.length;k++){
      // No column here: a lone pending child or this row can continue upward.
      min(b,k,0,a[k][0]);
      min(b,k,1,Math.min(a[k][1],a[k][0]+delta));
      // Column here: use the diagonal, or consume exactly one child request.
      min(b,k+1,0,Math.min(a[k][0]+v(q[i]),a[k][1]+c[i]));
      if(i)min(b,k+1,1,a[k][1]+v(q[par[i]]));
    }
    return b;
  }
  return solve(0).map(a=>a[0]);
}



function flowBank(parent,c,q,v){
 const n=c.length,m=v(q[0]),S=2*n,T=S+1,N=T+1,G=Array.from({length:N},()=>[]);
 function e(x,y,w){const a={y,w,k:1,r:G[y].length};G[x].push(a);G[y].push({y:x,w:-w,k:0,r:G[x].length-1});return a;}
 const start=[];
 for(let i=0;i<n;i++){
  e(2*i,2*i+1,0);e(2*i+1,T,c[i]);
  if(i){e(2*i+1,2*parent[i],0);const h=v(q[i]-q[parent[i]]);if(Number.isFinite(h))start[i]=e(S,2*i,h-m-c[i]);}
 }
 const W=[0],states=[[]];
 for(let f=1;f<=Math.floor(n/2);f++){
  const d=Array(N).fill(Infinity),pre=[];d[S]=0;
  for(let t=0;t<N-1;t++){let b=false;for(let i=0;i<N;i++){if(i===T||!Number.isFinite(d[i]))continue;for(let j=0;j<G[i].length;j++){
   const a=G[i][j];if(a.k&&a.y!==S&&d[i]+a.w<d[a.y]){d[a.y]=d[i]+a.w;pre[a.y]=[i,j];b=true;}
  }}if(!b)break;}
  if(d[T]>=0)break;
  for(let i=T;i!==S;){const [j,k]=pre[i],a=G[j][k];a.k=0;G[i][a.r].k=1;i=j;}
  W.push(W.at(-1)-d[T]);states.push(start.flatMap((a,i)=>a.k?[ ]:[i]));
 }
 return {W,states,bank:states.at(-1)};
}


let seed=83,count=0;
function rand(n){seed=(1664525*seed+1013904223)>>>0;return (seed>>>10)%n;}
function v(x){if(!x)return Infinity;let j=0;while(x%5n===0n){j++;x/=5n;}return j;}
for(let n=2;n<=23;n++)for(let rep=0;rep<90;rep++){
 const m=8,par=[-1],c=[0],q=[5n**BigInt(m)];
 for(let i=1;i<n;i++){par[i]=rep%2?i-1:rand(i);c[i]=rand(9);q[i]=q[par[i]]+5n**BigInt(m+1+rand(5))*BigInt(rand(4));}
 const expected=treeSmith(par,c,q,v,()=>true),{W,states,bank}=flowBank(par,c,q,v);
 const actual=treeSmith(par,c,q,v,i=>bank.includes(i));
 if(states.some((B,i)=>i&&states[i-1].some(x=>!B.includes(x))))throw Error('not nested');
 for(let k=0;k<=n;k++)if(expected[k]!==k*m-W[Math.min(k,n-k,W.length-1)]||expected[k]!==actual[k])throw Error('comparison');
 count++;
}
console.log(JSON.stringify({count}));
```
