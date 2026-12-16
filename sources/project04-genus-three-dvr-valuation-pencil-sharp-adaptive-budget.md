# Sharp pencil budgets for genus-three Picard directions at DVR precision

Let R be a complete DVR with finite residue field of order Q, and let X/R be a smooth proper geometrically connected genus-three curve. Write V=H⁰(X,ω). Take the contact thickness N as known. Let m>0 be the number of residue directions outside the geometric canonical image and assume the image has at least one rational residue direction. A probe is an R-pencil in V that is geometrically basepoint-free on the special fiber. It reports the **length of the cokernel of its two marked torsion actions**, i.e. the minimum of the two valuations, truncated at N. The basepoint-free pencil sequence tensored by ω²L identifies the intermediate quotient of sections with the kernel of H¹(L) → H¹(ωL)². On the two cyclic torsion actions this kernel has the stated length, so it is also the intermediate quotient-generator torsion length. The target is the projective direction modulo π^N off the blind locus, or the one whole blind class on it.

| Contact | Optimal fixed bank | Optimal adaptive bank (worst case) |
|---|---:|---:|
| N=1 | m | m |
| N≥2 | m(Q²−1)Q^{2(N−2)} | m+(N−1)(Q²−1)−1 |

For the Fermat quartic over Z₁₃, m=151: at two digits the figures are **25,368 versus 318**; at three they are **4,287,192 versus 486**. The sharp separation is between fixed and adaptive *valuation probes*, not between section-dimension measurements. No errors in a reported valuation are allowed.

## Each pencil reads a common prefix

The [marked Picard action](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0a1ac1dde4eb8ea1d7b95fcb86476fcc9cf99017/sources/project04-dvr-defect-action-reads-picard-direction.md) gives a primitive functional α modulo π^N, up to a unit, in the two cyclic torsion slots. A probe pencil P is the kernel of a primitive covector β in rank three. Both evaluations vanish modulo π^j exactly when α annihilates P modulo π^j. The annihilator is a rank-one direct summand; since α is primitive this means the two projective covectors coincide modulo π^j. The geometric basepoint criterion for the special fiber is [the canonical-image criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b02d18db84c62c810883f01138e9f15b7d1c4bf1/sources/project04-canonical-pencil-blind-locus-and-test-budget.md). Hence every probe has one chosen off-curve leaf, the report is the longest common prefix with it, and no probe gives a positive report on any blind direction. Every off-curve leaf is available as a probe: lift its primitive covector, take its kernel, and use its good reduction.

Each off-curve residue direction gives one depth-(N−1) tree with branching b=Q², from the two affine coordinates' next digits. All these directions can be realized by actual marks if X has an R-point, as it does in the quartic example. In fact smoothness of Pic lifts the prescribed primitive class at depth N; let A=ω^q L⁻¹ of sufficiently large degree D. To see why the finite residue field does not prevent getting genuine pole marks, fix a special rational point P. Riemann–Roch gives an effective divisor E of degree g on the special fiber with A_k represented by (D−g)P+E. Lift the corresponding numerator section by base change. The reduced support of its special zero divisor has degree at most g+1. For large D, restriction of A_k to that reduced support is surjective by H¹ vanishing, so choose and lift a denominator nonvanishing there. The two sections have disjoint zero supports by properness. Their quotient has the denominator's divisor as its actual pole mark.

## Optimality

**Fixed.** In each deepest sibling group, two children not selected as probes give the same report to every probe. Thus select at least b−1 children in each group. Doing so suffices: a same-parent read separates different parent groups, and within a parent all but one child have an exact-match read. All off-curve leaves have some positive report, unlike the blind class. At N=1 every off-curve residue must be probed.

**Adaptive within a known depth-h subtree.** Testing arbitrary leaves in uneliminated children costs at most b−1 per level: if a probe misses the child it rules that child out; if it hits, its response gives at least as much information as the child. The last untested child may be chosen by exclusion. Conversely an adversary rules out one child per probe until a single unprobed child remains, then repeats inside it. This spends h(b−1) reports; if one child has already been eliminated it costs h(b−1)−1 for h≥1.

**Adaptive with unknown residue.** Try off-curve roots. A zero eliminates the root, and all m zeros identify the blind class. The first positive report either gives two or more digits for free or gives exactly one and eliminates the probed child. For h=N−1≥1 the upper bound is therefore m+h(b−1)−1. For necessity follow the all-zero transcript until the first probe in the last untried root (at least m probes, because without this probe the blind class is unresolved). At that probe report exactly one, leaving b−1 unprobed children in that root, then apply the subtree adversary. This works even if the strategy interleaves roots or asks redundant probes elsewhere. For N=1 the all-zero transcript alone forces m.

## Novelty and archive draws

The [residue-tree atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/residue-tree-precision) suggests comparing complete paths rather than just initial directions; the thickness atlas identifies a separate integer mark. [Ternary carried-twin audit](https://github.com/eliottcassidy2000/math/commit/9d3191377ce0fe9a0361fc92ced259755e2397e5) motivates checking pairs with identical earlier prefixes: here the two unprobed deepest siblings are literal twins. [Collatz last-dip tree](https://github.com/eliottcassidy2000/math/commit/09a64fd5fe1ac64de9b19bb216a6cbe70f54e345) motivates retaining the exact failure index rather than a terminal bit; its descent claim is not used. [One-exit tournament rearming](https://github.com/eliottcassidy2000/math/commit/74ebbdde57da14fae89edffdb0666f7cc300dc44) motivates carrying forward the lone untested continuation; here it is a valid adversarial choice, independently of any tournament existence problem. This is a local, marked, genus-three result, not a global shtuka comparison.

### Independent small-tree minimax and fixed-bank replay (Node.js)

```js

// Root classes, each followed by a complete b-ary tree; -1 is all-zero blind.
function audit(m,b,h){
 let x=[[-1]];for(let i=0;i<m;i++){let w=[[i]];for(let j=0;j<h;j++)w=w.flatMap(s=>Array.from({length:b},(_,k)=>[...s,k]));x.push(...w)}
 const n=x.length,all=(1<<n)-1;
 const ans=x.slice(1).map(t=>x.map(s=>{let i=0;while(i<t.length&&s[i]===t[i])i++;return i}));
 let M=new Map;
 function cost(S){
  if((S&(S-1))===0)return 0;
  if(M.has(S))return M.get(S);
  let best=n;
  for(let a of ans){
   let B=new Array(h+2).fill(0);
   for(let i=0;i<n;i++)if(S>>i&1)B[a[i]]|=1<<i;
   if(B.includes(S))continue;
   best=Math.min(best,1+Math.max(...B.map(cost)));
  }
  M.set(S,best);return best;
 }
 let fixed=n;
 for(let Q=1;Q<(1<<(n-1));Q++){
  let k=Q.toString(2).split('1').length-1;if(k>=fixed)continue;
  let S=new Set(x.map((_,i)=>ans.flatMap((a,j)=>(Q>>j&1)?[a[i]]:[]).join(',')));
  if(S.size===n)fixed=k;
 }
 let adaptive=cost(all);
 if(fixed!==(h?m*(b-1)*b**(h-1):m)||adaptive!==(h?m+h*(b-1)-1:m))
  throw Error(JSON.stringify({m,b,h,fixed,adaptive}));
 return [m,b,h,fixed,adaptive];
}
for(let m=1;m<=4;m++)for(let b=2;b<=4;b++)for(let h=0;h<=3;h++)if(m*b**h<=16)audit(m,b,h);
const z=new Set;for(let a=0;a<13;a++)for(let b=0;b<13;b++)if((a**4+b**4+1)%13===0)z.add(a+13*b);
if(z.size!==32||Array.from({length:13},(_,a)=>a).some(a=>(a**4+1)%13===0))throw Error('quartic');

```

Independent convergence: [the thick-pencil calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4ee088095fa5bfdf1b384e5d1777a9fba9f54582/sources/project04-genus3-thick-pencil-probe-exact-budgets.md) gives the same budgets by reading the intermediate quotient. The extra finite-residue-field step here is realization by a numerator and denominator with disjoint support on the original curve, with no unramified extension.
