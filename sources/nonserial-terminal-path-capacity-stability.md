# Nonserial connectors lose a fixed fraction of named sectors

Let M(E) be the largest product of positive integer parts summing to E (M(0)=1), from [the terminal-path bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a42e13dac01702260387881de22afe7fdffcd497/sources/colliding-gain-nine-disjoint-pairs-six-edge-connector.md#exact-all-budget-law-extension). In this note a serial carrier is a chain of parallel bundles joining the two marked terminals and using every edge. Ignore isolated vertices. Multigraphs are undirected and loopless.

**Stability theorem.** A nonserial carrier with E edges has at most (5/6)M(E) simple terminal paths. This fraction is sharp for infinitely many budgets. Consequently every gain connector that distinguishes more than (5/6)M(E) disjoint defect pairs in one exact closed count must have a serial carrier, even below full capacity. Passing the path bound alone does not guarantee count injectivity.

## Proof

Induct on E. Disconnected terminals supply no paths. If deleting the initial terminal s leaves no edges, all paths are direct. Either every edge goes to t (serial), or at most E−1 paths survive. In the latter case E−1 ≤ (5/6)M(E): check E≤3 and use M(E)≥2(E−2) for E≥4, with E=4 checked directly.

Otherwise write d for the degree of s and n=E−d≥1. A first edge to v contributes the number of simple continuations from v to t in H=G−s, or exactly 1 if v=t. If d=1 and v≠t, apply induction: a serial H from v to t would also make G serial. If d=1 and v=t, there is only one path, which is below the bound for E≥2.

For d≥5, the unrestricted bound dM(n) is at most (5/6)M(E), since replacing d by 3 and d−3 gives 3(d−3)M(n)≤M(E), and d/[3(d−3)]≤5/6. Now assume 2≤d≤4. If H is not a full serial chain from any first neighbor v≠t to t, induction bounds all such continuations by (5/6)M(n). Direct continuations obey the same inequality for n≥2. If n=1 use the direct bound d≤(5/6)M(d+1) for d=2,3,4.

It remains that H is a full serial chain from a first neighbor u to t. Let P be its bundle product and b its initial bundle size. At least one of the first edges must lead somewhere other than u, or G is serial. Such an edge contributes at most P/b, because it skips the initial bundle, leads directly to t, or leaves the chain. Hence there are at most (d−1+1/b)P paths. If b=1, combine the parts d and 1 in the size partition to get dP≤[d/(d+1)]M(E)≤(4/5)M(E). If d=2 or 3 and b≥2, the bound is at most (5/6)dP. For d=4 and b≥3 it is again at most (5/6)dP. For d=4 and b=2, replace parts 4 and 2 by 3 and 3, so dP≤(8/9)M(E) and the loss from the skipped bundle multiplies this by at most 7/8. All cases prove the theorem.

For sharpness at E=5, use two s–u edges, two u–t edges and one s–t shortcut. This gives 2×2+1=5 paths. At E=7, use three s–u edges, three u–t edges and one shortcut, giving 3×3+1=10. Appending any number of serial triple bundles multiplies both numbers and the respective M(E) by the same powers of three. Thus the bound is attained in both nonzero congruence classes modulo three (starting at five and seven).

This is a stability statement about the marked comparison topology, not a height argument. On the [actual Gilbreath wall](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath_actual_prime_two_wall_dyadic_signed_cancellation_20261214.md), signed paths can cancel even when every source is visible in the binary stencil. The bound here prices how many addresses can be reached, never how much such a cancellation leaves.
