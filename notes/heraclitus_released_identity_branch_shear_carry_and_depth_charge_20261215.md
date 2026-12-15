# The released comparison does use a shear, but its finite labels do not compose additively

**Source trace and exact finite consequence, not a rerun of the proof.** [MIT Lean release](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html), part 12 SHA-256 `824760f2607481c851d00aa8c5c52718ac53d715400694bda23120e6219d9334`. File references below are under `Arithmetic/project-zeros/src/P/`. This follows both the [shared-carrier trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f9f3d614d74719a25f686e5ef619d7a6f662170e/notes/heraclitus-released-comparison-measured-carrier-independent-frobenius-labels-20261215.md) and the [one-address replacement trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2e30875dd77ddb0aa2a98d23eba7d4f0e218e824/notes/hardy_one_address_comparison_and_nonlocal_floor_moduli_20261215.md). The distinctions are between replacing an address, applying a genuine relabeling on the measured carrier, and transporting a residue between two different moduli.

## The identity-Frobenius branch finds a second fresh label

- `M25603:70–71` uses `M44766.w269596` directly when σ=1, rather than the nonidentity branch's depth-by-depth replacements. `M44766:94–98` invokes `M75580.w052788`: the supplied identity-Frobenius relation puts the image of ι in the roots of z^P−z, and the image already contains the prime field. Thus the log of the residue size is log P here, for a different reason than the terminal estimate in the nonidentity branch.
- `M44766:85–93` evaluates the seed slots `Sum.inl` after removing the side labels and normalizing the weights. `M46242:54–81` gives the exact additive side-label *upper bound* as Σ s_α log |Θ_α|; this is not a general equality.
- `M00998:76–96` creates a second fresh family E uniform on the product of Γ-coefficient alphabets, independent of the **whole** already assembled X-bank. It applies `M37043.v569708` with the seed selection, u=0, discrepancy zero and υ=0. Γ is divisible by the rational prime P. The shift-size witness at `M00998:88–89` says dim(D)·Γ≤τ_inner q_α/4, so in this use q_α>Γ (the inner τ is positive and <1 by `M67883:41–44`).
- There is an actual measured operation inside that cap lemma. `M91243:30–32` defines the shear: keep W itself, and add its **canonical integral-basis vector** to the selected X-coordinate, computed in the original X-alphabet modulo q. All other coordinates stay fixed. `M09048:18–45` packages this fiber translation as a permutation of X-labels for each W-label and invokes `M12605.w707265` for a relabeling k that fixes W. `M93504:30–35` uses the induced exact equality on the local cone and separately proves a small displacement for the combined local object. So there is a real same-carrier relabeling in the proof. It is not the map transporting old stage digits to new stage digits, which the earlier one-address result does not give.

## Precisely what composing these auxiliary labels would lose

In one selected q-slot write T_e for addition by the canonical representatives of e∈(Z/Γ)^D, all components then reduced mod q. Two such translations always compose as permutations. But comparing T_e T_f with T_(e+f mod Γ) leaves q-coordinate difference Γ·c, where c_j=1 iff e_j+f_j≥Γ. This differs as a permutation iff at least one carry appears when q>Γ. For independent uniform e,f, the two prescriptions disagree with probability
```
1 − ((Γ+1)/(2Γ))^|D|.
```
The count follows because exactly Γ(Γ−1)/2 coordinate pairs have a carry; all coordinates are independent. Thus the canonical labeled shear is not an action of the auxiliary residue group. Indeed an action by translations with unit shift 1 on a labeled generator would require q | Γ, since the order of that translation is q.

The smallest cyclic replacement retaining both the old label mod Γ and the additive action by unit shift mod q is Z/lcm(Γ,q): a common generator must have order divisible by both moduli, and this cyclic group realizes both projections. In |D| coordinates use the corresponding product; equivalently the joint map from Z^D has kernel lcm(Γ,q)Z^D. This is an exact repair to **these two finite reads**, not an augmentation of the released theorem.

One caution about the prime read: the *unreduced* difference Γc always vanishes in characteristic P. If P|q it is also invisible after canonical q-reduction. If P∤q, in a single coefficient and conditional on a carry, the two q-residue representatives differ by Γ or Γ−q; a uniform X hits the wrap with probability Γ/q, so the prime-coordinate read distinguishes them with exactly that probability. This assertion is for a coefficient read; after the integral-basis sum in a residue field different coordinate changes can cancel. The released proof uses the individual shear and its estimates, not an equation asserting composition of canonical Γ labels.

## The depth cost also separates

Keep the error before it is rounded into the all-branch bound. With T=sc.T, m=max_α s_α, and A=Λ.v749107 X for the assembled label family, `M00998:59–61`, `M13199:46–50` and `M46242:54–57` give in the identity branch
```
comparison ≤ Σ_α s_α (log P + log |Θ_α|)
             + m(T^(−149) + T^(−300)) + 2‖A.w219048‖.
```
Here T_inner=T^30 and the terms are T√(T_inner^(−10)) and T_inner^(−10); the displayed `w219048` is the exact source norm argument. `M44766:45–53,99` bounds its norm by T³. The package `M44766:137–168` absorbs those errors in β/T and discards two nonnegative charges for the uniform all-branch statement. It does not use the sum of per-stage transition costs when σ=1.

**Result for reconstruction.** The actual theorem exhibits a measurable shear and a comparison bound. The shear fixes the extra label but cannot regard its present canonical residue values as an additive transport parameter; the integer carry is the missing datum. This is more specific than saying that the source never uses transport, and weaker than identifying globally composable Frobenius transition maps. Next source edge: trace the six estimates in `M93504.w882517` to see which one uses actual q-wrap control and which only uses measured relabeling.
