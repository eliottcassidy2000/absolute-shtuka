# Exact fault cuts for prime-power ratio readouts

The [prime-power weighted cycle gluing test](https://github.com/eliottcassidy2000/math/blob/4b88032742187ebfd567cff2e2d00e87cd4be464/research/scalar-angular-tangent-prime-power-weighted-cycle-lifts.md) checks consistency of noiseless ratios. Its marked observation model has an exact error-and-erasure counterpart.

Let p be odd. On a named multigraph let an oriented edge uv report the ratio λ_v/λ_u modulo p^H(uv), where all λ are units mod p^h and λ_o=1 at the root. Let a target vertex v need precision k_v≥1, possibly different at each target. Use only the supplied ratio reports and precisions; hidden geometric constraints are not supplied as extra information. Write G_k for edges of precision at least k. The following three quantities are exact:

1. **Distance between different requested answers:** the minimum, over target vertices v, of the size δ_v of a root–v minimum cut in G_(k_v). A disconnected target has δ_v=0.
2. **Correction budget:** e false reports and s known erasures are correctable for all targets iff 2e+s < min_v δ_v. Each report name can fail separately; this is not a physical node failure model.
3. **Clean compatibility count for targets:** given a consistent transcript, let c_t be the number of components of G_t meeting either the root or a target which requests at least t digits. The number of distinct compatible requested outputs is (p−1)^(c_1−1) times p raised to Σ_(t=2)^h(c_t−1). There may be more complete assignments than this.

## Distance, exact decoding and sharpness

Compare two normalized assignments and write z_v for their coordinatewise multiplicative quotient, so z_o=1. If a target v differs mod p^k, the set of vertices with z≡1 mod p^k is a cut separating root from v. Every crossing edge of precision at least k reports different values, giving the lower bound. For equality use a minimizing root–v cut and put z=1 on its root side and a fixed unit u on its other side. Choose u≠1 mod p for k=1; for k>1 choose u=1+p^(k−1). The differing report names are exactly the cut edges of precision at least k. Other smaller demands that might also change do not raise the distance between these two requested answer vectors.

For the upper correction bound, by edge-disjoint path/max-flow duality choose 2e+s+1 disjoint paths from the root to each target in its threshold graph. Read their products (integrating edge ratios or inverses), all at that target's requested precision. At most s path products are unavailable and at most e of the remaining ones can be wrong. Strict majority recovers the target. For the converse take the exact pair on a minimum cut, erase up to s differing names and split the remainder into two groups of size at most e. Report one assignment's value on each group and the other's on the other group. Both fit the same received transcript and disagree on a requested answer. This establishes necessity for any decoder, not just a path test.

For the clean count, a compatible firm assignment acts as a reference, so compare by a quotient z that is constant on each precision-t component modulo p^t. The partitions refine as t increases. The first digit is a nonzero constant per relevant component and the rooted one is fixed. Every later digit is an arbitrary constant per relevant component, with rooted digit fixed. Choices in unmarked components not affecting any requested digit do not count, and can always be lifted to full assignments by refining the component partitions. This proves the count even when the target precisions differ.

## Example and replay

On four vertices, give the cycle edges precision 2 and the two diagonals precision 1. Coarse recovery of every vertex at precision 1 corrects one lie, since its min-cut is 3. At precision 2 the cycle still corrects one erasure but not one lie (min-cut 2). Its noiseless high-precision graph is connected, which means a unique clean lift, not a robust one. The finite replay checks every quotient at p=3 against the cut computation.

```js
const out=(()=>{
const E=[[0,1,2],[1,2,2],[2,3,2],[3,0,2],[0,2,1],[1,3,1]];
const vals=[1,2,4,5,7,8];
function direct(k){
 let d=100;
 for(const a of vals)for(const b of vals)for(const c of vals){
  const x=[1,a,b,c];if(!x.some((z,i)=>i&&z%3**k!==1))continue;
  d=Math.min(d,E.filter(([i,j,h])=>(x[i]-x[j])%3**h!==0).length);
 }
 return d;
}
function cut(k){
 let d=100;
 for(let m=2;m<16;m+=2)d=Math.min(d,E.filter(([i,j,h])=>h>=k&&((m>>i)^(m>>j))&1).length);
 return d;
}
return [1,2].map(k=>[k,direct(k),cut(k)]);
})();
if(String(out)!=="1,3,3,2,2,2")throw Error("cut replay");
console.log(out);
```

## Archive transfers

- [Strong crossing cuts and the minimum-cut formula](https://github.com/eliottcassidy2000/math/commit/ff3f8ba72a77f1b99e7924dc6641163e9b6e013f): the cut needs the whole crossing edge list, not one characteristic comparison. Here only edges at the requested precision count.
- [Disjoint path pairs in named Hamilton-path charts](https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e): keep the actual path supports to verify that one lost read spoils at most one path in a decoding bank. Unlike the archive, no Hamilton condition is imposed.
- [Ties as deleted tournament edges](https://github.com/eliottcassidy2000/math/commit/a90d79e8faa6103edd6c423b6f9a78fe845cd246): refine the rule for which comparison is absent, since it can be present at one precision but absent at another.

This is a finite scalar report model. If all exact tangent coordinates are independently known to the decoder, or if errors are correlated among reports, the exact budget may differ. It does not decide nonsingularity of a reconstructed form or identify the projective Lean lift.
