# Equality and shrink rigidity in the optimal carry disclosure bound

Use the [exclusive-color safe disclosure model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7569dfce1954c3e95c797be5fe088a5d0d329bf2/notes/exclusive-carry-colors-exact-joint-disclosure-entropy.md). Each independent uniform raw address has q values, M neutral, and t_j of color j, with t_j≤M. Let h=1+floor((q−M)/M). A report is safe at the largest permitted tails when every posterior color distribution is antitone in the one-hot coordinates. The entropy optimum is already known. The following identifies **all equality cases**, including randomized reports, and says exactly what the ones robust to arbitrary tail shrink retain.

## Equality forces a product of colors, not a product of raw addresses

For almost every positive-probability report value y in an entropy-optimal safe channel:

1. Its posterior color law is a product of uniform laws on sets {0}∪J_i(y). Each factor has size h or h+1. If (q−M)/M is integral, every factor has size h.
2. Each supported color tuple has exactly one raw representative given y. The posterior is therefore uniform on that graph of representatives. The raw representative of coordinate i *can* depend on other colors.

Conversely these two conditions, together with the given unconditional raw law, attain the sharp entropy bound. For a stochastic channel this can be viewed as a fractional tiling by such posterior support sets: the sum of their posterior weights at each raw point must equal the uniform input mass. For a deterministic channel the cells are disjoint.

**Proof.** In the proof of the entropy bound, equality between raw and color posterior entropies forces zero conditional entropy for the raw address given y and colors. The nested uniform-layer decomposition of each one-coordinate conditional law must collapse to a single distinct uniform law, by strict concavity of Shannon entropy. Jensen's inequality on the convex polygon then forces adjacent support sizes h,h+1 (the single vertex if the mean lies at a breakpoint). Finally fix y and look at the first color coordinate. Its nonzero supported color j has the same probability as zero. For each suffix separately antitonicity bounds the joint mass at (j,suffix) by that at (0,suffix). The equality of the marginal masses forces equality term by term. Therefore that first coordinate is independent of the suffix. Repeat on the suffix, which is still antitone and whose marginals meet the same equality tests. This proves the asserted product, even though the raw sections of the color map need not factor.

## Which optimum survives every coordinatewise deletion of wrap addresses?

Impose the stronger demand that any chosen subset of colored raw addresses may be turned neutral independently in each coordinate without changing the report. An optimal report is safe for **every** such shrink iff, within each report fiber, the raw representative of every **positive** coordinate-color depends only on that coordinate's color, not on any other color. Neutral representatives may still depend on the other coordinates.

For necessity, suppose the representative of a fixed positive color changes along another coordinate's edge from zero to some nonzero color. Such an edge exists whenever the representative is not constant: the other-color product is connected by zeroing. In the first coordinate, delete just the lower endpoint's raw representative of the fixed color. Leave all other coordinates unchanged. The upper color tuple still has positive mass but its lower mate is now absent: no other tuple can create that positive color at the first coordinate, and the other coordinates were untouched. This breaks antitonicity. Conversely constant positive representatives make every deletion a coordinatewise relabeling of colors to neutral, so the independent uniform color factors remain independent and each nonzero surviving mass is at most the neutral mass. This criterion concerns the full family of arbitrary independent deletions; if the released shifts allow only a narrower collection of tail shrinks, necessity need not hold as stated.

**Small separation.** In two coordinates with two neutral and two wrap addresses each, begin with paired product cells. Swapping the two wrap-wrap representatives between two cells can leave their color posteriors unchanged while making a later single-address deletion unsafe. Enumerating the full toy space with the four neutral-neutral anchors fixed gives 13,824 entropy-optimal deterministic balanced-color partitions; 384 survive all deletions and only 12 have every raw cell a Cartesian product. The replay tests the criterion against all deletion masks in that toy model.

## Where the earlier work transfers

The [fiber-affine Newton return](https://github.com/eliottcassidy2000/math/blob/bffa35cedf6642089dc587391198da4392948a47/research/witt_fiber_affine_returns_exact_mixed_newton_code_criterion_20261215.md) preserves suitable evaluation spaces; it does not automatically transport the positive-color section. The [marked carry translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/released-measured-shear-and-canonical-carry.md), [dyadic comparison bank](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/dyadic-staircase-comparison-bank-tensor-code.md), [independent Rule 90 census](https://github.com/eliottcassidy2000/numerology/blob/main/153/rule90-frame-pairs-and-three-scc-tilings.md), and [problem frontier](https://github.com/eliottcassidy2000/each-problem/blob/main/problems/gauss-frontier.ndjson) motivate tracking that section. The other route is [weighted elimination on named cells](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/weighted-elimination-marked-staircase.md), [marked common witnesses](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md), [cap-four numerical contrast](https://github.com/eliottcassidy2000/numerology/blob/main/4/1797257298-reversal-window-and-cap-four-clock.md), and [mixed-precision gluing](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/mixed-precision-unipotent-norm-gluing.md). No source claim is made that the selected Lean X-table itself supplies any such disclosure.

## Replay
```js
const perm=a=>!a.length?[[]]:a.flatMap((z,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[z,...p]));
const P=perm([0,1,2,3]);
let all=0,robust=0,rawProducts=0;
for(const a of P)for(const b of P)for(const c of P){
 let good=true,critical=true,product=true;
 for(let y=0;y<4;y++){
  const x=[[y>>1,y&1],[a[y]>>1,2+(a[y]&1)],[2+(b[y]>>1),b[y]&1],[2+(c[y]>>1),2+(c[y]&1)]];
  critical&&=x[2][0]===x[3][0]&&x[1][1]===x[3][1];
  product&&=new Set(x.map(v=>v[0])).size*new Set(x.map(v=>v[1])).size===4;
  for(let A=0;A<4;A++)for(let B=0;B<4;B++){
   const m=[0,0,0,0];
   for(const [i,j] of x)m[2*Number(i>=2&&!(A>>(i-2)&1))+Number(j>=2&&!(B>>(j-2)&1))]++;
   good&&=m[0]>=m[1]&&m[0]>=m[2]&&m[1]>=m[3]&&m[2]>=m[3];
  }
 }
 if(good!==critical)throw Error('robust criterion');
 all++;if(good)robust++;if(product)rawProducts++;
}
console.log({all,robust,rawProducts});
```
