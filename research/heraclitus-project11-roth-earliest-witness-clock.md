# Project 11: the optimal integer clock for the Roth witness is the first legal tick

This is an exact reduction of the released auxiliary-witness quantifier, not a new nonvanishing proof and not a reconstruction of absolute shtukas.

## Source edge

- [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) and the [checked EffectiveRoth theorem ledger](https://github.com/AndrewVSutherland/alpoge-anon-claude/blob/d4095ece07abc1a29b3b774a14932f72dc158b13/explorer/data/views/EffectiveRoth/summary.json) establish the context of the theorem and its source closure; this note does not rerun Lean.
- Obfuscated selector [P.M74725, 17–20](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M74725.lean#L17-L20) selects K,h,e,t0 satisfying both `w053542` and `w428036` at the shifted exponent. [P.M10391, 36–66](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L36-L66) defines the actual two-stage witnesses and guard. [P.M56484, 82–87](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M56484.lean#L82-L87) defines the inductive submodule `null`.
- Reading edition at current head f437404: [WitnessSpecs, 41–80](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/EffectiveRoth/WitnessSpecs.lean#L41-L80), [ExplicitCutoff](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/EffectiveRoth/ExplicitCutoff.lean), [Vanishing, 46–60](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/RationalAbc/WeightedPoint/Vanishing.lean#L46-L60). The selector uses the exponent after slack is incorporated; use that value for κ below.

## Exact clock reduction

Fix all parameters except t0, with k>0, and suppose the conditions independent of t0 hold. Write a=4(d+2)/k and r=t0−1. The clock guard is
```
e+1+a <= κ r <= K+e+1,    r an integer >=0.
```
There is no legal clock if κ=0. For κ>0, let r*(e)=ceil((e+1+a)/κ). There is a legal clock iff κ r*(e) <= K+e+1. If the guarded nonvanishing witness exists at any legal clock, then **the same D and the same local P's work at r*(e)**.

To see why, the first-stage weight cap is λ[(1+s)(K+e)−κr], the second-stage cap is 4λh(1+s), and the relation forms, factors, p, τ and evaluation point are unchanged. Lowering r can only increase the first cap since λ>=0. Induct on stage in the actual definition of null: the weight-at-most submodule increases, and sup, inf, multiplication by the fixed multiplier submodule, and addition of a fixed relation submodule are all monotone for inclusion. Thus the old nonvanishing polynomial remains in the enlarged null space. Nothing about the height or the auxiliary bad-prime integer D changes. Conversely the canonical clock is already one of the original choices. The exact exchange is a change to the *witness budget*, not proof that the nonvanishing space is strictly larger.

At fixed K,h and varying e, define the legal candidates by this single ceiling test, and set u(e)=K+e−κr*(e). For positive λ the allowed first cap divided by λ is
```
u(e) + s(K+e).
```
A legal e' dominates e for all allowed s>=0 exactly when e'>=e and u(e')>=u(e). This is the weight-cap dominance relation, not a converse asserting every larger cap changes the submodule. Either way, only suffix-record intercepts among legal e can ever be necessary in the selector. An equal-clock run retains its largest e. This prunes the options without assuming any of the auxiliary-polynomial existence claims.

Example: d=3,k=20,K=18,h=1,n=2,κ=23/10 satisfy the t0-independent side conditions for e=0,1,2. The legal earliest r values are 1,2,2; the cap intercepts are 157/10,144/10,154/10. The e=1 option is redundant uniformly. Options e=0 and e=2 cross exactly at s=3/20: neither dominates the other in the released all-s quantifier. No positive-λ normalization is needed for the proof; when λ=0 both caps are zero.

The useful follow-up in the checked proof is to locate the origins of its actual e and the stage-0 cap, then see if a dominated candidate was used. Increasing r to saturate the *upper* clock guard would instead shrink the available first-stage witness space and is not a justified substitution. This result preserves the released witness at fixed (n,d,k,K,h,κ); it does not reduce k or independently prove a new height bound.
