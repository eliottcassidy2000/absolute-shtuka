# Minimum checkerboard fault banks are resolvable block packings

Use the [higher-rank canonical checkerboard model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/59f39f2ec227a5ab1c010a9294aeeb6948eb5ee5/notes/fermat-higher-rank-checkerboard-faults-20261215.md). The trusted initial color leaves one parity of the coordinate sum on a box with g physical gaps per axis. Each numbered read uses at most one gap per axis. For d≥2, distance D is equivalent to both: consecutive cuts on any axis have total multiplicity at least D; cuts on different axes have union of read slots of size at least D.

Fix h≥2 and D=2h−1. The information from the gap counts forces n≥hg reads. At **exactly** hg reads, the following are equivalent:

1. A fault bank works on d axes.
2. There are d partitions of the hg read slots into g blocks of size h, and any two blocks from different partitions meet in at most one point.
3. A packing of h-subsets with no repeated pair has d full parallel classes on hg points.

In particular the largest d is at most floor((hg−1)/(h−1)). If h is a prime power and g=h^(m−1), all (h^m−1)/(h−1) axes are attained. This includes the matching case h=2, and for D=5, h=3 and g=9, twenty-seven reads protect thirteen axes against two wrong returned labels.

## Proof

With fewer than hg reads, any two axes each have a cut of size at most h−1, and those cuts fail the union test. Suppose n=hg and one cut has size at most h−1. If its size is smaller than h−1, every cut on another axis needs size at least h+1, which exceeds that axis's slot budget. If its size is exactly h−1, every cut on another axis has size at least h and thus exactly h, partitioning the entire bank. The first cut is nonempty (h≥2), so it meets one of those cuts and their union has size at most 2h−2. This is also impossible. Thus all cuts have size h and use every slot once per axis. The union test is now exactly the cross-intersection condition; the axis test holds automatically. Partitions preserve the physical gap labels: assign their g blocks bijectively to the gaps on their axis and let a read slot perform precisely its assigned cut on each axis.

A slot has h−1 partners per partition, and never has the same partner twice. This gives the upper bound. For the prime-power construction take the slots to be F_h^m and the partitions to be affine lines of a fixed direction. Distinct directions have line intersections of size at most one. All nonzero directions modulo scaling give the stated maximum.

## Euler's 36 officers appears at distance eleven

In the square case g=h, use the first two partitions as row and column labels. Their blocks meet exactly once, since there are h² points and h² possible intersections. A third partition is therefore a Latin square on the array, and each additional partition is a Latin square orthogonal to every existing one. Conversely any family of mutually orthogonal Latin squares supplies these partitions. Thus the exact largest number of axes at n=h² is two plus the maximum number of mutually orthogonal Latin squares of order h.

For h=g=6, a cyclic Latin square gives three axes, but four would need a pair of orthogonal Latin squares of order six, impossible by Tarry's theorem (see the proof in [Betten, The problem of Euler/Tarry revisited](https://doi.org/10.1007/s13366-020-00547-y)). Hence **36** further reads at radix seven give distance eleven on three axes, and no more, despite the numerical packing bound of seven. The minimum above 36 for four axes is not determined here. This is an exact restriction on a finite proposed canonical observer, not evidence that the released arithmetic comparison makes these calls.
