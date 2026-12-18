# A flat two-piece degeneration of the odd equal-tag conic algebra

Use the [nine-relation presentation](https://github.com/eliottcassidy2000/math/blob/c0f58ea1149883dd0277f1a436051afab40b6b7a/research/ramanujan-witt-odd-conic-marks-nine-relations-veronese-lift.md) for 2h+1≥3 marked points in odd characteristic. With its notation, put H=K[X,Y,Z], Q=XZ−Y², J=H/(Q), and let E be the second Veronese of K[s,t,w] with X,Y,Z,A,B,C represented by s²,st,t²,sw,tw,w². The original algebra has a flat degeneration to
```
D ×_(J[V]) E[V],       D = H[U,V]/(U²−QV).
```
In particular **the original odd equal-tag algebra is Cohen–Macaulay**. This is not the normal-cone filtration of either the equal-tag or the independently marked model.

## The family and its special fiber

In the nine relations, replace the odd lift data P,R by εP,εR. Thus F0,F1 become ε times themselves and F becomes ε²F. Over ε≠0 the presentations are identified by scaling A,B by ε and C by ε², keeping U,V fixed. At ε=0, the five Veronese pairings involving A,B,C remain; we also have UA=UB=UC=0 and U²=QV. The five pairings imply QA=QB=QC=0 exactly as in the original relation proof with P=R=0 and 2 invertible.

The zero fiber maps to the displayed fiber product. In its first factor A,B,C are zero; in its second Q,U are zero. Both retain V, and map onto J[V]. For surjectivity lift the common H,V part and the two kernels separately. For injectivity split a polynomial into an A,B,C-free part and a part of positive A,B,C-weight, assigning A,B weight one, C weight two, and V weight zero. Every U times the latter part vanishes. If the free part vanishes in D it is already a multiple of U²−QV. If the positive part vanishes in E[V], the Veronese relations reduce it to Q times another positive part, and that vanishes in the special fiber by QA=QB=QC=0. This proves the product presentation.

## Flatness and depth

Write S for plane weight, T for the common tag, and h_H,h_E for Hilbert series. The fiber-product exact sequence gives
```
h_zero = (h_E + (S² + S²T) h_H)/(1 − S²T²).
```
Indeed D is free over H[V] on 1,U, and J has Hilbert series (1−S²)h_H. This is precisely the original series: restricting to the conic gives E, and the kernel is multiplication by Q for tag 0, U for tag 1, and V for tags at least 2, by the [conic-layer argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bce3adcf26e000e8857a8a853685687f64945f4f/sources/witt-conic-independent-cap-marks-finite-generators.md). Each bidegree is a finite module over K[ε], free away from zero and of special dimension equal to its rank. Thus it has no ε-torsion (nor any other torsion), proving flatness.

At the homogeneous vertices D and E[V] have depth four and J[V] depth three. D and J are hypersurfaces; E is free over the polynomial subring K[s²,t²,w²] with basis 1,st,sw,tw. The depth lemma applied to the fiber-product exact sequence gives depth four at the zero-fiber vertex. [Openness of the Cohen–Macaulay locus in this flat family](https://stacks.math.columbia.edu/tag/045U) gives the same at the generic vertex, hence at the original vertex by rescaling. In a positively graded affine algebra each geometric point specializes along its scaling orbit to the vertex. The non-Cohen–Macaulay locus is closed and scaling invariant, so it must be empty.

## A short independent minimality check

In order, the nine original relations have private monomials XB, YB, A², AB, B², UA, UB, U², UC. None is divisible by a term from a different relation. In particular P,R are positive-degree head forms. Inspecting these coefficients gives nine independent classes modulo the homogeneous maximal ideal times the defining ideal. This recovers the [independent minimality result](https://github.com/eliottcassidy2000/math/blob/0c5c774704294bd42500464bb9b1e54e8b104fc4/research/ramanujan-witt-odd-conic-nine-minimal-relations-and-singular-locus.md). Their bidegrees are 2×(h+2,1), 3×(2h+2,2), 2×(h+3,2), (4,2), and (2h+3,3), counting coincidences when h=1.

In contrast to the [normal-cone equal-tag degeneration](https://github.com/eliottcassidy2000/absolute-shtuka/blob/61a14f70fb0acc47b69950b2777ff3402b864e6c/sources/witt-conic-equal-tag-normal-cone-nine-generators.md), this family keeps eight generators and the zero fiber splits into two pieces joined along J[V]. This is the generated conic model, not a degeneration of the full Witt carrier.
