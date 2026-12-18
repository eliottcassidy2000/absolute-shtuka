# Two marked coordinates make a unit two-sparse integral bank hard

The [one-coordinate theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb72cff0874660a116f9b307a8e3bc0578a5db19/sources/heraclitus-witt-two-sparse-marked-recovery-maxcut.md) is a rooted cut for a single named basis vector in a signed two-sparse unit bank. This tractability does not extend to a primitive mark with two coordinates. The target here is \(e_s+e_t\); allowed recombination is integral and can be chosen after deletion.

**The robust containment decision is coNP-complete even with distinct \(0,1\) columns, at most two ones per column, and an initially surjective integral bank.** It is enough to use one singleton column. By contrast, if the two-entry columns define a bipartite graph, every integral mark admits a polynomial-time cut-tree solution.

## Component membership over the integers

Represent \(e_i+e_j\) by an undirected edge and \(e_i\) by grounding \(i\). In a connected ungrounded component, a spanning tree reduces the lattice quotient to one generator \(z\) with each \(e_i=\pm z\), according to the tree parity. Each extra graph edge then contributes either zero or the relation \(2z=0\). Consequently the quotient of a bipartite ungrounded component is \(\mathbb Z\), read by the signed sum of the mark, and that of a nonbipartite ungrounded component is \(\mathbb Z/2\), read by its total parity. A grounded component contributes zero to the quotient. This gives polynomial verification of membership after a supplied deletion, with no factorization.

## Exact reduction from Max-Cut

Take a graph \(G\) on \(n\ge1\) vertices with \(m\) edges. Let \(L=m+1\) and \(W=nL+m+2\). Reserve vertices \(s,z,t\), and start with a weighted multigraph encoding these column multiplicities:

- one singleton grounding \(s\);
- \(W\) copies of each edge \(s z,z t\);
- \(L\) copies of each edge \(i s,i z\), for every variable vertex \(i\) of \(G\);
- one unit edge \(ij\) for each edge of \(G\).

The mark is \(e_s+e_t\). Initially every vertex lies in the grounded component, so the bank is integrally surjective. The minimum number of deletions that destroys the mark is exactly
\[
1+nL+m-\operatorname{MaxCut}(G).
\]

To see the upper bound, label \(s=t=+1,z=-1\), and choose a maximum-cut sign assignment on the variables. Delete the singleton and all edges whose endpoint labels do not add to zero. The two attachment groups for each variable cost \(L\); exactly the non-cut graph edges cost one each. The resulting signed linear functional kills the surviving columns and evaluates to 2 on the mark.

For the reverse bound it suffices to consider deletions of cost at most \(1+nL+m<W\). The two protected groups keep \(s,z,t\) in the same component, with \(s,t\) on the same side whenever it is bipartite. If the component remains grounded the mark survives. If it is ungrounded and nonbipartite, the mark also survives by the \(\mathbb Z/2\) test. A failure therefore deletes the singleton and leaves that component bipartite. Take its sign coloring with the fixed labels above and assign 0 to all other components. Every edge violated by this ternary labeling must be deleted. A variable of label zero costs \(2L\); a nonzero variable costs \(L\). One zero thus exceeds the exhibited upper bound since \(L>m\). All variables are signs, giving the exact Max-Cut cost. The [unit-weight Max-Cut theorem](https://doi.org/10.1016/0304-3975(76)90059-1) yields the reduction with fault budget \(1+nL+m-K\) for a requested cut threshold \(K\).

To make the columns distinct, replace each instance of a repeated edge by a fresh length-three path between its endpoints. Fresh interiors ensure that all graph edges, and therefore all columns, are distinct. An intact path imposes the same opposite-sign relation as the original edge. A broken path costs at least one deletion and imposes no relation between its old endpoints. Surviving path fragments attach as trees or form detached components containing no mark. Thus they create no new odd-cycle relation, and deleting one edge from the path simulates deleting exactly one original column. The same minimum deletion cost holds. The fully intact graph is still grounded and connected.

## The bipartite graph case has a cut-tree formula

Suppose the two-entry graph is bipartite before deletions. Switch the signs of the coordinates on one side; the two-entry columns become ordinary incidence columns up to column signs. Add a ground vertex joined by the singleton edges and extend the sign-switched mark by giving ground the negative of the old total. The mark now has total zero. It is in the surviving span exactly when every component (including the extended ground component) has mark sum zero. Equivalently, the exact destructive budget is the cheapest cut whose shore has a nonzero sum.

Compute a [Gomory–Hu cut tree](https://doi.org/10.1137/0109047) with capacities equal to name multiplicities; take the minimum weight among tree edges whose fundamental cut has nonzero sum. To prove optimality, let a graph cut of cost \(C\) have nonzero sum. Every tree edge crossing it has weight at most \(C\), since its endpoints can be separated by that cut. Remove all tree edges of weight at most \(C\). Each remaining component is contained entirely in one shore of the graph cut. If every removed tree edge had zero sum on its fundamental shore, then each remaining component would have sum zero by subtracting the adjacent fundamental shores, contradicting the nonzero sum of the graph cut. Thus a qualifying tree-edge cut costs at most \(C\). The zero mark is never lost.

For example, with a triangle instance the minimum destructive budget for the two-coordinate mark is \(1+3\cdot4+3-2=14\); the one-coordinate mark \(e_s\) in that same graph is already destroyed by deleting the single grounding column. The hardness separation is in the **mark**, not the size of the coefficients, and is not a claim about the actual Lean frame.

## Replay of the ternary cost test

The following checks all 1099 labeled graphs through five variable vertices against the exact formula.

~~~js
function check(n,G){
 const L=G.length+1, N=n+3,s=n,z=n+1,t=n+2;
 const hard=n*L+G.length+2;
 let em=[[s,z,hard],[z,t,hard]];
 for(let i=0;i<n;i++)em.push([i,s,L],[i,z,L]);
 for(const [i,j] of G)em.push([i,j,1]);
 const v=Array(N).fill(0);v[s]=1;let best=Infinity;
 function rec(i){if(i===N){
  if(v[s]+v[t]===0)return;
  let c=1;for(const [a,b,w] of em)if(v[a]+v[b]!==0)c+=w;best=Math.min(best,c);return;
 }
 if(i===s)return rec(i+1);
 for(const x of [-1,0,1]){v[i]=x;rec(i+1);}
 }
 rec(0);
 let max=0;
 for(let x=0;x<2**n;x++){let c=0;for(const [i,j] of G)c+=((x>>i)^(x>>j))&1;max=Math.max(max,c);}
 if(best!==1+n*L+G.length-max)throw Error([n,G,best,max]);
}
let total=0;
for(let n=1;n<=5;n++){
 const a=[];for(let i=0;i<n;i++)for(let j=0;j<i;j++)a.push([i,j]);
 for(let m=0;m<2**a.length;m++){check(n,a.filter((_,i)=>(m>>i)&1));total++;}
}
console.log(total);
~~~
