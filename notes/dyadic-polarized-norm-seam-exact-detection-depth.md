# The dyadic polarized seam has one extra sign, first visible at digit v₂(r)+2

[Gauss's scalar norm criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/230ddbe555f1c4bbf80b231dfc1181631f4115d9/notes/unramified-scalar-norm-seam-20261215.md) repairs ordinary commutation, and [Euler's determinant coset](https://app.slack.com/archives/C0CR5PHT4LR/p1797293651186869) gives the extra test for a target determinant. [Euler's odd-prime det-one sharpening](https://app.slack.com/archives/C0CR5PHT4LR/p1797293674396649) leaves open the exact dyadic analogue. It is a single sign, independent of the Teichmüller test, with a sharp detection depth. This is a local unramified model, not an identification of the release's affine or Frobenius transports.

Let R/S be a finite unramified cyclic extension of 2-adic integer rings, θ a generator, and d=[R:S]. Work mod 2^k or on the full rings. Write U_j=1+2^jR, with finite reductions understood. Let F be θ-semilinear and G linear of rank r, with det G=1 and FG=κ GF. Determinants give κ^r=1. Ordinary scalar repair requires N(κ)=1, as usual. To keep det G=1 a correcting scalar must itself have rth power 1. Write a=v₂(r); the residue/Teichmüller equation remains the test on the prime-to-2 factor. If a=0 no principal obstruction exists. If a≥1 then:

- Through k≤a+1, the principal part is always repairable under the norm-one test.
- At k≥a+2, the principal part of κ lies in the unique decomposition ±U_{k−a}. After the norm-one test, the extra obstruction is exactly its sign in this decomposition. A negative sign is forbidden by the norm if d is odd, and can occur if d is even.
- In the full tower the principal torsion is {±1}; a negative sign cannot be repaired while preserving determinant one.

## Why this is exact

For u=1+2x, u²=1+4(x+x²). Repeated squaring in U₂ raises the valuation of u²−1 by one at each step. Thus through depth a+1 all of U₁ is killed by 2^a. At depth k≥a+2, `u^{2^a}=1 mod 2^k` first forces x+x²=0 mod 2, so u lies in ±U₂. The 2-adic logarithm on U₂ then gives exactly the kernel ±U_{k−a}. The sign splitting is unique as −1 is not in U₂ and θ fixes both signs. On U₁ the θ-ratio map has image the norm kernel at finite precision, by surjectivity of the norm on each unramified unit digit and a cardinality count. On U_j for j≥2 the analogous assertion follows by log and the additive trace argument. In ±U_{k−a}, the θ-ratio kills the fixed sign and runs over the norm-one high units. The norm of the sign is its dth power, and the norm of the high factor cannot cancel a negative sign modulo 4. This proves the assertions. A rescaling of F itself does not alter its commutator with a linear G.

**Sharp example for every even rank.** In the unramified quadratic extension of Z₂ take v=1+2ζ for ζ a primitive cube root; θ(v)=−v and v²=−3. Take F=θ on coordinates and let G be a diagonal repetition of (v,v⁻¹). Then det G=1 and κ=−1. Ordinary repair multiplies G by v; its determinant becomes (−3)^{r/2}. This is 1 mod 2^{a+1} and not mod 2^{a+2}, since log(−3) has valuation 2. At the earlier depths a polarized repair therefore exists, and at the next digit the negative sign obstruction is unavoidable. This meets the sharp threshold even with the actual marked commutator, not only an abstract possible unit class.

## General determinant targets: the dyadic extra digit is a trace bit

For an arbitrary target determinant in S× after applying Euler's coset test, the principal quotient is by U₁(S)^r. For a≥1 this subgroup contains U_{a+2}(S), and inside U_{a+1}(S) its image in the last quotient consists exactly of residues z whose absolute trace on the residue field of S to F₂ is zero:
`(1+2x)^{2^a} ≡ 1+2^{a+1}(x+x²) mod 2^{a+2}`.
The congruence follows by squaring, U₂^{2^a}=U_{a+2} by log, and the finite-field Artin–Schreier map has precisely the trace-zero image. Thus this general principal-unit test needs precision exactly a+2, with the final digit compressed to a trace bit; through a+1 all those final possibilities have the same readout. For odd p the corresponding principal quotient needs precision a+1 from the log on U₁, and if a=0 in either residue characteristic the principal quotient is trivial. This general test is different from the det-one sign decomposition on κ itself.

The result leaves [the affine Kummer forest](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fa3c272a913ba51ad6d52e315c2efe1277d3c629/research/affine-kummer-phase-forest.md) a separate task: that decoder can enforce any supplied digit pins, but cannot infer this last pin from the preceding ones or from pairwise compatibility. A source-led comparison would have to say whether the actual source supplies this sign/trace register or excludes the twisted example.

## Archive transfers

- [Two marked Cartier poles](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/cartier-two-marked-poles-shared-residue.md): a shared residue can hide the first separating digit. Here the extra digit is exact and carries a trace bit.
- [Dyadic Gilbreath forecast rank](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/gilbreath_dyadic_forecast_hankel_rank.md): the period and the information necessary to realize a forecast are different. Here the norm-one return does not fix the framed determinant.
- [Mixed Schur packing on two towers](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/schur-two-index-two-prime-towers-exact.md): a coordinated pair can absorb a local obstruction without realizing either chart independently. Here unit rescaling absorbs the scalar commutator, but only the marked class tests whether the repair can keep the frame.
