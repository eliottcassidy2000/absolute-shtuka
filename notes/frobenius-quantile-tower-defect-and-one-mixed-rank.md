# What staged Frobenius descent must carry across the intermediate field

The [rank-quantile descent](frobenius-rank-quantiles-and-filtered-descent.md) preserves mass and nested diagrams. This does not make it compositional across a field tower. There is an exact one-rank correction for a two-chart stage, and a four-line Frobenius example where dropping it changes the final descended flag. All statements concern the same-prime lattice interface, not geometry over Spec Z.

## The profile that survives completion

For any probability distribution of subobjects (with measurable overlaps) use its overlap profile F(Y)=E μ(Y∧X). The preceding supermodular construction applies verbatim to this F, giving Q_t as the greatest maximizer of F(Y)−tμ(Y). Define the compressed profile E(Y)=∫μ(Y∧Q_t)dt.

**E(Y)≥F(Y)** for every query Y, with equality at every Q_t. To see the inequality, restrict the maximization to [0,Y] and call its greatest optimizer R_t. Supermodularity applied to Q_t and R_t forces their join to be globally optimal and their meet to be optimal in the interval: the two original objectives were independently maximal. Thus R_t≤Q_t∧Y. The restricted potential at thresholds 0 and 1 has values F(Y) and 0, so integration of its slope gives ∫μ(R_t)dt=F(Y). For equality at Q_t, split the integral at t using nesting: E(Q_t)=tμ(Q_t)+∫_t^1 μ(Q_s)ds=F(Q_t), by the derivative formula for the unrestricted potential.

**No information about the optimization is lost at this stage:** E(Y)−tμ(Y)≤∫_t^1 μ(Q_s)ds, simply by bounding overlaps by μ(Y) for s<t and by μ(Q_s) for s>t. Equality is attained by Q_t. Any maximizing Y lies in Q_s a.e. for s<t. The greatest optimizer is left-continuous in t: from below, its monotone limit is itself optimal by continuity and cannot exceed the greatest optimizer at the limit. Hence any such Y≤Q_t. In particular compressing twice is idempotent. This contrasts with the field-tower operation, which first adds different coset profiles and then optimizes.

## Exact local correction: one mixed rank per pair and query

For the equally weighted pair A,B, the compressed distribution is half at the join D=A∨B and half at the meet C=A∧B. Proof: clipping any optimizer to [C,D] is lossless or beneficial; on that interval the objective is at most μ(C)/2+(1/2−t)μ(Y), with equality at both endpoints. Consequently its compressed overlap at Y exceeds the true overlap by exactly
```
δ(A,B;Y) = [ μ(Y∧(A∨B)) − μ((Y∧A)∨(Y∧B)) ] / 2.
```
This is half the rank of the inclusion defect; it vanishes precisely when the meet with Y distributes on this pair. The formula is obtained by expanding the original and compressed profiles and using modularity on Y∧A and Y∧B. It uses the **actual** joins and intersections, not a bank of pairwise ranks divorced from their marked subobjects.

For a tower with quadratic intermediate stage, the full orbit is a union of pairs. Staged compression replaces each pair by its meet and join. At any downstream query the exact direct functional is the staged value minus the average of these one-rank corrections. This restores the entire direct optimization one queried Y at a time. An equivalent compositional data type keeps the profile as a functional (with its finite mixture or query oracle): taking orbit averages is associative by coset decomposition, while replacing the profile by its optimizer flag is not. This is an exact repair, not an assertion that the defect can be priced from a fixed finite bank at arbitrary arity.

## Four actual Frobenius charts: the correction is visible

Take K=F₁₆ over F₂. Realize a basis e₀,e₁,e₂,e₃ cyclically permuted by coefficient Frobenius by taking all four conjugates of a vector whose coordinates form an F₂-basis of K; the embeddings matrix is invertible. Let X be the line e₀+e₁. The four orbit lines are the consecutive edges of the cycle. Any three span their common hull W of dimension 3; a plane contains at most two. Directly its rank-quantile flag is W for 0<t≤1/3 and 0 for t>1/3.

Now first take the quadratic pair over F₄. Its two cosets compress to the two opposite-edge planes P,Q, plus two zeros. P and Q meet in the line L spanned by e₀+e₁+e₂+e₃. Recompressing this mixture yields W through t=1/4, L for 1/4<t≤1/2, and zero thereafter. Indeed it is the two-plane profile with half the weight at zero, so the pair formula applies with rescaled threshold. This is not the direct flag. At the median threshold the staged greatest repair is L and the direct repair is zero. On the L query each original edge intersects L trivially, but each opposite-edge plane contains L. The missing δ is exactly 1/2, and subtracting it restores the direct value.

The 4-cycle is a relational construction: two separate pair hulls agree on a named diagonal which neither original pair supported. So this is a concrete same-prime pentagon/composition test for the reconstruction, not evidence that an absolute shtuka has already been glued. The arithmetic next test is whether lattice and Witt comparison maps carry the mixed rank, not whether an individual Frobenius trace is correct.

## Replay of the marked example

The spans and rank comparisons are already visible in the binary subspaces in these coordinates. The proof above works in the full F₁₆ space; the replay checks all 67 binary subspaces.
```js
const lines=[3,6,12,9];
const vals=Array.from({length:16},(_,i)=>1<<i);
const dim=new Map([[1,0]]);
for(let i=1;i<16;i++)for(const [S,d] of [...dim])if(!(S&vals[i])){
 let T=S;for(let v=0;v<16;v++)if(S&vals[v])T|=vals[v^i];dim.set(T,d+1)
}
const spaces=[...dim.keys()];
const [P,Q]=[lines.filter((_,i)=>i%2===0),lines.filter((_,i)=>i%2===1)].map(([a,b])=>1|vals[a]|vals[b]|vals[a^b]);
const L=P&Q,W=spaces.filter(T=>!((P|Q)&~T)).reduce((U,V)=>U&V,65535);
const f=Y=>lines.filter(a=>Y&vals[a]).length;
const g=Y=>dim.get(Y&P)+dim.get(Y&Q);
function arg(fun,num,den){
 let best=-Infinity,M=1;
 for(const Y of spaces){let value=den*fun(Y)-4*num*dim.get(Y);if(value>best){best=value;M=Y}else if(value===best)M=spaces.filter(Z=>!((M|Y)&~Z)).reduce((U,V)=>U&V,65535)}
 return M
}
for(const [n,d] of [[1,8],[1,4],[3,10],[1,3],[2,5],[1,2],[3,4]]){
 let a=arg(f,n,d),b=arg(g,n,d);
 if(a!==(3*n<=d?W:1)||b!==(4*n<=d?W:2*n<=d?L:1))throw Error(n+'/'+d);
}
const deficits=spaces.map(Y=>g(Y)-f(Y));
if(spaces.length!==67||deficits.some(x=>x<0)||g(L)!==2||f(L)!==0)throw Error("tower");
console.log({spaces:spaces.length,hull:dim.get(W),joinIntersection:dim.get(L),maxScaledGap:Math.max(...deficits)});
```
