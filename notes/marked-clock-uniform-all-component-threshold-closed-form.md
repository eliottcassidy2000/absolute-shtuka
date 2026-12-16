# Uniform clocks: a closed joint-erasure formula for every component count

The [multi-component slit reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c650430f74047c2a510807c04b135ae06f00cd64/notes/marked-clock-many-components-exact-erasure-threshold.md) gave an explicit uniform-class formula through q+1 components. Here it closes for **every** component count, with no optimization over isolation counts. An optimal graph always consists of singletons and at most one nonsingleton component.

Take M≥3 label classes, each of size q≥2, initially with every allowed marked-clock edge. Put N=Mq. For an integer v from 1 to N write v=kq+r with 0≤r<q and define

    E(v)=k binom(q,2) + max(0,k−1) q² + [k>0] qr + binom(r,2).

Then the exact number of deletions needed to stop all winding and leave at least c components, for **1≤c≤N**, is

    J_c = N(3q−1)/2 − E(N−c+1).

A construction retains one contiguous path of packed classes of size N−c+1 and isolates every other vertex. If all labels are used, slit the path between its extreme classes. More generally every optimum has exactly c components and at most one nonsingleton component; the retained component need not have unique class occupancies.

## E(v) is the single-component edge ceiling

A winding-free graph on any v chosen vertices retains no more edges than an induced clock after a full slit, by the [sharp slit theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/98d76ddcc8a90b25a3f932c04fb6dabe79021fb5/notes/heraclitus_marked_clock_sharp_slit_erasure_threshold.md). If a class is already missing, choose a slit at an empty seam for free. In a linear ordering along the resulting path, let x_i be its occupancies. The edge count is Σ binom(x_i,2)+Σ x_i x_(i+1).

Fix the total v. Among two partially occupied classes, transfer an integer amount from one to the other. The resulting objective is convex in the transfer: its quadratic coefficient is one if the classes are nonadjacent and zero if adjacent. An endpoint transfer (one occupancy reaches 0 or q) therefore does not decrease the maximum. Repeat to leave only full classes and at most one fractional class. The k full classes are best packed contiguously. If the fractional class is between two full components, it contributes at most 2qr, but the resulting loss of a full adjacency costs q²; adjoining it at the end gives qr and is at least as good. With no full class the bound is just a clique. This proves exactly E(v) and the packing attains it.

## Consolidating two nontrivial components gains edges

The needed inequality is

    E(a)+E(b) < E(a+b−1)     for a,b≥2 and a+b−1≤N.

The shift by one allows replacing two components by one larger component and one isolated vertex, preserving the component count. To prove the inequality, the increments E(n+1)−E(n) are n for 1≤n<q, then repeat the q-term period q,q+1,...,2q−1. Let F(t)=E(t+1), the sum of the first t increments. We show that any shifted interval of length t≥1, starting after s≥1 increments, has summation strictly more than F(t).

If s<q, rearrange the desired F(t+s)>F(t)+F(s): the s increments at positions t+i for 1≤i≤s exceed i, since their value is either t+i or at least q≥i+1. Their total exceeds F(s). If s≥q, the whole interval lies in the periodic regime. Write t=kq+r and D=q(3q−1)/2. Its weight is at least kD+rq+r(r−1)/2, since the r smallest values of a period give a lower bound on any consecutive r values. For k≥1 this lower bound exceeds E(t+1) by q²−q−r>0; for k=0 it exceeds E(t+1) by t(q−1)>0. This gives the strict inequality.

Now any residual graph with component sizes v_1,...,v_d has at most ΣE(v_i) edges. Combining every two nonsingleton components in the numerical upper bound yields at most E(N−d+1), with strict inequality if there were two nonsingletons. Since E is strictly increasing, d>c cannot be optimal for the target c. The packed construction at exactly d=c attains the bound.

For q=1 the edge-count formula also holds (E(v)=v−1), but the strict structural conclusion does not: any c paths in the original cycle retain N−c edges. For q≥2 the new formula reproduces the prior q²+2q(c−1)−binom(c,2) on 1≤c≤q+1, then takes care of all larger c as well. The repeat of the increment pattern after that boundary is a property of the finite comparison clock, not a claim about any arithmetic descent graph.
