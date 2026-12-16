# Joint winding with dropped coordinates: exact prefix cost and a bounded-winding obstruction

This extends the [sharp dimensional ring construction](joint-marked-clock-sharp-dimensional-repair-length.md). In that graph, d rings meet at one vertex, the i-th winding is e_i+b e_(i+1) for i<d and e_d for the last ring; respective physical lengths are L_i=M(b+1) and L_d=M. Ask for the first coordinate unit but allow some of the zero constraints on coordinates 2 through d to be unobserved. This is a projection of a named target, not a change to the marked graph.

## Exact partial repair for every erasure pattern

Let K be the length of the initial uninterrupted prefix of retained coordinates, so K=d if no axis is erased. The exact shortest length after projection is

```
C(K) = sum_(i=1)^K L_i b^(i−1).
```

Indeed, if x_i is the net count for ring i, its signed traversals give coordinate i as x_i+b x_(i−1), with x_0=0. Up through K this forces x_i=(-b)^(i−1). Beyond K set all x_i=0. The only failed full target coordinate is K+1, the first erased one, so all *other* retained zeros are still met. Net circuit counts give the lower bound because the rings are internally disjoint; concatenation at their hub attains it. Thus an erased axis doesn't simply remove its own cost: it makes the whole later cancellation chain optional, even when those later axes are still observed.

If each axis after the first is independently retained with probability q, Pr(K≥i)=q^(i−1), and linearity gives
```
E C(K) = M(b+1) sum_(j=0)^(d−2) (bq)^j + M(bq)^(d−1).
```
For b>1, fixed 0<q<1 and d growing, the median cost stays bounded in d. But the expectation stays bounded for bq<1, is linear in d for bq=1, and grows exponentially for bq>1. Up to the finite truncation, its tail on the cost scale has power exponent log_b(1/q). This is an exact instance in which a random projected comparison can have modest typical repair cost even when the joint integral witness has exponentially large cost.

## Even winding entries in {-1,0,1} do not prevent exponential cost

Use instead w_i=e_i−e_(i+1)−e_(i+2), omitting out-of-range terms, still on d rings sharing just the hub. Realize each winding by M signed unit steps along each listed coordinate. The ring lengths are 3M for i≤d−2, 2M for i=d−1, M for the last. The winding matrix is triangular unimodular, so, exactly as in the dimensional example, all named edge rows form a basis for the full marked comparison lattice. Each coordinate alone has a winding-one witness of length at most 3M. But for the joint target, x_1=x_2=1 and x_i=x_(i−1)+x_(i−2), giving the unique net traversal counts F_i. For d≥2 the exact joint length is
```
M[3(F_d−1) + 2 F_(d−1) + F_d].
```
Here N=1+3M(d−1)−d. The repair length is exponential in N for fixed M despite bounded windings in every *simple* circuit. Thus the obstruction doesn't depend on a large local carry: it can be built entirely from overlapping triples of axes. This is an exact marked comparison example, not a theorem about an arithmetic global lift.
