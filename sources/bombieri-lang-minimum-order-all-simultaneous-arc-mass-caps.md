# All simultaneous mass-failure caps at the minimum donor order

In the simple strong period-two affine model, the [least order for simultaneous meet and join failure](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f763615fa0e88bd6b4f73d4845d7918eba9cd65/sources/bombieri-lang-donor-sharp-order-simultaneous-mass-failure.md) is B+4 for integer B≥3 at label span B. We classify **all** integer caps producing both failures at this order, in each marked phase. In particular the least cap over all such boards and phases is **B²+B+1**. It is attained by the [arc-minimal board](https://github.com/eliottcassidy2000/abstract-structures/blob/ab918d8dbb3548f8840c2a41ccf8a80aeeb3d5cd/concepts/shared-height/donor-mass-simultaneous-meet-join-minimum-period-two.md), not just by the larger-cap construction. For B=3 the minimum is 13.

## Forced shape and the one free right vertex

Meet failure needs two negative carry weights (B·outdegree − indegree). At order B+4 they are on the same shore of size three; the other shore has B+1 vertices. Opposite-shore negatives would need at least 2(B+1) vertices; a two-vertex negative shore would have only two outgoing arcs and could not reach its opposite shore. Each negative n₁,n₂ has exactly one outgoing arc and all B+1 possible incoming arcs, so has weight −1. Let p be the third small-shore vertex, with outdegree o and indegree i. Then o≥B−1, i≥1, and its weight P=Bo−i is at least 2. Each right weight is at least 2B−3≥3.

Call a right vertex free when it has no arc in either direction with p. A free vertex must be one of the two small negative vertices' targets. There cannot be two free vertices, nor can both negatives point only to the same free vertex: in either case the negatives cannot reach p. Thus a free right vertex is unique when present and has weight 2B−1.

## Cap classification

Write the phase digits with the small shore first. For (0,1) put (M_0=2(B+1)+i), the all-zero-carry mass, and (T=M_0+P-1=B o+2B+1). Let E be the number of arcs.

| Marked phase | All integer caps that break both operations |
|---|---|
| (0,1) | T if there is a free right vertex and P≥2B−2; none otherwise |
| (1,0) | BE−T always; also BE−(M₀−1) if there is a free right vertex |
| All other canonical phase pairs | None |

**Phase (0,1).** A right carry requires all its adjacent left carries, independently of arrow direction. To break meet, the two differences from the rejected meet must each consist of one negative: any positive weight would more than cancel its −1. The meet contains neither negative and therefore no right vertex. Its only possible supports are empty and {p}, giving candidate caps M₀−1 and T. At the first cap only nonempty negative subsets pass, and their joins pass. At T the p-containing accepted sets consist of p with at least one negative and no right. The only way a join can now fail is to combine one such set with an accepted p-free right carry. This is exactly the free vertex condition, and its mass relative to M₀ is 2B−3. Since P−1≥2B−3 precisely at P≥2B−2, this proves the test.

**Phase (1,0).** Complement every carry and replace every label x by B−x; this exchanges the phases and turns a low cap into a high threshold in the (0,1) chart. At a high threshold join failure again forces the two difference supports to be the two negatives. The join has no right, so the only candidate high thresholds are M₀−1 and T. At T two distinct right extensions of {p,n₁,n₂} are both admitted but their meet is not, so both closures fail. At M₀−1 the only rejected support is {n₁,n₂}. Its meet failure requires an admitted right extension omitting p, precisely the free right vertex; the other extension adds p. Complementing gives the second row.

**Other phases.** Equal digits 0 or 1 give global implications along every arc (all forward or all backward), hence only the two constant carries on a strong board. Any outgoing phase digit at least 2 forces that shore’s carries zero. If this happens on the negative shore, meet cannot fail. If it happens on the right, at most one remaining carry has positive mass, so the cap is closed under join: the union of two accepted sets can add only nonpositive weights to the one already containing that positive carry, or to either if neither contains it. This rules out simultaneous failure.

## Number of minimum-order boards

There are exactly **9B+2** unlabeled minimum-order boards with two negative vertices, and hence with simultaneous failure in the reversed phase. To see this, classify the outgoing targets of the two negative vertices. They either coincide or are distinct. At each right vertex record the two adjacency bits (p sends, p receives). Every nontarget right vertex must have the first bit 1. At least one target must have the second bit 1 so that the negatives reach p; this is also sufficient for strong connectivity. As the nontargets are otherwise interchangeable, only the number with the second bit 1 matters.

* Coincident targets: two bit patterns at the target, and B+1 possible counts among the other B vertices, giving 2(B+1).
* Distinct targets: the two target bit patterns are an unordered pair chosen from four types, with at least one receiving bit 1. There are 10−3=7 such multisets and B possible counts among the other B−1 vertices, giving 7B.

A free right vertex occurs exactly when there are distinct targets, one of type (0,0), and the other of type (0,1) or (1,1). This gives 2B boards; precisely those have two different caps in the reversed phase. In the forward phase, the extra inequality P≥2B−2 removes only one of the 2B boards: when B=3, the second target is (0,1), and both nontargets send into p. Thus **2B−[B=3]** boards break both closures in the forward phase. The smallest forward cap B²+B+1 is attained on **B−[B=3]** boards: choose the second target (0,1), and vary how many nontargets send into p subject to the same inequality. The unique arc-minimal board is the case where none does.

## Optimizing the cap

In phase (0,1) the simultaneous cap is at least (B(B-1)+2B+1=B^2+B+1). In the reverse phase the smaller possible cap is (BE-T=B(2B+2+i)-1), strictly larger. To attain the lower bound, send n₁ to r₀, n₂ to r₁, and p to r₂,…,r_B; receive at p only from r₁. All right vertices send to both negatives. Then o=B−1, i=1 and r₀ is free. This is strongly connected and has period two; P=B(B−1)−1≥2B−2. The replay exhausts the possible shapes at B=3 and 4 and checks this construction at larger B.

This is about the marked affine label-mass model, not the Lean coefficient gate or a global descent theorem.

```js
function chart(B,u,v,out,inc){
 const r=B+1,E=[[0,3+u],[1,3+v]];
 for(let j=0;j<r;j++){
  E.push([3+j,0],[3+j,1]);if(out>>j&1)E.push([2,3+j]);if(inc>>j&1)E.push([3+j,2]);
 }
 const n=B+4;let S=1;
 for(let j=0;j<n;j++)for(const [x,y] of E)if(S>>x&1)S|=1<<y;
 // Reaching all from 0 suffices here: every right reaches 0 and the others have outgoing arcs.
 if(S!==(1<<n)-1||!out)return null;
 return E;
}
const pop=x=>{let a=0;for(;x;x&=x-1)a++;return a;};
function exact(B,E,a,b){
 const Q=[];for(let h=0;h<1<<(B+4);h++){
  const L=E.map(([x,y])=>(x<3?a:b)+B*(h>>x&1)-(h>>y&1));
  if(L.every(v=>v>=0&&v<=B))Q.push([h,L.reduce((x,y)=>x+y,0)]);
 }
 const M=new Map(Q),meet=new Set(),join=new Set();
 for(const [x,u] of Q)for(const [y,v] of Q){
  if(!M.has(x&y)||!M.has(x|y))throw Error('lattice');
  for(let t=Math.max(u,v);t<M.get(x&y);t++)meet.add(t);
  for(let t=Math.max(u,v);t<M.get(x|y);t++)join.add(t);
 }
 return [...meet].filter(t=>join.has(t)).sort((a,b)=>a-b);
}
function rule(B,E,out,inc,a,b){
 const o=pop(out),i=pop(inc),M0=2*(B+1)+i,P=B*o-i,t=M0+P-1,C=E.length*B;
 const free=out|inc ? pop(out|inc)<B+1 : true;
 if(a===0&&b===1)return free&&P>=2*B-2?[t]:[];
 if(a===1&&b===0)return free?[C-t,C-(M0-1)]:[C-t];
 return [];
}
for(let B=3;B<=4;B++){
 const F=(1<<(B+1))-1;let min=Infinity;
 for(const v of [0,1])for(let out=1;out<=F;out++)if((out|1|(1<<v))===F)for(let inc=1;inc<=F;inc++){
  const E=chart(B,0,v,out,inc);if(!E)continue;
  for(let a=0;a<B;a++)for(let b=0;b<B;b++){
   const H=exact(B,E,a,b);
   if(H.join()!==rule(B,E,out,inc,a,b).join())throw Error('phase classification '+[B,v,out,inc,a,b,H]);
   if(H.length)min=Math.min(min,H[0]);
  }
 }
 if(min!==B*B+B+1)throw Error('global cap');
}
for(let B=3;B<=7;B++){
 const out=((1<<(B+1))-1)^3,E=chart(B,0,1,out,2);
 if(!E||E.length!==3*B+4||exact(B,E,0,1).join()!==String(B*B+B+1))throw Error('sharp construction');
}

```
