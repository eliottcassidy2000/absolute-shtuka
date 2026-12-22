# Binary mixed-interval full-bank minimum erasures: exact counts and physical phase separation

2026-12-22. Extends [Gauss's independent all-length full-capacity theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a2309e0e9b52d25a3194af2bda9e598d2311bdff/research/gauss-project03-mixed-tame-wild-nondivisible-interval-gain-graph-capacity.md) and Weil's winding graph. Instead of duplicating the capacity proof, count and classify ALL physical minimum failure masks in the binary case.

## Setup

n=mN with N=2^a, m odd, 0<k<n, k=mL+d, 0<d<m. In any tame component a physical bank of all n intervals restricts to consecutive local lengths L,L+1 with multiplicities m−d,d. Its local additive target after reduction is F_2^N, as the two interval lengths differ by one basis vector. A failure set is the support of physical read evaluations of a nonzero local dual word x. The full-bank minimum erasure distance is the minimum of its weights, across components. We classify the minimizers and prove that distinct tame components NEVER give the same nonzero physical support.

Let u be the odd member of {L,L+1}, v the even member, w the alias multiplicity of u, and z=m−w that of v. Put r=gcd(N,v) (r=N if v=0 or N). The u-window evaluation polynomial A_u=1+T+…+T^(u−1) is a unit in F_2[T]/(T^N−1), so write y=A_u x, z'=A_v x. This simply relabels the dual x without loses. Reversing the circular orientation if desired makes convolution use this polynomial, which has no effect on the weight or number of supports.

## Exact ratio polynomial

Choose j=v/u mod N in 0,…,N−1 and q=(uj−v)/N. Then
```
A_v/A_u = Σ_(i=0)^(j−1) T^(ui) + (q mod 2) J,
J=Σ_(i=0)^(N−1)T^i.
```
Indeed multiplying the displayed sum by A_u covers the ordinary consecutive exponents 0..uj−1; modulo T^N−1 this is A_v+qJ. Also A_u J=J since u is odd. The displayed ratio is therefore exact. Its support in the u-step cyclic order is an interval of j sites or its complement; write h=j if q even, N−j if q odd. For interior 0<v<N, both j and N−j are at least2 (v even). This gives a polynomial alternative to the capacity theorem.

## All minimum families

The following table lists the only possible minimum families in one local component. Keep every row whose cost equals the least cost; counts then add.
```
family                      physical cost          number of local dual words
unit-step singleton y       w+z·h                  N
even-step zero z'=0         2wN/r                  binom(r,2)
both step weights two       2m                     N   (only 0<v<N)
```
In the second row y is a period-r word with two ones per period. In the third row y consists of any two neighboring sites in the u-step cyclic order.

Proof. Every even-window evaluation z' has even parity. If y has weight1, its partner is a translate of the ratio polynomial and weight h. If z'=0, the kernel of A_v consists of period-r words with even sum per period (A_v's common factor with T^N−1 is (T−1)^(r−1) for v nonzero and <N; alternatively use the shifts of the length-v sum). For v=0 the kernel is ALL words, so the separately smaller singleton family gives w; the listed period-two-ones candidate costs 2w and cannot be a minimum. For v=N the kernel is all even-weight words and the stated count holds. The minimum in the nontrivial kernel is 2N/r ones.

All other words have y,z' each of weight at least2, thus cost≥2m. Equality requires both weights exactly2. The two unit-step positions of y differ by a cyclic shift in u-order. Adding two translates of a proper interval of j or N−j sites gives a symmetric difference of size 2 min(s,N−s,j,N−j), where s is the cyclic separation. For the interior even step, j,N−j≥2, so weight2 occurs precisely at cyclic adjacency, with N distinct pairs. At v=0 or N the ratio is zero or constant and a two-one y always has zero even-step read. This proves the complete list, including ties, not just the minimum of the three costs.

## Exact number of PHYSICAL minimum erasure sets

For component c the physical rows that see local start j form one m-window ending at c+mj; within that window the first m−d aliases carry the length-L value and last d aliases carry the length-(L+1) value. Let a_j,b_j denote those two window sums for the original dual word x. For any nonzero x:
- at some j, a_j≠b_j, because b_j−a_j=x_(j+L);
- at some j, b_j≠a_(j+1), because b_j−a_(j+1)=x_j.

Since these are binary values, the physical support word has an actual change at both distinct types of boundaries modulo m. Its set of change residues is exactly one pair of residues separated by the fixed d (up to order); the pair translates with c. An odd m has no nontrivial translation stabilizing that two-point set. Therefore equal physical supports from different components are impossible. Within a component equal supports mean equal binary evaluations, hence equal dual words by the unit-step invertibility.

Consequently if B is the sum of the local counts in the minimizing rows of the table, the EXACT total number of distinct physical minimum erasure sets across the entire n-site bank is **mB**. The cyclic orbits of the singleton and adjacent-pair families each have n physical translations. The zero-even-step family consists of the r/2 possible unordered circular pair separations, with the antipodal separation having half the usual period. Thus the actual orbit symmetries are retained, not just a multiplicity-weighted minimum cut.

## Exact finite verification

Exhaustively evaluated all nonzero local binary dual words for N=2,4,8,16 at all L and for m=3,5,7,9, all d, 600 parameter profiles, and checked the weight AND count from the table. Separately constructed every physical failure word of all m components for N=2,4,8 and m=3,5 over all L,d, 84 profiles; global equality mB held in all. The odd m hypothesis is necessary for the clean component-support separation argument; no odd-p assertion from sign/support equivalence.

## Three archived mechanisms

- [Moore fixed support transvection exclusion](https://github.com/eliottcassidy2000/math/commit/3e74acb6fc4b39cae86e22fa574b86b24c39b08d): distinguish possible quotient symmetry from actual support stabilizer. Here the pair of marked boundary residues has trivial cyclic translation stabilizer.
- [Erdős 151 nine-phase physical support separation](https://github.com/eliottcassidy2000/math/commit/7a1f6e06a5d44da42b7e0c62d0b73f26cc7205a3): distinct physical phase supports are more informative than optimum counts. Here distinct tame components have no common nonzero binary support at all.
- [Gilbreath reverse-fold gap interval certificate](https://github.com/eliottcassidy2000/math/commit/e9d3f989bc4db3e87287edbc7313dbcd6f4a6da3): an interval description can compress the entire support test, provided actual boundaries are retained. Here the ratio of adjacent window polynomials is one u-cyclic interval or its complement.

The general optimized smaller-bank problem still needs cuts beyond minimum erasure sets. This is an exact binary additive support theorem, not multiplicative closure or an absolute shtuka comparison.
