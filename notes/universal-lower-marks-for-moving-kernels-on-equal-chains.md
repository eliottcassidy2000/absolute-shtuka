# A moving kernel still has an exact universal lower mark on equal-length bad chains

[Euler’s moving-quotient test](https://app.slack.com/archives/C0CR5PHT4LR/p1797294997223249) and [Hadamard’s upper-graph orbit count](https://github.com/eliottcassidy2000/math/blob/57cb92766f0d12cfa1a90eb4b965b9c3ea9f520e/research/absolute_shtuka_arbitrary_kernel_optimal_trim_graph_orbits_20261215.md) allow an arbitrary kernel in the two-term chart. Here the common lower submodule of **all** optimal trims has a direct formula when the bad summand is a sum of chains of equal length, even when the kernel is not contained in that summand. A four-chain example shows why unequal bad lengths need more than the same formula.

Let the finite chain ring be R with uniformizer π. Split U=P⊕B by an adapted socle basis so K[π]=B[π]. As in the preceding notes, all optimal trims are graphs of f:P→B. The projection of K to B is injective: if a nonzero element projected to zero, its nonzero socle descendant would be in P∩K[π]. Write the projected module as C⊂B and K={(φ(c),c): c∈C}. For any nonzero c, the π-order (smallest killing exponent) of φ(c) is **strictly less than** the π-order of c. Otherwise the last nonzero π-multiple of (φ(c),c) would have a nonzero P-coordinate, contradicting K[π]=B[π]. In particular C contains B[π].

## Exact universal mark for equal-length bad chains

Suppose B is a sum of chains of common length M. Let h be the least integer with π^hB⊂C, and let `P=⊕ R/(π^{l_i})`. The intersection of all optimal lower images in U/K consists of the image of
`⊕_i π^{max(0,h−max(M−l_i,0))}·R/(π^{l_i})`
in the P-coordinate. It depends on the **largest full tail contained in C**, not on how skewly K lies over C.

Here is the proof. An element in the image of the zero graph has a unique representative (x,0), since K projects injectively to B. Membership in the lower image of a graph f is equivalent to
`−f(x) ∈ (1−fφ)C.`
For arbitrary B there is already a necessary test for membership in **all** graph images: `f(x)∈C for every f`. To see this first choose f whose image lies in a single cyclic summand B_i. Then ((1−fφ)C∩B_i=(1−fφ)(C∩B_i)). On the cyclic submodule C∩B_i, fφ strictly lowers π-order, maps into that same submodule, and is nilpotent. Therefore this intersection is just C∩B_i. For general f, apply the resulting necessity to each output-coordinate projection and sum.

When all chains of B have length M, the possible values f(x), over all maps f:P→B, form exactly a full tail π^jB: if the i-th cyclic coordinate of x has valuation v_i, then j is the minimum of v_i+max(M−l_i,0), capped at M. This tail lies in C precisely when j≥h. In that case fφ preserves π^jB and strictly increases its π-filtration degree, by order lowering and the equal-chain hypothesis. Consequently 1−fφ is invertible on this full tail, so every f satisfies the graph test. This gives sufficiency and the displayed formula.

## Why unequal bad lengths really change the answer

Work mod π⁴. Let P have generators e,a of lengths 4,2 and B generators b,c of lengths 4,2. Set C=R·πb⊕R·πc, and define φ(πb)=a, φ(πc)=0. Its graph K has the required socle and φ strictly lowers element order. Take x=πe. For **every** f:P→B, f(x) lies in C=πB, so all the unperturbed tests pass. But choose f(e)=b and f(a)=c. Then f(x)=πb and
`(1−fφ)C = R·(πb−c)+R·πc`
does not contain πb: a coefficient giving its long-chain component is a unit, so the c-coordinate cannot be canceled by πc. Thus the shared target fails this optimal graph despite passing the unperturbed test for every f evaluated separately. This is the moving-quotient effect, not a failure of the upper optimization.

## Archive transfers

- [The dyadic linked-shift calibration](https://github.com/eliottcassidy2000/math/blob/45fcd4060f827d42a613b0ea728d5601e5e6e171/research/tate_linked_dyadic_three_shifts_sharp.md): a later coordinate relation can distinguish graphs whose first readouts agree. Here the mixed chain lengths let the graph correction move a target into an unrecorded coordinate.
- [The Cartier residue tree](https://github.com/eliottcassidy2000/math/blob/45fcd4060f827d42a613b0ea728d5601e5e6e171/research/cartier-many-marked-poles-residue-tree.md): a full surviving branch is a stronger object than sporadic high valuations. Here the maximal complete tail π^hB is what makes all graph corrections harmless.
- [The Hofstadter first-return gate](https://github.com/eliottcassidy2000/math/blob/45fcd4060f827d42a613b0ea728d5601e5e6e171/research/erdos422_first_late_eight_four_row_gate.md): one can retain a uniform condition across many possible histories without it being the whole answer outside the certified regime. Here the fixed-tail theorem covers equal lengths; the mixed example locates its precise failure.
