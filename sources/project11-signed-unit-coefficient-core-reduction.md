# Project 11: peel coefficient sharing down to a signed incidence core

This refines [the tagged coefficient-hardness reduction](https://github.com/eliottcassidy2000/math/blob/85dfbfb90e54979946224d23822a6fcec43bafa4/research/project11-coefficient-safe-mark-sharing-is-hypergraph-coloring.md). Work in its isolated coefficient-check model, allowing negative as well as positive unit terms. A variable X_v is an equal mark; using a color is retaining one copy of that marked value. A tag Z_e distinguishes a row of terms with coefficients s_ev in {−1,+1}, with no repeated variable inside a row. The merged coefficient for tag e and color c is the signed sum: sum of s_ev over vertices of color c. Require its absolute value at most the integer cap B≥1. No merging tag coordinates or cancellation between distinct tag rows. Unaffected coefficients must pass their own checks. The model can be realized by a vanishing quadratic with coefficients ±1. Give every X_v mark 2 and let S_e be the signed row sum. For S_e≠0 add Z_e(U_e−V_e) with fresh, globally distinct positive marks for U_e,V_e whose difference is −2S_e. Pick all Z_e marks fresh too. The balancing variables cannot merge with any selectable variable or one another; when S_e=0 skip them. Each tag block then vanishes at the marked point and its unchanged balancing coefficients obey every cap B≥1.

## Local criterion with arbitrarily many pinned colors

Suppose k≥1 colors are allowed. For a row write b_c for the signed balance of variables already pinned to color c and P,N for the numbers of unassigned positive and negative unit terms. The local extension is possible exactly when all three tests pass:

1. sum_c max(0,−B−b_c) ≤ P;
2. sum_c max(0,b_c−B) ≤ N;
3. |sum_c b_c + P−N| ≤ kB.

Necessity follows from deficits, overflows and total mass. For sufficiency, spend the mandatory positive and negative terms from the first two tests to clip all balances into [−B,B]. Pair off remaining opposite signs in any color: each pair contributes zero to the **final** coefficient. All remaining terms now agree in sign. Their total demand fits in the aggregate remaining capacity in that direction by test 3, so distribute greedily. This also constructs an extension. Unused colors are permitted. There is no restriction on intermediate coefficient sizes.

## Exact reduction when each tag has at most two neighbors in the 2-core

Form the bipartite incidence graph of selectable variables and tag rows, and peel all vertices of degree less than two. Every component off the core is a tree or is a tree hung off one core vertex. A tag outside the core can therefore be filled with at most one variable preassigned; an off-core variable attached to a core tag gets assigned as part of filling that tag. For at most one preassigned variable, tests 1–2 are automatic. Thus the first necessary bound is also the exact forest answer for nonempty selectable family:

    k0 = max(1, max_e ceil(|sum_v s_ev| / B)).

When each surviving tag has two core neighbors, only those two colors have to be fixed before extending locally. If B≥2, no pinned color can overflow from two unit terms; if B=1, distinct colors still do not overflow. For B=1 with both core terms pinned to the same color, an overflow is possible only when they share a sign; a single opposite-sign off-core term is then sufficient to repair it. So the sole extra constraint is an ordinary graph edge on the core variables of each **all-one-sign** tag at cap one. Call this graph G; duplicate edges do not matter. Under these hypotheses the exact optimum is

    k_min = k0                 (B ≥ 2),
    k_min = max(k0, χ(G))      (B = 1).

The local criterion proves both directions. In particular one can test feasibility at k=2 by a bipartiteness check, even if the full incidence graph has many cycles. With only one independent incidence cycle, it is the odd cycle of all forced edges that costs another color at k0=2, not odd length alone. For example use cap one and three tags on a cycle of three core variables, each initially bearing two positive terms: all three impose inequality, so three colors are needed. Add one negative leaf term to any one tag: that tag no longer forces inequality, and two colors suffice. An odd cycle with one flexible tag is not equivalent to the original unsigned graph.

The same criterion gives a constructive checker even when tags have arbitrary core degree: color the core variables and test the three displayed inequalities in each row before lifting to the trees. It does not make the residual search easy in general. Nor does the lemma guarantee any stage slack, changed coefficient heights of other term families, or the Project 11 joint B(a,s,n,k) envelope. These are separate checks in the [source-level quotient comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ea09b5fed1f1f7af3533910e3d8aaea22ed577ef/sources/project11-quotient-sharing-and-explicit-joint-envelope.md); we have not established that the released abc/Roth witnesses lie in this quadratic subfamily.

## Archive transfers

- [Hall prices on incidence forests](https://github.com/eliottcassidy2000/math/commit/41f180022b015b04f4806ac101a80b910a15d3e2): keep an interface at the surviving incidence boundary. Here color names at a one-variable interface are interchangeable, so a full Hall-price message is unnecessary.
- [Shell imbalance and adjacent compensation](https://github.com/eliottcassidy2000/math/commit/9b4bf3473a560f6b797644a92fd1944ee66fa31b): total signed mass and local compensation differ; the two overflow tests account for the local deficit before using total mass. The shell recurrence itself is not imported.
- [Score parity as tournament switching invariant](https://github.com/eliottcassidy2000/math/commit/1ce280dbd384eadea75ec02d07eecd8d0b65ca92): identify the precise parity obstruction only after removing flexible constraints. Here it is bipartiteness of the forced graph, not score parity or a tournament switching class.

## Exhaustive local replay

Enumerates all unit-sign rows through length seven, caps one through three, palettes two through four, and every pinned-color type on up to two specified vertices (relabel vertices and colors). It compares the specialized test with brute-force assignments; the proof above also covers more than two pins.

```js
const count=(()=>{
let checks=0;
function feasible(s,B,k,f){
 let a=Array(k).fill(0);for(let i=0;i<f.length;i++)a[f[i]]+=s[i];
 function go(i){if(i===s.length)return a.every(x=>Math.abs(x)<=B);for(let c=0;c<k;c++){a[c]+=s[i];const yes=go(i+1);a[c]-=s[i];if(yes)return true;}return false;}
 return go(f.length);
}
for(let n=1;n<=7;n++)for(let w=0;w<(1<<n);w++){
 let s=Array.from({length:n},(_,j)=>(w>>j)&1?1:-1),S=s.reduce((x,y)=>x+y,0);
 for(let B=1;B<=3;B++)for(let k=2;k<=4;k++)for(const f of [[],[0],...(n>=2?[[0,0],[0,1]]:[])]){
  let force=f.length===2&&f[0]===f[1]&&B===1&&s.every(x=>x===s[0]);
  let pred=Math.abs(S)<=k*B&&!force;
  if(pred!==feasible(s,B,k,f))throw Error(JSON.stringify({s,B,k,f,pred}));
  checks++;
 }
}
return checks;
})();
if(count!==9108)throw Error("bad census");
console.log(count);
```
