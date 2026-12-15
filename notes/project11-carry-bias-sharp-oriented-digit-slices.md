# Which digit cuts preserve the selector’s carry-bank bound?

**Result.** For the unit shear on the released finite register model, any coupled cut that is downward closed in the *original* digits preserves named-bank optimality. More precisely, each carry-to-no-carry probability ratio is at most its original product-law value, even with every other carry specified. The same statement holds in the *output* chart only if the middle digit is ordered in reverse. We compute the sharp bound for each orientation and give an ordinary output-lower cut where a parity pool beats every named read.

## Source and reading edition, separately

In the pinned original release mirror, [M17243:150–158](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M17243.lean#L150-L158) implements the temporary update by adding an integer multiple of the canonical representative at a different address. [M83622:86–115](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M83622.lean#L86-L115) constructs the independent inventory adjoining the input and side tables. Neither snippet assumes an auxiliary downset or asserts the result below. The [three-address calculation](https://github.com/eliottcassidy2000/math/blob/53b0890ff43656c2fb30f37fa61e714af07a1fad/research/absolute_shtuka_release_selector_three_address_carry_20261215.md) gives the defect from comparing these unit formulas. The independently maintained [reading edition at 14429153](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/14429153b819b8090dc0b295edef31e9324cb3a6/RationalAbc/UniformTransfer.md) traces the related outer uniform-selection interface, with preliminary estimate and pointwise transfer distinct; I did not identify an exact renamed counterpart to these two declarations in that snapshot. This is a mathematical supplement, not a rebuild or claim about global transport.

## Sharp digit-cut theorem

Write y and z for a middle/donor coefficient, uniform and independent in [0,b−1] and [0,c−1], with 2≤c≤b. Put Y=(y+z) mod b and C=[y+z≥b]=[Y<z]. The pairs (y,z) and (Y,z) both have uniform product law. In the input chart the carry is increasing in y,z. In the output chart it is increasing in b−1−Y,z. Call these the *aligned* orders. In either chart, choose whether to reverse either aligned order and condition on an arbitrary nonempty downset for those orders. Then the sharp maximal conditional probability u=Pr(C=1 | cut) is:

| aligned digits reversed | sharp u | cut attaining it |
| --- | ---: | --- |
| neither | (c−1)/(2b) | full rectangle |
| donor only | (c−1)/b | donor fixed at c−1 |
| middle only | (c−1)/c | aligned middle fixed at b−1 |
| both | 1 | both fixed at aligned maxima |

**Proof.** Freeze all the reversed digits. Each resulting section is downward closed in the still-aligned digits. Under their product measure its indicator has nonpositive covariance with the increasing carry indicator. For completeness, for two increasing functions on a single ordered random variable their covariance is half the expectation of the product of the two differences at independent copies, hence nonnegative. Induction via conditioning gives the result on a product: the conditional covariance term is nonnegative, and the two conditional means are still increasing in the remaining variable. Negating the decreasing function gives the sign used here. Thus the carry conditional on a nonempty section is at most its probability at the same frozen entries with all the still-aligned digits free. The latter only increases as a frozen entry moves up in aligned order. Freezing each at its aligned maximum, which is a *minimum* in the chart’s chosen reversed order, is itself an allowed downset. Hence the claimed maximum really is attained. At z fixed there are z of the b middle digits that wrap; at aligned middle b−1 all but z=0 wrap. This gives the table, including c=b.

## Many coefficients and a rank test

Take independent pairs indexed by i (allow different bᵢ,cᵢ and chosen orientations). The cut may couple every digit arbitrarily, but must be downward closed for the chosen orders. For a fixed raw assignment of all other pairs, the slice in pair i is still a downset. Apply the one-pair bound to this slice; then sum over those assignments whose other carry bits equal a fixed mask v. If μ is the conditional carry law, this proves
```
(1−uᵢ) μ(Cᵢ=1, C₋ᵢ=v) ≤ uᵢ μ(Cᵢ=0, C₋ᵢ=v).
```
The same reasoning works with spectator coordinates held fixed, or averaged later, if each slice in the marked pair is lower in the specified orders. The constant is sharp even given the others: use the one-pair extremal slice times the other full rectangles. For aligned input slices the odds constant is exactly (cᵢ−1)/(2bᵢ−cᵢ+1), not merely at most 1. Where all uᵢ≤1/2 the induced masses are therefore nonincreasing in the carry bits. This supplies the raw-digit hypothesis missing from the [coupled carry pivot bound](https://github.com/eliottcassidy2000/math/blob/dc7403ae21a7630bb9a2a4cdfed2184f9dfddd8b/research/witt_carry_pools_digit_lower_coupled_slices_20261215.md). Any rank-r linear bank over any field has a set P of r pivot columns; keeping nonpivot bits and zeroing the pivots injects each fixed-report fiber into the named zero event on P, without decreasing mass. In particular the weakest rank-r zero detector is attained by a named bank. The conditioned law is not asserted to be a product.

**Exact chart contrast.** An ordinary downset in (Y,z) reverses only the aligned middle. For c=2 its sharp u is 1/2 and the conclusion still holds. For any c≥3 and any b≥c, choose two such identical pairs and the lower output cut Y₁=Y₂=0. The bits are independent with p=(c−1)/c>1/2. Every named one-bit bank then detects with probability p; the binary parity bank detects with probability 2p(1−p)<p. At c=3 this is 4/9 versus 2/3. This failure needs no correlation and no faulty reply: the wrong chart reverses the local bias. That differs from both the earlier even-parity slice (which relied on correlation) and [the noisy determinant-parity bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e2a38e740553a5cb4a3b9f8bd4c0375fb7394778/notes/defect-fault-bank-noisy-parity-tradeoff.md), where parity contributes Hamming distance to a worst-case reconstruction problem.

## Corpus paths and limits

- [Numerology 3](https://github.com/eliottcassidy2000/numerology/tree/main/3) and [38](https://github.com/eliottcassidy2000/numerology/tree/main/38) locate the first bad donor modulus and the separate noisy bank’s total. Neither integer is evidence for a transfer. The [exact versus noisy trace atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/exact-vs-noisy-traces) and [marked dual chart](https://github.com/eliottcassidy2000/abstract-structures/blob/9a9dfbe56e45267133573d85028f07d84b41f291/concepts/marked-integral-lattice/defect-projections-and-projective-dual.md) turn the comparison into two questions: which order does the chart carry, and what loss is the bank pricing?
- [Measured-shear translation](https://github.com/eliottcassidy2000/translations/blob/715a0f260e2471a9a84559c5fc40e2cd00c24e8a/absolute-shtuka/released-measured-shear-and-canonical-carry.md) → [filtered congruence-chart translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/witt-affine-congruence-grid-filtered-rank.md) → [local-vs-global problem tests](https://github.com/eliottcassidy2000/each-problem/tree/main/absolute-shtuka): a bijective chart can preserve cardinality and change the shape of a cut. The next source gate is to identify the actual inequalities in an auxiliary restriction and test their direction in the marked chart, not infer the order from its cardinality or count of rows.
- Three archival draws: [March monotone Gray traversals](https://github.com/eliottcassidy2000/math/blob/84399ca7f478fa08fea1efb82ac9f5355b3ba5b1/05-knowledge/results/gray_code_test_s20fw.out) separate a binary tiling cube from monotonicity of Hamilton-path count; thus choosing bits does not define a useful partial order for every readout. [July lonely-runner folded occupancy](https://github.com/eliottcassidy2000/math/blob/78c7db73f87ec3d30a9a3b88c22ea0d7a6054936/07-reflections/the-spread-bulk-has-no-small-modulus-shortcut-opus-S238.md) has coordinatewise permutations but a global all-occupied obstruction; equality of marginal laws is no proof of an admissible cut. [November Busch Ferrers seams](https://github.com/eliottcassidy2000/math/blob/bd8d2f237d366d5ba1c156d0607363efeedac5d4/05-knowledge/results/chanpak_ferrers_seams_20261115/README.md) make opposite row and column orders explicit; the architecture transfers, not the Hamilton-path bound.
- [Actual logarithmic prime panels](https://github.com/eliottcassidy2000/math/blob/610b3291d6daae8a838e898e18333e20d8e5a948/research/gilbreath_many_logarithmic_actual_composite_exit_panels_20261215.md) preserve the same reduced progression in the phase and second moment. That is another example of keeping the conditioning interface fixed, but consecutive primality and an empty gap are not raw-digit downsets. Neither this criterion nor the finite [named CRT survivor law](https://github.com/eliottcassidy2000/math/blob/a7714e9cf5e3f938716d09729420cd029253e1ae/research/heraclitus_gilbreath_named_CRT_survivor_iid_total_variation_20261215.md) transfers to actual prime neighbors or the prime-2 wall.

## Replay

132,068 nonempty single-pair cuts checked with equality attained for each shape and orientation, and 6,720 edge-odds comparisons on coupled cuts. Run with Node.

```js
const assert=(x)=>{if(!x)throw Error("check");};
let single=0, coupled=0;
for(let b=2;b<=8;b++)for(let c=2;c<=b;c++)for(let s=0;s<4;s++){
  const num=[c-1,c-1,c-1,1][s],den=[2*b,b,c,1][s];
  let sharp=false;
  function rec(y,top,n,k){
    if(y===b){if(n){single++;assert(den*k<=num*n);sharp ||= den*k===num*n;}return;}
    for(let h=0;h<=top;h++){
      let m=0;
      for(let z=0;z<h;z++)m+=+((s&2?b-1-y:y)+(s&1?c-1-z:z)>=b);
      rec(y+1,h,n+h,k+m);
    }
  }
  rec(0,c,0,0);assert(sharp);
}
let seed=31; function rng(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n;}
for(let b=2;b<=7;b++)for(let c=2;c<=b;c++)for(let sample=0;sample<80;sample++){
  const caps=Array.from({length:1+rng(5)},()=>[rng(b),rng(c),rng(b),rng(c)]);
  const n=[0,0,0,0];
  for(let y=0;y<b;y++)for(let z=0;z<c;z++)for(let Y=0;Y<b;Y++)for(let Z=0;Z<c;Z++){
    if(caps.some(([a,t,A,T])=>y<=a&&z<=t&&Y<=A&&Z<=T))
      n[+(y+z>=b)+2*+(Y+Z>=b)]++;
  }
  for(let i=0;i<4;i++)for(let j of [1,2])if(!(i&j)){
    assert((2*b-c+1)*n[i|j]<=(c-1)*n[i]);coupled++;
  }
}
console.log({single,coupled});
```
