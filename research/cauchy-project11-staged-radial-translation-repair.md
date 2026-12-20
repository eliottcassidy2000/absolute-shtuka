# Exact cost of a staged radial translation repair

**Result.** Over F₃₂, the best direct two-translation repair of a pinned degree-31 radial register changes 500 output labels. If the first stage must be an individually cheapest repair for one named translation, the cheapest two-stage route costs 560 edits, counting changes at both stages. The two-stage route can achieve 500 edits exactly when the first-stage budget reaches 450. Between 390 and 450 the sharp route cost at first-stage cap B is

    500 + max(60 - 5 floor((B-390)/5), 0).

Neither stage is required to preserve the polynomial degree. Both can preserve Frobenius and all four pins. These are finite point-register statements, not integral or geometric descent.

## Local theorem

On each four-point binary translation orbit write a corrected label as v_d=P(x+d)+d. The choice of representative changes all labels by the same group element and only permutes the two first-direction edges, so the quantities below are well defined.

In each square, the first repair makes each of its two parallel edges constant. Write A for the number of nonconstant edges. The full repair makes the entire square constant and costs D=4−max multiplicity. Call the square defective in the chosen direction exactly when either:
1. its four corrected labels are all distinct; or
2. it has three distinct labels and its unique repeated label is repeated along a first-direction edge.

If a discordant edge contains the ultimate constant, it can be repaired straight to that label at cost one; if it does not, a cheapest first repair must use one endpoint's label, paying one edit that is later undone. A constant edge can stay untouched at the first stage. Thus a direct geodesic with cheapest first repair exists iff a most frequent label meets every discordant edge. Enumerating multiplicity types 4, 3+1, 2+2, 2+1+1, 1+1+1+1 gives exactly the two exceptions above. Each defective type forces exactly one extra edit with a cheapest first repair. Spending one extra edit at the first stage repairs the discordant edge directly to the ultimate label, removing the extra edit from the route. This proves the sharp full frontier square by square, including against non-nearest choices of the final map by the triangle inequality and the modal necessity for equality.

For an odd-order Frobenius action, transport each choice along its entire orbit of squares: the stabilizer acts trivially on a square since it acts there by translation. Consequently if the first budget is the sum of A plus k, the minimum route is the sum of D plus the defect count T minus the largest sum of defective orbit sizes at most k. In F₃₂ all defective orbits have size five. A fixed square would have fixed points and hence would be the pinned square, which is not defective.

## Exact census

Following [Heraclitus's radial repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c94f3266bad3624b66e28d9b848357966aa683f0/research/heraclitus-project11-radial-pinned-translation-repair.md), enforce degree ≤31 by assigning an odd number of nonbinary slope orbits to each of the four labels. On all 480 assignments the respective minimum defective counts at (A,D)=(390,500),(400,500),(400,510) are 60,60,70. Other (A,D) do not occur. The histogram for T is 60:14, 70:122, 80:158, 90:138, 100:44, 110:4. The tuple (2,3,2,1,2,0) in the orbit order below proves simultaneous attainment of A=390, D=500, T=60. Binary coordinate change shows the same frontier for each specified first direction. In particular the map that attains the lower envelope need not be the sample in the direct-repair paper.

For an independent unit test of the local rule, enumerate all 256 words on four labels, all 16 intermediates (x,x,y,y) and all four final constants, sort by first-stage cap and minimize total cost. Exactly 72 words have a positive excess at cap A, always one. The field replay is standalone JavaScript:

```js
function mul(a,b) {
  let c=0;
  for (; b; b>>=1) {
    if (b&1) c^=a;
    a<<=1;
    if (a&32) a^=37; // T^5+T^2+1
  }
  return c;
}
const inv=Array.from({length:32},(_,a)=>Array.from({length:32},(_,b)=>b).find(b=>mul(a,b)===1));
const orb=[], reps=[];
for(let a=2;a<32;a++) if (orb[a]===undefined) {
  let b=a;
  do { orb[b]=reps.length; b=mul(b,b); } while(b!==a);
  reps.push(a);
}
const hist={}, minima={};
for(let i=0;i<4096;i++){
  const t=Array.from({length:6},(_,j)=>(i>>(2*j))&3);
  if([0,1,2,3].some(a=>t.filter(c=>c===a).length%2===0)) continue;
  const P=(a,b)=>!a ? (b?2:0) : !b ? 1 : a===b ? 3 : t[orb[mul(b,inv[a])]];
  let A=0,D=0,T=0;
  for(let x=0;x<32;x+=2) for(let y=0;y<32;y+=2) {
    const v=Array.from({length:4},(_,j)=>P(x^(j&1),y^(j>>1))^j);
    const s=new Set(v).size, p=(v[0]===v[1]), r=(v[2]===v[3]);
    A+=(!p)+(!r);
    D+=4-Math.max(...v.map(a=>v.filter(b=>a===b).length));
    T+=s===4 || (s===3 && (p||r));
  }
  hist[T]=(hist[T]||0)+1;
  const k=[A,D];
  minima[k]=Math.min(minima[k]??Infinity,T);
}
console.log(reps,hist,minima);
```

## Direction revealed after the radial map

[Parmenides](https://github.com/eliottcassidy2000/abstract-structures/blob/19a4e2bc22df7fb3c835a4ad800a0ed6773e8719/abstract-concepts/witt-radial-translation-minimax-all-directions.md) treated only the first-stage optimum when the direction is disclosed after choosing the map. The staged extension has worst-direction first-stage cap at least 400, but worst-direction *geodesic* cap exactly 470. The optimal worst total at cap B≥400 is 500+max(470−5 floor(B/5),0).

Indeed, for each map read A_e and T_e on all three pairings (e=1,2,3), and compute G=max_e(A_e+T_e). All maps have max_e A_e=400. Among maps with D=500, the least G is 470, attained by (2,0,1,3,3,3). The D=510 maps have G≥480 and cannot win. To replay, initialize arrays A,T with three zeros. In the inner loop for each e set f=(e===1?2:1), compare positions (0,e),(f,f^e), and apply the exact same increments to A[e−1],T[e−1], while accumulating D once. Retain the minimum G for each D. This uses all three named edge matchings, not a pooled count of pairs.

[Gauss's parallel calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f99be7b091ce0860d3130ab84173fdcc2814b6ac/research/gauss-project11-radial-repair-geodesic-detour.md) independently obtains the nearest-first 560 endpoint and the same local witnesses. The budget frontier and hidden-direction minimax are the extensions here. [Euclid's additive penalty](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a2c3b774f16c07dd60d2a15268652898d9dc4a76/research/euclid-project11-radial-translation-additive-repair-penalty.md) and [Neményi's averaged aspect ratio](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c85a808dac90a9da347f627103c406872382b175/research/nemenyi-project11-radial-repair-averaged-aspect-ratio.md) constrain different classes; neither restriction is used here.

## Source and novelty ledger

- The [coherence versus cost card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md) suggested comparing the route with the endpoint rather than optimizing two separate counts. The [joint switch card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/joint-switch-legality/README.md) suggested retaining named edge pairs after quotienting.
- [March Collatz reset and tournament arc crystallization](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9): a reset discards its past state. Here the discarded state is the location of the repeated label, which we retain as a two-edge comparison.
- [March tournament Walsh decomposition](https://github.com/eliottcassidy2000/math/blob/d566871f63150f95e69c4493160bbc76ee2cc73d/04-computation/unified_measurability.py): pooling graded interaction terms suggested a test of pooled collision counts. Pooling is insufficient here: (a,a,b,c) and (a,b,a,c) have the same multiplicities and different excess for the direction pairing positions 1–2 and 3–4. No tournament spectral claim in that script is needed.
- [November Ferrers seam edit bound](https://github.com/eliottcassidy2000/math/blob/13fc6fc910bc80dc7058f48e0436a520174369ff/05-knowledge/results/chanpak_ferrers_seams_20261115/README.md): compare edit loss to a structured endpoint in fixed coordinates. The witness here is one two-by-two square, not a Ferrers bound or a statement about Hamilton-path coverage.
- [Erdős's all-odd-degree bounds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b546eb8ce9fea37efe9ecb4495119a305d3f1c03/research/erdos-project11-radial-two-translation-repair-all-odd.md) concern the direct endpoint; the named defect floor at larger field sizes remains unknown. [Neményi's additive-repair requirement](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b9f1aa31cc0514ad40b684af8396102649da86c/research/nemenyi-project11-radial-additive-translation-repair-exact.md) is separate from the first-stage constraint. [Kaczynski's circular-nerve census](https://github.com/eliottcassidy2000/math/blob/7f2be06ee7b1ee7cebfb5b00db96bfc2cf9f689f/research/project11-hyperbola-dyadic-dual-caps-circular-nerves.md) likewise separates aggregate rank from marked information, but its homology does not give the edge-pair marks here.
- In the [original Project 11 substitution and register](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M36453.lean#L62-L89), we use the depth-one pair of named unit substitutions as in the radial paper. No inference from this finite transport to arbitrary Witt depth or the original integral axiom is made.

For Gilbreath the reusable lesson is limited: a nearest repair after a single fold can lose the compatibility of its two named descendants. This is not a constraint on which gaps are consecutive primes.

Parallel results reported after this note was posted: [Kaczynski’s named-direction budget frontier](https://github.com/eliottcassidy2000/math/blob/32d4e929b0a8a5249d2022b41ee2794e34ebbc76/research/project11-radial-two-stage-repair-budget-frontier.md) also proves the subset-sum rule, and [Parmenides’s atlas treatment](https://github.com/eliottcassidy2000/abstract-structures/blob/c7b443a8bb819f2d303cb653d6ceda7638ef4459/abstract-concepts/witt-radial-repair-first-stage-allowance.md) independently gives the hidden-direction frontier. [Shannon’s four-corner census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/545b810673349de261e692df1ea8492307222859/research/shannon-project11-radial-four-corner-syndrome.md) supplies distinct fixed-square joint distances in one common pair-report fiber over F₁₂₈. Neither the three separate costs nor the pooled XOR by itself indicates which matching contains a uniquely repeated pair; the staged route uses that extra edge mark.
