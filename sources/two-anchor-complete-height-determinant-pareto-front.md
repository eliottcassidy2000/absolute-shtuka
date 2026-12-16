# Complete two-anchor cost frontier and why a single weighted budget misses it

Start from [the integral two-anchor gluing test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85dcdd5878734433c314d49f401aeee5ff5e470c/sources/two-anchor-integral-gluing-allowed-bad-primes.md). Fix D a multiple of N≥2, take the local multiplier τ=1+D modulo DN, allow all new bad primes outside the divisors of D, and keep the exact anchors 0,D. For all primitive comparison frames, minimize simultaneously the max-entry height H and absolute determinant J.

**The entire Pareto frontier** is
```
d = rN−1,    r=1,…,D/N
H = max(d,D−d),    J=d(D−d).
```
Retain only the listed d coprime to D, and count duplicates once. In particular all frontier points lie on the strictly concave curve J=H(D−H), on the decreasing part H≥D/2. If there are more than two distinct points, **no positive linear combination of height and determinant ever selects any interior frontier point**.

## Proof

Write the primitive frame as (a,c,d) with d>0 and a=d+Dc. The local ratio condition and good reduction at every prime of D force d to be coprime to D; as N divides D, the condition is equivalently c≡d modulo N. The converse holds for coprime admissible a,d with c integral. A valid c is nonzero because d is a unit mod N. Hence |a|+d≥D and J=|a|d≥|a|+d−1≥D−1. The point (a,c,d)=(-1,-1,D−1) attains J=D−1 and H=D−1. It dominates every frame with H≥D.

For H<D we have |a−d|<2D, so c=±1. Since 0<d<D and |a|<D, only c=−1 is possible. Then d≡−1 mod N, and d must be coprime to D. For a retained d, gcd(d,a)=gcd(d,D)=1, providing a primitive admissible frame with no bad primes at the marked places. Conversely all H<D frames are on the list. Over H≥D/2 the function J is strictly decreasing, so no distinct listed pair dominates another. This also proves the claimed statement on scalarization: for positive weights α,β the function αH+βH(D−H) is strictly concave. Between the two extreme listed heights it lies strictly above the interpolation of their two weighted costs, so cannot achieve a minimum there.

In particular when D=N^j and N is a prime power, all listed d are units. For N≥3 the list contains exactly D/N distinct height values: equality of two heights would require d+d'=D, impossible for two residues −1 modulo N. This gives arbitrarily many genuine but unsupported cost tradeoffs at one fixed marked prime. For a prescribed reserve Q, the same list still gives every feasible frame with H<D, by also requiring all factors of d(D−d) to lie in Q. When D−1 is Q-smooth, the same domination argument makes this the entire Q-frontier.

## Example at D=25, N=5

The unrestricted frontier, ordered by increasing height, is
```
(H,J) = (14,154), (16,144), (19,114), (21,84), (24,24).
```
The middle three cannot be recovered by optimizing any positively weighted sum of the two costs. The reserve {2,3} keeps exactly (16,144) and (24,24); the other three determinants need a prime outside the reserve. This is a finite matrix statement; it neither produces a global height inequality for an absolute shtuka nor shows that any one aggregate budget suffices.
