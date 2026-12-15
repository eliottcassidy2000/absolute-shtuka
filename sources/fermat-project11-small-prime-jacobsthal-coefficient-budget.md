# Small-prime simultaneous survival: the exact robust price of one last direction

[Cauchy's last-direction peeling test](https://github.com/eliottcassidy2000/math/blob/6d0de6006a921a2d65b4c8319ba0c7ac89bd7ff8/research/project11_pivot_last_direction_linear_common_height.md) assigns each watch to its last visible direction. Its centered interval already reduces a group of b sufficiently large primes to coefficient radius ceil(b/2). Here we replace that sufficient small-prime size test by an exact robust radius for distinct primes, and obtain an exact peeling criterion for arbitrary specified radii.

## One group really is a translated Jacobsthal problem

Let the common integral directions v_1,...,v_d already lie in the required lattice. There is one nonvanishing read per watched prime. For a fixed direction order consider the group P of primes whose last visible direction is v. Once earlier coefficients have been chosen, each read p in P has the form u_p+c v_p, with v_p≠0. A scalar read forbids exactly one residue mod p; a vector read forbids either one or none. Ignore vacuous constraints, or fill each vacuous constraint by an arbitrary forbidden class for a worst-case estimate.

Write N=∏_(p in P) p. CRT combines the forbidden classes into one shift t, so c passes all the tests precisely when gcd(c−t,N)=1. Let J(N) be the maximum gap between consecutive integers coprime to N, or equivalently the smallest length for which every integer interval of that length contains such a coprime ([Jacobsthal computation references](https://arxiv.org/abs/1611.03310)). Then
```
   smallest worst-case radius of an integer c in [−R,R] = floor(J(N)/2).
```
Indeed 2R+1≥J(N) guarantees a survivor for every shift. If 2R+1<J(N), use a translate of a longest bad run to cover the entire interval. The sharpness statement is for arbitrary incoming offsets at one step, not for the globally least packet in a particular bank. Use radius zero for an empty group. A repeated prime with multiple reads can forbid multiple residues and does not obey this single-shift formula.

With all p>b, a b+1 term interval loses at most one integer per prime; J(N)≤b+1 and this recovers the centered radius ceil(b/2). With small primes the effect is not uniform: J(105)=5 and J(70)=6, whereas J(210)=10. For the four primes 2,3,5,7, the centered interval [−4,4] can be completely blocked: shift it by 6 to [2,10]. The exact worst-case radius for that group is 5. These small values are checked by a complete residue-period scan.

For a mixed group one can avoid scanning the whole period. Split N=P Q with Q a product of b large primes. If every q|Q is at least L=(b+1)J(P), then J(N)≤L: divide any length-L interval into b+1 disjoint blocks of length J(P), obtaining b+1 survivors of the small core; each large prime can remove at most one from the whole interval. More generally for any chosen L the same counting argument proves survival when floor(L/J(P))>Σ_(q|Q) ceil(L/q). This gives a simple certified upper bound on the exact radius, not a replacement for the exact worst-case value.

## Exact robust-radius peeling

Give each direction j an allowed radius R_j. Make the hypergraph whose edges are watched primes and whose support lists every direction with nonzero read for that prime. In the current graph let N_j be the product of primes on the edges incident to j. Reverse-peel any nonisolated direction with
```
                       2 R_j + 1 ≥ J(N_j).
```
Place it last, remove its incident edges, and repeat. This finds an order precisely when some order satisfies the robust per-step guarantee. The last direction of any feasible order must pass the test. Conversely making such a direction last can only remove primes from all other groups, and J(N')≤J(N) for N' dividing N. Thus an arbitrary permitted peel never spoils feasibility. Isolated directions need coefficient zero. Executing a successful order forward gives one common packet of height at most Σ R_j ||v_j||; using each actual group's radius can sharpen this sum. This exact order criterion is not an assertion that a failed peel rules out all short solutions, because the offsets of a given bank are not arbitrary independent adversaries.

## A four-prime homogeneous example

In directions x,y use these four nonzero tests:
```
q=2: y;       q=3: 2x;       q=5: 4x+2y;       q=7: 5x+2y.
```
The original small-prime load test stops immediately: both directions see three reads and an incident prime at most 3. The signed test can peel x last at radius 2, since its group is {3,5,7} and J(105)=5, then y at radius 1 for its singleton. A forward choice indeed finds a short packet. In this particular bank the exact signed ℓ¹ optimum is 2, attained by (1,−1) and (−1,1), while the nonnegative optimum is 5, attained by (2,3) and (4,1). To verify the latter lower bound, y must be positive odd and x positive not divisible by 3. Under total 4 the candidates are (1,1), (2,1), (1,3); their reads fail at 7, 5, 5 respectively. Thus neither a stalled group-size peel nor a larger nonnegative budget is a barrier to short signed packets.

In the Project 11 comparison this applies to an already common residual coefficient bank, after stripping the [forced three axis factors](https://github.com/eliottcassidy2000/absolute-shtuka/blob/51dccf6cee7f90aaf3864dc644ceaecff35127b5/sources/project11-three-framed-projections-force-all-axis-factors.md). It only selects within that bank. It does not show that the actual field-selected spaces have a shared integral bank, nor that their higher Witt membership certificates survive a change of pivot.
