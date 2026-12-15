# Same-address tensor projection: an integral tournament lift test

## Source edge

In [Chowla/Direct/Fiber.lean](https://github.com/Vlado-V/ordinary-chowla/blob/eb022d3b81880c295389e55757edebb56e03eb8d/Chowla/Direct/Fiber.lean#L33-L105), the Boolean product has a base geometry D and the original source E. The proof of kernel injects the kernel of projection to D into E by the second coordinate. The bound is on rational Lie dimensions. The subsequent productReadout keeps the two views at **the same time n** when lifting and projecting trajectories, and LocalLift.Data has additional conditions. The following is an integral lattice comparison inspired by those precise features, not an assertion about the source's integral kernel, a proof of Chowla cancellation, or a global shtuka. [Deninger's periodic-orbit discussion](https://arxiv.org/html/2301.11643v1#S3) separately motivates retaining an action on the hidden carrier rather than only a period or dimension.

## An exact integral fiber formula

Let R be a DVR with uniformizer π, let A (original source) and B_j (witness views) be finite free, and suppose a saturated lattice T sits in A⊕⊕_j B_j. The same element of T supplies every view. Write B=⊕ B_j, K=ker(T→B), L=im(T→B), and L_sat=(L⊗Frac(R))∩B. Denote the finite saturation defect L_sat/L by C. For every k≥1, the invisible part F_k of the named view modulo π^k fits in an exact sequence
```
0 → K/π^kK → F_k → C[π^k] → 0,
F_k = ker(T/π^kT → B/π^kB) ↪ A/π^k A .
```
The injection on the right is the same-coordinate idea: T remains embedded in the total product after reduction, because its quotient there is torsion-free over a DVR. If the witness coordinates vanish, the source coordinate determines the element. For the sequence, T→L has free image, so reduction gives kernel K/π^kK. The additional kernel of L/π^kL→B/π^kB is canonically the π^k-torsion of B/L (send the class of b with π^k b∈L to π^k b mod π^kL), which lies in C. If a group acts by integral automorphisms preserving T and each readout, all the displayed maps are equivariant.

If the elementary saturation exponents are e_i≥0, the exact invisible length is
```
k·rank K + Σ_i min(k,e_i).
```
The rank of the original source bounds the number of module generators of F_k at every precision, independently of the number of bundled witnesses. However its rational kernel dimension accounts only for the first term. Thus a fixed-dimensional comparison can retain a nonzero finite defect even when its rational kernel vanishes.

## Counterexample and tournament address check

Use two named source tracks A=R², and a witness view B=R². Let the joint object T be the graph of π^e times the identity, with e≥1. It is saturated, since projection to A is an isomorphism and the graph has a free complement. Rationally projection to B is injective, but at precision k its invisible group is two cyclic factors of length min(k,e). Let the marked involution exchange the tracks. Over F₂ at k=1 the exchange on the invisible module is a nonidentity unipotent block, although the dimension alone is unchanged if one instead declares the action trivial. The involution is an action on marked addresses, **not** a claim that an involution is an automorphism of a fixed oriented tournament.

For a literal finite address test, put each source bit on a named root edge in its own track. To read 2^e times that bit by an integer edge count, use 2^e distinct witness addresses per track, and restrict the admissible diagrams to repeat that source orientation at every one of its witnesses. No parallel edges are needed; arbitrary other edges are fixed as part of the diagram. Swapping the whole marked tracks transports this constrained family. A comparison of the integer counts at depth k≤e loses both bits even though the exact integer counts determine them. Repeating a witness bank on the **same** source duplicates rows in the view map and reveals no new rank; using independent source tracks for each witness instead creates a product of independent invisible fibers, which grows with the number of banks. These are different tensor diagrams, despite having the same single-bank table. The finite bit test is not claiming the linear lattice is itself a tournament.

This gives a specific extra source audit: in a proposed integral realization, check saturation of the same-address joint carrier, the Smith profile of its witnessed image, **and** the action on the invisible register. The [old lattice reduction audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ac8bcd3c1f5fc97a900daf2a715b228628d0040/notes/finite-lattice-adelic-degree-and-intersection-obstruction.md) isolates Tor at another lattice intersection; the [two Collatz clocks](https://github.com/eliottcassidy2000/math/blob/2ffc27a9a205a8d095b782b58665c4ce338eac0c/05-knowledge/results/source_address_two_clocks_20261004.md) distinguish endpoint and source addresses; and the [two Pascal lifts](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e70c5e1ce0de830ab4ce936b0952139428d8256/notes/released-setoid-entropy-two-lifts-and-residue-order.md) show why changing the external observer can hide an integral defect.
