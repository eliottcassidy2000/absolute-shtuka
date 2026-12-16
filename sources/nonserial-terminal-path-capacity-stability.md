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

## Exact gap at multiples of three

For E≡0 (mod 3) the sharp fraction improves to **7/9** (E≥6). At E=3 the nonserial maximum is two. Here are the extra checks in the same induction. For E divisible by three any partition containing a marked size 2 has product at most 2M(E−2)≤(8/9)M(E), by the explicit product formula. Likewise 4M(E−4)≤(8/9)M(E) whenever E≥6. Consequently:

- d=1 is bounded already by M(E−1)=(2/3)M(E). For d=5, the split into 3 and 2 gives (5/6)(8/9)M(E). For d≥6 the 3-and-(d−3) argument gives at most (2/3)M(E).
- d=2 or 4 and no serial continuation: multiply the universal 5/6 gap by the 8/9 degree factor. If a serial continuation exists with b≥2, the worst first-edge split loses at least 1/8 of dP, giving (7/8)(8/9)M(E). If b=1, simply use dP≤dM(E−d) and improve its partition by removing the 1: merge it into any part of size 2, 3, or 4 after splitting d=4 into two 2s and replacing any other part ≥5 by 3 and its remainder. The resulting gain is at least 5/4, giving (4/5)(8/9)M(E). Alternatively, if several 1s exist, merge one of them into the marked degree part to get the same 5/4 gain. The n=1 and n=0 cases are bounded directly by d or E−1 as appropriate.
- d=3 and no serial continuation: the sharper induction on E−3 applies; for E−3=3 the bound two is even stronger. If a serial continuation exists with first bundle b≥3, the split costs at least 2/9 of 3P. If b=2, multiply 5/6 by the 8/9 marked-part loss. If b=1, merge it into d for the factor 3/4.

At E=6 take three edges from s to u, two from u to t, and one shortcut from s to t. That gives seven paths. (Alternatively use three plus three in series and redirect one edge from the first bundle to t: the latter has seven paths and is the same example with the terminals reversed.) Appending triple bundles gives equality for every multiple of three from six onward. Together with the 5/6 constructions, this determines the nonserial maximum for every E≥5.
