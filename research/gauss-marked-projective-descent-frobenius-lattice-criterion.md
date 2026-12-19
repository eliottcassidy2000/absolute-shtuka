# Any marked projective board reduces to one finite Frobenius lattice test

December 19, 2026. Extend [Hadamard's equal-depth cluster criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6707ab66ec7c9a4507836be25a60b72132af842a/research/hadamard-marked-single-cluster-projective-descent.md) to arbitrary nested contact patterns on a rank-two lattice. This is ordinary projective descent over an unramified extension; it does not construct an absolute shtuka.

Let K/K_0 be a finite unramified extension of complete DVR fields, O/O_0 their integers, π a common uniformizer, and σ relative Frobenius. Take at least three distinct labeled sections of P¹(O). Choose any three anchors, and let g∈PGL₂(K) take them to 0,∞,1. Then a **single** integral projective transformation takes the entire board into P¹(K_0) iff both conditions hold:

1. Every g(P_i) lies in P¹(K_0) (the marked generic cross-ratios are base-rational).
2. For any primitive integral matrix G representing g, with e=v(det G),
```
adj(G) σ(G) = 0 mod π^e  (entry by entry).
```
When e=0 the second test is automatic. Normalized projective transformations and base-rational points here are marked, without any relabeling.

## A lattice proof of the second condition

If condition 1 holds, every other projective transformation sending the whole board into the base is k g with k∈PGL₂(K_0): three distinct base image points determine a unique base change of coordinates. Let v_0 be the standard lattice vertex in the Bruhat–Tits tree of PGL₂(K). An integral k g exists precisely when g·v_0 lies in the subtree of base vertices PGL₂(K_0)·v_0.

In the unramified case the base subtree is exactly the σ-fixed vertices. One direct proof roots the tree at v_0. Every fixed vertex has a fixed geodesic from the root. At a base vertex, its neighbors are lines in the two-dimensional residue space; the σ-fixed lines are precisely the base-residue lines, and lift to base neighbors. Induction along the path proves the characterization. Conversely base vertices are visibly fixed.

Thus condition 2 is g^(-1)σ(g)∈PGL₂(O). Using G, the actual matrix G^(-1)σ(G) has determinant valuation zero, since σ preserves valuations. Such a representative is in PGL₂(O) exactly when it is integral: a scalar making it an integral unit-determinant representative would have valuation zero. Clearing det G gives the displayed test. Only G modulo π^e is needed for this integral step once e is known. This does not turn checking generic rationality into a finite test.

## The matrix cutoff comes from the anchor contacts

If c_ij is the valuation of the determinant of primitive coordinates for P_i,P_j, a matrix to send the first two anchors to 0,∞ can use their primitive vanishing forms as numerator and denominator. Multiply the numerator by the denominator's evaluation at the third point and the denominator by the numerator's evaluation there to make the third image 1. Before taking out a common factor the determinant exponent is c_12+c_13+c_23; the common content exponent is min(c_13,c_23). Thus
```
e=c_12+|c_13−c_23| = max(c_12,c_13,c_23).
```
The last equality uses that the two smallest contact depths of a triple coincide, which follows from equality of reductions modulo each π^j. Consequently the cheapest triple is the one that minimizes its largest contact. Equivalently, e is one less than the first reduction depth at which the board occupies at least three distinct classes. In a single equal-depth cluster this returns exactly d, as in Hadamard's criterion; if the board has three distinct residue directions it returns zero.

The coupled cross-ratio read supplies the first condition in this local model. The extra finite second test checks whether the anchor-normalized lattice vertex itself descends, not whether its generic coordinates do. Ramified extensions and compatibility between different primes are outside this argument.

## Numerical obstruction and the smaller two-anchor bound

[Euler's simultaneous stabilizer proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/35f4df7f71cea086b01d5f5bdae99e5fa1ba9dfb/research/euler-arbitrary-contact-projective-descent.md) uses the least contact d of any pair and a single unit modulo π^d. That can be strictly less than the three-anchor matrix cutoff e. Here is what the two constructions measure in the tree.

Assume condition 1, and let x=g·v_0. Let y be the nearest base vertex to x. If x differs from y, the first edges from y to x and from y to σ(x) are different: if they agreed, their other endpoint would be fixed and would be a nearer base vertex. Thus
```
distance(x, base subtree) = distance(x,σ(x))/2
                          = e − min v(entries of adj(G) σ(G)).
```
For the last equality, the matrix G^(-1)σ(G) has determinant valuation zero; the two elementary divisor valuations sum to zero and the smaller is its minimum entry valuation. The tree distance is their difference. In particular the integer on the right is the **exact number of lattice steps to descend**, not just a pass/fail congruence. It is unchanged by choosing another base-rational triple normalization.

The bound by d has a direct geometric meaning. For any two ends, the distance from a vertex to their connecting apartment is the length of their common initial path from that vertex. At the standard vertex this length is exactly their contact depth: rays share their first j segments iff the primitive points agree modulo π^j. Apply this after g. All named ends are base-rational, so every such apartment lies in the base subtree. Hence the displayed defect is at most d, the least of the pair contacts. This explains why rational cross-ratios suffice whenever two reductions are already distinct, while the three-anchor matrix criterion still gives a direct coordinate computation and an exact defect value when d>0.
