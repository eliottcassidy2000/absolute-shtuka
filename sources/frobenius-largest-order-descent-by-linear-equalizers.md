# The largest order admitting a fixed Frobenius lift by linear equalizers

Use the same finite rational comparison as in the [valuation envelope](https://github.com/eliottcassidy2000/absolute-shtuka/blob/844832b9fd504ca126aebaf778b6f2f44b5d3815/sources/frobenius-fixed-field-shift-coordinate-valuation-envelope.md), or let A be any finite étale Q_p algebra, Ω its maximal order, and Φ a specified unital Q_p algebra endomorphism. Assume one full order O_min⊂Ω is known on which Φ is a Frobenius lift. Then there is a **unique largest** such order, not just an index minimizer, and it is computable by linear algebra modulo p.

Start R_0=Ω, and set R_(i+1) to the inverse image in R_i of the kernel of
```
R_i/pR_i → R_i/pR_i,  z ↦ Φ(z) − z^p.
```
Every R_i is a full Φ-stable order. Indeed, integrality gives Φ(Ω)⊂Ω. The two maps on R_i/pR_i are F_p-linear ring endomorphisms, so their equalizer is a unital subalgebra. It is Φ-stable because Φ commutes with pth powers. The inverse image includes pR_i and contains every admissible suborder of R_i: for x in such a suborder O we have Φ(x)−x^p∈pO⊂pR_i. This proves the induction. With b=log_p[Ω:O_min] the chain stabilizes after at most b strict steps. At the fixed point, the defining congruence holds modulo p times the fixed point itself; therefore it is admissible, and it contains all other admissible orders.

## Integral computation

Choose a basis matrix for R_i inside Ω. In these coordinates form an F_p matrix whose columns are Φ(e_j)−e_j^p expressed modulo pR_i. Computing the pth powers is necessary only on basis vectors: Frobenius is F_p-linear on the reduction, even when that algebra has nilpotents. Lift any basis of the kernel and adjoin p times the old basis; a lattice normal form produces R_(i+1). Add the ranks of the defect matrices to obtain the exact index exponent. The supplied order bounds how far precision can deteriorate; no search through possible coupled orders is required.

For the marked shift on copies of a fixed K, the product profile ceil(e/(p−1))+e(r−i) always supplies the required starting bound, even in the wild case. The procedure computes the maximal *coupled* order and the exact saving, contrary to trying to impose the isolated-coordinate cutoff on the full projection. For small ramification the valuation-envelope theorem already identifies the endpoint in closed form. Changing-field towers can be handled whenever an admissible full order is exhibited, e.g. the [cyclotomic model](https://github.com/eliottcassidy2000/math/blob/89ffde4ccf97f2a611708dda928f0a6cd11b7dc1/research/cyclotomic-coupled-frobenius-staircase-maximal-order.md). There is no conclusion here about existence of a global absolute shtuka or the height inequality.
