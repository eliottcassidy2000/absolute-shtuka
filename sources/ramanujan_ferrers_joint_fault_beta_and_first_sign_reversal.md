# Higher exchange-fault interactions are signed graphic beta invariants

The [Ferrers reserve law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/06442d2b9466421745b5096c68e8d9fa03affa81/sources/ferrers-exchange-reserve-sharp-joint-fault-loss.md) gives the loss when several exchanges are erased. To separate actual interactions from smaller subfaults, take the Boolean Möbius coefficient of that loss. **At each prime and depth it is a signed graphic beta invariant.** A pair's interaction is one explicit bottleneck interval. Higher interactions can change sign across depths; the first possible sign switch uses **five** deleted exchanges. All statements are about the exchange model.

## Exact formula

Fix a labelled fault set F for which G−F is connected in the final graph. At depth h, contract every component of (G−F)_h. On the contracted vertices keep just the fault edges F that are present at h, with their labels. Treat any unentered fault edge as a loop (a zero incidence column), and keep the genuine loops and multiple edges. The graphic matroid of this multigraph is M_h. Write r_h for its rank function. For a subfault A⊆F, the depth-h loss is
```
loss_h(A) = r_h(F) − r_h(F minus A).
```
For nonempty F the constant cancels in the alternating sum, so its Möbius coefficient is
```
I_h(F) = − sum_(B⊆F) (−1)^|B| r_h(B)
       = (−1)^(r_h(F)+1) beta(M_h).
```
Summing over h gives the coefficient of the local index loss. The second equality uses the standard [rank-sum convention for Crapo's beta invariant](https://www.math.lsu.edu/~oxley/Crapos-beta-invariant.pdf); for at least two labels it vanishes on disconnected matroids and is positive on connected ones. The projected graph being connected as a graph is not enough: a tree or two cycles meeting only at a vertex are not matroid-connected. The formula differs from the [proper-interval deletion expansion](https://github.com/eliottcassidy2000/math/blob/fa6172e904b61028d92e24ab5d7ee67734ad1382/research/ramanujan-gilbreath-wheel-train-conflict-expansion-through-four.md), where connected motif weights were always alternating units, and from the [Neményi endpoint](https://github.com/eliottcassidy2000/math/blob/e4457d55628f9e3d1b4cf3b907ad7b55885cb77b/research/nemenyi-pentagon-prime-power-endpoint-smith-and-mixed-digit.md), where loss comes from forgetting adjacent samples, not deleting physical exchanges.

## Two deleted edges: one interval, two matchings

For e=uv and f=xy, let d(i,j) be the first depth connecting vertices i,j without e or f. Define
```
s = max(t_e,t_f, min(max(d(u,x),d(v,y)), max(d(u,y),d(v,x))));
b = min(d(u,v),d(x,y)).
```
Here t_e,t_f are the entry heights. The mixed coefficient is exactly max(b−s,0). Indeed the two edges contribute a connected matroid precisely when they are parallel nonloops after contraction. Either matching of endpoint components makes them parallel; either endpoint pair connecting internally destroys this. Both connectivity tests progress monotonically with h, so the support is exactly the integer interval from s inclusive to b exclusive. This proves one stronger diagnostic behind the earlier four-vertex example: no second separated band of pair synergy is possible at one prime.

## First sign switch: a diamond turns into a doubled triangle

Use zero-height faulty edges 01,02,03,12,13, a diamond. At height K>0 allow the retained edge 23. At height K+L add a fifth vertex and all four retained edges from it to the original vertices. The original disconnected retained graph is connected in the end.

* Before K, F projects to the diamond with graphic rank 3 and beta 1, giving contribution +1 per depth.
* At heights K through K+L−1, vertices 2 and 3 merge. The result is a triangle with two doubled sides, rank 2 and beta 1, giving −1 per depth.
* Afterward all fault edges are loops. The coefficient is zero.

Thus the integrated five-edge interaction is K−L. It can vanish with neither band absent or have either sign and arbitrarily large magnitude. This does not contradict supermodularity, which concerns only second differences.

For minimality, no signed switch can occur before all fault edges enter, since an absent edge gives zero coefficient. After they enter, the projected graph only undergoes vertex identifications. Once a loop exists, it persists and the coefficient is zero. With at most four edges, a connected rank-two graphic matroid has a three-vertex triangle (possibly with parallel edges) and cannot lose rank without a loop. The only connected rank-three possibility on four edges is the four-cycle. Identifying adjacent vertices makes a loop; identifying opposite vertices yields two parallel pairs in separate matroid components and cannot later produce a connected matroid without making loops. Rank one cannot decrease without loops. This proves the five-edge minimum.

```js
const F=[[0,1],[0,2],[0,3],[1,2],[1,3]];
const retained=[[],[[2,3]],[[2,3],[0,4],[1,4],[2,4],[3,4]]];
function calc(A){
 let c=0;
 for(let s=0;s<32;s++){
  const P=[0,1,2,3,4],f=v=>P[v]===v?v:P[v]=f(P[v]);
  for(const [u,v] of A)P[f(u)]=f(v);
  let k=0,r=0;
  F.forEach(([u,v],i)=>{if(s>>i&1){k++;if(f(u)!==f(v)){r++;P[f(u)]=f(v);}}});
  c-=(-1)**k*r;
 }
 return c;
}
if(retained.map(calc).join()!=="1,-1,0")throw Error("diamond");
```
