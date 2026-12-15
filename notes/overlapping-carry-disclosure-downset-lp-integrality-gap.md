# Overlapping carry flags have a fractional disclosure gap

The [exclusive-color disclosure theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7569dfce1954c3e95c797be5fe088a5d0d329bf2/notes/exclusive-carry-colors-exact-joint-disclosure-entropy.md) gives an optimal deterministic report even against randomized or joint competitors. That does **not** extend to overlapping flags. The following exact finite LP replaces the balanced-cell formula, including a sixteen-address integrality gap certified without floating point. This is an observation model, not a new read from Lean.

## The exact formulation

Let X be uniform on q named raw addresses. Each address has a flag vector v∈{0,1}^d; n_v is its multiplicity. A report is safe if every posterior flag mass function is antitone in the Boolean order. Such a report exists iff n is antitone, since mixtures preserve the inequalities and the constant report suffices. Write U for a nonempty downset. The least conditional raw-address entropy, over randomized reports, is
```
min (1/q) Σ_U x_U |U| log₂|U|   subject to Σ_(U∋v)x_U=n_v,  x_U≥0.
```
For deterministic reports the same formula is exact with nonnegative integer x_U. The maximum deterministic label count is n_0, whether or not the minimum entropy occurs at a prescribed template. Coin flips supply different possible labels, so cardinality is not the right stochastic objective. Subtract entropy from log₂ q to get disclosed mutual information.

**Randomized lower bound.** A finite antitone flag mass is a convex combination of uniform distributions on downsets: take the nested superlevel sets as layers, with weights equal to the layer height times its cardinality. By concavity its entropy is at least the average log₂ of those sizes. The entropy of the raw addresses is no smaller than the entropy of their flags. Average the layers over the reports and rescale each weight by q/|U| to obtain a feasible x.

**Exact stochastic realization.** At input with flag v choose a downset U containing v with probability x_U/n_v. For every other flag in U pick one raw representative uniformly and independently; for v retain the actual input. Report U and the list of its representatives, without distinguishing the original from the decoys. For a fixed output list the probability of that report given any one of its listed raw addresses is x_U/∏_(w∈U)n_w, the same for all of them. Thus the posterior is uniform on this list and the entropy is exactly the LP cost.

**Exact deterministic realization.** An antitone integer count vector in one fiber decomposes into layers by its positive integer heights. Choose a distinct raw representative for each flag in each layer. This refines the fiber into uniform downsets without losing information. Conversely, an integer solution allocates each named raw address to one downset occurrence. Every cell includes a zero, and all cells can be refined into exactly n_0 such layers by this procedure.

**Independent lanes still tensorize for stochastic reports.** Condition the chain rule for flag vectors on the report and the previous flags. Summing the antitone inequalities over the future flags gives an antitone law for the next lane. Its downset layers, averaged over reports and previous flags, recover exactly that lane's original multiplicities, hence cost at least its own LP optimum. Raw-address conditional entropy is at least the sum of these flag costs. Independent products of the one-lane randomized realizations attain it. This does not assert integer-program tensorization.

## A strict, exact gap

Index the masks by their four-bit integer. Take multiplicities
```
[3,2,2,1,1,1,1,0,2,1,1,0,1,0,0,0].
```
Any deterministic optimum has three downset cells after refinement. Of the 113 supported nonempty downsets, exactly 14 unordered triples realize the multiplicities. Their minimum integer entropy product ∏_U |U|^|U| is 2²·4⁴·10¹⁰ = 10,240,000,000,000, achieved with sizes (2,4,10).

Now use the six downsets listed in the replay, with coefficient one half each. Each mask occurs exactly twice its prescribed multiplicity in these six templates. Their sizes are (1,4,4,9,4,10). The product of the six |U|^|U| factors is 64,998,372,267,786,240,000,000,000, strictly smaller than the square of the deterministic minimum. Equivalently one fair coin per address suffices: give each original address two tickets, allocate them to the six templates, and report the cell of the sampled ticket. The payoff is at least 0.02156 additional bits per address. The certified strict gap does not require knowing whether this particular fractional solution is optimal.

**Scope.** This LP keeps the whole flag incidence vector, not just its total weight or individual carry rates. For exclusive flags, deleting a color to zero preserves safety in a uniform balanced cell; arbitrary bit deletion no longer works for overlap. For example the uniform two-bit square is initially antitone; clearing the first bit *only* at 11 doubles the 01 mass without increasing the 00 mass. The strict gap concerns safety for a fixed overlap profile, not the stronger demand of safety after every shrink, or the requirement that a given translation permute report cells.

## Atlas and source boundary

The [powered-head affine code translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/witt-affine-congruence-grid-filtered-rank.md) preserves specified read ranks, not incidences of overlapping flags. In the released [M17243:241–314](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M17243.lean#L241-L314), the opposite probe tails rooted at one register are disjoint at the [source scale](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5f0a6790dc8223be5ebc0198f891660c1b374490/notes/two-sided-source-shear-maximal-safe-exposure-20261215.md). Our obstruction does not touch that theorem. The reading edition [UniformTransfer](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/14429153b819b8090dc0b295edef31e9324cb3a6/RationalAbc/UniformTransfer.md) packages the outer uniform selection; I have not identified a counterpart there that supplies any stochastic disclosure. The [equivariance atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/05ac88236a348389b7c67bb23e89ecc057c504d4/abstract-concepts/carry-odds-entropy-and-equivariant-disclosure.md) and the [absolute-shtuka problem card](https://github.com/eliottcassidy2000/each-problem/tree/main/absolute-shtuka) suggest a separate next test: list the actual joint flags of a transported X-row, then distinguish mere code invariance, label transport, feasible safe disclosure, and deterministic attainability. The [graph-cycle obstruction for overlapping differences](https://github.com/eliottcassidy2000/each-problem/blob/cfaf231228a26f4c721d03d1e78a9bbff47e72b4/gilbreath/overlapping-difference-flags-exact-cycle-obstruction.md) has a different objective, span rather than entropy; its repair cannot be assumed on physical prime panels.

Three historical draws that shaped the certificate: [March fractional simplicial tape](https://github.com/eliottcassidy2000/math/blob/8391737ca96e0211ef6cb74f803c3c4e3f252ce6/05-knowledge/results/fractional_simplicial_s177.out), whose formal fractional coefficients do not themselves give integral combinatorial fibers; [June Lonely Runner atom-bound audit](https://github.com/eliottcassidy2000/math/blob/910c87ddc30841bd46e9633b43cb11ffb277975f/05-knowledge/hypotheses/INDEX.md), whose HYP-2752 keeps exact containment types and checks an LP only in the stated stratum; [November two-state Moore quotient](https://github.com/eliottcassidy2000/math/blob/6d4e7dbe3d88efe0987d6cfd9a1f4e18947ef21e/05-knowledge/results/two_state_binary_torsion_lattice_20261130/README.md), where a quotient is realized in a broader binary class but not by an actual tournament. The transfers are distinctions about admissible realizations, not transfer of a bound between problems.

## BigInt certificate

```js
const r=[3,2,2,1,1,1,1,0,2,1,1,0,1,0,0,0];
const F=[[0],[0,2,8,10],[0,1,8,9],[0,1,2,4,5,6,8,10,12],
         [0,1,2,3],[0,1,2,3,4,5,6,8,9,12]];
const sum=L=>r.map((_,i)=>L.filter(s=>s.includes(i)).length);
const legal=s=>s.length>0 && s.every(i=>r[i]>0 &&
    [1,2,4,8].every(b=>!(i&b)||s.includes(i^b)));
const product=L=>L.reduce((p,s)=>p*BigInt(s.length)**BigInt(s.length),1n);
const S=[];
for(let m=1;m<65536;m++){
  const s=r.flatMap((_,i)=>((m>>i)&1)?[i]:[]);
  if(legal(s))S.push(s);
}
let best=null,w=null,valid=0;
for(let a=0;a<S.length;a++)for(let b=a;b<S.length;b++)for(let c=b;c<S.length;c++){
  const L=[S[a],S[b],S[c]];
  if(sum(L).some((x,i)=>x!==r[i]))continue;
  valid++;const p=product(L);
  if(best===null||p<best){best=p;w=L;}
}
if(S.length!==113||valid!==14||best!==10240000000000n||
   !F.every(legal)||sum(F).some((x,i)=>x!==2*r[i])||
   product(F)>=best*best)throw Error("certificate");
console.log(S.length,valid,best,w,product(F));
```
