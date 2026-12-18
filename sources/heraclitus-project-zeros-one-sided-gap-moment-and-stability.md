# Quantitative one-sided order test for the project-zeros coupling

## Source edge

At [M79233 lines 115–126](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M79233.lean#L115-L126), `w867610` turns the filtration inequality x ≤ shift(y,δ) into s ≤ t+δ almost everywhere under the joint rank measure. At [lines 134–149](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M79233.lean#L134-L149), `w858248` and `w734201` identify the marginal means, and `w192795` uses δ=0 and reversed mean order to conclude equality. The squared metric is the joint second moment by [M53332, line 31](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M53332.lean#L29-L33). The [MIT reading ledger](https://github.com/AndrewVSutherland/alpoge-anon-claude/blob/91ea0fd91b5fa65ae27c3b5a743ea0b3a856fb14/names/renames.tsv) calls this last declaration `dist_sq_eq_integral_sq_sub`. The parallel [1337 reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/fdcd369af82144e9543786706ea52100278ceea6) has no newer head in this check, and its recent ABC guide is not evidence for a project-zeros comparison map. The constructions below are mathematical extensions of interpreted source edges, not additional Lean theorems or claims about a geometric shtuka.

## Bounded difference and exact endpoint stability

Let μ be the finite joint measure of mass M, put Z=t−s and let Δ be its (unnormalized) mean, the second marginal integral minus the first. Assume Z≥−δ and Z≤D, with D,δ≥0 and D+δ>0. Put E=dist(x,y)². Then

    E ≤ (D−δ)Δ + Dδ M,
    (D−δ)Δ + Dδ M − E = ∫(D−Z)(Z+δ) dμ.

This is the exact chord excess, by expansion. For fixed M and any feasible Δ the bound is sharp: choose Z in {−δ,D} with positive-endpoint mass (Δ+δM)/(D+δ). Such examples can already be made in an atomic Boolean lattice of two pieces with s constant.

There is an exact stability coupling that does not need a new marginal filtration structure. Conditional on Z=z, send the scalar z to D with probability (z+δ)/(D+δ) and to −δ otherwise. This preserves its conditional mean. The expected squared displacement conditional on z is (D−z)(z+δ), by a direct two-term calculation. Consequently the chord excess of the original law is an upper bound on squared transport distance to the unique endpoint law of the same mass and mean, with no normalization for finite measures. In particular the mass at least ε from both endpoints is at most the chord excess divided by ε(D+δ−ε), for 0<ε≤(D+δ)/2. Both claims compare the law of the displacement, not the joint coupling's two original marginals.

With δ=0, E≤DΔ gives quantitative stability for the exact-order source edge. Without a right bound or tail control, the same fixed positive Δ allows arbitrarily large E: give Z=B the mass Δ/B and give Z=0 the remaining mass.

## Sharp finite-moment replacement

Instead of an upper cap, let U=Z+δ≥0 and assume ∫U^p=H<∞ for p>2. Set A=Δ+δM. Then

    E ≤ A^((p−2)/(p−1)) H^(1/(p−1)) − 2δ A + δ² M.

Indeed write U²=U^((p−2)/(p−1))·(U^p)^(1/(p−1)) and apply Hölder. For A>0, set B=(H/A)^(1/(p−1)) and put mass A/B on U=B and the rest on U=0. Feasibility of A,H implies A/B≤M by Jensen, and the two-point law attains equality; A=0 gives U=0. This isolates the missing quantitative input when a proposed mixed-characteristic comparison supplies only a one-sided order and marginal means: it still needs a right-span bound or a higher moment, not another scalar mean. None of the source edges identifies a common chart across distinct primes.

## Integer check of the chord calculation

```js
let n=0;
for(let D=0;D<=24;D++)for(let a=0;a<=24;a++)if(D+a)
 for(let z=-a;z<=D;z++){
  const L=D+a,A=z+a;
  const displacementNumerator=A*(D-z)**2+(L-A)*(z+a)**2;
  if(displacementNumerator!==L*(D-z)*(z+a))throw Error("variance identity");
  if((D-a)*z+D*a-z*z!==(D-z)*(z+a))throw Error("chord");
  n++;
 }
console.log(n);
```
