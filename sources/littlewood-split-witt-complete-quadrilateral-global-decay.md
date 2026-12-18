# Complete quadrilateral banks realize global quartet-height slope 13/210

The six-node [global examples](split-witt-six-node-global-quartet-exponents.md) realize the slow endpoint 1/30 and a mixed slope 7/165. A complete quadrilateral realizes a faster global slope **13/210**, close to the local upper endpoint 1/15. The reason it falls short is the same determinant-two obstruction that separates the complete quadrilateral over the rationals from the Fano plane.

Take the six values at integer t of these affine lines:
```
2t,    t/3,     3t/4,     (5−t)/2,     (t+5)/3,     2t−5.
```
They are the six lines joining the four planar vertices (0,0),(1,2),(3,1),(4,3). At t=0,1,3,4 there is one three-line concurrence. At t=2 only the two diagonals concur. The other two opposite pairs are parallel, with constant differences 5 and 5/3. Every nonparallel difference is a fixed nonzero multiple of t−a for one a∈{0,1,2,3,4}; all its coefficient numerators and denominators are units at p>5. The five event addresses stay distinct mod p>5. Hence any such prime produces at most one cluster: a triple at the four vertices, or a pair at the diagonal intersection. All its leaves separate after exactly `v_p(t−a)` digits. Freeze the valuations at 2,3,5 by taking t congruent to 6 modulo sufficiently high fixed powers of those primes; all six values at t=6 are distinct.

The [quartet height identity](littlewood-witt-euler-quartet-height-law.md) charges each pair collision 6 and each triple collision 9, while the exponential charges are 1/5 and 3/5. For each event, summing its depth times log p over p>5 gives `log|t−a|+O(1)`. Consequently
```
log D_4 = (4·9+6) log t + O(1) = 42 log t + O(1),
−log U  = (4·3/5+1/5) log t + o(log t) = (13/5) log t + o(log t).
```
This uses the global forest-error estimate and does not make any assumption about the prime factors of the linear expressions.

## Why a fourth triple event does not make a pure triple bank here

In a six-line arrangement with four distinct finite triple points over Q, those points cannot have three collinear: a carrier line through three triple points would require two other distinct lines at each point, already seven lines. Each line therefore has at most two triple incidences. The twelve incidences force every line to join two of the four points, so this is a complete quadrilateral. Its three leftover double intersections are the diagonal points, obtained by pairing opposite sides. In coordinates normalizing the four vertices to (1,0,0),(0,1,0),(0,0,1),(1,1,1), those three diagonal points are (1,1,0),(1,0,1),(0,1,1). The determinant is ±2. Over Q no line at infinity can contain all three, while the displayed parallelogram puts two there. Thus **four triples and one pair are optimal for this six-affine-line, four-triple mechanism**. In characteristic two the determinant vanishes, which is exactly the missing Fano incidence. This does not exclude other rational families attaining the pure 3|3 slope.
