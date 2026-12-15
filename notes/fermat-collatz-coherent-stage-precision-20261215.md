# Same-address Collatz transport: the exact amount of shared ternary precision

This note uses [Banthia’s binary-path and marked Fourier sections](https://github.com/anotb/collatz-density/blob/e2506e612ad0d5487cf78c55e98f13b6e1a47a91/additive-routing/collatz-routing.tex#L138-L248). It compares **one chosen path** with independent fresh labels that have the same single-stage laws. It is not a proof of Collatz, a change to the published density constant, or a reconstruction of absolute shtuka.

## Source controls

Banthia’s proof fixes both the length and the odd-step count of binary prefixes in its conditional comparisons, retaining phase differences inside the resulting common multiplier. It uses the relation between concatenation and composition of the actual integer-path maps. The Fourier estimate for marked waiting-time slices is a separate substantive input; the calculation below does not improve it.

The [rational-abc reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/RationalAbc/PrimeSelection.lean#L26-L54) explicitly abstracts the vanishing test as PrimeVanishing. In the [original project-11 code mirrored at M56484](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L78-L101), the stage submodule null accumulates the preceding stage and meets factor-indexed tests. One selected prime must give zero evaluation **on the whole final submodule**, not merely on average over one read per factor. This checks the source shape, not equivalence of complete projects; [MIT’s independently checked release](https://math.mit.edu/~drew/alpoge-anon-claude/) and this annotated draft are separate. The [project-zeros source trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f9f3d614d74719a25f686e5ef619d7a6f662170e/notes/heraclitus-released-comparison-measured-carrier-independent-frobenius-labels-20261215.md) finds a common measured carrier, a supplied local Frobenius condition, and independent auxiliary residue coordinates. An exact arithmetic transport must be tested separately.

## The theorem

Fix a binary inverse word w with d ones, and a target cylinder t=t₀+3^b U with b≥d and t₀ valid for w. Let U be Haar-uniform in Z₃. Conditioning on a routing decision that is constant on this target cylinder is allowed. At stage i, let L_i be the binary prefix length and d_i its ones count; both are marked. Read the actual prefix descendant X_i modulo 3^n_i, allowing arbitrary individual precisions and skipped stages (including stage zero if desired). Put
```
e_i = max(0, n_i − (b−d_i)),   e* = max_i e_i,   E = sum_i e_i.
```
The joint transport is uniform on exactly 3^e* tuples. Independent reads with the **same marginals** are uniform on 3^E tuples. The transported tuples occupy fraction 3^(e*−E), and the two laws are at total variation distance exactly 1−3^(e*−E). The missing joint information is E−e* ternary digits. Moreover every coherent tuple yields exactly one residue of U modulo 3^e*, and no finer common residue. Thus the least needed target precision, above the already trusted cylinder, is e* digits, not the presented stage precision and not the sum of precisions.

**Proof.** Banthia’s path formula gives X_i=2^L_i(t−Y_i)/3^d_i, with Y_i the marked phase of the prefix. Consequently
```
X_i(t₀+3^b U) = X_i(t₀) + 2^L_i 3^(b−d_i) U.
```
The coordinate has b−d_i fixed low digits, and, if e_i>0, after removing the base value and dividing by 2^L_i 3^(b−d_i), it reads exactly U modulo 3^e_i. The lower precisions are projections of the highest one. The displayed image size, uniformity and total variation now follow. It also gives an explicit compatibility test: after checking the fixed low digits, compare the recovered residues at each overlap of precisions. A finite selection rule that depends on more target digits can be accommodated by refining the cylinder; no claim is made about conditioning on an arbitrary untracked path selection.

**Example.** Use w=00011 and t=1+9U. The reads at the target, at prefix 0001, and at full w are 1+9U, 5+48U, and 3+32U. Read all three mod 27: they have 3,9,27 marginal values, 729 possible independent triples, and only 27 actual transported triples. The distance is 26/27, despite matching all three marginal laws exactly. A JavaScript replay checked 76 word/cylinder/precision boards by direct inverse-step enumeration.

## What this asks of the arithmetic comparison

A precise transport diagnostic has three parts: exhibit the actual shared source, prove how many low digits each stage fixes, and test the cross-stage compatibility on the digits that remain. The Collatz control has noninvertible forward maps on its ternary cylinders and a marked accumulated translation. Independent auxiliaries, or agreement of marginal Frobenius distributions alone, do not supply such a transport law. The positive algebraic ingredient to look for is a source-level relation establishing the correct coherent image, or a proof that the comparison only uses a quotient on which conditioning to that image is harmless. Neither this control nor the reading edition instantiates that for absolute shtuka.
