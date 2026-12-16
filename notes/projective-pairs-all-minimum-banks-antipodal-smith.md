# Minimum parity-erasure banks are antipodal paths

In the [paired projective clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ca14e85b193ffcd71c816b3840abaec2e3691905/notes/sparse-clock-projective-pairs-exact-distance-and-packing.md), the least number of physical deletions that kills winding modulo two is h. This note counts **all** minimum banks through the spherical double cover and gives a clock with exactly 24 banks: 20 kill integer winding, and four leave winding subgroup 2Z. The result concerns a sparse local model, not geometric or cross-prime descent.

## Counting all minimum banks

Every one of the 2h named lines must be hit. Since an original edge is on two named lines exactly when it is a crossing trunk, equality forces one physical deletion on each of h distinct trunks, pairing the named lines. Pairing is necessary but not sufficient: the trunks must form a noncontractible dual cycle.

To prove this, suppress the subdivisions and use the cellular embedding in the projective plane. The original line arrangement is cellular, and a split in a vertex disk preserves its faces. Write w for the parity marking. A bank S kills parity iff w is a vertex coboundary on G−S, by integrating on a spanning forest. Extending the vertex potential to G gives a representative w+δf supported on S. Each of the 2h named cycles pairs to 1 with that representative. Thus every selected trunk is used; the support is precisely S. In the dual it is an even subgraph, and its intersection class is nonzero. Decompose it into simple dual circuits. A noncontractible one crosses every named line oddly, so needs at least h trunks. It uses all of S. Conversely a noncontractible dual circuit represents the same intersection class as w; removing its crossed edges kills parity. This is the same dual-graph move as the archive's [antipodal face fault test](https://github.com/eliottcassidy2000/math/blob/b7ea819fd2a781218af1127c52c2007f52088fc3/research/heraclitus_icosahedron_face_two_shared_faults_exact_budget.md), but here the circuit is a bank rather than a path connecting two prescribed fault faces.

Keep only the dual edges of trunks, lift to the sphere, and let A be that lift's weighted adjacency matrix; weight each edge by its number of physical deletion sites (4 on a marked trunk and 2 otherwise). For the deck involution J, the exact number of minimum physical banks is

    (1/(4h)) sum_v (A^h)[v,Jv].

Any path from v to Jv projects to a noncontractible closed walk of length at least h. In length h it cannot contain a repeated projected vertex before returning: splitting there gives a shorter noncontractible closed walk. Thus it is exactly one of the circuits above. A given circuit contributes twice for orientation, h times for its starting point and twice for its starting lift. Multiplication of adjacency weights counts the physical positions independently. This is a polynomial-size walk-count algorithm, not an enumeration of pairings.

## Four-line example: parity zero need not mean integer zero

Use the four affine lines y=0, y=1, y=x and y=x+1. Their six projective intersections split into three perfect matchings, carried by L at infinity, V: x=0, and D: 2y=x+1. Choose each local split so its trunk crosses the corresponding one of L,V,D, with the two ports on either side grouped together. Along each marking line no other edges are crossed after a sufficiently small local choice. Put gains +1 from the negative-x ray end to the positive-x ray end at both trunks on L, and zero elsewhere. Thus all three matchings are valid minimum banks. These exhaust the possible matchings.

Deleting L leaves no gain. Deleting V or D gives, after contracting the retained zero-gain edges, two vertices joined by both L trunks. To see there is one zero-gain component per affine side, the split joins the two rays of each cut crossing on that side, and the third matching has one crossing in each side joining the two ray groups. On V's two sides the gains point in the same direction between the components, so the circuit sum is zero. On D's two sides the gains point oppositely: the slope-zero and slope-one lines have opposite signs of 2y−x−1 toward positive x. The circuit sum is then 2 up to sign, hence the winding lattice is exactly 2Z. Reversing just one L orientation exchanges V and D.

The three matchings contribute 4², 2², 2² physical banks. So of the 24 parity-optimal banks only four are genuinely modular (20 kill integer winding). All have connected retained main graph and no isolated subdivision segment, since at most one edge is removed per trunk. The [relative winding Smith test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bb4a960fa6ad65e4302e1f111bd4013dfdc71db8/notes/relative-winding-smith-sequence-for-arbitrary-edge-reads.md) therefore sees gcd(D,2) from any of the four torsion banks at modulus D, not a free cut direction.

## Exact replay on the suppressed graph

Each row below is [tail, head, gain, physical length]. These were obtained by ordering the crossings along each line, and grouping ports by the prescribed cut. Enumerating all 153 distinct pairs of suppressed edges, integrating along a forest, and taking the gcd of all remaining residual gains gives just the three parity-erasing pairs (indices zero-based).

```json
[[0,1,1,4],[2,3,1,4],[4,5,0,2],[6,7,0,2],[8,9,0,2],[10,11,0,2],[0,9,0,2],[8,4,0,2],[5,1,0,2],[0,6,0,2],[7,11,0,2],[10,1,0,2],[2,4,0,2],[5,10,0,2],[11,3,0,2],[2,8,0,2],[9,6,0,2],[7,3,0,2]]
```

```
edge indices   gcd   components   physical banks
0,1             0         1              16
2,3             0         1               4
4,5             2         1               4
```

Two physical deletions on one trunk do not hit all four named lines and cannot be minimum parity-erasing banks.
