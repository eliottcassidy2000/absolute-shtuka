# Exact cost of hiding a genuine winding modulo r

The [prime-power Smith profile](complete-clock-smith-fibers-and-prime-power-erasure-weights.md) shows that ordinary optimal deletion banks need not exploit characteristic. What if we require a genuinely modular-only effect, so that a winding survives integrally but vanishes modulo r? On a complete clock there is an exact formula.

Let M≥3 be the clock length, r≥2 the modulus used to test the normalized winding, and n_i the original label sizes. Let E be the total number of edges. Among all retained subgraphs in which every cycle winds 0 modulo r but some cycle winds nonzero over the integers, the maximum retained edge count is
```
sum_i binom(m_i+1,2)
 + M*r + 2 sum_i m_i
 + sum_i m_i*m_(i+1) − min_i m_i*m_(i+1),
 where m_i = n_i−r.
```
If any n_i<r there is no such subgraph. The exact deletion budget is E minus the displayed maximum. All indices are cyclic; this does not constrain how many connected components are retained.

## Necessity of every phase and reduction to a population problem

Vanishing winding modulo r lets us assign a phase z_v modulo r to each vertex in a component, satisfying z_v−z_u=k_uv on retained oriented edges. Here k is the integer carry, one on the forward closing seam and zero elsewhere. Equivalently label the vertex on the lifted rM-clock by c_v+M z_v. Retained edge lifts have signed step −1, 0 or 1. If a cycle winds integrally nonzero while winding 0 modulo r, its lifted integer itinerary changes by a nonzero multiple of rM. It encounters every residue, hence every phase for every original label appears within that one component. This proves n_i≥r.

Keep these phase assignments and choose arbitrary origins for phases in other components. Restoring every edge compatible with the lifted labels cannot destroy the existing nonzero winding and cannot introduce a winding not divisible by r. Thus we can optimize over assignments of n_i vertices into r positive phase populations x_(i,z), keeping all compatible edges. Conversely any such population supports an rM-cycle, by choosing a representative at each lifted label. So the restored graph has the required strict distinction.

## Maximizing retained edges

The retained internal contribution from original label i is sum_z binom(x_(i,z),2). Between original labels i and i+1 the contribution is the shifted inner product of their phase populations; only the closing seam has nonzero shift. Hold all other populations fixed. The retained edge count is strictly convex along any transfer between two phase buckets within class i: the internal contribution is strictly convex, and cross contributions are affine. A maximum cannot have two buckets above their required minimum one. Hence all m_i extra vertices go into a single chosen phase of class i.

The internal counts now give the first summand. Each seam contributes r + m_i + m_(i+1), plus m_i*m_(i+1) exactly when the two extra phases align through it. It is impossible to align the extras around every seam when all m_i>0, because the net shift is one modulo r. Break at a seam with the smallest bonus and align along the remaining path. If some m_i is zero, that smallest bonus already vanishes. This proves the formula.

For example, on a three-clock with two vertices per label, binary-invisible but integrally nonzero winding forces the six-cycle: only six edges can survive, so nine must be erased. A genuine integral slit costs only four. More generally, for n_i=r every retained shape that is optimal in this modular-only class is the lifted long cycle, whereas an ordinary slit costs only r². The two erasure objectives are therefore inequivalent even in the highly symmetric complete board.

The proof also gives a bound for a fixed bank with a component quota. Independently for each original label in each actual component, merge all its phase populations into one phase, chosen with probabilities proportional to their original sizes. Expected cross-edge count is unchanged, while the newly compatible same-label edges increase deterministically by the number of cross-phase vertex pairs. Some outcome does at least this well. Every resulting group is integrally winding-free, because a single phase per label cannot close a full forward turn. Consequently a modulo-r-trivial bank with c components and b integrally winding components pays at least B_c + b*M*binom(r,2). This is compatible with the exact no-quota formula above and proves that a characteristic-only witness is never a minimum integral-slit bank.

This isolates the finite phase geometry of a torsion witness. It is not cross-prime descent.
