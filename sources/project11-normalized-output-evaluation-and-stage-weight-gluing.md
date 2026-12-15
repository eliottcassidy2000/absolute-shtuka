# Project 11: the output tested by the vanishing transfer

This answers the marked-output question raised in the [height-laws thread](https://app.slack.com/archives/C0CR5PHT4LR/p1797352758843539). These are deductions by reading the pinned source, not a new Lean build.

1. [VanishingFromLoweredSystem 45–59](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/9bd8b3f61869218701d68d942a93e637ce90778d/Edition/P/ExplicitBounds/V/VanishingFromLoweredSystem.lean#L45-L59) splits a successor-stage element as old term a + fresh term b. The old evaluation is removed by induction. The next call is on b alone.
2. [StageMembershipLifting 66–79, 155–205](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/9bd8b3f61869218701d68d942a93e637ce90778d/Edition/P/ExplicitBounds/S/StageMembershipLifting.lean#L155-L205) builds the *same* homogenized fresh term T_E(b) for every factor f. Each factor membership supplies a potentially different witness of inclusion, through products, relations and earlier stages. None of those witness coefficients is supplied to the subsequent torus evaluation.
3. The observable is not merely the vanishing bit. Let x be the admissible lifted integer Witt point z', let c be the head coordinate of its homogenizer, and let N=p^(n−1)E for the chosen weighted degree E. Write H₀ for the homogenizing head monomial and Φ for weighted substitution. The precise equality extracted from [the homogeneous torus factor, unit dehomogenization and truncated-point substitution](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/9bd8b3f61869218701d68d942a93e637ce90778d/Edition/P/ExplicitBounds/T/TorusRescalingEvaluation.lean#L67-L92) is
```
  ev_z(b) = c^(−N) · ev_x(T_E(b)),     T_E(b)=Hom_N(Φ b).
```
The unit c≠0 follows from the coprime lift congruence, and the [actual vanishing transfer](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/9bd8b3f61869218701d68d942a93e637ce90778d/Edition/P/ExplicitBounds/T/TorusRescalingEvaluation.lean#L164-L216) uses this equality with the right-hand evaluation zero. In particular the exact comparison after lowering is on a *normalized output evaluation*, not separately on the residue of any membership-witness code.

## Coherence across stage weights, without saying padding preserves the cut

If E'≥E and the same substituted polynomial is supported under the smaller cap, the definition adds extra homogenizer head powers:
```
  T_E'(b)=H₀^(p^(n−1)(E'−E)) · T_E(b).
```
Evaluating H₀ at x gives c, so the normalization cancels the padding exactly. The scalar factors multiply along E≤E'≤E'', at any depth where the congruent point and support bound are those of the source. Thus the output evaluation can be compared through a common numerical weight even when the source must use several different membership weights. This identity **does not** assert that padding leaves the fresh term in its original bounded null stage; the membership proof must still run at an allowed cap.

## Interface for a future common presentation

For a fixed prime, factor the linear witness presentation as K→fresh-output space→residue field, with K the exact equalizer kernel. Full membership witnesses are proof data for making the arrow to the fresh land in the bounded null space; their numerical residues are not labels that the torus evaluator requires. In applications where the only target is terminal vanishing, postcompose the marked kernel output with the evaluation row and the stage unit c^(−N) before pricing lookahead. Units do not worsen p-adic depth on a fixed (lifted) presentation. But to use a map assumed to vanish on the rational kernel, that vanishing must be an independently available input; the displayed equality alone does not supply it or prove the terminal arithmetic estimate. It also does not compare different residue fields as one integral coefficient system.

This separates [the short post-factor homogeneous equalizer](https://github.com/eliottcassidy2000/math/blob/023e390d27c9fcdcf0ac384ed78ae1420624ad30/research/project11-post-factor-short-common-kernel-lift.md), [marked output guard digits](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e6ee3030d75d6b5a323ed91ff4ec9929be0f6552/sources/post-factor-kernel-output-sharp-guard-digits.md), and [the finite menu with separate factor blocks](https://github.com/eliottcassidy2000/translations/blob/2e50a55acdac03bde7301f99008c1f5214942382/sources/project11-first-fresh-finite-prime-common-monomial-menu.md). It gives an exact arrow and its overlap factors, not a source-controlled simultaneous height bound.
