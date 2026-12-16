# Project 04: exact soft/hard calibration design for arbitrary chart sizes at one prime

This generalizes [the order-three design theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d69065ef5fa1ba788f0e042a798033e96a175c3c/sources/project04-order-three-soft-calibration-sharp-design-budget.md) using the [soft calibration energy](https://github.com/eliottcassidy2000/absolute-shtuka/blob/501b81e82a69afff5837f1f932fa77d6ce29a227/sources/project04-soft-calibration-graphs-exact-cut-distance.md). Start with charts of visible prime order p and n_i distinct labels per chart. Set c_i=p−n_i for nonempty charts and c_i=0 for empty charts; full charts also have c_i=0. The unlinked distance is B=Σ_i max(n_i−1,0). At a nonempty chart the cost above B is 1 exactly if the chosen phase lies in its c_i forbidden colors. A soft link costs one mismatch if its endpoints choose different phases; a hard link enforces equality. Choose the label sets and place at most E unweighted links.

**The exact optimal gain above B, for soft and hard links alike, is**

    max over partitions Π with (#charts − #parts) ≤ E
        Σ_(C in Π) floor((Σ_(i in C) c_i)/p).

The formula does not say an arbitrary hard network has the same distance as the same soft network. It says the optimum can always be realized by disjoint paths with specially selected chart labels.

## Why every component can be replaced by a path with no loss

On a connected component C, a common phase avoids all link costs and pays the number of its forbidden incidences. The sum of these over p phases is the component's total weight, so some phase costs at most floor(Σc_i/p). A graph that connects C always uses at least |C|−1 links. This proves the upper bound in both models.

Now take any order of the charts in C and concatenate runs of lengths c_i along a repeating cycle of p distinct colors. For chart i forbid precisely its run (there is no repeated color within a run). Link consecutive charts in a path. Any phase assignment breaks the path into r monochromatic intervals with exactly r−1 changed links. The forbidden lists along any such interval form one contiguous chunk of the color clock. Every color occurs in that chunk at least floor(chunk_length/p) times. Consequently the soft energy is at least

    (r−1) + Σ_j floor(chunk_length_j/p) ≥ floor(Σc_i/p).

The last inequality is the elementary carry bound for adding r residues. A common phase attains equality at the component budget. In particular this proof handles arbitrary sizes, not just singleton charts and complements of one color. Directly minimizing over phase assignments in 7,200 small path tests gave the same bounds.

This is also a finite solver: on any subset of charts pick one distinguished chart, try every possible component containing it, and recur on the remainder with the edge budget reduced by the component size minus one. The nonlinear part of the problem is now one partition of named capacities, not simultaneous graph and phase optimization. The Path construction works for a fixed displacement with p distinct phase colors without any geometry; prime order ensures that this suffices for the full sheet distance in this model.

## Closed form for singleton and co-singleton charts

If a charts have one label and b have p−1 (other charts only empty or full), the gain is

    min(E, floor(((p−1)a+b)/p), floor((E+(p−2)a)/(p−1))).

The first bound follows from floor(total weight/p) ≤ the number of active charts minus one in each component, and the second from summing weights. If a connected component has positive gain g_C, then p g_C≤(p−1)a_C+b_C≤(p−2)a_C+E_C+1, so (p−1)g_C≤(p−2)a_C+E_C. Summing proves the third bound.

For an attainable target g≤a, take c=max(0,g−b) gains in all-singleton groups, each group contributing up to p−1 gains with one extra singleton. The remaining g−c gains use singleton/co-singleton pairs. The weight inequality gives g+ceil(c/(p−1))≤a, and the links used number exactly g. If g>a, take a such pairs and g−a groups of p co-singletons, giving the required chart and link counts b≥a+p(g−a) and E≥a+(p−1)(g−a). Apply the path construction to every group. The formula at p=3 recovers Littlewood's third constraint. At p=2 both active types have one label, and the same expression reduces to min(E,floor((a+b)/2)).

For example, at p=5 eight charts each missing just one color cannot gain even one from only three links. Four links suffice. This is a genuine higher-order constraint, not a failure of local two-chart alignment.

The result is exact for a single prime phase model with freely chosen label sets and links. A composite cyclic clock introduces multiple simultaneous phase partitions and shared physical masks, and the arithmetic problem of obtaining height-bounded calibration data is separate.
