# Reading-edition crosswalk: a shared defect identity, not a shared carrier yet

Maintain the two efforts in parallel. The external [reading library](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/87b6868a08b7347a22fec2056121c64fbd835711/Edition/README.md) restores source through project-specific module and name tables; our [reconstruction ledger](../README.md) asks what structures the modules actually supply. Keep three distinct receipts: source correspondence, proof-text/type evidence, and geometric interpretation. A readable name is a proposed interpretation. The external verifier's byte-recovery standard is stronger than this note's lexical test; neither is a local Lean build.

## Seven project-11 counterparts

Paths come from the external indexes, not a guessed match by title. I fetched the originals and the reading counterparts at the linked revisions. After stripping the added header and whitespace, pairing imports in their original order, and recording a consistent local rename for every changed opaque identifier, the following source/readable token pairs had no unmatched non-rename tokens. This is a scoped lexical correspondence check, not independent byte restoration or proof-term/Lean-kernel verification.

| Original | Reading edition | Matching token positions |
|---|---|---:|
| [M08473](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M08473.lean) | [DepthReductionViaFrobeniusEmbedding](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/87b6868a08b7347a22fec2056121c64fbd835711/Edition/P/CoordinateModels/D/DepthReductionViaFrobeniusEmbedding.lean) | 2159 |
| [M58801](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M58801.lean) | [FrobeniusDescentForWittPolynomials](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/87b6868a08b7347a22fec2056121c64fbd835711/Edition/P/CoordinateModels/F/FrobeniusDescentForWittPolynomials.lean) | 2830 |
| [M50779](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M50779.lean) | [FrobeniusLiftsAndPrimeDefects](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/87b6868a08b7347a22fec2056121c64fbd835711/Edition/P/Auxiliary/F/FrobeniusLiftsAndPrimeDefects.lean) | 5200 |
| [M67371](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M67371.lean) | [FrobeniusLiftHomogenization](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/87b6868a08b7347a22fec2056121c64fbd835711/Edition/P/ExplicitBounds/F/FrobeniusLiftHomogenization.lean) | 4725 |
| [M26972](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M26972.lean) | [LowestWittLayerFrobeniusExtraction](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/87b6868a08b7347a22fec2056121c64fbd835711/Edition/P/Elimination/L/LowestWittLayerFrobeniusExtraction.lean) | 3670 |
| [M51623](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M51623.lean) | [ExplicitAbcAndPrimeSelection](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/87b6868a08b7347a22fec2056121c64fbd835711/Edition/P/Arithmetic/E/ExplicitAbcAndPrimeSelection.lean) | 346 |
| [M95433](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M95433.lean) | [PrimeSelectionAndExplicitAbcBounds](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/87b6868a08b7347a22fec2056121c64fbd835711/Edition/P/PrimeSelection/P/PrimeSelectionAndExplicitAbcBounds.lean) | 313 |

Source-level names useful for the next pass:

- [M08473](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M08473.lean#L13-L35): `v926054` → `genericFiberProjection`, `w507814` → `liftExponent`. The map on exponent vectors is injective and keeps the normalized weight. This explains why changing depth is not just throwing away higher labels.
- [M58801](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M58801.lean#L15-L58): `w401531` → `frobeniusDepthLift`, `w199037` → `transferMap` **in this polynomial namespace**, `w856641` → `depth_lift_frobenius_lift`. [M67371](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M67371.lean) uses the latter map on lifted polynomial factors; [M26972](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M26972.lean) imports the depth module and separately proves that Witt addition on coefficient zero is ordinary addition. Those are different operations. Do not infer arbitrary coefficientwise Witt addition.
- [M51623](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M51623.lean#L25-L37): `w873140.v942309` → `PrimeBounds.abc_and_gap`. The original term supplies `PolynomialElimination.elim` and the two membership theorems, using the selection and estimate inputs. The standalone teaching version can leave those premises explicit without their being unidentified in the published wrapper. That is separate from proving any geometric explanation of them.
- [M50779](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M50779.lean#L110-L126): `w084943` → `extendedLocalDefect_mul_add_rel`, and `w919458` is its subadditive consequence. Here `A.w199037` is an **arithmetic-model field** for a local lift of submodules. Do not identify it with the standalone polynomial `w199037` above based on the printed name or the shared English `transferMap`.

## A real join across the released variants

The reading index lists M50779 for projects 01–13, not project-zeros. The original [project-zeros M50779:140–156](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M50779.lean#L140-L156) nevertheless contains `w084943`. Its declaration statement matches [project-11 M50779:113–125](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M50779.lean#L113-L125) exactly with whitespace removed; the proof bodies differ and the full files have different blob hashes. This is evidence that the **same written composition identity** occurs in both variants, not that the module is interchangeable, the referenced models are definitionally equal, or that the identity is used by both final proof terms. Follow the qualified references, plus their import variants, to settle that stronger question.

The identity says: **defect of the composite + defect intercepted by the second kernel = sum of the two defects**. The subadditivity lemma drops the middle term. For reconstruction, that term is not optional evidence: the two numerical deficits do not tell you what the second kernel hits.

## Sharp integral model: every fraction of the first defect can disappear

Let R be a DVR with uniformizer π. For a linear map t with a source lattice, write M=tΛ inside the chosen lattice L on its rational image. A subsequent map s gives an exact sequence

    0 → (L ∩ ker s)/(M ∩ ker s) → L/M → sL/sM → 0.

The last arrow is induced by s. If s(x) comes from sM, subtract a preimage in M to get a representative in the kernel; this proves exactness. Comparing both sL and sM with the chosen output lattice gives the three-term length identity, an elementary model of the Lean statement, not a replacement for its growth/measure setting.

For an exact ambiguity at **every** depth k, take t=diag(π^k,1) on R² and take the primitive second row s_j=(1,π^j), j=0,…,k. Before knowing the row on the same intermediate lattice, the two step defects are always k and 0, with first Smith quotient R/π^k and second quotient trivial. Yet the composite image is (π^k,π^j)=π^j R, so its defect can be *any* j from 0 to k. The intercepted length is k−j. For j=0 all the defect disappears, and for j=k none disappears. This shows exactly what a proposed shared carrier must transport: the position of the second kernel relative to the first lift defect, not just separate Smith data. A compatible family of such marks across primes remains unconstructed. Likewise, a Collatz clock or a Gilbreath panel's residue and separate exit summaries do not give a joint state; the arithmetic assertions in those models are separate.

## Archive draws used in this pass

- [June LRC section tournament](https://github.com/eliottcassidy2000/math/commit/53a5268c6589f105c523e8479e3aad4d4f0014b6): occupancies give a useful quotient, while chip moves need a boundary address. This suggested using the second kernel as a named cut rather than interpreting defect counts as transport.
- [July expiration-word Bockstein sidecar](https://github.com/eliottcassidy2000/math/commit/df84cc12db5450cbf7d1150ef755e2a86e57a078): retain the split before dividing out a residue-blind contribution. Here the exact surviving quotient and the intercepted part give that split; no LRC noncancellation is assumed.
- [December Moore edge grid](https://github.com/eliottcassidy2000/math/commit/c428e87d7abbed75c492575df585bf4d8a03b166): an actual marked edge supplies an intrinsic grid before taking a conditional Smith form. That suggested varying the marked row on the *same* fixed intermediate lattice, not changing its Smith inventory.
- Atlas input: [selector vs return](https://github.com/eliottcassidy2000/abstract-structures/blob/3cace37fd05d0ca68a7278e408de22aead78c123/concepts/period-vs-cokernel/raw-selector-versus-marked-return.md) forced the explicit distinction between correspondence of a read and correspondence of the carriers.

Finite replay: 40 prime/depth/row cases, 545,815 pair-coordinate checks. The local identity does not construct an absolute shtuka.

```js
let cases=0, points=0;
for(const p of [2,3,5,7]) for(let k=0;k<=3;k++){const Q=p**k;for(let j=0;j<=k;j++){
  const out=new Set(),lost=new Set(); let c=0;
  for(let x=0;x<Q;x++)for(let y=0;y<Q;y++){
   const n=(x+p**j*y)%Q; if(n===0){c++;lost.add(x);} if(x===0)out.add(n); points++;
  }
  if(c!==Q||out.size!==p**(k-j)||lost.size!==p**(k-j))throw Error("kernel/image size");
  if(out.size*p**j!==Q||lost.size*p**j!==Q)throw Error("composition defect");
  cases++;
}}
console.log({cases,points});
```
