# Project Zeros source ledger: the exact associator for one-jump subspaces

The preceding [pair-law obstruction](./heraclitus-project-zeros-pairwise-filtration-law-gluing-obstruction.md) shows that the source's pairwise laws need not extend to a common joint distribution. A different, internal check is possible: the *filtration convolution itself* has a nontrivial associator, already on ordinary two-step flags. Its size has an exact dimension formula. This is not a claimed flaw in the Lean proof: its precise associativity theorem includes a distributivity hypothesis.

## Pinned source edge

The original [M99878:34–37](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M99878.lean#L34-L37), `w823686`, defines the step of the binary convolution by the join of meets followed by the left-limit operation. [M77897:16–47](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M77897.lean#L16-L47) uses that formula for the lower bound, then `w523642` proves associativity only when taking a meet with the third filtration's step distributes across the indicated finite join. [M65838:106–108](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M65838.lean#L106-L108) separately proves first-moment additivity, with no such associativity conclusion. The reading edition main still pins to [fdcd369](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/fdcd369af82144e9543786706ea52100278ceea6); the audit here is from the original. No new Lean build is claimed.

## Exact associator

Let U,V,W be subspaces of a finite-dimensional vector space E. Write F_U for the filtration with weights 0 and 1, namely E at thresholds t≤0, U for 0<t≤1, and zero for t>1. For integer-jump flags, the original left-limit formula gives the usual finite join of the pairwise meets with combined weight at least the indicated positive level. In particular F_U⊞F_V has steps U+V at level 1 and U∩V at level 2. On convolving with the third flag, every parenthesization has step S=U+V+W at level 1 and step T=U∩V∩W at level 3. The middle step when W is added last is
```
L_W = (U∩V) + ((U+V)∩W)
```
with L_U and L_V obtained cyclically. The other positive level intervals are unchanged.

Set B=(U∩V)+(V∩W)+(W∩U) and
```
δ = dim U + dim V + dim W
    − dim(U∩V) − dim(V∩W) − dim(W∩U)
    + dim T − dim S.
```
The three middle steps contain B. Each has dimension dim B+δ, and each pair intersects **exactly** at B. Thus the relative dimension in either direction is δ, and the convolution of these three flags is associative exactly when δ=0. Even the complete step-rank profile of the three resulting filtrations is identical; rank or mass alone cannot see the difference.

Proof: B lies inside the sum of any two original subspaces and U∩B=(U∩V)+(U∩W), cyclically. After quotienting by B the images of U,V,W intersect pairwise in zero. For example if u−v is a sum of the three pair-intersection terms, absorb the terms in U and V to see that u and v lie in B. Modulo B the middle step L_W is exactly the image of W intersected with the sum of the images of U and V, by the defining formula and B⊂U+V. These three defect subspaces have dimension δ by rank–nullity. Their pairwise intersections are zero. Moreover the W defect is the graph of an isomorphism between the U and V defects: uniquely split its vector into its U and V parts; the two coordinate projections are injective by the zero intersections and surjective by the equal dimensions. Hence **any two middle steps span the same space**, of dimension dim B+2δ. The largest common lower step is B; the smallest common upper step is that span. Either comparable repair costs exactly δ dimensions.

## Independent transport check

Use [M81603:21–23](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M81603.lean#L21-L23) to read the pairing survival table by intersections at named thresholds. Two different middle steps from above lie between the same T and S, and have intersection B. Consequently the canonical law between the two output filtrations has exactly δ units of mass at (1,2) and δ at (2,1); all other mass is on the diagonal. With ordinary dimension, both the absolute-displacement integral and the squared filtration distance are **2δ**. This also follows for absolute displacement by [M65838:128–140](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M65838.lean#L128-L140): relative dimension δ occurs precisely on the unit interval (1,2], and the first moments agree.

Three distinct lines in a plane give δ=1. Their three middle lines really differ, although the three filtration spectra all match. Taking independent copies realizes every nonnegative integer δ. This is a quantitative check on an associativity hypothesis in a single local carrier, not a global comparison for absolute shtukas.
