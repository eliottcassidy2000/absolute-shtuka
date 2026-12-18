# Project Zeros: a converse to common-filtration associativity, and its exact repair radius

## Source edge

In the original archive [M99878.lean:235–248](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M99878.lean#L235-L248), `w595814` adds two monotone reparametrizations of the same flag by adding their functions. The stronger [`w566749`, lines 338–351](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M99878.lean#L338-L351) allows an arbitrary third flag, with two such reparametrizations on its left. It invokes [`w363911`, lines 321–336](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M99878.lean#L321-L336): add a positive slope to the inner reparametrization to get a left inverse, reduce to `w288484`, then send the slope to zero by continuity. The two-flag law and shifted-cut convolution are [`w823686,w773403`, lines 34–44](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M99878.lean#L34-L44). The [reading edition at fdcd369](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/fdcd369af82144e9543786706ea52100278ceea6) was unchanged; this is original-source reading with an independent finite-dimensional theorem, not Lean kernel replay or a global absolute shtuka.

## Finite converse and a two-coordinate witness

On a finite-dimensional vector space over any field, a flag is a decreasing real-weight filtration with finitely many jumps. Write F⊞G for the convolution by sums of weights, split in any basis adapted simultaneously to F,G. A common adapted basis exists by the intersection-grid construction in the [ordered flag audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c272f9dc31cc8ffad7ebcd8476cf7d29ca507296/sources/heraclitus-project-zeros-ordered-flag-dyck-distance-envelope.md). Write x_i,y_i for two simultaneous weight lists. The levels of F and G form one common chain iff there is no pair of coordinates strictly inverted between x and y. In one direction two crossing levels give opposing coordinates; in the other a strict inversion gives two incomparable subspaces by placing the thresholds between its weights.

The following condition is equivalent to one common chain:
```
For every third flag Z, F⊞(G⊞Z) = (F⊞G)⊞Z.
```
For the forward direction, split the common chain of F and G simultaneously with Z; the equality is coordinatewise.

For the reverse direction, take an inverted pair. On its two-plane, shift away constants so the lists are (a,0) and (0,b), with a,b>0. Give the line e₁+e₂ the third-flag weight T>a+b, and give weight zero to its complement. Outside the two-plane keep weight zero as well. All three flags and subsequent convolutions split across the two-plane and the other axes. Within the plane, G⊞Z has weight T on the tested line and lower weight b. Hence F⊞(G⊞Z) has weight T there and lower weight a+b, because the high lines of F and G⊞Z are distinct. By contrast (F⊞G)⊞Z has weight T+min(a,b) on that same line and lower weight max(a,b). The defect in the line weight is exactly min(a,b), and the squared flag distance (sum over coordinate squared differences, no normalization by dimension) is 2 min(a,b)². A single named line spike therefore proves any chosen strict inversion. The proof uses no angle, rank inequality, or interpolation near the tested line.

## Sharp shift repair even if the new flags use a different basis

Define the shift distance between F,F' to be the smallest δ≥0 with F(t+δ)⊆F'(t)⊆F(t−δ) for all real t. Put
```
M = max over strictly inverted pairs (i,j) of min(|x_i−x_j|, |y_i−y_j|),
```
using zero for an empty set. Then the smallest radius δ allowed on **both** flags so that the repaired pair associates with every third flag is exactly **M/2**. This optimal radius is intrinsic: an arbitrary flag repair cannot beat it even if it is allowed to change basis.

Lower bound: if δ<M/2, choose a maximizing inverted pair and the midpoint threshold in each weight list. The sandwich makes the repaired F level contain its old high basis vector and exclude the old low one, and the repaired G level do exactly the opposite, because each old gap exceeds 2δ. Those repaired levels are incomparable, independently of the new bases.

Attainment: sort coordinates by x_i+y_i, breaking ties arbitrarily. If moving forward there is a backward x-drop greater than M, the y-increase must be at least that drop to obey sum order, hence this would be an inversion of size greater than M in both lists. The same argument works for y, so every backward drop is at most M. On that order replace each coordinate value z_i (for either z=x or z=y) by max_{j≤i}(z_j−M/2). This is increasing, differs from z_i by at most M/2, and puts the two repaired flags in one common chain. The simultaneous split shift bound follows directly from these coordinate estimates. Thus M is also the maximum line-weight defect from the displayed two-coordinate probes, and half that defect is the exact cost of repairing universal associativity.

The sorted-sum construction and radius were independently checked on 20,000 deterministic pairs of integer weight lists with ties. Compare the [two noisy chord reference stars](https://github.com/eliottcassidy2000/math/blob/e486cede7c109494587ca212d12001359f98ac7f/research/heraclitus-dark-circle-two-star-lipschitz-coordinate-noise.md): a retained positional mark makes an exact local error calculation possible. Here the retained data are the two tested coordinate weights, and the theorem extends to unrestricted finite shift repairs; it is not a statement about a circle measurement, Frobenius transport, or descent over Spec Z.
