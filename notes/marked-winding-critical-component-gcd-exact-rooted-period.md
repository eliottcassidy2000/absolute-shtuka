# The exact eventual winding period is a critical-component gcd

The [general marked-winding residue law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/06ad0da46534463a48dffa0426de96c2a3da7545/notes/marked-winding-general-graph-all-targets-critical-residue-law.md) gives an eventual period using a chosen fastest cycle through the root. That period can be unnecessarily large. The exact rooted period depends on the **whole critical component**, not on an arbitrarily selected cycle or just the fastest slope.

## Build the critical components without guessing which edges are free

Use the integral edge winding increments g(e) of the previous note. Let the optimal slope (length per positive winding) be c/a, where c and a are positive integers, and put reduced costs ρ(e)=a−c g(e) on directed edges. Every directed circuit has nonnegative reduced cost by decomposition into simple circuits. Choose shortest-path potentials h on the original finite directed graph (for instance from one new source with zero-cost edges to every vertex). Then
     
    ρ'(u,v) = ρ(u,v)+h(u)−h(v) ≥ 0.

Take the strongly connected components of the zero-cost edges, retaining those containing a directed cycle. Call them critical. A directed circuit has reduced cost zero exactly when it stays on zero-cost edges, and such a circuit always has positive winding. In particular the critical components contain precisely the recurrent part of the fastest-cycle graph. They do not depend on the choice of feasible shortest-path potential: an edge on a zero-total-cost circuit has transformed cost zero for every feasible potential.

For a critical component C, let d_C be the gcd of the positive windings of its directed cycles. It is also the gcd of windings of closed zero-cost walks based at *any* v in C. One divisor follows by circuit decomposition. For the other, go from v to a chosen cycle and return along zero-cost paths. The difference between the excursions with and without that cycle is precisely its winding. Thus every cycle winding is divisible by the gcd of the rooted walks.

## Exact rooted period and free-root bounds

Fix a v in C and choose a fastest cycle through it of winding A. The earlier finite residue computation gives the rooted eventual excess
     
    E_v(k) = L_v(k) − (c/a) k

as a function of k mod A. In the quotient, appending any zero-cost walk at v does not change the excess and shifts the residue by its winding. The achievable zero-cost residues constitute exactly the subgroup d_C Z/A: they are a finite additive monoid and hence a group, and the rooted winding gcd is d_C. Appending such walks in both residue directions proves the excess is d_C-periodic.

Moreover its zero residues are **exactly** that subgroup. A residue with zero excess must be realized by a path consisting entirely of reweighted zero edges, which, since it returns to v, cannot leave C. The other direction was just proved. So no smaller period than d_C can preserve even the zero set. This proves that the least eventual period at the named root is exactly **d_C**. It describes the period of the excess, not a claim that all small targets attain it.

For free roots the previous critical-vertex theorem gives the lower envelope of such rooted excesses once the target is sufficiently large. In particular:
- an eventual period is lcm_C d_C;
- the eventual excess is zero exactly on the union of the subgroups d_C Z;
- the least period of that zero set is the lcm of those d_C that are minimal under divisibility among the component gcds.

The last claim uses the cyclic group modulo lcm_C d_C. If translation by t stabilizes the union, every maximal subgroup H in the union satisfies H+⟨t⟩ contained in the union. A cyclic subgroup in a union of subgroups is contained in one of them: apply the union condition to a generator. Maximality yields t∈H. Conversely the intersection of the maximal subgroups stabilizes the union. The zero-set period is a lower bound on the period of the full free-root excess. These two bounds coincide whenever no component gcd is a proper multiple of another. They also coincide in the one-component case.

## A concrete savings over the individual-cycle bound

Join speed-optimal pure forward rings of windings 6 and 10 at one common vertex and add a slower winding-one ring (one forward/backward pair supplies the extra length). The critical component of the two fast rings has gcd 2. At their common vertex the eventual excess has exact period 2; a cycle chosen alone only certifies period 6 or 10. The slow ring makes the whole lattice saturated without changing that critical gcd, and odd targets have strictly positive eventual excess. This separates an arithmetic saturation condition from the period of large-target pricing, just as the archive's first-hit charts distinguish reachability from onset.

This is an exact finite marked graph statement. It gives no cross-prime gluing or absolute shtuka construction.
