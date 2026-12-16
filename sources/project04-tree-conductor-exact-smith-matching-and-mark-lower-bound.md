# Tree conductors: exact Smith matching, and arbitrarily many necessary marks

The [uniform split conductor](https://github.com/eliottcassidy2000/absolute-shtuka/blob/44f8a31627f91581f1235a12f3d939993d5bb992/sources/project04-split-conductor-smith-two-extremes-one-seam.md) and [unequal star](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b2bdd0968978d6972e470b0e82dd39b4ea61beb/sources/project04-unequal-star-conductor-smith-one-tied-seam.md) can be certified with the scalar branches and at most one extra seam. This fails for arbitrary trees, even simple paths with only two depths. Nevertheless their minor calculation is exact and cancellation-free after a named change of columns.

## The tree formula

Let O be a DVR with uniformizer π. In a rooted tree V give each nonroot vertex i a depth c_i≥0, and set c_root=0. Its conductor order consists of tuples x∈O^V satisfying x_i≡x_parent(i) mod π^{c_i} at every edge. A basis consists of π^{c_i} times the indicator of the subtree rooted at i, with the root basis vector all ones. For multiplication by a tuple q in this order, its matrix is M_{ij}=π^{c_j−c_i} U_{ij}, where U_{ii}=q_i, U_{ij}=q_i−q_parent(i) when j is a strict ancestor of i, and zero otherwise. This follows by taking the actual difference across the edge i after multiplication and dividing by π^{c_i}; it does not assume that the edge depths increase down the tree.

For a minor with row set I and column set J, first remove the scalar π^{Σ_J c−Σ_I c}. On the unscaled columns, replace each selected column j by itself minus the sum of its children in the **selected ancestor forest on J**. A child here is a nearest selected descendant. This has determinant one. In the resulting minor:
- A row i not in J has at most one candidate, at its closest selected ancestor j, with entry q_i−q_parent(i).
- A row i in J has its own entry q_i, and, if there is a strict selected ancestor, an entry −q_parent(i) at the closest such ancestor.
- There are no other entries.

The first type cancels everywhere except its deepest selected ancestor. The second type has one parent subtraction leaving (q_i−q_parent(i))−q_i=−q_parent(i). The bipartite support has **no cycle**: degree-two selected rows subdivide edges of the forest on columns, and other rows are leaves or isolated. There is therefore at most one perfect matching. The exact minor is zero for no matching, and otherwise is the signed product of its matched entries times the scalar already removed. This includes zeros of individual factors, which simply remove the corresponding candidate. Minimizing the resulting valuations over I,J gives every determinantal minimum and hence the entire Smith profile. In particular the scalar branch valuations and the valuations of the **tree-edge differences** suffice: no comparisons at nonedges or sums of unrelated products are needed.

## Quadratic-time calculation of all determinantal minima

There is no need to enumerate the minors. At a subtree retain only the number k of selected columns and one bit: whether a single unresolved selected row needs to be matched to its nearest selected ancestor above the subtree. The bit suffices because requests that leave a subtree all see the same nearest selected column; two such requests cannot both be matched. Charge each row −c_i and each selected column +c_i on top of the valuation of the matched factor.

Merge child tables by min-plus convolution, discarding combinations with two pending requests. At node i there are three possible actions:
1. If i is not a selected column, propagate an existing child request, or create one from row i with weight v(q_i−q_parent(i))−c_i, but not both.
2. Select column i and match its own row at weight v(q_i), with no pending child.
3. Select column i and consume one child request, paying +c_i for the column. Optionally use its own row against the next selected ancestor at additional weight v(q_parent(i))−c_i.

Doing nothing with an unused row is allowed; no request may leave the root. The root's zero-request degree-k value is exactly the minimum k-minor valuation since the forest matching transitions enumerate precisely the allowed row/column choices. The total convolution work is O(|V|²), counting cross-child pairs at their first shared ancestor and the linear overhead by subtree sizes. This makes the edge-bank reduction computational as well as structural.

## A connected path forcing g separate marks

Fix g≥1 and the path on 2g vertices numbered 0,…,2g−1, rooted at 0. Use c_i=2 for odd i and c_i=1 for the nonroot even i. Over the DVR F_p[[π]] pick p>(2g+1)(g+1)+g, put a_j=j and b_j=(2g+1)(j+1), and set, for 0≤j<g,
[
q_{2j}=\pi^2 b_j, \qquad q_{2j+1}=\pi^2(b_j+T-a_j).
]
This tuple is in the conductor order. At T=a_j all scalar branch valuations stay equal to two. Every difference other than the single deep edge 2j→2j+1 keeps its Gauss valuation two, including the shallow edges, because b_{j+1}−b_j=2g+1 exceeds every possible |a_i−a_j| and the prime is larger than all the evaluated numbers.

The generic minimum valuation of a g-minor is g−1. In any term, row stripping gives a contribution of at least 2−c_i and the distinct columns pay at least g−1 altogether. Equality is attained with all odd rows and all even columns: the unscaled block is triangular, with deep differences on its diagonal, and the combined row and column weight gives g−1. At T=a_j, a term attaining the old lower bound would have to use all deep rows and only shallow columns (including the root). In row 2j+1 all the entries to those columns now vanish, so the g-minor minimum strictly rises. This is a certificate failure with every other edge read unchanged. Thus **g named edge reads can be independently necessary** in this natural edge-valuation model; one extra seam is a star phenomenon, not a general consequence of comparing split branches.

This is a local calculation in the split comparison-order model, not a full construction of absolute shtukas. It pinpoints where a faithful dictionary needs a named edge bank rather than a single norm or conductor scalar.

## Exact replay for the all-tree minor formula

The code checks 50,680 minors and 800 profile minima, including nonmonotone edge depths. It also tests the independent losses on the alternating-depth path.
```js
const p=3n;
function det(A){if(!A.length)return 1n;let d=0n;for(let j=0;j<A.length;j++)if(A[0][j])d+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(row=>row.filter((_,k)=>j!==k)));return d;}
function subsets(n,k){let a=[];function f(s,b){if(k===b.length){a.push(b);return;}for(let j=s;j<n;j++)f(j+1,b.concat(j));}f(0,[]);return a;}
function anc(i,j,par){for(let u=i;u>=0;u=par[u])if(u===j)return true;return false;}

function treeSmith(par,c,q,v){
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
    const b=[], delta=i?v(q[i]-q[par[i]])-c[i]:Infinity;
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

function val(x){if(x===0n)return Infinity;let k=0;while(x%3n===0n){x/=3n;k++;}return k;}
let g=17, checked=0, profiles=0;
function rand(n){g=(1664525*g+1013904223)>>>0;return (g>>>9)%n;}
for(let r=2;r<=6;r++)for(let repeat=0;repeat<40;repeat++){
 let par=[-1],c=[0],q=[BigInt(1+rand(30))];
 for(let i=1;i<r;i++){par[i]=rand(i);c[i]=rand(4);q[i]=q[par[i]]+p**BigInt(c[i])*BigInt(rand(14)-7);}
 const U=q.map((a,i)=>q.map((_,j)=>i===j?a:anc(i,j,par)?a-q[par[i]]:0n));
 const mins=treeSmith(par,c,q,val);
 const A=U.map((row,i)=>row.map((a,j)=>a*p**BigInt(c[j])/p**BigInt(c[i])));
 for(let k=1;k<=r;k++){let min=Infinity,S=subsets(r,k);for(const I of S)for(const J of S){
  const W=I.map(i=>J.map(j=>{
    let h=J.includes(i)?par[i]:i;while(h>=0&&!J.includes(h))h=par[h];
    if(i===j)return q[i];
    if(h===j)return J.includes(i)?-q[par[i]]:q[i]-q[par[i]];
    return 0n;
  }));
  let count=0;function visit(i,used){if(i===k){count++;return;}for(let j=0;j<k;j++)if(W[i][j]&&!(used>>j&1))visit(i+1,used|(1<<j));}
  visit(0,0);
  const x=det(I.map(i=>J.map(j=>A[i][j]))), z=det(W);
  const v=J.reduce((s,j)=>s+c[j],0)-I.reduce((s,i)=>s+c[i],0);
  if(count>1||(v<0?x*p**BigInt(-v)!==z:x!==z*p**BigInt(v)))throw Error('tree minor formula');checked++;
  min=Math.min(min,val(x));
 }if(min!==mins[k])throw Error('dynamic program');profiles++;}
}
console.log(JSON.stringify({checked,profiles}));

const seamCases=[];
for(let b=1;b<=9;b++){
 const n=2*b,P=1009n,pi=P**2n, par=Array.from({length:n},(_,i)=>i-1),c=par.map((_,i)=>i===0?0:i%2?2:1);
 function vP(x){if(!x)return Infinity;let v=0;while(x%P===0n){x/=P;v++;}return v;}
 function q(t){return par.map((_,i)=>{let j=Math.floor(i/2);return pi*BigInt((2*b+1)*(j+1)+(i%2?t-j:0));});}
 const old=q(b),minimum=treeSmith(par,c,old,vP)[b];
 if(minimum!==b-1)throw Error('generic lower example');
 const at=[];
 for(let j=0;j<b;j++){const qs=q(j),t=treeSmith(par,c,qs,vP)[b];if(t<=minimum||qs.some((x,i)=>vP(x)!==vP(old[i])))throw Error('bad specialization example');
 if(qs.slice(1).some((x,i)=>(vP(x-qs[i])!==vP(old[i+1]-old[i]))!==(i===2*j)))throw Error('wrong marked edge');at.push(t);}
 seamCases.push({b,minimum,at});
}
console.log(JSON.stringify(seamCases));
```
