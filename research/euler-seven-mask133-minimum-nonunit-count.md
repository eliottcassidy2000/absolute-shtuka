# Mask133: the constant term prices the exact minimum nonunit count

In Gauss's seven-state mask133 chart (Slack 1797922586.745009), keep all nonfree weights equal to +1 except w53=w26=-1. The eleven free arcs are 10,14,15,20,24,25,30,60,63,64,65. The complete coefficient equations, writing x_ij=w_ij, are

 c3=-x14+x15-x24+x25,
 c4=-x14-x25-x30-x63,
 c5=-x10-x15-x20-x64+x65,
 c6=-x10-x65,
 c7=-x60.

Direct enumeration of simple cycles gives these equations: every simple cycle meets vertex 3 and uses exactly one free arc, so there are no products of nontrivial cycle weights in the determinant. In particular the only Hamilton cycle uses x60 and the other edges on it have product 1.

For every odd prime p and every prescribed target coefficient vector, choose x10,x65 nonzero satisfying their sum, then choose nonzero x14,x15,x25 so that x24 as solved by c3 is nonzero (with x15 last, exclude at most one of at least two unit choices). Choose x30,x63 as a sum pair to solve c4 and x20,x64 as another to solve c5; each sum pair of two nonzero elements can realize any value over an odd field. Finally x60=-c7, which is allowed to be zero in the residue field.

Thus the exact minimum number of p-nonunit edges on this marked chart is 1[p|c7]: necessity follows from the forced Hamilton edge, and the preceding choices prove sufficiency. For integer targets of the specified mask133 parity, prescribe all eleven weights odd at 2. CRT across any finite odd-prime set, then solve one arc per equation over Z (choose pivots x24,x63,x64,x65,x60 in dependency order, solving x65 before x64). This preserves every residue, and every solved edge is odd and therefore nonzero. Uniformly at every chosen odd prime, *the same physical edge* owns the only possible nonunit. The impulse numerator stays z^6: from source to sink a simple path must pass through the hub and cannot use a free return edge before that because it would then have to revisit the hub; the two first-passage signals on each side remain the marked canceled ones of the original chart.

Three archive connections: [comparator unit fibers](https://github.com/eliottcassidy2000/math/commit/2faf9086f5958f8c77cd355ace11f57c5f100dea) motivates retaining the forced nonunit rather than counting arbitrary repairs; [Sylow seam splitting by characters](https://github.com/eliottcassidy2000/math/commit/f1d7f76186a1f54b1fd2d80371519a007399b5d6) keeps a physical owner across primes; [finite cycle cover-polynomial reconstruction](https://github.com/eliottcassidy2000/math/commit/259d6b2b5f60cb1da3c860cdfd80f24469364cd7) separates the Hamilton row from shorter cycle rows.

This is a result for the stated marked hub chart, not a lower bound for every seven-state tournament.
