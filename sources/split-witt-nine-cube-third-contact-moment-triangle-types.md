# The third contact moment is an exact triangle-type comparison

In the [nine-cube saturated histogram](https://github.com/eliottcassidy2000/math/blob/08a8193fb90a166344b305212ec5157eea253ade/research/split-witt-nine-cube-saturated-contact-spectrum.md) the first moment is universal and the second compares distance bands. One can cross-check the third moment without enumerating millions of opposite shores: use six triangle types and the two named neighbor sets.

For a fixed even shore A_i write W_i for its odd neighbors, and take the opposite shore uniform in the cube-isometry orbit of A_j on odd parity. Let T_j(τ), Q_i(τ), O(τ) be the counts of *unordered* triples of type τ in A_j, W_i, and the full odd face. The type is the sorted three pairwise distances. Then
```
E[c(c−1)(c−2)] = 6 Σ_τ T_j(τ) Q_i(τ)/O(τ).
```
For a specified labelled triple x,y,z, translate x to zero; the counts of coordinates with (y,z)=(1,1),(1,0),(0,1),(0,0) are fixed by its three named distances. Permuting coordinates therefore matches any other triple with those distances; permutation of vertices handles the sorted ordering. The final translation has the required parity. This proves transitivity and the averaging formula without any independence assumption.

The direct three-loop counts on the two 20-word representatives and their 180-word neighbor sets are as follows, using the [source representatives](https://users.aalto.fi/~pat/opt/20_4.txt) as named in the histogram:
```
type       T_A  T_B    Q_A     Q_B     O
4,4,4      368  408    109616  112872  322560
4,4,6      432  416    221808  222064  645120
4,4,8       84   92     26004   25348   80640
4,6,6      144  120    169920  164880  483840
4,6,8       96   88     42432   40088  129024
6,6,6       16   16     25488   23936   71680
```
The factorial moments are 279727/120 for AA, 130409/56 for AB and BA, and 3915697/1680 for BB. They agree with the large histogram but need only these local triangle counts.

## Why the same compression stops at four names

For ordered four-tuples translate the first word to zero. At each coordinate the other three words have a three-bit signature. Pair distances fix all single and double overlaps, but the count of signature 111 remains an additional integer. Given that triple overlap, inclusion-exclusion recovers all eight signature sizes, so exactly one added scalar classifies the labelled orbit under permutations and translation.

For example in Q₉ two ordered quadruples (0,15,51,85) and (0,15,51,60) have all six pair distances four, and all words even. The support intersection of the last three words is respectively one and zero. They lie in different affine cube-isometry orbits even if reordering is allowed: the XOR of all four words has weights four and zero, respectively. Thus an exact fourth-moment analogue must keep a mixed overlap not read by the six pair distances. The same named-register distinction appears in tournament arc edits, but the cube-isometry action here is not tournament relabelling.

This is a finite contact comparison, not arithmetic Frobenius gluing.
