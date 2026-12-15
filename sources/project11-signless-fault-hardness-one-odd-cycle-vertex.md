# One frustrated read vertex suffices for NP-complete fault distance

The [three-label fault formula and small deep-edge cover algorithm](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1bf92c7688a88fe184f741cb0c14c69f511632cf/sources/heraclitus-signless-graph-surplus-read-distance-cut-frustration-20261215.md) leave a different parameter open: how many vertices must be deleted to make the **strong** read graph bipartite? A small vertex cover makes the problem easy. A one-vertex odd-cycle transversal does not.

**Theorem.** Pricing the fewest physical read erasures that hide a marked parity digit is NP-complete over Z/4 with simple unit-cost read edges, all at the same depth, and a single trusted even-parity floor. The strong graph becomes bipartite on deleting just the target vertex. The hardness also holds with no trusted floor if unit-cost erasable pins are allowed.

## Exact reduction from three-terminal cut

For strong signless reads modulo 4 and target parity, the possible witness labels are 0,+1,−1. An edge pays one iff it joins zero to a nonzero or two equal nonzero labels. Along a path, a zero-cost continuation is unique: zero continues as zero, and a nonzero flips sign at every step. For a path with fixed endpoints the minimum is zero if this continuation matches, otherwise one (choose the zero-cost continuation up to the last edge). Therefore an even path simulates a unit penalty for **different** endpoint labels; an odd path instead has zero cost for opposite signs, or for two zeros.

Take a unit-cost instance of [Three-Terminal Cut](https://doi.org/10.1137/S0097539792225297) with terminals s₀,s₁,s₂ and m edges. Replace each original edge by a length-two path with its own fresh interior. Fix s₀ to even parity (label zero), add a new target x, and put m+1 internally disjoint length-three paths x→s₁ and m+1 internally disjoint length-two paths x→s₂, with all interiors fresh. Each read is still individual, unit-cost, and modulo 4.

The target x is nonzero in any ambiguity witness. A witness of cost at most m exists: force s₁ opposite x and s₂ equal x, choose any labels for the other original vertices, then minimize along each path. If an orientation at s₁ or s₂ is wrong, each of its m+1 paths pays a unit, so no optimal witness chooses it. Hence the three terminals have the three distinct labels, and the remaining cost is exactly the number of original edges whose labels differ. This equals three-terminal cut: cutting differently labeled edges separates terminals; given a separating cut, color its components by their terminal, assigning arbitrary colors to components with no terminal. This is an optimum-preserving reduction and label certificates give membership in NP.

Deleting x leaves the subdivided bipartite graph, together with disjoint pendant paths. All original vertices are in one bipartition class, and the pendant paths always extend its coloring. The proof does not force a small vertex cover. To remove the one trusted floor, attach m+1 new leaves to s₀ and give each leaf one erasable value read modulo 4 of unit cost. A nonzero s₀ now pays at least one per leaf, either on its edge or on the leaf read, so s₀ is still forced to zero in an optimum. These leaves preserve the transversal bound.

## Why the zero terminal matters

If there are no pins or trusted floors at all and deleting the *target* x makes the strong graph bipartite, the problem **is polynomial time**. Starting from any feasible ternary labeling, activate its zero vertices and choose signs on the formerly zero induced subgraph by its strong-edge bipartition. Weak edges internal to that set become free; strong ones become free as well. Every old zero-to-nonzero edge already cost its full price, so changing its labels cannot increase the cost. The target stays nonzero. Thus some optimum has full support. Switch signs along a bipartition of the strong graph minus x; every strong edge there now pays for differing signs and the strong edges incident to x are unary costs after fixing x to plus. One binary cut solves that case, including unequal costs and shallow edges. The hardness is therefore not caused by one odd-cycle vertex alone: it appears when that vertex can force two opposed signs while a zero terminal must also be retained.

This is distinct from the [full-support MaxCut construction](https://github.com/eliottcassidy2000/math/blob/7dcf5abe937666c7b8fef5d7d2d3344599bf66ff/research/ramanujan_project11_signless_graph_erasure_three_state.md): here full support would *remove* the third terminal and make the remaining near-bipartite problem easy. These are combinatorial fault prices in a supplied chart, not an arithmetic construction of the chart.

Checked the reduction on all 1,096 simple labeled graphs with 3, 4 or 5 vertices, three named terminals, and direct mod-4 minimization at the original vertices. Internal path vertices are eliminated by dynamic programming over all four residues; the replay does not assume the ternary normal form.

```js
function replay(){
const V=[0,1,2,3], step=(x,y)=>Number((x+y)%4!==0);
function paths(l){
let A=V.map(x=>V.map(y=>Number(x!==y)*100));
for(let i=0;i<l;i++)A=V.map(x=>V.map(y=>Math.min(...V.map(z=>A[x][z]+step(z,y)))));
return A;
}
const E=paths(2),O=paths(3);let checked=0;
for(let n=3;n<=5;n++){
 const possible=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)possible.push([i,j]);
 for(let mask=0;mask<1<<possible.length;mask++){
  const edges=possible.filter((_,i)=>mask>>i&1),M=edges.length+1;let cut=Infinity,chart=Infinity;
  for(let z=0;z<3**(n-3);z++){let k=z,c=[0,1,3];for(let i=3;i<n;i++){c.push([0,1,3][k%3]);k=Math.floor(k/3);}
   cut=Math.min(cut,edges.reduce((s,[i,j])=>s+Number(c[i]!==c[j]),0));
  }
  for(let z=0;z<2*4**(n-1);z++){
   let k=z,y=[2*(k&1)];k>>=1;for(let i=1;i<n;i++){y.push(k&3);k>>=2;}
   for(const root of [1,3])chart=Math.min(chart,M*(O[root][y[1]]+E[root][y[2]])+edges.reduce((s,[i,j])=>s+E[y[i]][y[j]],0));
  }
  if(chart!==cut)throw Error(JSON.stringify({n,mask,cut,chart}));checked++;
 }
}
return checked;
}
console.log(replay());
```
