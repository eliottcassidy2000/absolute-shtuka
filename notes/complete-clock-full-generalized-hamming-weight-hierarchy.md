# The complete uniform clock has a field-independent erasure hierarchy

On a complete M-clock with M≥3, q vertices per label, N=Mq, encode a root-fixed potential x and a scalar h by physical edge reports δx+h·k, with **integer normalized carry** k calculated before any reduction. The [joint distance decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8c312902a7214fdbc90c927ffc89331ebdd901df/notes/complete-clock-normalized-carry-edge-code-exact-fault-decoder.md) gives the first generalized weight. Here are all N weights: d_j is the smallest number of erased physical edges hiding j independent messages over any field. The thresholds admit a nested optimal bank. This is a finite comparison model, not global gluing; compare the [separate observation layer](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md).

Write C=M(binomial(q,2)+q²) for the total edges. For s=aq+b, 0≤b<q, put
```
E(s)=a binomial(q,2)+binomial(b,2)+max(a−1,0)q²+[a≥1]qb,
F(s)=E(s)+q max(0,s−(M−1)q).
```
Then, for 1≤j≤N,
```
d_j = C − max(F(N−j), E(N−j+1)).
```
For 1≤j≤q−2 (when this range exists), isolate j vertices of one label and retain the winding. From j=q−1 onward, hide the winding as well: isolate j−1 vertices and slit the remaining packed path. Example: with q=4 the first five weights are 11,21,29,34,38, independent of M≥3. With q=2,M=4 they are 4,7,9,12,14,17,19,20.

## Kernel rank after erasure

On a surviving graph with c components, the kernel with h=0 has dimension c−1. The projection onto h is surjective iff all surviving circuit windings vanish **in the field**. This follows by integrating −k along a spanning tree on each component. Thus the hidden dimension is c−1 plus a single bit (an extra field dimension) for this condition. The original code is injective since the full clock is connected and contains a winding-one cycle. Taking the smallest erasure bank producing a j-dimensional kernel agrees with the generalized Hamming weight definition.

Integer winding zero is stronger than field winding zero for a subgraph, so the [winding-free packing formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ece416848512f65ab2091144b4317c09d9482819/notes/complete-uniform-clock-all-component-threshold-closed-form.md) alone does not automatically settle this calculation. The cover argument below proves the missing equality of optima.

## Maximum surviving component sizes

For ordinary adjacency, a component of s vertices has at most F(s) edges. Indeed for given occupancies, relax to all allowed edges. Moving mass between two partial bins along their exchange line makes the edge count convex (adjacent bins have zero quadratic coefficient, not negative). Push to endpoints until at most one bin is partial. For a full bins not using every label, the largest score is contiguous full bins and an endpoint partial bin. A partial bin with two full neighbors costs a full-to-full seam unless it is the unique remaining label; the extra qb cannot compensate for q². When it is the unique remaining label it adds the extra qb in F(s), and at s=N the final full seam adds q².

Now suppose the component admits a potential with δx+k=0 on all its edges. In characteristic p, shift x by a constant so its values are in the prime subfield (along paths they change by integer carries). Lift each of its physical labels λ to λ−Mx modulo pM, interpreting x by an integer representative modulo p. Along any retained edge the lifted phase difference equals the signed step modulo pM. The same holds in characteristic zero with integer x and the infinite line of lifts. Each lifted bin has at most q vertices, and the component can be bounded above by dropping the additional constraint that different lifts of an original label share capacity. Thus its retained edges are bounded by the cyclic occupancy problem on pM bins (or the line). Since s≤Mq<pMq and the relaxed packed support uses at most M bins, there is no extra closing seam. Its bound is E(s), even if the original component has cycles of nonzero integer winding divisible by p. The bound is attained with a physical packed path of distinct labels and one slit when needed, which kills winding integrally.

Finally E(a+b−1)≥E(a)+E(b) for a,b≥1, by the [packed-path increment argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ece416848512f65ab2091144b4317c09d9482819/notes/complete-uniform-clock-all-component-threshold-closed-form.md): among intervals of b−1 increments the minimum starts at size one. The same superadditivity holds for F on a+b−1≤N. Indeed two components cannot both exceed (M−1)q, and the extra correction in F is nondecreasing after that threshold. So for at least c components the maximum retained edge count is E(N−c+1) if h can be hidden, and F(N−c+1) without that constraint. Each maximum is attained with one packed component and isolated vertices. Apply c≥j+1 or c≥j respectively.

## Switch and nesting

Set b=q−j for 1≤j<q. The difference between the two retained-edge options, E(N−j+1)−F(N−j), is q+b−qb. Thus isolating j vertices preserves more edges for j≤q−2, and the winding option wins at j=q−1 (by one edge) and thereafter. To nest the optima, first drop isolated vertices in a single label one at a time. At the switch, keep the same isolated vertices and make a slit adjacent to their label. Then isolate successive vertices from that endpoint of the packed path. The kernels are nested, have the required dimensions, and their union supports attain each generalized weight.

Independent enumeration checked every physical edge subset of the three- and four-label q=2 clocks over F₂ and F₃, and the seven-label q=1 clock over F₂. These include characteristics dividing and not dividing M.
