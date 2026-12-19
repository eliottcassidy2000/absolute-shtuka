# Project 11: transporting the sharper valuation charge through the two stages

This is the downstream edge from the [exact valuation-slot audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1d797b551a25aa97c92e52f16cdd597c344865be/sources/heraclitus-project11-optimal-valuation-slots-and-last-rounding-tie.md). The reading edition's main is still `f20031208292fad021f0f4433de15fa0b350dc5a` (comparison with that pin is identical). Here are two independent refinements: a weaker sufficient balance for the *unchanged* first-stage point, and the sharp binary homogeneous exponent available in the second-stage division. Neither is a claim about the missing global shtuka or an end-to-end Lean proof.

## Original and reading-edition checkpoints

- [M41697, lines 25–32 and 87–114](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M41697.lean#L25-L32): `v495401` and `w911179` are the factor exponent profile and stage bounds; [`w475321,w551207,w177155`](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M41697.lean#L87-L114) are the decomposition statement, degree balance, and point/weight contract.
- [M53227, lines 141–227](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M53227.lean#L141-L227) is stage zero; [lines 228–271](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M53227.lean#L228-L271) is stage one. Reading edition: [RadicalAndLogarithmicPointWeights](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f20031208292fad021f0f4433de15fa0b350dc5a/Edition/P/Abc/R/RadicalAndLogarithmicPointWeights.lean).
- [M34862, lines 58–108](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M34862.lean#L58-L108) constructs the stage-one product by homogeneous division and maps the two homogeneous quotients into Witt pieces. Reading edition: [SecondStageWeightProductReduction](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f20031208292fad021f0f4433de15fa0b350dc5a/Edition/P/Abc/S/SecondStageWeightProductReduction.lean).
- [M03901, lines 23–83](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M03901.lean#L23-L83) consumes the point and both stage bounds in the prime-selection contradiction. The exponent profile is passed there explicitly, so changing a stage-one factor requires retaining the matching certificate membership. Reading edition: [RadicalContradictionViaWittEvaluation](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f20031208292fad021f0f4433de15fa0b350dc5a/Edition/P/Abc/R/RadicalContradictionViaWittEvaluation.lean).

## Stage zero: a sharper balance with no change to the point

To avoid confusing the prime-cutoff parameter elsewhere called B, put F=4(m+1)^2, L=log c, A=log a+log b, R=log rad(abc), and α=1−2/r (here r≥2). With the original valuation constructor, the first-stage unnormalized weighted sum is at least

    (αD−F)(A+L) − αD R.

Indeed the source's fixed q=ceil(v/r) now gives gain ≥α(v−1) in each prime valuation, and the weighted factor-log cost is at most A+L. The natural truncation of the factor exponents can only increase this lower bound. No alternative decomposition is needed.

The required unnormalized threshold, including the reciprocal k reserve, is

    DA+(N−2D)L+4L/k.

Subtracting gives the exact remaining sufficient expression

    ((α+2)D−N−F−4/k)L − ((1−α)D+F)A − αD R.

Under the same original hypotheses A≤2L and R≤(1−1/j)L, it follows that one may use

    N+3F+4/k ≤ D [2 + 1/j − 4/r − 2/(rj)]

in place of the source's sufficient balance N+3F+1≤D[2+1/j−6/r] at this numerical step. Even if 4/k is rounded up to 1 as the source does, the right-hand side recovers exactly (2D/r)(1−1/j). For j=1 the coefficient gain is zero. This inference uses the strengthened concrete witness from M63695, not the weaker generic decomposition property `w475321` in isolation. In particular it does not automatically let one just edit the signature of `w232470`.

The old stage-one point inequality is independent of these replacements. It still reads the two actual values b,c and uses v495401's old exponent 3κ+2. Thus the sharper stage-zero balance is compatible with leaving the old stage-one profile intact.

## Stage one: the division step permits exactly one more exponent

Let κ≥1, M=4κ+2, T=(y(x+y))^(2κ+1), and ℓ either y or x+y. For every nonzero homogeneous H of degree δ≤κ over a field, there are homogeneous Q₁,Q₂ such that

    T = H Q₁ + ℓ^(3κ+3) Q₂.

In fact the same proof allows any E≤M−δ+1 with E≥δ. Write H=ℓ^s H₀ with ℓ not dividing H₀. Both H and T have a common factor ℓ^s, since s≤δ≤κ. Choose the other linear coordinate u independent of ℓ. The leading u-coefficient of H₀, of u-degree δ−s, is a nonzero scalar. Divide T/ℓ^s by H₀ as a polynomial in u with coefficients in the ring of polynomials in ℓ. The homogeneous remainder has u-degree at most δ−s−1; every term thus has ℓ-degree at least (M−s)−(δ−s−1)=M−δ+1. Restoring ℓ^s preserves divisibility by ℓ^E, gives quotients of degrees M−δ and M−E, and also handles constant H₀ by zero remainder.

The universal endpoint is sharp: over a field of characteristic zero, take H=x^κ and ℓ=y. The term x^(κ−1)y^(3κ+3) in T has nonzero coefficient binom(2κ+1,κ−1). Modulo x^κ it rules out divisibility by y^(3κ+4). The same witness works in every characteristic above 2κ+1. Thus the original `δ+(3κ+2)≤M` check in M34862 leaves one genuine integral unit in the homogeneous division lemma, but not two. At E=3κ+3 the second quotient degree becomes κ−1 and remains nonnegative and below the original k minimum. Raising the exponent would increase the stage-one log sum by (log b+log c)/(4 log c); it is an option only if the matching Witt membership profile is revised too. The independent stage-zero improvement above does not need that option.

## Exact replay of the division witnesses

For H=ℓ^s(u+ℓ)^(δ−s), homogeneous division reduces to division of the dehomogenized T by (u+1)^(δ−s). This checks the quotient exponents explicitly on both ports; the all-H proof is the homogeneous argument above.

```js
function bin(n,j){let x=1n;for(let i=1;i<=j;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
for(let k=1;k<=40;k++){
 const M=4*k+2,E=3*k+3;
 for(let delta=1;delta<=k;delta++)for(let s=0;s<=delta;s++){
  const d=delta-s,n=2*k+1;
  // In coordinates u=x, ell=y (or u=-x, ell=x+y),
  // T/ell^s has dehomogenization (1+u)^n.
  const R=Array.from({length:n+1},(_,i)=>bin(n,i));
  for(let j=n;j>=d;j--){const c=R[j];for(let i=0;i<=d;i++)R[j-d+i]-=c*bin(d,i);}
  for(let i=0;i<d;i++)if(R[i]!==0n&&M-i<E)throw Error("remainder degree");
 }
 if(bin(2*k+1,k-1)===0n||M-(k-1)!==E)throw Error("sharp monomial");
}
```

This is ordinary graded algebra and exact logarithmic accounting within the released Project 11 dependency chain; it is not a new global radical estimate.
