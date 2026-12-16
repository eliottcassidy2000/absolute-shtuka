# A named winding basis saves one full power of the clock budget

Let a connected simple graph on N vertices have d marked modulo-M coordinates (M≥3), with edge steps in {-1,0,1}^d. Windings generate Z^d. Write B=floor(N/M). For fixed d, the worst exact coordinate-unit walk length is:
* **O_d(N B^(d−1)) with a basis of actual edge rows**, sharp in order;
* **O_d(N B^d) without a named basis**, also sharp.

Thus the unrestricted exponent from the [joint clock note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/137e4713d9fc497f12cbe2f6949541220e8958de/notes/joint-marked-clock-sharp-dimensional-repair-length.md) is correct, but its stated basis-family lower bound overcounts a power (in its displayed sum the final ring has length M, not order bM). Even padding that final ring can reach only the smaller exponent with a named basis. The distinction is physical and same-prime/finite; it is not a cross-prime gluing statement. See also the [clock versus cokernel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md).

## A named basis gives unimodular small circuits

Collect the edge rows consisting of root-deleted incidence and integer step vector. Suppose a subset is a Z-basis for the generated row lattice. It has N−1+d edges and its graph is connected, because its projected incidence spans. Choose a spanning tree in it. Eliminating the tree incidence from the d other basis rows gives their fundamental circuits, each length ≤N, each winding coordinate ≤B in absolute value. The resulting d windings form a Z-basis of Z^d: the basis edge rows span the full zero-incidence kernel, and division by M identifies its step vectors with the winding group. Their d-by-d matrix has determinant ±1. Cramer's rule for a coordinate unit costs at most (d−1)!B^(d−1) copies of each circuit. A common-root traversal of each uses at most 2N edges, giving the upper bound.

For the lower bound with a basis, wedge rings of winding e_i+b e_(i+1) for 1≤i<d and e_d for the final ring. Length of every ring is Θ(Mb), including the final one: give it M progressing steps and 2Mb alternating forward/backward steps on its own coordinate. Repeated vertex labels are allowed, all positions are distinct vertices, and no zero step is needed. The other rings can use ordinary coordinate steps. The d windings are unimodular, so all graph edge rows form a basis. Every winding-e_1 walk has net final-ring count (−b)^(d−1); realizing it costs Ω_d(Mb^d). With N=Θ_d(Mb) this is sharp. For d=1 a single winding-one ring, padded in exactly the same way, gives length N.

## One additional ring restores the larger exponent

Take d≥2, odd a≥3 and b≥2. Wedge the following d+1 rings at one vertex:
```
a e_1 + b e_2,   (a+2)e_1,   e_2+b e_3, …, e_(d−1)+b e_d,   e_d.
```
For d=2 the middle chain is empty. Pad the final ring as above and put a comparable to b. Windings generate Z^d by the downstream unimodular chain and gcd(a,a+2)=1. If x,y are the first two net ring counts in a winding-e_1 walk, then a x+(a+2)y=1. Hence x≡(a+1)/2 mod (a+2), giving |x|≥(a+1)/2. The e_2 contribution b x propagates through the chain, forcing final net count (−b)^(d−1)x. Its ring alone costs Ω_d(Mb^(d+1)), with N=Θ_d(Mb). Root concatenation achieves that order by choosing x=(a+1)/2 and the unique y and downstream counts. The circulation argument is exact because each ring meets the others at only one vertex, so every integer circulation is constant on each ring. For d=1 use the first two scalar rings of odd windings a,a+2, in which the same forced |x| costs order Ma².

The general upper bound O_d(NB^d) follows from the published determinant quotient argument: take d independent fundamental circuits, reach the target in their finite lattice quotient in at most |det|−1 signed moves, and use adjugate bounds for the residual correction. The extra power is a genuine cost of working without a named basis, not a cost of connecting components or a consequence of nonsaturation.


## Exact coefficient count in this bouquet

Write a=2k−1, so x=k and y=1−k minimize |x| and |y| simultaneously. Indeed all solutions are obtained by adding t(a+2) to x and subtracting ta from y; for every nonzero integer t, both absolute values strictly increase. If L_0,L_1 are the two upstream lengths and L_j is the downstream length at coordinate j (2≤j≤d), the exact optimal walk length is
```
k L_0 + (k−1) L_1 + k sum_(j=2)^d b^(j−1) L_j.
```
In particular, the minimum number of independent cycles needed to realize the larger exponent is d+1, since a saturated graph of cycle rank d has unimodular fundamental windings and therefore a named basis. An [independent parallel proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f7d5f7c2f093c220a9d64ac20334cdd6a3b8c42/notes/joint-winding-basis-versus-saturation-sharp-exponents.md) gives the same exponent break with the scalar obstruction placed after quotienting by the first d−1 rings; here it is applied first and propagated down a triangular chain.
