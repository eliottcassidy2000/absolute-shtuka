# Ragged rank-two overlaps: the exact barcode, minus its longest finite bar

The [equal-precision overlap law](https://github.com/eliottcassidy2000/abstract-structures/blob/e5e5a131b110ff6ea900966beb02fd8099aaaabb/abstract-concepts/marked-overlap-hypergraph-rank-two-depth-tree.md) and [Euler's arithmetic three-chart defect](https://github.com/eliottcassidy2000/abstract-structures/blob/ce16bf3f12494f803ac64575faede4b3b04c32e1/research/arithmetic-three-chart-mixed-grade-cech-defect.md) have a variable-precision version. It also applies to enlarged lattices R²+π^(-n_i)Rv_i, with R a DVR. Mod out by the common R², and multiply the ambient fractional lattice by π^N, where N=max n_i; the line charts are now U_i=π^(a_i)A v_i inside A² with A=R/π^N and a_i=N−n_i. Quotienting the integral relation complex by the constant subcomplex on R² does not change its middle homology: that constant augmented simplex complex is acyclic there and in the adjacent degree. Equivalently, lift any reduced relation, cancel its ambient error through one chart's R², and note that relations lying entirely in (R²)^n are pair exchanges. Thus the torsion calculation actually computes the original local lattice overlap quotient.

Use a common affine coordinate v_i=(1,t_i) (or an unramified faithfully flat extension as in the equal-depth case). Define

    birth of vertex i: a_i,
    contact d_ij: min(N, v_π(t_i−t_j)),
    merge time on edge ij: b_ij=max(a_i,a_j,N−d_ij).

Process edges in increasing time, merging distinct components. Keep the representative of smallest birth, breaking ties by the fixed chart order. At each merge let j be the younger representative, let l be the older representative, and record length b−a_j. Discard zero lengths. **The exact invariant factors of the overlap homology are R/π^L for those positive lengths, after removing one longest bar.** If none remain the homology is zero.

This is a marked barcode: births and merges identify the physical chart basis, and the actual coefficient maps are still needed for transport. It is not a replacement for either named source declaration in the deobfuscation: [ArithmeticModel.matrixCondition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b6040c98eccabf26088d5d03974e504d9521325a/Edition/P/Auxiliary/G/GlobalArithmeticModelStructure.lean#L50-L60) controls *prime-weighted ordered joins* by a common transport entropy; [FrobeniusInvariantReductionDim](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b6040c98eccabf26088d5d03974e504d9521325a/Edition/P/ZeroEstimates/F/FieldReductionBasics.lean) is a separate dimension equality after matrix Frobenius twist. The barcode computes a local relation module. It does not establish either axiom.

## Proof

A pair exchange uses coefficient divisible by π^b_ij. Its vector is π^b_ij(e_i−e_j). At a merge time b, earlier edges allow physical endpoints to be replaced by their current representatives in this relation: multiplying their paths by π^b preserves every earlier divisibility. Edges discarded by Kruskal also telescope from earlier edges. Thus each chosen merge can use its representative difference instead of the original edge.

The module W of coefficient vectors x_i∈π^a_i A with Σx_i=0 has a basis in the following module sense: for each dying representative j with ancestor l, use π^a_j(e_j−e_l), of order π^(N−a_j). The ancestor has no later birth, so eliminating leaves in the representative tree gives every element uniquely in those cyclic coordinates. In that basis the overlap exchange at time b truncates its coordinate from length N−a_j to L=b−a_j.

What remains is the slope sum. Its map on a positive bar is multiplication by π^a_j(t_j−t_l), of valuation a_j+N−b. To see equality, the path forming the merge gives v_π(t_j−t_l)≥N−b. But j and l were in different components just before that time; their own direct edge cannot have had smaller time. Since b>a_j≥a_l, this forces v_π(t_j−t_l)=N−b, truncated at N; when b=N, the same argument gives valuation zero. Therefore this bar maps *isomorphically* to the ideal π^(N−L)A. Those ideals are nested. One longest bar maps isomorphically onto the entire slope image and eliminates it. The kernel retains exactly all other bars.

The same proof describes a marked generator: subtract from each representative difference its image on the longest bar. In particular, the forest may be reused for arbitrary choices of edge orientations, but not for arbitrary changes to the slopes when one needs the comparison maps themselves.

## A variable-depth example

At p=3, N=4 and slopes (0,1,3,9), taking arrivals (0,3,0,2) gives bars of lengths 0,3,1. The length-three reference leaves a single order-three channel. At the same slopes with all arrivals zero, the positive bars have lengths 2,3,4 and the overlap has factors of lengths 2 and 3. The relationship is not recoverable from the unweighted chart set, even though the plotted directions are unchanged.

Archive links: [the mixed logarithmic-grade torsion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6a7f6b1effeb359fe8a372c4062cdf411ba80484/research/project03-generic-mixed-grade-quotient-complete-torsion.md) has another exact degree filtration; [the reflected CRT orbit saturation](https://github.com/eliottcassidy2000/math/blob/8923833453a2da383e9af0d9a5a8aa69de002f57/research/ramanujan-lonely-runner-crt-consecutive-window-orbit-saturation.md) supplies a separate setting where ranks hide saturation; and [finite-chart Frobenius probes](https://github.com/eliottcassidy2000/absolute-shtuka/blob/69e6b0e3e30b869de86e01867a9fb6954d50ae9e/research/frobenius-rank-overlap-hypergraph-fixed-probe-budget.md) distinguish keeping actual named probes from keeping only their orbit ranks.

## Exact finite replay

Explicitly count torsion in the relation kernel modulo its generated pair exchanges, independently of the tree, in 640 ragged cases. The program verifies along the way that the slope-image exponent equals each bar length.

```js
function rag(p,N,s,a){
 const n=s.length,q=p**N,v=z=>{if(!z)return N;let d=0;while(z%p===0){d++;z/=p}return Math.min(d,N)};
 let es=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j,Math.max(a[i],a[j],N-v(s[i]-s[j]))]);
 es.sort((x,y)=>x[2]-y[2]);
 const par=Array.from({length:n},(_,i)=>i),F=i=>i===par[i]?i:F(par[i]), channels=[];
 for(const [i,j,b] of es){let x=F(i),y=F(j);if(x===y)continue;if(a[x]<a[y]||a[x]===a[y]&&x<y)[x,y]=[y,x];par[x]=y;
  channels.push([x,y,b-a[x],Math.max(0,N-a[x]-v(s[x]-s[y]))]);
 }
 if(channels.some(c=>c[2]!==c[3]))throw Error('image length'); let res=[0];for(let t=1;t<=N;t++){
 const B=channels.reduce((z,z1)=>z+Math.min(t,z1[2]),0),C=Math.max(0,...channels.map(c=>c[3]-Math.max(c[2]-t,0)));
 res.push(B-C);
 }
 return [es,channels,res];
}
function verify(){
 let count=0,seed=617;const r=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
 for(const [p,N] of [[2,2],[2,3],[3,2],[5,1]])for(let n=2;n<=5;n++)for(let test=0;test<40;test++){
  const q=p**N,k=x=>x.reduce((u,v)=>q*u+v,0),s=Array.from({length:n},()=>r(q)),a=Array.from({length:n},()=>r(N));
  const [es,channels,want]=rag(p,N,s,a),P=new Map([[0,Array(n).fill(0)]]);
  for(const [i,j,b] of es){const f=p**b;if(f===q)continue;
   for(const x of [...P.values()])for(let t=f;t<q;t+=f){let u=x.slice();u[i]=(u[i]+t)%q;u[j]=(u[j]+q-t)%q;P.set(k(u),u);}
  }
  const hit=Array(N+1).fill(0);
  function rec(x,sum,h){
   if(x.length===n){if(sum%q||h%q)return;for(let t=0;t<=N;t++)if(P.has(k(x.map(z=>z*p**t%q))))hit[t]++;return}
   for(let u=0;u<q;u+=p**a[x.length])rec([...x,u],sum+u,h+u*s[x.length]);
  }
  rec([],0,0);
  if(hit.some((z,t)=>z!==P.size*p**want[t]))throw [p,N,s,a,channels,hit,want];
  count++;
 }
 return count;
}
console.log(verify());
```
